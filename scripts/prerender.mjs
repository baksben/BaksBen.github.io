import { spawn } from "node:child_process";
import { writeFile, copyFile } from "node:fs/promises";

const port = 4321;
const base = `http://localhost:${port}`;
const server = spawn("node", [".output/server/index.mjs"], {
  env: { ...process.env, PORT: String(port), NITRO_PORT: String(port) },
  stdio: "inherit",
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

try {
  let res;
  for (let i = 0; i < 50; i++) {
    try { res = await fetch(base + "/"); break; } catch { await sleep(200); }
  }
  if (!res) throw new Error("Server did not start");
  if (!res.ok) throw new Error(`"/" returned ${res.status}`);
  await writeFile(".output/public/index.html", await res.text());
  await copyFile(".output/public/index.html", ".output/public/404.html");
  console.log("Prerendered / to .output/public/index.html");
} finally {
  server.kill();
}