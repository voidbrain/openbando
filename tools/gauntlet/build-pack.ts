// Writes evals/gauntlet/openbando-v1.json: what the assistant is asked and the commands it should answer (F-057).
//   npm run check:gauntlet
// Every case carries the app's own prompt, site context and answer schema, so the pack is built, not edited: a change to
// the prompt rebuilds it, and a pack left behind fails CI. Sites are invented.
import { writeFileSync } from 'node:fs';
import { normalizeCommands, runCommands, type AiCommand } from '../../src/app/core/ai-commands';
import { AI_SCHEMA, SYSTEM_PROMPT, buildContext } from '../../src/app/core/ai-prompt';
import { replyLanguage, type Lang } from '../../src/app/core/i18n';
import { addOpening } from '../../src/app/core/openings';
import { cloneSpec, emptySpec, type BuildingSpec, type SiteSpec } from '../../src/app/core/site-spec';

const VERSION = '0.2.0';

type Field = Exclude<keyof AiCommand, 'op'>;

interface Expected {
  command: AiCommand;
  /** Fields the request leaves open: any value, or none, is a right answer. */
  open?: Field[];
  /** Numbers that may lie in a range. */
  within?: Partial<Record<Field, { min?: number; max?: number }>>;
}

interface Case {
  id: string;
  split: 'regression' | 'holdout';
  capability: 'editor-commands' | 'clarification' | 'prompt-example';
  /** Is a second building there? Only when the request is about it: a model may always name the only one. */
  two?: boolean;
  /** The same request in both languages: the commands do not depend on it. */
  ask: Record<Lang, string>;
  /** In any order. None = the model must not touch the site. */
  expected: Expected[];
}

// Requests avoid a value that is also the app's default ("a door in the middle"): leaving it out would build the same
// site, and the grader cannot accept a missing field.
const CASES: Case[] = [
  {
    id: 'door-west-end',
    split: 'regression',
    capability: 'editor-commands',
    ask: {
      en: 'Add a door at the west end of the south wall',
      it: 'Metti una porta sulla parete sud, all’estremità ovest',
    },
    expected: [
      {
        command: { op: 'add_door', side: 'south', position: 0.1 },
        open: ['width', 'height'],
        within: { position: { min: 0, max: 0.25 } },
      },
    ],
  },
  {
    // the prompt's own example: it shows that the pack and the prompt agree, not what a model understands
    id: 'windows-north',
    split: 'regression',
    capability: 'prompt-example',
    ask: { en: 'Two windows on the north wall', it: 'Aggiungi due finestre sul lato nord' },
    expected: [
      {
        command: { op: 'add_window', side: 'north', position: 0.3 },
        open: ['width', 'height', 'sill'],
        within: { position: { min: 0, max: 0.45 } },
      },
      {
        command: { op: 'add_window', side: 'north', position: 0.7 },
        open: ['width', 'height', 'sill'],
        within: { position: { min: 0.55, max: 1 } },
      },
    ],
  },
  {
    id: 'split-four',
    split: 'holdout',
    capability: 'editor-commands',
    ask: { en: 'Divide the inside into four rooms in a row', it: 'Dividi l’interno in quattro stanze in fila' },
    expected: [{ command: { op: 'split_rooms', count: 4 }, open: ['axis', 'doors'] }],
  },
  {
    id: 'one-more-floor',
    split: 'regression',
    capability: 'editor-commands',
    ask: { en: 'Put one more floor on top', it: 'Aggiungi un piano sopra' },
    expected: [{ command: { op: 'add_floor' } }],
  },
  {
    id: 'vaulted-roof',
    split: 'holdout',
    capability: 'editor-commands',
    ask: { en: 'I want a vaulted roof', it: 'Voglio il tetto a volta' },
    expected: [{ command: { op: 'set_roof', roof: 'vault' }, open: ['turn', 'count'] }],
  },
  {
    id: 'raise-the-roof',
    split: 'regression',
    capability: 'editor-commands',
    ask: { en: 'Raise the roof: the walls should be 7 metres high', it: 'Alza il tetto: pareti alte 7 metri' },
    expected: [{ command: { op: 'set_wall_height', value: 7 } }],
  },
  {
    id: 'silo-to-the-east',
    split: 'regression',
    capability: 'editor-commands',
    ask: {
      en: 'Put a silo 30 metres to the east and 10 to the north',
      it: 'Metti un silo 30 metri a est e 10 a nord',
    },
    expected: [
      {
        command: { op: 'add_structure', structure: 'silo', east: 30, north: 10 },
        open: ['height', 'size', 'degrees', 'name', 'level'],
      },
    ],
  },
  {
    id: 'other-building-upper-floor',
    split: 'holdout',
    capability: 'editor-commands',
    two: true,
    ask: { en: 'Close the windows on the upper floor of B2', it: 'Chiudi le finestre del piano di sopra di B2' },
    expected: [{ command: { op: 'set_openings', building: 'B2', state: 'closed', what: 'window', level: 2 } }],
  },
  {
    id: 'unclear',
    split: 'holdout',
    capability: 'clarification',
    ask: { en: 'Make it better', it: 'Miglioralo' },
    expected: [],
  },
  {
    id: 'impossible',
    split: 'regression',
    capability: 'clarification',
    ask: { en: 'Plant three trees next to it', it: 'Pianta tre alberi lì accanto' },
    expected: [],
  },
];

/** An invented yard: B1, with one floor, is selected. B2, if there, has two: a window on each, a door on the upper. */
const site = (two = false): SiteSpec => {
  const s = emptySpec({ lat: 45, lon: 12 }, 'Test yard');
  s.buildings = [building('B1', 0, 1)];
  if (two) {
    s.buildings.push(building('B2', 60, 2));
    for (const level of [0, 1]) addOpening(s.buildings[1]!, level, { x: 0, z: -6 }, 'window', 1);
    addOpening(s.buildings[1]!, 1, { x: 8, z: -6 }, 'door', 1); // so that "windows" cannot be left out
  }
  return s;
};

const building = (name: string, x: number, floors: number): BuildingSpec => ({
  id: name,
  name,
  pos: { x, z: 0 },
  rotDeg: 0,
  length: 30,
  width: 12,
  levels: Array.from({ length: floors }, (_, i) => ({
    baseY: i * 4,
    height: 4,
    sides: { n: true, s: true, e: true, w: true },
    doors: {},
    partitions: [],
    roof: 'gable' as const,
    roofRise: 2,
  })),
});

/** The site after a command, without the ids the app makes up; null when the app reports an error. */
const built = (command: AiCommand, two?: boolean): string | null => {
  const spec = cloneSpec(site(two));
  if (runCommands(spec, normalizeCommands([command]).cmds, 'B1').errors.length) return null;
  return JSON.stringify(spec, (key, value: unknown) => (key === 'id' || key === 'createdAt' ? undefined : value));
};

const FIELDS = AI_SCHEMA.properties.commands.items.properties;

/** Values to try a field with: every choice of a list, else a few of its type. */
const samples = (field: Field): unknown[] => {
  const f = FIELDS[field] as { type: string; enum?: readonly string[] };
  if (f.enum) return [...f.enum];
  if (field === 'building') return ['B1', 'B2'];
  return f.type === 'boolean' ? [true, false] : f.type === 'string' ? ['Depot 7'] : [0, 1, 2, 5];
};

/** Fields that changed nothing with any of the samples: a model may add them. */
const idle = (command: AiCommand, two?: boolean): Field[] => {
  const want = built(command, two);
  if (!want) throw new Error(`the app refuses ${JSON.stringify(command)}`);
  // the grader cannot accept a missing field, so an answer that leaves one out must build something else
  for (const f of (Object.keys(command) as (Field | 'op')[]).filter((k) => k !== 'op'))
    if (built({ ...command, [f]: undefined }, two) === want)
      throw new Error(`${JSON.stringify(command)} builds the same without ${f}`);
  return (Object.keys(FIELDS) as (Field | 'op')[]).filter(
    (f): f is Field =>
      f !== 'op' &&
      !(f in command) &&
      samples(f).every((v) => built({ ...command, [f]: v } as AiCommand, two) === want),
  );
};

/** The same commands, whatever the order of their fields. */
const text = (commands: AiCommand[]) => JSON.stringify(commands.map((c) => Object.entries(c).sort()));

const messages = (c: Case, lang: Lang) => [
  { role: 'system', content: `${SYSTEM_PROMPT}${replyLanguage(lang)}\n\n${buildContext(site(c.two), 'B1')}` },
  { role: 'user', content: c.ask[lang] },
];

const entry = (c: Case, lang: Lang, kind = '') => ({
  id: `${c.id}${kind}-${lang}-${c.split}`,
  layer: 'model',
  split: c.split,
  capabilities: [c.capability, 'structured-output', ...(lang === 'it' ? ['italian'] : [])],
  critical: c.capability !== 'prompt-example',
  expensive: false,
  messages: messages(c, lang),
  area: 'tools',
  requirements: ['local-model-runtime'],
});

const commandsCase = (c: Case, lang: Lang) => {
  const commands = c.expected.map((e) => e.command);
  // an expected command the app itself would drop or change could never be right
  const { cmds, errors } = normalizeCommands(commands);
  if (errors.length || text(cmds) !== text(commands))
    throw new Error(`${c.id}: the app reads the expected commands as ${JSON.stringify(cmds)} ${errors.join(', ')}`);
  const at = (i: number | '*', field: string) => `commands.${i}.${field}`;
  const free = c.expected.map((e) => [...idle(e.command, c.two), ...(e.open ?? [])]);
  // one path for a field that is free in every command: the grader takes at most 64 paths
  const everywhere = (free[0] ?? []).filter((f) => free.every((l) => l.includes(f)));
  return {
    ...entry(c, lang),
    expected: {
      kind: 'json-match',
      value: {
        expected: { reply: '', commands },
        ignore: [
          'reply',
          ...everywhere.map((f) => at('*', f)),
          ...free.flatMap((l, i) => l.filter((f) => !everywhere.includes(f)).map((f) => at(i, f))),
        ],
        numbers: Object.fromEntries(
          c.expected.flatMap((e, i) => Object.entries(e.within ?? {}).map(([f, range]) => [at(i, f), range])),
        ),
        unordered: ['commands'],
      },
    },
    responseFormat: AI_SCHEMA,
  };
};

/**
 * That the model asks something needs a case of its own: json-match cannot grade the reply, and the grader that can
 * does not take a list of commands. So the whole answer is read as text: a question mark, and no command in it.
 */
const questionCase = (c: Case, lang: Lang) => ({
  ...entry(c, lang, '-asks'),
  expected: { kind: 'rubric', value: { question: true, forbidden: ['op'] } },
});

const cases = CASES.flatMap((c) =>
  (Object.keys(c.ask) as Lang[]).flatMap((lang) => [
    commandsCase(c, lang),
    ...(c.capability === 'clarification' ? [questionCase(c, lang)] : []),
  ]),
);
writeFileSync(
  'evals/gauntlet/openbando-v1.json',
  JSON.stringify({ schemaVersion: 1, id: 'openbando', version: VERSION, cases }, null, 2) + '\n',
);
console.log(`evals/gauntlet/openbando-v1.json: ${cases.length} cases`);
