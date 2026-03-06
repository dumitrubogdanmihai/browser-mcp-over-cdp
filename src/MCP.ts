import process from 'process';

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

import { Builder } from 'selenium-webdriver';
import ChromeDriver from './ChromeDriver.ts';

const capabilities = {
  browserName: 'chrome',
  'selenoid:options': {
    enableVNC: true,
    enableVideo: false,
    sessionTimeout: '30m',
    env: ['LANG=en_US.UTF-8', 'LANGUAGE=us:en', 'LC_ALL=en_US.UTF-8']
  }
};
const builder = new Builder()
  .withCapabilities(capabilities)
  .forBrowser('chrome');
const seleniumHubUrl = process.env.SELENIUM_HUB_URL;
if (seleniumHubUrl) {
  builder.usingServer(seleniumHubUrl);
}
const driver = await builder.build() as ChromeDriver

const server = new McpServer({
  name: "Browser CDP",
  version: "1.0.0",
  capabilities: {
    resources: {},
    tools: {},
  },
});

// Capture events to return via get_cdp_events tool.
let eventsCollector : any = {};
const cdpSession = await driver.createCDPConnection('page');
cdpSession._wsConnection.on("message", (buffer:any) => {
  let eventObj = JSON.parse(new TextDecoder().decode(buffer));
  if (!eventsCollector[eventObj.method]) {
    eventsCollector[eventObj.method] = [eventObj.params];
  } else {
    eventsCollector[eventObj.method].push(eventObj.params);
  }
});


// Automatically capture console events and network logs.
await cdpSession.send("Runtime.enable", {});
await cdpSession.send("Log.enable", {});
await cdpSession.send("Network.enable", {});

server.tool(
  "execute_cdp_command",
  "Execute a CDP command (Chrome Developer Tools Protocol command). All the CDP commands are available at https://chromedevtools.github.io/devtools-protocol/ . Don't forget to enable commands first (by calling X.enable first). Preffer DOMSnapshot instead of Runtime.evaluate to inspect DOM. Will return what the command returns.",
  {
    method: z.string().describe("The CDP command to execute."),
    params: z.record(z.any()).describe("The parameters to pass to the CDP command."),
    resultProcessorScript: z.optional(z.string()).describe("Optional script that will be used to process the result before returning it. This can be used for example when needing to extract specific data from the result or to make the result shorter. The script have access to the 'result' variable and must return the converted value. Example: 'return JSON.stingify(result.data).substring(0, 100);"),

  },
  async ({ method, params, resultProcessorScript }) => {
    if (method.endsWith(".enable") || method.endsWith(".disable")) {
      await cdpSession.send(method, {});
    }
    let result = await driver.sendAndGetDevToolsCommand(method, params);
    
    if (resultProcessorScript) {
      const resultProcessorFunction = new Function("result", resultProcessorScript);
      result = resultProcessorFunction(result);
    }

    if (method === "Page.captureScreenshot") {
      let mimeType = "image/png";
      if (params.format) {
        mimeType = "image/" + params.format;
      }
      return {
        content: [
          {
            type: "image",
            data: result.data,
            mimeType: mimeType,
          },
        ],
      };
    } else {
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    }
  },
);

server.tool(
  "get_cdp_events",
  "Get CDP events (Chrome Developer Tools Protocol events). Note that some events require first to be enabled (for example via Log.enable command).",
  {
    event: z.string().describe("The CDP event to get."),
  },
  async ({ event }) => {
    let eventsToReturn = eventsCollector[event];
    if (eventsToReturn) {
      delete eventsCollector[event];
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(eventsToReturn, null, 2),
          },
        ],
      };
    } else {
      return {
        content: [
          {
            type: "text",
            text: "No events found for " + event,
          },
        ],
      };
    }
  },
);

async function main() {
  const stdioTransport = new StdioServerTransport();
  await server.connect(stdioTransport);
}
main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});