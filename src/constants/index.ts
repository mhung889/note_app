export enum STATUS {
  NOT_STARTED = 'not_started',
  PROGRESS = 'progress',
  COMPLETED = 'completed',
}

export type VariantType = 'streak_v1' | 'streak_v2';

export interface OrderStreak {
  message: string;
  endTime: string;
  target: number;
  currentCount: number;
  status: STATUS;
  variant: VariantType;
}
