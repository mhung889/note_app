import React from 'react';
import StreakV1 from './v1/StreakV1';
import StreakV2 from './v2/StreakV2';
import StreakV3 from './v3/StreakV3';

interface StreakContentProps {
  target: number;
  completedCount: number;
  variant: string;
}

export default function StreakContent({ target, completedCount, variant }: StreakContentProps) {
  switch (variant) {
    case 'streak_v2':
      return <StreakV2 target={target} completedCount={completedCount} />;
    case 'streak_v3':
      return <StreakV3 target={target} completedCount={completedCount} />;
    default:
      return <StreakV1 target={target} completedCount={completedCount} />;
  }
}
