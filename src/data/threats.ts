import type { GameState, QuarterThreat } from '../types/game';

/**
 * Telegraphed quarter crisis definitions across all 18 quarters (2022 Q4 .. 2027 Q1).
 * Players see the check and penalty before choosing cards or spending evenings.
 */
export function threatForQuarter(s: GameState, exp: number): QuarterThreat {
  const qi = s.qi;
  const whiteCollarActive = s.classId === 'white_collar' && !s.flags.includes('laid_off');

  if (qi === 0) {
    return {
      id: 'first_wave',
      title: 'First Wave Shock',
      telegraph: 'Stay calm while everyone panics about the new chatbot.',
      checkLabel: 'Sanity ≥ 56',
      kind: 'sanity',
      target: 56,
      reward: { cash: 220, hype: 3 },
      penalty: { cash: -280, sanity: -10 },
      rewardText: '+$220, +3 Hype',
      penaltyText: '-$280, -10 Sanity',
    };
  }
  if (qi === 1) {
    const need = Math.round(exp * 0.85);
    return {
      id: 'winter_rent',
      title: 'Winter Rent Spike',
      telegraph: 'Landlords discovered inflation spreadsheets.',
      checkLabel: `Cash ≥ $${need.toLocaleString()}`,
      kind: 'cash',
      target: need,
      reward: { cash: 250, sanity: 4 },
      penalty: { cash: -320, sanity: -10 },
      rewardText: '+$250, +4 Sanity',
      penaltyText: '-$320, -10 Sanity',
    };
  }
  if (qi === 2) {
    return {
      id: 'auth_audit',
      title: 'Authenticity Audit',
      telegraph: 'People are squinting at your emails and posts.',
      checkLabel: 'Auth ≥ 44',
      kind: 'authenticity',
      target: 44,
      reward: { cash: 240, hype: 5 },
      penalty: { authenticity: -8, hype: -6 },
      rewardText: '+$240, +5 Hype',
      penaltyText: '-8 Auth, -6 Hype',
    };
  }
  if (qi === 3) {
    return {
      id: 'prompt_check',
      title: 'Prompt Fluency Check',
      telegraph: 'Learn the tools—or prove you are unmistakably human.',
      checkLabel: 'AI Skill ≥ 26 or Auth ≥ 72',
      kind: 'aiSkill',
      target: 26,
      altKind: 'authenticity',
      altTarget: 72,
      reward: { cash: 300, aiSkill: 5 },
      penalty: { cash: -340, sanity: -9 },
      radarPenalty: 14,
      rewardText: '+$300, +5 AI Skill',
      penaltyText: '-$340, -9 Sanity',
    };
  }
  if (qi === 4) {
    return {
      id: 'layoff_wave',
      title: 'Q1 Restructure Wave',
      telegraph: 'Every budget is under review. Keep cash or nerves steady.',
      checkLabel: 'Sanity ≥ 48',
      kind: 'sanity',
      target: 48,
      reward: { cash: 320, hype: 4 },
      penalty: { cash: -380, sanity: -11 },
      radarPenalty: 16,
      rewardText: '+$320, +4 Hype',
      penaltyText: '-$380, -11 Sanity',
    };
  }
  if (qi === 5) {
    return {
      id: 'deepfake_panic',
      title: 'Deepfake Panic',
      telegraph: 'Nobody trusts screenshots, voice notes, or selfies.',
      checkLabel: 'Auth ≥ 40',
      kind: 'authenticity',
      target: 40,
      reward: { cash: 340, sanity: 5 },
      penalty: { authenticity: -10, sanity: -8 },
      rewardText: '+$340, +5 Sanity',
      penaltyText: '-10 Auth, -8 Sanity',
    };
  }
  if (qi === 6 && whiteCollarActive) {
    return {
      id: 'hr_audit_1',
      title: 'Mid-Year HR Sync',
      telegraph: 'Keep your Optimization Radar out of the red zone.',
      checkLabel: 'Radar ≤ 62',
      kind: 'radar',
      target: 62,
      reward: { cash: 400, sanity: 6 },
      penalty: { cash: -420, sanity: -12 },
      radarPenalty: 16,
      rewardText: '+$400, +6 Sanity',
      penaltyText: '-$420, -12 Sanity',
    };
  }
  if (qi === 6) {
    const need = Math.round(exp * 0.9);
    return {
      id: 'summer_surcharge',
      title: 'Platform Fee Hike',
      telegraph: 'Every app doubled its pricing while calling it "Pro".',
      checkLabel: `Cash ≥ $${need.toLocaleString()}`,
      kind: 'cash',
      target: need,
      reward: { cash: 360, aiSkill: 4 },
      penalty: { cash: -420, sanity: -10 },
      rewardText: '+$360, +4 AI Skill',
      penaltyText: '-$420, -10 Sanity',
    };
  }
  if (qi === 7) {
    return {
      id: 'slop_crash',
      title: 'Slop Saturation Crash',
      telegraph: 'Low-effort content floods every timeline.',
      checkLabel: 'AI Skill ≥ 34 or Auth ≥ 68',
      kind: 'aiSkill',
      target: 34,
      altKind: 'authenticity',
      altTarget: 68,
      reward: { cash: 400, hype: 6 },
      penalty: { cash: -440, authenticity: -10 },
      rewardText: '+$400, +6 Hype',
      penaltyText: '-$440, -10 Auth',
    };
  }
  if (qi === 8) {
    const need = Math.round(exp * 0.95);
    return {
      id: 'tax_audit',
      title: 'January Audit Notice',
      telegraph: 'Keep cash ready for surprise adjustments.',
      checkLabel: `Cash ≥ $${need.toLocaleString()}`,
      kind: 'cash',
      target: need,
      reward: { cash: 420, sanity: 5 },
      penalty: { cash: -500, sanity: -10 },
      rewardText: '+$420, +5 Sanity',
      penaltyText: '-$500, -10 Sanity',
    };
  }
  if (qi === 9) {
    return {
      id: 'algo_purge',
      title: 'Algorithm Purge',
      telegraph: 'Reach collapses overnight unless people trust your voice.',
      checkLabel: 'Auth ≥ 38',
      kind: 'authenticity',
      target: 38,
      reward: { cash: 450, hype: 7 },
      penalty: { authenticity: -9, hype: -10, sanity: -6 },
      rewardText: '+$450, +7 Hype',
      penaltyText: '-9 Auth, -10 Hype, -6 Sanity',
    };
  }
  if (qi === 10) {
    return {
      id: 'compute_crunch',
      title: 'Compute Crunch',
      telegraph: 'Token costs spike. Outsmart it or outlast it.',
      checkLabel: 'AI Skill ≥ 40 or Sanity ≥ 60',
      kind: 'aiSkill',
      target: 40,
      altKind: 'sanity',
      altTarget: 60,
      reward: { cash: 480, aiSkill: 5 },
      penalty: { cash: -520, sanity: -11 },
      rewardText: '+$480, +5 AI Skill',
      penaltyText: '-$520, -11 Sanity',
    };
  }
  if (qi === 11) {
    return {
      id: 'burnout_epidemic',
      title: 'Burnout Season',
      telegraph: 'Notifications never sleep. Protect your head.',
      checkLabel: 'Sanity ≥ 44',
      kind: 'sanity',
      target: 44,
      reward: { cash: 480, authenticity: 5 },
      penalty: { cash: -480, sanity: -13 },
      rewardText: '+$480, +5 Auth',
      penaltyText: '-$480, -13 Sanity',
    };
  }
  if (qi === 12 && whiteCollarActive) {
    return {
      id: 'hr_audit_2',
      title: 'Automation Review',
      telegraph: 'Your seat is directly compared against a $200 agent.',
      checkLabel: 'Radar ≤ 58',
      kind: 'radar',
      target: 58,
      reward: { cash: 550, sanity: 7 },
      penalty: { cash: -580, sanity: -14 },
      radarPenalty: 18,
      rewardText: '+$550, +7 Sanity',
      penaltyText: '-$580, -14 Sanity',
    };
  }
  if (qi === 12) {
    const need = Math.round(exp);
    return {
      id: 'rent_reset',
      title: 'Annual Lease Shock',
      telegraph: 'Your buffer matters more than your hype right now.',
      checkLabel: `Cash ≥ $${need.toLocaleString()}`,
      kind: 'cash',
      target: need,
      reward: { cash: 520, sanity: 5 },
      penalty: { cash: -580, sanity: -12 },
      rewardText: '+$520, +5 Sanity',
      penaltyText: '-$580, -12 Sanity',
    };
  }
  if (qi === 13) {
    return {
      id: 'ad_pocalypse',
      title: 'Ad-Pocalypse',
      telegraph: 'Every free service jams sponsors into your thoughts.',
      checkLabel: 'Sanity ≥ 42',
      kind: 'sanity',
      target: 42,
      reward: { cash: 560, hype: 6 },
      penalty: { cash: -560, sanity: -13 },
      rewardText: '+$560, +6 Hype',
      penaltyText: '-$560, -13 Sanity',
    };
  }
  if (qi === 14) {
    return {
      id: 'agent_takeover',
      title: 'Agent Takeover',
      telegraph: 'Prove you steer the swarm—or are unmistakably real.',
      checkLabel: 'AI Skill ≥ 46 or Auth ≥ 65',
      kind: 'aiSkill',
      target: 46,
      altKind: 'authenticity',
      altTarget: 65,
      reward: { cash: 620, sanity: 6 },
      penalty: { cash: -640, sanity: -12 },
      radarPenalty: 16,
      rewardText: '+$620, +6 Sanity',
      penaltyText: '-$640, -12 Sanity',
    };
  }
  if (qi === 15) {
    return {
      id: 'identity_purge',
      title: 'Verification Purge',
      telegraph: 'Unverified voices get muted without appeal.',
      checkLabel: 'Auth ≥ 36',
      kind: 'authenticity',
      target: 36,
      reward: { cash: 600, hype: 8 },
      penalty: { authenticity: -10, cash: -460, sanity: -8 },
      rewardText: '+$600, +8 Hype',
      penaltyText: '-$460, -10 Auth, -8 Sanity',
    };
  }
  if (qi === 16) {
    const need = Math.round(exp * 1.05);
    return {
      id: 'final_surcharge',
      title: 'Closing Crunch',
      telegraph: 'The finish line is one quarter away. Do not run dry.',
      checkLabel: `Cash ≥ $${need.toLocaleString()}`,
      kind: 'cash',
      target: need,
      reward: { cash: 680, sanity: 8 },
      penalty: { cash: -700, sanity: -14 },
      rewardText: '+$680, +8 Sanity',
      penaltyText: '-$700, -14 Sanity',
    };
  }
  return {
    id: 'final_reckoning',
    title: 'Final Reckoning',
    telegraph: 'Keep your mind intact to reach the rooftop alive.',
    checkLabel: 'Sanity ≥ 40',
    kind: 'sanity',
    target: 40,
    reward: { cash: 800, authenticity: 8, sanity: 8 },
    penalty: { cash: -650, sanity: -14, authenticity: -10 },
    rewardText: '+$800, +8 Sanity, +8 Auth',
    penaltyText: '-$650, -14 Sanity, -10 Auth',
  };
}

export function isThreatPassing(s: GameState, t: QuarterThreat, worth: number): boolean {
  const main =
    t.kind === 'radar'
      ? s.radar <= t.target
      : t.kind === 'worth'
        ? worth >= t.target
        : s.stats[t.kind] >= t.target;
  if (main) return true;
  if (t.altKind && t.altTarget !== undefined) {
    return s.stats[t.altKind] >= t.altTarget;
  }
  return false;
}
