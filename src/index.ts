import projectNamePrompt from "./prompts/project-name"
import fs from "fs";
import path from "path";

async function main() {
    const { projectName, projectNameInput } = await projectNamePrompt();
    console.log("Project name:", projectName);

    console.log("Creating project...");

    // const projectRoot = projectNameInput === "." ? process.cwd() : path.resolve(process.cwd(), projectNameInput);
    const projectRoot = path.resolve(
        process.cwd(),
        "src",
        "tests",
        projectNameInput === "." ? path.basename(process.cwd()) : projectNameInput
    );


    if(!fs.existsSync(projectRoot)) {
        fs.mkdirSync(projectRoot);
    }

    const servicesFolderPath = path.join(projectRoot, "services");
    if(!fs.existsSync(servicesFolderPath)) {
        fs.mkdirSync(servicesFolderPath);
    }

    const servicesMangerFolderPath = path.join(projectRoot, "services-manager");
    if(!fs.existsSync(servicesMangerFolderPath)) {
        fs.mkdirSync(servicesMangerFolderPath);
    }

    const rootSrcFolderPath = path.join(projectRoot, "src");
    if(!fs.existsSync(rootSrcFolderPath)) {
        fs.mkdirSync(rootSrcFolderPath);
    }

    const gatwayFolderPath = path.join(servicesFolderPath, "gateway");
    if(!fs.existsSync(gatwayFolderPath)) {
        fs.mkdirSync(gatwayFolderPath);
    }

    const gatewaySrcFolderPath = path.join(gatwayFolderPath, "src");
    if(!fs.existsSync(gatewaySrcFolderPath)) {
        fs.mkdirSync(gatewaySrcFolderPath);
    }

    // Project root files
    fs.writeFileSync(path.join(projectRoot, ".gitignore"), "");
    fs.writeFileSync(path.join(projectRoot, "README.md"), "");
    fs.writeFileSync(path.join(projectRoot, "package.json"), "");
    fs.writeFileSync(path.join(projectRoot, "package-lock.json"), "");
    fs.writeFileSync(path.join(projectRoot, "tsconfig.json"), "");

    // Service-manager-files
    fs.writeFileSync(path.join(servicesMangerFolderPath, "install-all.ts"), "");
    fs.writeFileSync(path.join(servicesMangerFolderPath, "uninstall-all.ts"), "");
    fs.writeFileSync(path.join(servicesMangerFolderPath, "run-all.ts"), "");
    fs.writeFileSync(path.join(servicesMangerFolderPath, "stop-all.ts"), "");
    fs.writeFileSync(path.join(servicesMangerFolderPath, "servers.json"), "");

    //Gateway files
    fs.writeFileSync(path.join(gatwayFolderPath, ".env.example"), "");
    fs.writeFileSync(path.join(gatwayFolderPath, ".env"), "");
    fs.writeFileSync(path.join(gatwayFolderPath, ".gitignore"), "");
    fs.writeFileSync(path.join(gatwayFolderPath, "package.json"), "");
    fs.writeFileSync(path.join(gatwayFolderPath, "package-lock.json"), "");
    fs.writeFileSync(path.join(gatwayFolderPath, "tsconfig.json"), "");
    fs.writeFileSync(path.join(gatewaySrcFolderPath, "app.ts"), "");
    fs.writeFileSync(path.join(gatewaySrcFolderPath, "gatway.constant.ts"), "");
}

main();