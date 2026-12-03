import { spawn } from "node:child_process";

const OPENERS = {
  win32: (url) => ["cmd", ["/c", "start", '""', url]],
  darwin: (url) => ["open", [url]],
};

export function openUrl(url) {
  const [command, args] = (OPENERS[process.platform] ?? ((target) => ["xdg-open", [target]]))(url);

  spawn(command, args, { detached: true, stdio: "ignore" }).unref();
}
