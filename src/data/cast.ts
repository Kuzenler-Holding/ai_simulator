import type { CharacterClassId } from '../types/game';
import { INCOMING } from './screen';

/** The recurring faces on the cards. Portraits live in components/Cast.tsx. */
export const CAST = {
  boss: 'The CEO', trent: 'Trent, 10x', director: 'The director', raj: 'Raj, IT', dad: 'Dad', mom: 'Mom', granny: 'June, 81',
  uncle: 'Your uncle', kid: 'The kid next door', professor: 'The professor', friend: 'Your friend', rosa: 'Rosa', barber: 'Your barber',
  suit: 'A man with papers', stranger: 'Someone online', guru: 'A thought leader', client: 'A client', cat: 'Render', model: 'The model', agent: 'An agent',
} as const;
export type CastId = keyof typeof CAST;

/** Who is on each card. */
const SPEAKERS: Partial<Record<CastId, string>> = {
  boss: 'q0_monday_deck q1_ai_strategy q3_newsletter q4_yearend_layoff q5_devin q7_bluescreen q8_perf q10_memo q11_mit95 q12_amazon q13_16k e_fakecv q6_sparkles',
  trent: 'q14_office_token q1_linkedin_guru q8_pro200 rt_5',
  director: 'q16_office_last q17_office e_defender q13_student_junior',
  raj: 'ro_3 q2_secret_paste e_raj q9_vibe_intern q9_local_deepseek q15_escape q11_db_delete rb_4o',
  dad: 'q0_family_oracle q6_glue q7_dead_internet q14_neet_router q16_neet_xmas e_dad_nvda e_dad_oracle e_cabbage',
  mom: 'q10_please q17_neet q8_streamer q12_sora2 q11_grind e_ninefeet',
  granny: 'ro_4 q15_80s rh_1 rh_2p rh_6t rh_7 f_scamcall q12_aws',
  uncle: 'q2_cover q0_cousin q13_neet_seedance q2_spaghetti f_fridge',
  kid: 'q9_brainrot f_neighbor_kid e_burritino e_injection e_ram',
  professor: 'ro_2p q0_homework q1_teacher_wakes q2_fake_cases q3_accused q4_finals q5_thesis q15_student_teach q17_student e_copypaste e_teacher e_thesis e_real_thesis q10_brain_study q12_portfolio',
  friend: 'ro_1 q4_devday q5_sora q6_graduation q7_discord e_snake e_founder f_reunion q16_student_reunion q16_wedding q11_4o rh_3',
  rosa: 'rt_4r rt_1 rt_2p rt_2t rt_4l rt_6r rt_7 q16_human_ad e_soup',
  barber: 'q9_deepseek q16_ipo q9_ghibli',
  suit: 'ro_2l q5_daphne q8_cola q12_ram q16_crash q4_gpu_hoard rt_3 rg_4m rb_4s rb_6b e_banana e_liar_file q14_student_loan e_wheels e_cameclean q15_label q17_first_chat',
  stranger: 'ro_6b e_mentor e_priya e_keepgoing q0_art_dead q1_balenciaga q1_pope q3_lk99 q12_neet_offer q11_grok rb_1 rb_2o e_colonel q14_fruit q13_slop_purge q15_neet_streamer',
  guru: 'ro_5 ro_6l q2_prompt_eng q8_guru_refund q15_gpt6 rg_1 rg_3 rg_5 rg_7 e_notemuse e_told e_guru2 e_guru3 q11_figurine q12_word e_gourmet rg_6o',
  client: 'q11_dream_ghibli q0_fingers q3_strike q5_wonka q6_drivethru q8_jobless_winter rb_2p rg_2b rg_4p rg_2s rg_6t rh_2t rh_4k rh_5 rh_6r e_scab e_picket e_spreadsheet f_doctor q7_junior_wall rb_6r',
  cat: 'f_cat e_cat_feed f_garden',
  model: 'q7_strawberry q10_syco ro_7 q1_plus q3_dumber q4_altman q6_voice q7_o1 q10_outage q13_ads q13_4o_valentine q14_fable q17_captcha e_voice e_spaghetti rb_3 rh_4s rt_6d f_therapy f_lost_file q6_suno',
  agent: 'q2_agentgpt q9_agents_desk q13_lobster q15_office_boss q10_night_shift q14_vibe q14_appstore q10_veo e_atlas_p e_atlas_e e_lobster rb_5 rb_7 f_wrong_meeting q5_pin',
};
/** Somebody else at the door than the portrait's usual owner */
const NAME_ON_CARD: Record<string, string> = { q0_cousin: 'Your cousin', e_priya: 'Priya', e_mentor: 'Your old student', ro_6b: 'The woman with the badge', pn_setup: 'Your granddaughter', pn_voice: 'Your granddaughter?', pn_bank: 'Bella, your bank', pn_route: 'The new manager', pn_choir: 'The conductor', pn_robot: 'Your robot', pn_letter: 'Emma, 9',
  cb_car: 'The rental man', cb_gym: 'A man in a towel', cb_wallet: 'Your oldest friend', cb_wedding: 'Your cousin', cb_taxman: 'Mrs. Lindqvist, tax office', cb_robot: 'Your robot butler', cb_intern: 'Your biggest fan, 19',
  ar_easel: 'Your landlord', ar_wall: 'The baker', ar_teacher: 'The principal', ar_tattoo: 'A man with a tiger', ar_blue: 'The color shop', ar_model: 'A lab', ar_market: 'A woman at your stall', ar_oldwork: 'Your ex', ar_apprentice: 'Mila, 17',
  pn_pope: 'Your granddaughter', pn_doctor: 'Dr. Osei', pn_love: 'Vanessa, 34, surgeon', pn_cathedral: 'Your granddaughter', pn_shares: 'The savings bank', pn_garden: 'Number 9', pn_game: 'Mia, 8', pn_yearbook: 'Your granddaughter', pn_last: 'A man with a grinder',
  pl_bench: 'The bench', pl_password: 'The computer', pl_hearing: 'Walter', pl_checkout: 'Denise', pl_quizshow: 'The speaker', pl_genes: 'Ramón, 80', pl_walter: 'Walter', pl_reunion: 'Helga, 80', pl_drone: 'A drone', pl_grandkid: 'Your granddaughter', pl_ferry: 'The bus driver', pl_census: 'The town clerk', pl_song: 'The cheese lady', f_update: 'The computer', f_parcel: 'Your neighbor', pl_prize: 'A very happy voice', pl_cards: 'Walter', pl_pills: 'The pill box', pl_lawn: 'Number 9', rb_r2: 'The town hall', rg_r1: 'Your granddaughter', rg_r2: 'The other grandfather', rg_r3: 'The yogurt people', m_authenticity_low_r: 'Your granddaughter', m_aiSkill_low_r: 'The boy from 2B', m_aiSkill_high_r: 'June, 81' };
const BY_EVENT = new Map(Object.entries(SPEAKERS).flatMap(([who, ids]) => ids!.split(' ').map((id) => [id, who as CastId] as const)));
export const speakerOf = (e: { id: string; speaker?: CastId }): CastId => e.speaker ?? BY_EVENT.get(e.id) ?? 'stranger';
export const nameOf = (id: CastId): string => CAST[id];
export const proseName = (id: CastId): string => ({ raj: 'Raj from IT', trent: 'Trent', granny: 'June' } as Partial<Record<CastId, string>>)[id] ?? CAST[id];
export const nameOn = (e: { id: string; speaker?: CastId }): string => NAME_ON_CARD[e.id] ?? CAST[speakerOf(e)];
/** And somebody else's face, too */
const FACE_ON_CARD: Record<string, CharacterClassId | CastId> = { pn_setup: 'student', pn_voice: 'student', pn_pope: 'student', pn_cathedral: 'student', pn_yearbook: 'student', pl_grandkid: 'student', rg_r1: 'student', m_authenticity_low_r: 'student', ar_apprentice: 'student', ar_tattoo: 'trent', ar_blue: 'retiree', pl_genes: 'retiree',
  q7_strawberry: 'model', q10_syco: 'model', q11_4o: 'model', q17_first_chat: 'model', p_summary: 'model', q7_junior_wall: 'agent', q11_db_delete: 'agent', q12_portfolio: 'agent', q14_neet_router: 'agent', q14_student_loan: 'agent', q16_wedding: 'agent', rg_3: 'agent', rg_7: 'agent', rt_7: 'agent', cb_course: 'agent', q4_gpu_hoard: 'stranger', rb_3: 'stranger', e_spaghetti: 'stranger', e_told: 'stranger', ar_lawsuit: 'stranger', q9_local_deepseek: 'suit', q13_slop_purge: 'suit', n_payout: 'suit', rb_2o: 'suit', rb_4o: 'suit', rt_5: 'suit', cb_etf: 'suit', e_ninefeet: 'suit', q8_guru_refund: 'client', q13_student_junior: 'client', e_dad_oracle: 'client', pn_love: 'client', q5_wonka: 'trent', rh_3: 'trent', e_notemuse: 'trent', q6_drivethru: 'rosa', t_plan_b: 'rosa', q6_suno: 'raj', q8_cola: 'uncle', rg_1: 'uncle', rb_6r: 'uncle', p_forklift: 'uncle', q9_brainrot: 'friend', n_cattax: 'friend', e_guru3: 'friend', q12_word: 'professor', e_ram: 'professor', q15_neet_streamer: 'director', rg_6o: 'director', ro_4: 'director', e_real_thesis: 'director', e_burritino: 'director', e_gourmet: 'director', rg_2s: 'mom', rg_6t: 'mom', e_guru2: 'mom', rg_4p: 'retiree', e_colonel: 'retiree', p_signature: 'retiree', q11_dream_ghibli: 'white_collar', t_banana_kevin: 'white_collar', rg_5: 'bro', e_cat_feed: 'boss', e_scab: 'artist', ro_6b: 'artist', e_priya: 'student', e_mentor: 'student', pn_game: 'kid' };
/** Nobody meets themselves at the door */
const DOUBLE: Record<CharacterClassId, CastId | CharacterClassId> = { student: 'artist', artist: 'student', retiree: 'suit', white_collar: 'trent', neet: 'trent', bro: 'uncle' };
export const portraitOn = (e: { id: string; speaker?: CastId }, me?: CharacterClassId | null): CastId | CharacterClassId => { const face = FACE_ON_CARD[e.id] ?? speakerOf(e); return face === me ? DOUBLE[me] : face; };
/** The name you see, on a screen or at the door */
export const senderOn = (e: { id: string; speaker?: CastId }): string => INCOMING[e.id]?.from ?? nameOn(e);
/** People you keep meeting. The other portraits stand for a kind of person */
export const SAME_PERSON = new Set<CastId>(['boss', 'trent', 'director', 'raj', 'dad', 'mom', 'granny', 'uncle', 'kid', 'professor', 'friend', 'rosa', 'barber']);
/** The portrait stands in for somebody else, so its history with you does not count */
export const isGuest = (e: { id: string; speaker?: CastId }): boolean => {
  const from = INCOMING[e.id]?.from;
  return e.id in NAME_ON_CARD || (!!from && from !== CAST[speakerOf(e)] && (e.id in FACE_ON_CARD || SAME_PERSON.has(speakerOf(e))));
};
export const spokenIds = [...BY_EVENT.keys()];
