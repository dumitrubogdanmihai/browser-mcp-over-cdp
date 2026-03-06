{
  "domainName": "DOMDebugger",
  "domainDescription": "DOM debugging allows setting breakpoints on particular DOM operations and events. JavaScript\nexecution will stop on these operations as if there was a regular breakpoint set.",
  "types": [
    {
      "id": "DOMBreakpointType",
      "description": "DOM breakpoint type.",
      "type": "string",
      "enum": [
        "subtree-modified",
        "attribute-modified",
        "node-removed"
      ]
    },
    {
      "id": "CSPViolationType",
      "description": "CSP Violation type.",
      "experimental": true,
      "type": "string",
      "enum": [
        "trustedtype-sink-violation",
        "trustedtype-policy-violation"
      ]
    },
    {
      "id": "EventListener",
      "description": "Object event listener.",
      "type": "object",
      "properties": [
        {
          "name": "type",
          "description": "`EventListener`'s type.",
          "type": "string"
        },
        {
          "name": "useCapture",
          "description": "`EventListener`'s useCapture.",
          "type": "boolean"
        },
        {
          "name": "passive",
          "description": "`EventListener`'s passive flag.",
          "type": "boolean"
        },
        {
          "name": "once",
          "description": "`EventListener`'s once flag.",
          "type": "boolean"
        },
        {
          "name": "scriptId",
          "description": "Script id of the handler code.",
          "$ref": "Runtime.ScriptId"
        },
        {
          "name": "lineNumber",
          "description": "Line number in the script (0-based).",
          "type": "integer"
        },
        {
          "name": "columnNumber",
          "description": "Column number in the script (0-based).",
          "type": "integer"
        },
        {
          "name": "handler",
          "description": "Event handler function value.",
          "optional": true,
          "$ref": "Runtime.RemoteObject"
        },
        {
          "name": "originalHandler",
          "description": "Event original handler function value.",
          "optional": true,
          "$ref": "Runtime.RemoteObject"
        },
        {
          "name": "backendNodeId",
          "description": "Node the listener is added to (if any).",
          "optional": true,
          "$ref": "DOM.BackendNodeId"
        }
      ]
    }
  ],
  "commands": [
    {
      "name": "getEventListeners",
      "description": "Returns event listeners of the given object.",
      "parameters": [
        {
          "name": "objectId",
          "description": "Identifier of the object to return listeners for.",
          "$ref": "Runtime.RemoteObjectId"
        },
        {
          "name": "depth",
          "description": "The maximum depth at which Node children should be retrieved, defaults to 1. Use -1 for the\nentire subtree or provide an integer larger than 0.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "pierce",
          "description": "Whether or not iframes and shadow roots should be traversed when returning the subtree\n(default is false). Reports listeners for all contexts if pierce is enabled.",
          "optional": true,
          "type": "boolean"
        }
      ],
      "returns": [
        {
          "name": "listeners",
          "description": "Array of relevant listeners.",
          "type": "array",
          "items": {
            "$ref": "EventListener"
          }
        }
      ]
    },
    {
      "name": "removeDOMBreakpoint",
      "description": "Removes DOM breakpoint that was set using `setDOMBreakpoint`.",
      "parameters": [
        {
          "name": "nodeId",
          "description": "Identifier of the node to remove breakpoint from.",
          "$ref": "DOM.NodeId"
        },
        {
          "name": "type",
          "description": "Type of the breakpoint to remove.",
          "$ref": "DOMBreakpointType"
        }
      ]
    },
    {
      "name": "removeEventListenerBreakpoint",
      "description": "Removes breakpoint on particular DOM event.",
      "parameters": [
        {
          "name": "eventName",
          "description": "Event name.",
          "type": "string"
        },
        {
          "name": "targetName",
          "description": "EventTarget interface name.",
          "experimental": true,
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "name": "removeInstrumentationBreakpoint",
      "description": "Removes breakpoint on particular native event.",
      "experimental": true,
      "deprecated": true,
      "redirect": "EventBreakpoints",
      "parameters": [
        {
          "name": "eventName",
          "description": "Instrumentation name to stop on.",
          "type": "string"
        }
      ]
    },
    {
      "name": "removeXHRBreakpoint",
      "description": "Removes breakpoint from XMLHttpRequest.",
      "parameters": [
        {
          "name": "url",
          "description": "Resource URL substring.",
          "type": "string"
        }
      ]
    },
    {
      "name": "setBreakOnCSPViolation",
      "description": "Sets breakpoint on particular CSP violations.",
      "experimental": true,
      "parameters": [
        {
          "name": "violationTypes",
          "description": "CSP Violations to stop upon.",
          "type": "array",
          "items": {
            "$ref": "CSPViolationType"
          }
        }
      ]
    },
    {
      "name": "setDOMBreakpoint",
      "description": "Sets breakpoint on particular operation with DOM.",
      "parameters": [
        {
          "name": "nodeId",
          "description": "Identifier of the node to set breakpoint on.",
          "$ref": "DOM.NodeId"
        },
        {
          "name": "type",
          "description": "Type of the operation to stop upon.",
          "$ref": "DOMBreakpointType"
        }
      ]
    },
    {
      "name": "setEventListenerBreakpoint",
      "description": "Sets breakpoint on particular DOM event.",
      "parameters": [
        {
          "name": "eventName",
          "description": "DOM Event name to stop on (any DOM event will do).",
          "type": "string"
        },
        {
          "name": "targetName",
          "description": "EventTarget interface name to stop on. If equal to `\"*\"` or not provided, will stop on any\nEventTarget.",
          "experimental": true,
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "name": "setInstrumentationBreakpoint",
      "description": "Sets breakpoint on particular native event.",
      "experimental": true,
      "deprecated": true,
      "redirect": "EventBreakpoints",
      "parameters": [
        {
          "name": "eventName",
          "description": "Instrumentation name to stop on.",
          "type": "string"
        }
      ]
    },
    {
      "name": "setXHRBreakpoint",
      "description": "Sets breakpoint on XMLHttpRequest.",
      "parameters": [
        {
          "name": "url",
          "description": "Resource URL substring. All XHRs having this substring in the URL will get stopped upon.",
          "type": "string"
        }
      ]
    }
  ]
}