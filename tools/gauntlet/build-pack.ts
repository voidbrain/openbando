// Writes evals/gauntlet/openbando-v1.json: what the assistant is asked and the commands it should answer (F-057).
//   npm run check:gauntlet
// Every case carries the app's own prompt, site context and answer schema, so the pack is built, not edited: a change to
// the prompt rebuilds it, and a pack left behind fails CI. Sites are invented.
import { writeFileSync } from 'node:fs';
import { normalizeCommands, type AiCommand } from '../../src/app/core/ai-commands';
import { AI_SCHEMA, SYSTEM_PROMPT, buildContext } from '../../src/app/core/ai-prompt';
import { replyLanguage, type Lang } from '../../src/app/core/i18n';
import { emptySpec, type SiteSpec } from '../../src/app/core/site-spec';

const VERSION = '0.1.0';
/** How far a position along a wall (0 to 1) may be from the expected one. */
const POSITION_TOLERANCE = 0.1;

interface Case {
  id: string;
  split: 'regression' | 'holdout';
  capability: string;
  /** The same request in both languages: the commands do not depend on it. */
  ask: Record<Lang, string>;
  commands: AiCommand[];
}

const CASES: Case[] = [
  {
    id: 'door-south',
    split: 'regression',
    capability: 'editor-commands',
    ask: {
      en: 'Add a door in the middle of the south wall',
      it: 'Metti una porta al centro della parete sud',
    },
    commands: [{ op: 'add_door', side: 'south', position: 0.5 }],
  },
  {
    id: 'unclear-request',
    split: 'holdout',
    capability: 'clarification',
    ask: { en: 'Make it better', it: 'Miglioralo' },
    commands: [],
  },
];

const site = (): SiteSpec => {
  const s = emptySpec({ lat: 45, lon: 12 }, 'Test yard');
  s.buildings = [
    {
      id: 'w',
      name: 'Warehouse',
      pos: { x: 0, z: 0 },
      rotDeg: 0,
      length: 30,
      width: 12,
      levels: [
        {
          baseY: 0,
          height: 4,
          sides: { n: true, s: true, e: true, w: true },
          doors: {},
          partitions: [],
          roof: 'gable',
          roofRise: 2,
        },
      ],
    },
  ];
  return s;
};

const entry = (c: Case, lang: Lang) => {
  // an expected command the app itself would drop or change could never be right
  const { cmds, errors } = normalizeCommands(c.commands);
  if (errors.length || JSON.stringify(cmds) !== JSON.stringify(c.commands))
    throw new Error(`${c.id}: the app reads the expected commands as ${JSON.stringify(cmds)} ${errors.join(', ')}`);
  return {
    id: `${c.id}-${lang}-${c.split}`,
    layer: 'model',
    split: c.split,
    capabilities: [c.capability, 'structured-output', ...(lang === 'it' ? ['italian'] : [])],
    critical: true,
    expensive: false,
    messages: [
      { role: 'system', content: `${SYSTEM_PROMPT}${replyLanguage(lang)}\n\n${buildContext(site(), 'w')}` },
      { role: 'user', content: c.ask[lang] },
    ],
    expected: {
      kind: 'json-match',
      value: {
        expected: { reply: '', commands: c.commands },
        // the reply is free text; the site has one building, selected, with one floor: naming either changes nothing
        ignore: ['reply', 'commands.*.building', 'commands.*.level'],
        numbers: { 'commands.*.position': { tolerance: POSITION_TOLERANCE } },
      },
    },
    area: 'tools',
    requirements: ['local-model-runtime'],
    responseFormat: AI_SCHEMA,
  };
};

const cases = CASES.flatMap((c) => (Object.keys(c.ask) as Lang[]).map((lang) => entry(c, lang)));
writeFileSync(
  'evals/gauntlet/openbando-v1.json',
  JSON.stringify({ schemaVersion: 1, id: 'openbando', version: VERSION, cases }, null, 2) + '\n',
);
console.log(`evals/gauntlet/openbando-v1.json: ${cases.length} cases`);
