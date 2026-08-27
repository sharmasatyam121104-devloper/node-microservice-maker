import projectNamePrompt from "./prompts/project-name"

async function main() {
    const projectName = await projectNamePrompt();
    console.log("Project name:", projectName);
}

main();