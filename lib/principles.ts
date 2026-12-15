// How we work, shared between the homepage (short form) and /approach (long
// form) so the two never drift. Keep it plain: say what we do, skip slogans.

export type Principle = {
  code: string;
  title: string;
  short: string;
  long: string[];
};

export const PRINCIPLES: Principle[] = [
  {
    code: 'run',
    title: 'We run what we build.',
    short:
      'BetterCram is our own product and we operate it every day. That is where most of our opinions about shortcuts come from.',
    long: [
      'A lot of studios hand a project off at launch and move on. We also run our own product, so we deal with the slow query, the confusing error message, and the data model that made sense in month one long after launch. That experience shapes the advice we give clients.',
      'In practice it means we spend time on the parts that only matter later: error states, monitoring, a data model that holds up in its second year, and handing over something your team can actually maintain.',
    ],
  },
  {
    code: 'bar',
    title: 'We agree on the bar up front.',
    short:
      'Page speed, search visibility, accessibility, and ease of use get written down at the start, so they do not quietly slip when a deadline gets close.',
    long: [
      'Most projects start with good intentions about quality and lose them under schedule pressure. We try to make that harder by writing the targets down early: how fast pages should load, which accessibility standard we are meeting, what we will measure after launch.',
      'If something has to give to hit a date, we talk about it openly and decide together, instead of letting it slide without anyone noticing.',
    ],
  },
  {
    code: 'both',
    title: 'Design and reliability get equal attention.',
    short:
      'A good-looking product that falls over is not finished. Neither is a stable one that people find hard to use. We work on both from the first week.',
    long: [
      'The same small team handles the interface and the infrastructure, so trade-offs between the two get made by people who understand both sides.',
      'That usually means fewer surprises late in a project: designs are checked against what is practical to build, and technical decisions are checked against what people will actually see.',
    ],
  },
  {
    code: 'honest',
    title: 'We will tell you when something is a bad idea.',
    short:
      'If a shortcut is going to cost you more later, we say so before we start, even when it is not what you were hoping to hear.',
    long: [
      'Cheap-now, expensive-later decisions are easy to agree to and hard to undo. When we see one, we explain the trade-off and what it is likely to cost down the road.',
      'Sometimes the shortcut is still the right call, and that is fine. We just want it to be a decision you made with the full picture, not one you discover a year later.',
    ],
  },
];
