import type { CharacterClassId } from '../types/game';

/**
 * Whose life a shared card fits. Most cards are for everybody. The ones listed here only come to the people named:
 * w white collar, s student, n basement dweller, b crypto bro, a artist, r retiree.
 */
const WHO: Record<string, CharacterClassId> = { w: 'white_collar', s: 'student', n: 'neet', b: 'bro', a: 'artist', r: 'retiree' };
const FITS: Record<string, string> = {
  // Odd jobs with pictures, films and campaigns: for people who take odd jobs
  sn: 'q0_fingers', snba: 'q3_strike q5_wonka q8_cola', snbaw: 'q0_art_dead q0_family_oracle q1_plus q1_pope q2_agentgpt q3_dumber q4_altman q4_devday q5_sora q7_o1 q7_dead_internet q10_veo q11_4o q11_grok q11_figurine q13_4o_valentine q15_80s f_therapy f_neighbor_kid p_date m_aiSkill_low',
  // Careers, feeds and subscriptions
  wsb: 'q1_linkedin_guru q5_pin', wsnb: 'q2_prompt_eng q8_pro200 q9_deepseek q12_word q14_vibe q14_fable q15_escape q15_gpt6 q15_label q16_crash q13_lobster n_bedtime', nbs: 'q13_slop_purge q14_appstore', wsn: 'q6_drivethru', snab: 'q16_human_ad', wnb: 'q12_ram',
  // Only somebody with colleagues has a colleague who writes down everything he knows
  ws: 'p_raj', wsna: 'f_wrong_meeting',
  // Whole storylines: he has his own versions
  wsnba: 'rb_1 rb_3 rb_5 rb_7 rg_1 rg_3 rg_5 rg_7',
};
const BY_CARD = new Map(Object.entries(FITS).flatMap(([who, ids]) => ids.split(' ').map((id) => [id, new Set([...who].map((c) => WHO[c]))] as const)));
export const fits = (id: string, who: CharacterClassId): boolean => BY_CARD.get(id)?.has(who) ?? true;
export const fittedIds = [...BY_CARD.keys()];
