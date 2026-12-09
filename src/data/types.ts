export type SignalSeverity = 'ok' | 'soon' | 'urgent';

export type Vehicle = {
  id: string;
  make: string;
  model: string;
  year: number;
  plate: string;
  mileageKm: number;
};

export type UpcomingAction = {
  id: string;
  title: string;
  dueLabel: string;
  kind: 'inspection' | 'oil' | 'tires' | 'other';
};

export type Signal = {
  id: string;
  title: string;
  detail: string;
  severity: SignalSeverity;
};

export type SpendPoint = {
  month: string;
  label: string;
  amountPln: number;
};

export type Insight = {
  id: string;
  title: string;
  body: string;
  imageKey: string;
};

export type AppData = {
  vehicle: Vehicle;
  healthScore: number;
  upcoming: UpcomingAction;
  signals: Signal[];
  spendSeries: SpendPoint[];
  insights: Insight[];
};

export type HealthState = 'healthy' | 'attention' | 'urgent';