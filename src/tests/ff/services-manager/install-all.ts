import servers from "./servers.json";
import concurrently from "concurrently";
import path from "path";

const root = process.cwd();

const config = servers.map((item: any) => ({
  name: item.serviceName,
  command: `npm install --prefix "${path.join(
    root,
    "services",
    item.serviceName
  )}"`,
}));

concurrently(config);