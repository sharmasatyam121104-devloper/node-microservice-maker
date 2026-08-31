import fs from "fs";
import path from "path";
import { exec } from "child_process";

const root = process.cwd();

const runningServicesPath = path.join(
  root,
  "services-manager",
  "running-services.json"
);

if (!fs.existsSync(runningServicesPath)) {
  console.log("No running services found.");
  process.exit(0);
}

const runningServices = JSON.parse(
  fs.readFileSync(runningServicesPath, "utf-8")
);

for (const service of runningServices) {
  if (!service.pid) continue;

  exec(`taskkill /PID ${service.pid} /T /F`, (error) => {
    if (error) {
      console.log(`Failed to stop ${service.serviceName}`);
      return;
    }

    console.log(`Stopped ${service.serviceName}`);
  });
}

fs.unlinkSync(runningServicesPath);

console.log("All services stopped.");