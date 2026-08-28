import projectNamePrompt from "./prompts/project-name"
import fs from "fs";
import path from "path";

async function main() {
    const { projectName, projectNameInput } = await projectNamePrompt();
    console.log("Project name:", projectName);

    console.log("Creating project...");

    const projectRoot = projectNameInput === "." ? process.cwd() : path.resolve(process.cwd(), projectNameInput);

    if(!fs.existsSync(projectRoot)) {
        fs.mkdirSync(projectRoot);
    }

    const servicesFolderPath = path.join(projectRoot, "services");
    if(!fs.existsSync(servicesFolderPath)) {
        fs.mkdirSync(servicesFolderPath);
    }

    const rootSrcFolderPath = path.join(projectRoot, "src");
    if(!fs.existsSync(rootSrcFolderPath)) {
        fs.mkdirSync(rootSrcFolderPath);
    }

    const gatwayFolderPath = path.join(servicesFolderPath, "gateway");
    if(!fs.existsSync(gatwayFolderPath)) {
        fs.mkdirSync(gatwayFolderPath);
    }

    fs.writeFileSync(path.join(projectRoot, ".gitignore"), "");
    fs.writeFileSync(path.join(projectRoot, "README.md"), "");
    fs.writeFileSync(path.join(projectRoot, "package.json"), "");
    fs.writeFileSync(path.join(projectRoot, "package-lock.json"), "");
    fs.writeFileSync(path.join(projectRoot, "tsconfig.json"), "");
}

main();