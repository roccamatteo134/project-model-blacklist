// Keeps the plugin display name (shown in Paseo's installed list) on the package version.
import { readFileSync, writeFileSync } from "node:fs";

const { version } = JSON.parse(readFileSync("package.json", "utf8"));
const file = "paseo-plugin.json";
const manifest = JSON.parse(readFileSync(file, "utf8"));

manifest.name = `${manifest.name.replace(/ v\d+\.\d+\.\d+.*$/, "")} v${version}`;
writeFileSync(file, `${JSON.stringify(manifest, null, 2)}\n`);
