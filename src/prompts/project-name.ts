import { input } from "@inquirer/prompts";
import path from "path";
import fs from "fs";


const projectNamePrompt = async()=>{
    let projectName = "";

    const projectNameInput = await input({
        message: "Project name:",
    });

    if(projectNameInput === "") {
        console.error("Project name cannot be empty");
        process.exit(1);
    }

    if(projectNameInput === ".") {
        const modifiedProjectNameInput = path.basename(process.cwd());

        if(!modifiedProjectNameInput) {
        console.error("Project name cannot be empty");
        process.exit(1);
        }

        projectName = modifiedProjectNameInput;
    }
    else {
        projectName = projectNameInput;
    }

    const isValid = /^[a-zA-Z0-9_-]+$/.test(projectName);

    if (!isValid) {
        console.error(
        "Project name can only contain letters, numbers, hyphens and underscores"
        );
        process.exit(1);
    }


    projectName = projectName.toLowerCase();
    const projectPath = path.resolve(process.cwd(), projectName);

    if(projectNameInput !== ".") {
        if (fs.existsSync(projectPath)) {
            console.error(`Project "${projectName}" already exists`);
            process.exit(1);
        }
    }

    return {projectName, projectNameInput};
}

export default projectNamePrompt;