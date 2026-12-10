import type { HealthState, SignalSeverity } from './data/types';

export const healthStatusLine: Record<HealthState, string> = {
  healthy: 'Stan pojazdu wygląda dobrze',
  attention: 'Warto zająć się kilkoma rzeczami',
  urgent: 'Wymaga szybkiej uwagi',
};

export const healthBadge: Record<HealthState, string> = {
  healthy: 'OK',
  attention: 'Uwaga',
  urgent: 'Pilne',
};

export const severityLabel: Record<SignalSeverity, string> = {
  ok: 'OK',
  soon: 'Wkrótce',
  urgent: 'Pilne',
};

export const ui = {
  brand: 'Autofixer',
  healthCaption: 'Ocena stanu',
  nextAction: 'Następne działanie',
  signals: 'Sygnały',
  done: 'załatwione',
  showInsight: 'Pokaż insight',
  insightSpend: 'Wydatki serwisowe (PLN)',
  mileage: (km: number) => km.toLocaleString('pl-PL') + ' km',
};
