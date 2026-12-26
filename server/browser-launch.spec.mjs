import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { test } from "node:test";
import { onEarlyExit, stopBrowser } from "./browser-launch.mjs";

const node = (code) =>
  spawn(process.execPath, ["-e", code], { stdio: "ignore" });

test("stopping a browser that crashed with a signal does not hang", async () => {
  const browser = node("process.kill(process.pid,'SIGKILL')");
  await once(browser, "exit");
  assert.equal(browser.exitCode, null);
  await stopBrowser(browser);
  assert.equal(browser.signalCode, "SIGKILL");
});

test("stopping a running browser waits for its exit", async () => {
  const browser = node("setInterval(()=>{},1000)");
  await stopBrowser(browser);
  assert.equal(browser.signalCode, "SIGTERM");
  await stopBrowser(undefined);
});

test("a browser that dies on its own is reported with the reason", async () => {
  const outcome = await new Promise((resolve) =>
    onEarlyExit(node("process.kill(process.pid,'SIGKILL')"), resolve),
  );
  assert.equal(outcome.ok, false);
  assert.match(outcome.error, /exited before reporting a result \(SIGKILL\)/);
});
