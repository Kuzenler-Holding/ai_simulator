import type { GameEvent, GameState } from '../types/game';
import { eventById } from './events';

export type PlaceId = 'home' | 'office' | 'school' | 'cafe' | 'kitchen' | 'barber';
export type Hour = 'morning' | 'day' | 'evening' | 'night';
export type Pose = 'type' | 'think' | 'low' | 'proud';

/** Only cards whose words say you are somewhere else. Every other card finds you at home. */
const AT: Record<Exclude<PlaceId, 'home'>, string> = {
  office: 'e_raj e_fakecv e_atlas_p e_atlas_e e_defender q17_office',
  school: 'q15_student_teach n_names n_booklist t_first_class q17_student',
  cafe: 'e_spreadsheet rt_1 rt_2p rt_6r p_quiz n_bakery f_reunion q16_student_reunion rh_5 rh_6t',
  kitchen: 'pr_dad_3 pr_dad_kept pr_dad_broken pr_friend_kept n_orangutan cb_bank',
  barber: 'n_frozen p_barber q16_ipo',
};
const PLACE = new Map(Object.entries(AT).flatMap(([p, ids]) => ids.split(' ').map((id) => [id, p as PlaceId] as const)));
export const placeOf = (e: Pick<GameEvent, 'id' | 'tag'>): PlaceId => PLACE.get(e.id) ?? (e.tag === 'Office' ? 'office' : e.tag === 'Campus' ? 'school' : 'home');
export const placeIds = [...PLACE.keys()];

/** Cards that name the time of day. The rest follow the day: first card in the morning, last one at night. */
const WHEN: Record<Hour, string> = {
  morning: 'rb_3 q13_slop_purge q11_4o n_split t_vibe n_condolence m_sanity_high', day: '',
  evening: 'pr_dad_1 pr_dad_3 pr_dad_kept pr_dad_broken pr_friend_kept n_orangutan cb_bank p_cable p_quiz',
  night: 'q1_balenciaga q2_cover q8_streamer q13_ads q14_fruit q17_captcha pr_friend_3 n_sneeze f_fridge m_aiSkill_high rh_7',
};
const CLOCK = new Map((Object.entries(WHEN) as [Hour, string][]).flatMap(([h, ids]) => ids.split(' ').filter(Boolean).map((id) => [id, h] as const)));
const DAY: Hour[] = ['morning', 'day', 'evening', 'night'];

export function sceneOf(s: GameState): { place: PlaceId; hour: Hour; pose: Pose; wet: boolean } {
  const card = s.phase === 'EVENT_DECK' ? eventById(s.deck[s.deckPos]) : null;
  const hour = card ? CLOCK.get(card.id) ?? DAY[Math.round((s.deckPos / Math.max(1, s.deck.length - 1)) * 3)] : s.phase === 'ACTION_MARKET' ? 'evening' : 'night';
  // The last thing you did stays in your shoulders until the next one, within the same quarter
  const d = s.decisions[s.decisions.length - 1], feel = d && d.qi === s.qi ? d.feel ?? 0 : 0;
  const pose = s.stats.sanity < 25 || feel <= -4 ? 'low' : feel >= 5 ? 'proud' : 'type';
  return { place: card ? placeOf(card) : 'home', hour, pose, wet: [0.55, 0.45, 0.15, 0.6][(s.qi + 3) % 4] > ((s.qi * 37 + s.deckPos * 53) % 100) / 100 };
}
