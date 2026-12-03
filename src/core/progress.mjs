export function formatDuration(ms) {
  const totalSeconds = Math.round(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return minutes > 0 ? `${minutes}m ${String(seconds).padStart(2, "0")}s` : `${seconds}s`;
}

// Soma as estimativas das etapas que faltam, descontando o que a etapa atual já consumiu.
export function remainingMs(steps, currentIndex, currentElapsedMs) {
  const ahead = steps.slice(currentIndex).reduce((sum, step) => sum + step.estimate * 1000, 0);

  return Math.max(0, ahead - currentElapsedMs);
}

export function formatRemaining(ms) {
  if (ms < 60_000) return "menos de 1 min";

  return `~${Math.ceil(ms / 60_000)} min`;
}
