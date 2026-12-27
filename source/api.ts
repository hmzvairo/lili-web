// Static-site data layer for the GitHub Pages copy of Lili.
//
// The Space version talks to server actions; this copy has no server,
// so the exact same rules run in the browser and everything (coins,
// unlocked species, sessions, settings, tags, Time Guard plan) is kept
// in this browser's localStorage. No account, no network calls, no
// analytics. Rules mirror the app: coins max(1, round(minutes * 2)) on
// completion, strict-mode grace fixed at 10 seconds, durations
// 10..240 minutes plus 15/20-second previews.

export type ApiRequest<T, K extends keyof T> = T[K] extends (
  args: infer A,
) => unknown
  ? A
  : never;
export type ApiResponse<T, K extends keyof T> = T[K] extends (
  ...args: never[]
) => Promise<infer R>
  ? R
  : never;

const FREE_SPECIES = ["fruit", "sunflower", "rose", "cactus", "bluepeony"];
const SPECIES: Array<{ id: string; name: string; price: number }> = [
  { id: "fruit", name: "شجرة مثمرة", price: 0 },
  { id: "sunflower", name: "عباد الشمس", price: 0 },
  { id: "rose", name: "وردة جولييت Juliet Rose", price: 0 },
  { id: "cactus", name: "صبار", price: 0 },
  { id: "bluepeony", name: "بيوني أزرق", price: 0 },
  { id: "mushroom", name: "ماشروم", price: 30 },
  { id: "watermelon", name: "بطيخ", price: 40 },
  { id: "bamboo", name: "بامبو", price: 50 },
  { id: "tulip", name: "توليب", price: 60 },
  { id: "lavender", name: "لافندر", price: 75 },
  { id: "magnolia", name: "شجرة الماغنوليا", price: 80 },
  { id: "narcissus", name: "نرجس", price: 90 },
  { id: "poinciana", name: "شجرة اللهب الملكية", price: 100 },
  { id: "carnation", name: "قرنفل", price: 110 },
  { id: "maple", name: "القيقب الياباني", price: 120 },
  { id: "chrys", name: "زهرة الأقحوان المقوس", price: 130 },
  { id: "birch", name: "بتولا خريفية", price: 140 },
  { id: "lotus", name: "لوتس", price: 160 },
  { id: "goldenshower", name: "شجرة المطر الذهبي", price: 180 },
  { id: "ginkgo", name: "جنكو", price: 190 },
  { id: "summertree", name: "شجرة صيفية عريضة", price: 200 },
  { id: "silkfloss", name: "شجرة الحرير الوردي", price: 220 },
  { id: "candy", name: "شجرة حلوى", price: 230 },
  { id: "bottlebrush", name: "شجرة فرشاة الزجاجة", price: 250 },
  { id: "wisteria", name: "ويستريا", price: 270 },
  { id: "sakura", name: "ساكورا", price: 300 },
  { id: "jacaranda", name: "جاكرندا", price: 320 },
  { id: "acacia", name: "أكاسيا المظلة", price: 350 },
  { id: "willow", name: "صفصاف", price: 370 },
  { id: "begonia", name: "البيغونيا المرقطة", price: 430 },
  { id: "wisteriafall", name: "ويستيريا الستارة", price: 460 },
  { id: "khatmiya", name: "خطمية شجرية", price: 500 },
  { id: "rafflesia", name: "رافليسيا", price: 580 },
  { id: "cloudtree", name: "شجرة الغيوم", price: 640 },
  { id: "dragonblood", name: "شجرة دم التنين", price: 650 },
  { id: "orchid", name: "سيدة الأوركيد الراقصة", price: 670 },
  { id: "cattree", name: "شجرة القطط", price: 720 },
  { id: "lantern", name: "زهرة الفانوس", price: 770 },
  { id: "snowbell", name: "الجرس الياباني", price: 800 },
  { id: "flame", name: "زهرة اللهب", price: 880 },
  { id: "snow", name: "شجيرة الثلج", price: 1000 },
  { id: "cypress", name: "شجرة السرو الأصلع", price: 1150 },
  { id: "baobab", name: "باوباب", price: 1350 },
  { id: "earthday", name: "شجرة يوم الأرض", price: 1600 },
  { id: "aurora", name: "شجرة الشفق القطبي", price: 1800 },
  { id: "pearl", name: "لؤلؤة المياه", price: 1900 },
  { id: "ice", name: "زهرة بلورة الجليد", price: 2250 },
  { id: "eternalsun", name: "شجرة الشمس الأبدية", price: 2500 },
  { id: "winterstar", name: "ضوء النجم الشتوي", price: 2650 },
  { id: "star", name: "شجرة الهلال", price: 3100 },
  { id: "twilight", name: "حارس الشفق", price: 3600 },
  { id: "spirit", name: "روح الغابة", price: 4200 },
  { id: "darkness", name: "شجرة الظلام", price: 4900 },
  { id: "sacred", name: "شجرة الضوء المقدس", price: 5700 },
];
const speciesById = (id: string) => SPECIES.find((s) => s.id === id);
const GRACE_SECONDS = 10;

interface Settings {
  strictDefault: boolean;
  ambient: "none" | "rain" | "forest";
  volume: number;
  notify: boolean;
  wakeLock: boolean;
  haptics: boolean;
}
interface Session {
  id: number;
  species: string;
  tag: string;
  title: string;
  minutes: number;
  status: "completed" | "withered";
  strict: boolean;
  coinsEarned: number;
  startedAt: number;
  endedAt: number;
  seed: number;
}
interface Active {
  species: string;
  tag: string;
  title: string;
  minutes: number;
  strict: boolean;
  startedAt: number;
  endsAt: number;
  graceUntil: number | null;
  pausedAt: number | null;
  seed: number;
}
interface Settled {
  status: "completed" | "withered";
  species: string;
  tag: string;
  title: string;
  minutes: number;
  actualSeconds: number;
  coinsEarned: number;
  seed: number;
}
interface Stored {
  coins: number;
  unlocked: string[];
  selectedSpecies: string;
  settings: Settings;
  customTags: string[];
  tagColors: Record<string, string>;
  guardPlan: Array<{ app: string; limitMinutes: number }>;
  active: Active | null;
  sessions: Session[];
  nextId: number;
}

const KEY = "lili_state_v1";
const defaults = (): Stored => ({
  coins: 0,
  unlocked: [...FREE_SPECIES],
  selectedSpecies: "fruit",
  settings: {
    strictDefault: false,
    ambient: "none",
    volume: 0.5,
    notify: true,
    wakeLock: false,
    haptics: true,
  },
  customTags: [],
  tagColors: {},
  guardPlan: [],
  active: null,
  sessions: [],
  nextId: 1,
});

function load(): Stored {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return defaults();
    const parsed = JSON.parse(raw) as Partial<Stored>;
    const base = defaults();
    return {
      ...base,
      ...parsed,
      settings: { ...base.settings, ...(parsed.settings ?? {}) },
      unlocked: (() => {
        const kept = (parsed.unlocked ?? []).filter((id) =>
          SPECIES.some((s) => s.id === id),
        );
        return kept.length > 0 ? kept : base.unlocked;
      })(),
      selectedSpecies:
        parsed.selectedSpecies &&
        SPECIES.some((s) => s.id === parsed.selectedSpecies)
          ? parsed.selectedSpecies
          : base.selectedSpecies,
    };
  } catch {
    return defaults();
  }
}
function save(state: Stored) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage full/blocked: the session still works for this visit.
  }
}

/** Settles the active session if it finished or its strict grace
 *  expired. Coins are awarded exactly once: the active session is
 *  cleared in the same write. */
function settle(state: Stored): Settled | null {
  const active = state.active;
  if (!active || active.pausedAt !== null) return null;
  const now = Date.now();
  const graceExpired =
    active.strict &&
    active.graceUntil !== null &&
    active.graceUntil < Math.min(now, active.endsAt);
  const finished = now >= active.endsAt;
  if (!graceExpired && !finished) return null;
  state.active = null;
  if (graceExpired) {
    const endedAt = active.graceUntil ?? now;
    state.sessions.unshift({
      id: state.nextId++,
      species: active.species,
      tag: active.tag,
      title: active.title,
      minutes: active.minutes,
      status: "withered",
      strict: active.strict,
      coinsEarned: 0,
      startedAt: active.startedAt,
      endedAt,
      seed: active.seed,
    });
    return {
      status: "withered",
      species: active.species,
      tag: active.tag,
      title: active.title,
      minutes: active.minutes,
      actualSeconds: Math.max(
        0,
        Math.round((endedAt - active.startedAt) / 1000),
      ),
      coinsEarned: 0,
      seed: active.seed,
    };
  }
  const coins = Math.max(1, Math.round(active.minutes * 2));
  state.coins += coins;
  state.sessions.unshift({
    id: state.nextId++,
    species: active.species,
    tag: active.tag,
    title: active.title,
    minutes: active.minutes,
    status: "completed",
    strict: active.strict,
    coinsEarned: coins,
    startedAt: active.startedAt,
    endedAt: active.endsAt,
    seed: active.seed,
  });
  return {
    status: "completed",
    species: active.species,
    tag: active.tag,
    title: active.title,
    minutes: active.minutes,
    actualSeconds: Math.round((active.endsAt - active.startedAt) / 1000),
    coinsEarned: coins,
    seed: active.seed,
  };
}

function toOut(state: Stored, settled: Settled | null) {
  return {
    coins: state.coins,
    unlocked: state.unlocked,
    selectedSpecies: state.selectedSpecies,
    settings: state.settings,
    customTags: state.customTags,
    tagColors: state.tagColors,
    timeGuard: {
      // No screen-time snapshot on the public site: the browser cannot
      // read phone usage, and no personal usage data ships with it.
      snapshot: {
        dateLabel: "",
        totalMinutes: 0,
        deltaPercent: 0,
        interruptedMinutes: 0,
        hourly: Array.from({ length: 24 }, () => 0),
        topApps: [] as Array<{ name: string; minutes: number }>,
      },
      plan: state.guardPlan,
    },
    active: state.active,
    sessions: [...state.sessions]
      .sort((a, b) => b.endedAt - a.endedAt)
      .slice(0, 600),
    serverNow: Date.now(),
    settled,
  };
}

type Out = ReturnType<typeof toOut>;

function run(mutate: (state: Stored) => Settled | null): Promise<Out> {
  const state = load();
  const settled = mutate(state);
  save(state);
  return Promise.resolve(toOut(state, settled));
}

export const api = {
  getState: (_args: Record<string, never>): Promise<Out> =>
    run((state) => settle(state)),

  plant: (args: {
    species: string;
    tag: string;
    title: string;
    minutes: number;
    strict: boolean;
  }): Promise<Out> =>
    run((state) => {
      settle(state);
      if (
        !speciesById(args.species) ||
        !state.unlocked.includes(args.species)
      ) {
        throw new Error("هذه الشجرة غير مفتوحة بعد");
      }
      if (state.active) throw new Error("عندك شجرة بتكبر دلوقتي");
      const now = Date.now();
      state.active = {
        species: args.species,
        tag: args.tag,
        title: args.title,
        minutes: args.minutes,
        strict: args.strict,
        startedAt: now,
        endsAt: now + Math.max(10000, Math.round(args.minutes * 60000)),
        graceUntil: null,
        pausedAt: null,
        seed: Math.floor(Math.random() * 1_000_000_000),
      };
      return null;
    }),

  giveUp: (_args: Record<string, never>): Promise<Out> =>
    run((state) => {
      const settled = settle(state);
      if (settled) return settled;
      const a = state.active;
      if (!a) return null;
      const now = Date.now();
      state.active = null;
      state.sessions.unshift({
        id: state.nextId++,
        species: a.species,
        tag: a.tag,
        title: a.title,
        minutes: a.minutes,
        status: "withered",
        strict: a.strict,
        coinsEarned: 0,
        startedAt: a.startedAt,
        endedAt: now,
        seed: a.seed,
      });
      return {
        status: "withered" as const,
        species: a.species,
        tag: a.tag,
        title: a.title,
        minutes: a.minutes,
        actualSeconds: Math.max(
          0,
          Math.round(
            (Math.min(a.pausedAt ?? now, a.endsAt) - a.startedAt) / 1000,
          ),
        ),
        coinsEarned: 0,
        seed: a.seed,
      };
    }),

  adjustTime: (args: { elapsedSeconds: number }): Promise<Out> =>
    run((state) => {
      const settledFirst = settle(state);
      if (settledFirst) return settledFirst;
      const a = state.active;
      if (!a) return null;
      const durationMs = a.endsAt - a.startedAt;
      const elapsedMs = Math.max(
        0,
        Math.min(durationMs, Math.round(args.elapsedSeconds * 1000)),
      );
      const ref = a.pausedAt ?? Date.now();
      const completing = elapsedMs >= durationMs;
      a.startedAt = ref - elapsedMs;
      a.endsAt = ref - elapsedMs + durationMs;
      if (completing) a.pausedAt = null;
      return settle(state);
    }),

  pauseSession: (_args: Record<string, never>): Promise<Out> =>
    run((state) => {
      const settled = settle(state);
      if (settled) return settled;
      const a = state.active;
      if (a && a.pausedAt === null) {
        a.pausedAt = Date.now();
        a.graceUntil = null;
      }
      return null;
    }),

  resumeSession: (_args: Record<string, never>): Promise<Out> =>
    run((state) => {
      const a = state.active;
      if (a && a.pausedAt !== null) {
        const shift = Date.now() - a.pausedAt;
        a.startedAt += shift;
        a.endsAt += shift;
        a.pausedAt = null;
      }
      return null;
    }),

  markAway: (_args: Record<string, never>): Promise<Out> =>
    run((state) => {
      const a = state.active;
      if (a && a.strict && a.graceUntil === null && a.pausedAt === null) {
        a.graceUntil = Date.now() + GRACE_SECONDS * 1000;
      }
      return null;
    }),

  markBack: (_args: Record<string, never>): Promise<Out> =>
    run((state) => {
      const settled = settle(state);
      if (settled) return settled;
      if (state.active) state.active.graceUntil = null;
      return null;
    }),

  buySpecies: (args: { species: string }): Promise<Out> =>
    run((state) => {
      const info = speciesById(args.species);
      if (!info) throw new Error("شجرة غير معروفة");
      if (state.unlocked.includes(args.species)) {
        throw new Error("الشجرة دي مفتوحة عندك أصلًا");
      }
      if (state.coins < info.price) {
        throw new Error(
          `عملاتك مش كفاية لفتح الشجرة دي: محتاج ${info.price} عملة ومعاك ${state.coins}`,
        );
      }
      state.coins -= info.price;
      state.unlocked = [...state.unlocked, args.species];
      state.selectedSpecies = args.species;
      return null;
    }),

  selectSpecies: (args: { species: string }): Promise<Out> =>
    run((state) => {
      if (!state.unlocked.includes(args.species)) {
        throw new Error("هذه الشجرة غير مفتوحة بعد");
      }
      state.selectedSpecies = args.species;
      return null;
    }),

  updateSettings: (args: Partial<Settings>): Promise<Out> =>
    run((state) => {
      state.settings = { ...state.settings, ...args };
      return null;
    }),

  addTag: (args: { tag: string; color?: string }): Promise<Out> =>
    run((state) => {
      if (args.color) state.tagColors[args.tag] = args.color;
      if (!state.customTags.includes(args.tag)) {
        state.customTags = [...state.customTags, args.tag].slice(0, 12);
      }
      return null;
    }),

  deleteTag: (args: { tag: string }): Promise<Out> =>
    run((state) => {
      state.customTags = state.customTags.filter((t) => t !== args.tag);
      delete state.tagColors[args.tag];
      return null;
    }),

  saveGuardPlan: (args: {
    apps: Array<{ app: string; limitMinutes: number }>;
  }): Promise<Out> =>
    run((state) => {
      const seen = new Set<string>();
      state.guardPlan = args.apps.filter((a) => {
        const key = a.app.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
      return null;
    }),

  deleteGuardPlan: (_args: Record<string, never>): Promise<Out> =>
    run((state) => {
      state.guardPlan = [];
      return null;
    }),

  ownerPanel: async (args: {
    password: string;
    op:
      | "unlockAll"
      | "addCoins"
      | "zeroCoins"
      | "completeSession"
      | "cancelSession"
      | "resetAll";
  }): Promise<Out> => {
    const buf = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(args.password),
    );
    const hex = [...new Uint8Array(buf)]
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    if (
      hex !== "71d01338c1e76f30fb175301cf172188f46d0be03ec8e5a53cc2c8c71d911a6d"
    ) {
      throw new Error("كلمة السر غلط");
    }
    return run((state) => {
      if (args.op === "unlockAll") {
        state.unlocked = SPECIES.map((s) => s.id);
      } else if (args.op === "addCoins") {
        state.coins += 1000;
      } else if (args.op === "zeroCoins") {
        state.coins = 0;
      } else if (args.op === "completeSession") {
        if (state.active) {
          state.active.pausedAt = null;
          state.active.graceUntil = null;
          state.active.endsAt = Date.now();
        }
      } else if (args.op === "cancelSession") {
        state.active = null;
      } else if (args.op === "resetAll") {
        Object.assign(state, defaults());
      }
      return settle(state);
    });
  },
};
