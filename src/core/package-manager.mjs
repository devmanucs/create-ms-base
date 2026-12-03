const ADD_FLAGS = {
  pnpm: { exact: "--save-exact", dev: "--save-dev" },
  bun: { exact: "--exact", dev: "--dev" },
  yarn: { exact: "--exact", dev: "--dev" },
};

// `yarn check` é um comando interno do Yarn 1 e não roda o script; `yarn run` serve às duas versões.
export const RUN_COMMANDS = {
  pnpm: "pnpm",
  bun: "bun run",
  yarn: "yarn run",
};

const NETWORK_TIMEOUT_MS = String(10 * 60 * 1000);

// Pacotes grandes (o @hugeicons/core-free-icons tem 80 MB) estouram os tempos padrão em rede lenta.
export const NETWORK_ENV = {
  npm_config_network_timeout: NETWORK_TIMEOUT_MS,
  npm_config_fetch_timeout: NETWORK_TIMEOUT_MS,
  YARN_HTTP_TIMEOUT: NETWORK_TIMEOUT_MS,
};

// O shadcn só olha o user agent quando a pasta ainda não tem lockfile.
export function userAgentFor(packageManager, version) {
  return `${packageManager}/${version} npm/? node/${process.version}`;
}

export function addArgs(packageManager, packages, { dev = false } = {}) {
  const flags = ADD_FLAGS[packageManager];

  return ["add", flags.exact, ...(dev ? [flags.dev] : []), ...packages];
}
