const FLAGS = { "--dry-run": "dryRun", "--force": "force", "--help": "help" };

export function parseArgs(argv) {
  const flags = { dryRun: false, force: false, help: false };
  const presets = {};

  for (const arg of argv) {
    if (arg in FLAGS) {
      flags[FLAGS[arg]] = true;
      continue;
    }

    const match = arg.match(/^--([a-z]+)=(.*)$/i);

    if (!match) {
      throw new Error(`Argumento desconhecido: ${arg}`);
    }

    presets[match[1]] = match[2];
  }

  return { flags, presets };
}
