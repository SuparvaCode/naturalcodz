import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";

const root = fileURLToPath(new URL("../", import.meta.url));

it.each([
  "content-moderation",
  "simple-natural-demo",
  "support-ticket-router",
  "user-input-classifier",
])("%s exits with a failure status when the API key is missing", (example) => {
  const result = spawnSync(process.execPath, ["--import", "tsx", `examples/${example}.ts`], {
    cwd: root,
    // Do not pass the test setup's mock key or any local credentials.
    env: process.env.SystemRoot ? { SystemRoot: process.env.SystemRoot } : {},
    encoding: "utf8",
    timeout: 5_000,
  });

  expect(result.error).toBeUndefined();
  expect(result.stderr).toContain("No API key was provided");
  expect(result.status).toBe(1);
});
