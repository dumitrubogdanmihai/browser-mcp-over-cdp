const fs = require('fs');

// https://github.com/ChromeDevTools/devtools-protocol/tree/master/json

function extractSkills(filename) {
    const data = JSON.parse(fs.readFileSync("skillsBuilder/" + filename)).domains;

    data.forEach((item, index) => {
        let domainName = item.domain;
        let domainDescription = item.description;

        let isDeprecated = item.deprecated;

        if (!isDeprecated) {
            console.log("Creating skill for domain: " + domainName);
            fs.mkdirSync(`.well-known/${domainName}`, { recursive: true });
            fs.writeFileSync(
                `.well-known/${domainName}/SKILLS.md`,
                `
    ---
    name: ${domainName}
    description: ${domainDescription}
    ---

    # ${domainName} MCP Command Skill

    ## When to use this skill
    Use this skill when a user needs to execute a CDP command related to ${domainName}.

    # Specification
    To use the commands from this skill, read the specification file: [specification.md](./references/specification.md).
                `
            );

            let types = item.types;
            let commands = item.commands;   
            let events = item.events;


            fs.mkdirSync(`.well-known/${domainName}/references`, { recursive: true });
            fs.writeFileSync(
                `.well-known/${domainName}/references/specification.md`,
                JSON.stringify(
                    {domainName, domainDescription, isDeprecated, types, commands, events},
                    null,
                    2
                )
            );
        } else {
            console.log("Skipping deprecated skill: " + domainName + "");
        }
    });
}

extractSkills('js_protocol.json');
extractSkills('browser_protocol.json');