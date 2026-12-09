import type { AppData, HealthState, Insight, Signal } from './types';

export function getHealthState(
  healthScore: number,
  signals: Signal[],
  acknowledgedIds: ReadonlySet<string> = new Set(),
): HealthState {
  const open = signals.filter((s) => !acknowledgedIds.has(s.id));
  if (healthScore < 50 || open.some((s) => s.severity === 'urgent')) {
    return 'urgent';
  }
  if (healthScore < 80 || open.some((s) => s.severity === 'soon')) {
    return 'attention';
  }
  return 'healthy';
}

export function pickRandomInsight(
  insights: Insight[],
  excludeId?: string,
): Insight | undefined {
  const pool = insights.filter((i) => i.id !== excludeId);
  const list = pool.length > 0 ? pool : insights;
  if (list.length === 0) return undefined;
  return list[Math.floor(Math.random() * list.length)];
}

export function vehicleLabel(data: AppData): string {
  const { make, model, plate } = data.vehicle;
  return `${make} ${model} Â· ${plate}`;
}