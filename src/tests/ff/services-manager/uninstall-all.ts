import servers from "./servers.json";
import concurrently from "concurrently";
import path from "path";

const root = process.cwd();

const config = servers.map((item: any) => ({
  name: item.serviceName,
  command: `node -e "require('fs').rmSync('${path.join(
    root,
    "services",
    item.serviceName,
    "node_modules"
  )}', { recursive: true, force: true })"`,
}));

concurrently(config);