const USER_AGENTS = {
  pnpm: "pnpm/10.0.0",
  bun: "bun/1.3.0",
  yarn: "yarn/4.0.0",
};

const ADD_FLAGS = {
  pnpm: { exact: "--save-exact", dev: "--save-dev" },
  bun: { exact: "--exact", dev: "--dev" },
  yarn: { exact: "--exact", dev: "--dev" },
};

export const RUN_COMMANDS = {
  pnpm: "pnpm",
  bun: "bun run",
  yarn: "yarn",
};

// O shadcn só olha o user agent quando a pasta ainda não tem lockfile.
export function userAgentFor(packageManager) {
  return `${USER_AGENTS[packageManager]} npm/? node/${process.version}`;
}

export function addArgs(packageManager, packages, { dev = false } = {}) {
  const flags = ADD_FLAGS[packageManager];

  return ["add", flags.exact, ...(dev ? [flags.dev] : []), ...packages];
}
