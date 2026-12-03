import { spawnSync } from "node:child_process";

export function packageManagerVersion(packageManager) {
  const { stdout, status } = spawnSync(`${packageManager} --version`, {
    shell: true,
    encoding: "utf8",
  });

  if (status !== 0) {
    throw new Error(`Não encontrei o ${packageManager} neste terminal.`);
  }

  return stdout.trim();
}
