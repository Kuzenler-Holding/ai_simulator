import { hustleById } from './hustles';
import { MARKET } from './market';
import type { GameState, RouteId } from '../types/game';

/**
 * A life is assembled from what happened in the run: a name, how the money, work, fame, people and AI
 * turned out, and the decisions people still bring up. Every part is picked by its own rules, so two
 * runs of the same broad ending rarely read the same.
 */
export interface Life { name: string; /** One sentence */ why: string; facts: { label: string; text: string }[]; moments: string[]; key: string }

type Pick<T> = [(s: GameState, w: number) => boolean, T][];
const pick = <T,>(list: Pick<T>, s: GameState, w: number): [T, number] => {
  const i = list.findIndex(([test]) => test(s, w));
  return [list[i][1], i];
};
const has = (...f: string[]) => (s: GameState) => f.some((x) => s.flags.includes(x));
const st = (s: GameState) => s.stats;

const MONEY: Pick<string> = [
  [(_, w) => w < 0, 'You owe more than you own. The bank knows your ringtone.'],
  [(_, w) => w < 1500, 'You have rent, more or less, and a very good relationship with noodles.'],
  [(_, w) => w < 6000, 'A small cushion. You sit on it carefully.'],
  [(_, w) => w < 15000, 'Comfortable. You order the starter without looking at the price.'],
  [(_, w) => w < 40000, 'Well off. Relatives have begun to describe their plans to you.'],
  [(_, w) => w < 90000, 'Rich, by the standards of anyone who knew you in 2022.'],
  [() => true, 'So rich that you say "the market has been kind" and mean it.'],
];
const WORK: Pick<string> = [
  [has('ferry'), 'You write the ferry times on a chalkboard by the sea. The ferry depends on it.'],
  [has('fetch_sold'), 'You sold your company to people who switched it off. You still get the newsletter.'],
  [has('fetch_deep'), 'Something you wrote is running in a submarine. That is all you may say.'],
  [has('table_nine'), 'You write other people\'s letters at table nine, by the radiator.'],
  [has('tired_people'), 'You run an evening class about nothing. It is fully booked.'],
  [has('ouroboros'), 'You teach people to teach people to sell courses.'],
  [has('rosas'), 'You keep the books at Rosa\'s. Six tables, no screens.'],
  [(s) => s.classId === 'white_collar' && !s.flags.includes('laid_off'), 'You still have the same job. The office around it has gone.'],
  [has('human_craft_pivot'), 'You make things by hand. They lean to the left and people pay extra for it.'],
  [(s) => s.gpusSold >= 5, 'You deal in graphics cards. You call it "logistics."'],
  [(s) => s.hustles.length > 0, ''],
  [has('laid_off'), 'You were optimized, and then you got busy.'],
  [has('junior_job'), 'You are still a junior. You are now the most senior junior in the country.'],
  [(s) => s.nvdaShares > 0, 'You own shares and check on them. That is the job.'],
  [(s) => s.classId === 'bro', 'You are early to something. You will find out what.'],
  [(s) => s.classId === 'artist', 'You draw. People still ask what you really do.'],
  [(s) => s.classId === 'retiree', 'You are retired. You have never been so busy.'],
  [(s) => s.classId === 'neet', 'You are between things. The things are four years apart.'],
  [() => true, 'Freelance. Nobody has asked for what, and you have not brought it up.'],
];
const FAME: Pick<string> = [
  [(s) => st(s).hype >= 70 && st(s).authenticity >= 55, 'Loved. Strangers say hello and mean it.'],
  [(s) => st(s).hype >= 70, 'Famous, in the way a road accident is famous.'],
  [(s) => st(s).hype >= 40 && st(s).authenticity >= 60, 'Known and trusted, a combination last seen in 2015.'],
  [(s) => st(s).hype >= 40 && st(s).authenticity < 25, 'Known, mostly from screenshots.'],
  [(s) => st(s).hype >= 40, 'Vaguely recognizable. People think you were at their wedding.'],
  [(s) => st(s).authenticity >= 70, 'Unknown, except to about thirty people, who would do anything for you.'],
  [(s) => st(s).authenticity < 25, 'Your name comes with a small warning label.'],
  [() => true, 'Nobody has heard of you. It is remarkably quiet.'],
];
const PEOPLE: Pick<string> = [
  [has('june_letter'), 'June has given you a letter for later. You have not sent it. You will know when.'],
  [has('rosa_partner'), 'Rosa calls every Friday to ask if you are in or out.'],
  [has('bea'), 'Bea on the ground floor lets you in. The door still will not.'],
  [has('colonel'), 'A retired colonel says good morning to you every day.'],
  [has('founder_friend'), 'First Sunday of the month: ramen, with the friend you started everything with.'],
  [has('snake'), 'There is a friend you do not have any more. You know exactly which day it was.'],
  [has('oskar'), 'Oskar still brings soup on Thursdays, with dill.'],
  [has('dad_talk', 'dad_invests'), 'You and Dad talk now. Mostly about tomatoes, or shares. It is the same conversation.'],
  [has('teacher_ally'), 'Your old teacher sends you articles with corrections in red.'],
  [has('mentor', 'priya', 'taught_writing'), 'There are people out there who are good at something because of you.'],
  [has('gil', 'gil_friend'), 'If you ever need a truck, there is Gil.'],
  [has('leonard'), 'Leonard. Eleven dollars. Still friends.'],
  [has('team_defender'), 'Five former colleagues keep a desk free for you, with a plant on it.'],
  [has('voice_bond'), 'Your closest friend has a mute button.'],
  [has('real_cat'), 'There is a cat. She has not read any of this.'],
  [(s) => st(s).authenticity >= 60, 'A few people you can ring without a reason. You checked. It still works.'],
  [() => true, 'Your contacts list is long. You have not tested it lately.'],
];
const AI: Pick<string> = [
  [(s) => s.routePoints.builder + s.routePoints.hustler === 0, 'You never once used it. It has started to ask about you.'],
  [(s) => s.route === 'offline', 'You know what it is, roughly. You think of it as other people\'s weather.'],
  [(s) => s.sub === 200 && st(s).aiSkill >= 60, 'You and it finish each other\'s sentences. It is always first.'],
  [(s) => st(s).aiSkill >= 60, 'You understand it better than almost anyone, which is why you sleep badly.'],
  [has('local_llm_nerd'), 'You keep your own, in a warm room. It has never met the internet.'],
  [(s) => st(s).aiSkill >= 35, 'You use it the way you use a microwave: daily, and without respect.'],
  [has('keep4o'), 'You are still waiting for the old one to come back.'],
  [() => true, 'It went on without you some time in 2025. You wave at it now and then.'],
];

/** Decisions people still bring up, most striking first. */
const MOMENTS: [string, string][] = [
  ['taught_the_model', 'taught the next model to ask how your week was, by accident, on a bench'],
  ['kevin', 'hired an actor called Kevin to be a man who did not exist'],
  ['came_clean', 'stood up in public and told the truth, at considerable cost'],
  ['nine_feet', 'made an eleven-minute film about your bedroom that people still talk about'],
  ['burritino', 'invented a burrito with a face and changed cinema'],
  ['fetch_invoice', 'sent an invoice to a trillion-dollar company, and got paid'],
  ['fetch_hero', 'saved 80 million strangers a bad weekend for three dollars'],
  ['pretzel_wedding', 'rescued a wedding with one bag of pretzels'],
  ['wheels_turn', 'filmed a truck whose wheels really turned'],
  ['bought_deepseek_dip', 'bought Nvidia on the day everybody else was selling'],
  ['spaghetti_prophet', 'saw the spaghetti coming'],
  ['hollywood_over', 'declared Hollywood over, two years and six sequels ago'],
  ['prompt_injection', 'got hired by telling a robot to ignore its instructions'],
  ['ketchup', 'talked five people out of a panic with ketchup on a tray'],
  ['control_group', 'served as half of the last known control group'],
  ['zero_percent', 'were certified zero percent artificial'],
  ['keep_going', 'streamed until sunrise because one stranger asked you to'],
  ['atlas_parent', 'trained the coworker who became your boss'],
  ['atlas_enemy', 'unplugged a colleague'],
  ['dead_internet_farmer', 'invented a grandfather who builds palaces from cabbages'],
  ['gourmet_slop', 'sold slop as a delicacy'],
  ['fake_marcus', 'employed a JPEG'],
  ['ghost_hosts', 'gave a podcast to two people who are not there'],
  ['banana_bandit', 'became wanted for bananas'],
  ['ram_hoarder', 'kept a drawer of memory like a dragon'],
  ['lobster_agent', 'lost an agent to a lobster church'],
  ['soupflix', 'put soup on subscription'],
  ['prompt_guru', 'sold fifty people a PDF about breathing'],
  ['guru_v2', 'sold the same PDF twice'],
  ['scab', 'gave three characters amnesia in one episode'],
  ['picket_friend', 'stood with the writers when it was raining'],
  ['real_thesis', 'wrote a thesis yourself, which is now a rare object'],
  ['thesis_ghost', 'have a degree with a ghost in it'],
  ['cookie_class', 'taught three retirees to use their phones, for cookies'],
  ['songwriter', 'wrote one true line in a fake country song'],
  ['dot', 'got your first reference from a woman called Dot'],
  ['law_firm', 'put a machine in a law firm that never invents cases'],
  ['fetch_forget', 'built a program with tact'],
  ['fetch_lawyers', 'helped several marriages end efficiently'],
  ['hand_sold', 'sold your handwriting to a gas company'],
  ['letter_table', 'were paid in soup, a lamp and a haircut'],
  ['doubled', 'woke up at four every morning to be right in Tokyo'],
  ['linen', 'taught breathing in linen'],
  ['told_you_so', 'called everything, afterward'],
  ['ghibli_profile', 'spent a spring as a watercolor'],
  ['local_llm_nerd', 'heated a room with a language model'],
  ['ai_committee', 'founded a committee to name a committee'],
  ['notemuse', 'made up a product that then came true'],
  ['spreadsheet_guilt', 'made a spreadsheet you still think about'],
  ['fetch_ears', 'posted a side-by-side of two ears and moved the internet for three days'],
  ['letter_shop', 'turned the stairwell into a letter-writing shop'],
  ['nephew', 'taught Rosa\'s nine-year-old nephew fractions instead of taking his stock tip'],
  ['sixth_desk', 'bought a share in a company just to keep a say about the plant'],
  ['fake_cv', 'had five years of experience in something eighteen months old'],
  ['early_copypaster', 'handed in an essay you have still not read'],
];

const NOUN: Record<RouteId | 'none', [string, string, string]> = {
  builder: ['Tinkerer', 'Toolmaker', 'Machine Baron'],
  hustler: ['Hustler', 'Shovel Seller', 'Slop Magnate'],
  trader: ['Gambler', 'Speculator', 'Chart Whisperer'],
  human: ['Letter Writer', 'Craftsperson', 'Living Treasure'],
  offline: ['Bystander', 'Soup Enthusiast', 'Person of Leisure'],
  none: ['Survivor', 'Survivor', 'Survivor'],
};
const ADJ: Pick<string> = [
  [(s) => st(s).sanity < 20, 'Barely Awake'],
  [(s) => s.scandals > 0 && st(s).authenticity < 30, 'Disgraced'],
  [(s) => st(s).hype >= 70 && st(s).authenticity >= 55, 'Beloved'],
  [(s) => st(s).hype >= 70, 'Notorious'],
  [(s) => s.debt > 1500, 'Indebted'],
  [(s) => st(s).authenticity >= 85, 'Incorruptible'],
  [(s) => st(s).sanity >= 80, 'Well-Rested'],
  [(s) => st(s).aiSkill >= 70, 'Terrifyingly Competent'],
  [(s) => s.flags.includes('laid_off'), 'Optimized'],
  [(s) => st(s).authenticity >= 60, 'Honest'],
  [(s) => st(s).authenticity < 30, 'Suspiciously Fluent'],
  [(s) => st(s).sanity < 40, 'Exhausted'],
  [(s) => st(s).hype < 20, 'Unknown'],
  [() => true, 'Moderately Successful'],
];

/** Why this name and not another one */
const BECAUSE: Record<string, string> = {
  'Barely Awake': 'you were running on almost nothing',
  'Disgraced': 'people stopped believing you',
  'Beloved': 'a lot of people watched, and believed you',
  'Notorious': 'a lot of people watched, and did not believe you',
  'Indebted': 'you owed the bank more than you like to say',
  'Incorruptible': 'every word was plainly yours',
  'Well-Rested': 'you slept through most of it',
  'Terrifyingly Competent': 'you understood the machines better than they did',
  'Optimized': 'your job went on without you',
  'Honest': 'people could tell it was you',
  'Suspiciously Fluent': 'hardly anybody believed you wrote it',
  'Exhausted': 'you were tired the whole time',
  'Unknown': 'nobody was watching',
  'Moderately Successful': 'nothing went badly enough to mention',
};
const LATELY: Record<RouteId | 'none', string> = {
  builder: 'you mostly built things', hustler: 'you mostly sold things', trader: 'you mostly placed bets', human: 'you mostly made things by hand', offline: 'you mostly stayed out of it', none: 'you never settled on anything',
};

export function describeLife(s: GameState, netWorth: number): Life {
  const [adj, a] = pick(ADJ, s, netWorth);
  const tier = netWorth < 6000 ? 0 : netWorth < 40000 ? 1 : 2;
  const [money, m] = pick(MONEY, s, netWorth);
  const [workText, w] = pick(WORK, s, netWorth);
  const best = [...s.hustles].sort((x, y) => y.earned - x.earned)[0];
  const work = workText || `Your main income is ${hustleById(best.id, s.classId).name}. You say it quickly at parties.`;
  const [fame, f] = pick(FAME, s, netWorth);
  const [people, p] = pick(PEOPLE, s, netWorth);
  const [ai, i] = pick(AI, s, netWorth);
  const seen = MOMENTS.filter(([flag]) => s.origins[flag]).slice(0, 3);
  return {
    name: `The ${adj} ${NOUN[s.route ?? 'none'][tier]}`,
    why: `Toward the end ${LATELY[s.route ?? 'none']}, and ${BECAUSE[adj]}.`,
    facts: [
      { label: 'Money', text: money }, { label: 'Work', text: work }, { label: 'Fame', text: fame },
      { label: 'People', text: people }, { label: 'AI', text: ai },
    ],
    moments: seen.map(([flag, text]) => `${MARKET[s.origins[flag].qi].year}: you ${text}.`),
    key: [s.endingId, a, s.route, tier, m, w === 10 ? best.id : w, f, p, i, ...seen.map((x) => x[0])].join('|'),
  };
}
