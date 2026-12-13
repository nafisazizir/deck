import * as React from "react"
import {
  IconArrowUp,
  IconBook,
  IconCalendar,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconDots,
  IconHelp,
  IconHistory,
  IconHome,
  IconLayoutSidebar,
  IconMessageCircle,
  IconMessages,
  IconMicrophone,
  IconPhone,
  IconPlayerPauseFilled,
  IconPlayerStopFilled,
  IconPlus,
  IconSearch,
  IconSparkles,
  IconTrophy,
} from "@tabler/icons-react"

import { cn } from "@/lib/utils"
import {
  Dark,
  ElevenSlide,
  Orb,
  TwoTone,
  type OrbTone,
} from "@/components/decks/elevenlabs/parts"

// Mati Staniszewski, ElevenLabs Summit NYC keynote. Light, warm slides on a
// white stage: two-tone titles top-left, colour only from fields and orbs.

export function Welcome() {
  return (
    <ElevenSlide field="blush">
      <div className="absolute start-[370px] top-[210px] flex flex-col text-white">
        <p className="text-heading-32">Welcome to</p>
        <h1 className="mt-4 text-heading-72">ElevenLabs</h1>
        <div className="mt-4 flex items-start gap-6">
          <span className="text-heading-72">Summit</span>
          <span className="mt-1 rounded-md border-2 border-white px-2 text-label-20">
            NYC
          </span>
        </div>
      </div>
      <span className="absolute start-[370px] top-[658px] text-label-16 text-white">
        11.11
      </span>
    </ElevenSlide>
  )
}

export function Intelligence() {
  return (
    <ElevenSlide field="aurora" streak="atom-band">
      <Dark className="absolute inset-0 flex items-center justify-center">
        <h2 className="text-heading-56 text-purple-1000">Intelligence</h2>
      </Dark>
    </ElevenSlide>
  )
}

export function Question() {
  return (
    <ElevenSlide>
      <h2 className="absolute inset-0 flex flex-col items-center justify-center text-center text-heading-48 text-gray-900">
        <span>
          How should <span className="text-gray-1000">people and AI</span>
        </span>
        <span>work together?</span>
      </h2>
    </ElevenSlide>
  )
}

export function Duplex() {
  return (
    <ElevenSlide>
      <TwoTone
        first="Duplex model"
        second="preview"
        className="absolute start-12 top-12"
      />
      <Orb tone="violet" className="start-[440px] top-[164px] size-[400px]" />
    </ElevenSlide>
  )
}

export function Scribe() {
  return (
    <ElevenSlide field="aurora" streak="detect-navy" flip>
      <Dark className="absolute start-12 top-12">
        <TwoTone
          first="Scribe v3"
          second="Live Medical"
          secondClassName="text-purple-1000"
        />
      </Dark>
      <div className="absolute start-[520px] top-[204px] flex w-[650px] flex-col material-modal px-9 py-8">
        <div className="flex items-center justify-between border-b border-gray-alpha-400 pb-5">
          <span className="flex items-center gap-2.5 text-label-16 text-gray-1000">
            <span className="size-2 rounded-full bg-green-700" />
            Live call
          </span>
          <span className="text-label-16 text-gray-900 tabular-nums">
            00:38
          </span>
        </div>
        <span className="mt-5 text-label-14 text-gray-900">Doctor</span>
        <p className="mt-2 rounded-md bg-gray-alpha-100 px-4 py-3 text-copy-20 text-gray-1000">
          Refill Maria Alvarez’s{" "}
          <mark className="rounded-sm border border-amber-500 bg-amber-200 px-1 text-gray-1000">
            sitagliptin
          </mark>{" "}
          and{" "}
          <mark className="rounded-sm border border-amber-500 bg-amber-200 px-1 text-gray-1000">
            etodolac
          </mark>
          . 90-day supply, one refill.
        </p>
        <span className="mt-6 text-label-14 text-gray-900">Agent</span>
        <p className="mt-2 text-copy-20 text-gray-1000">
          On it. Sitagliptin 100 mg once daily and etodolac 400 mg twice daily
          are queued for your signature. I’ll text Maria once they’re sent.
        </p>
      </div>
    </ElevenSlide>
  )
}

// Line drawings for the base-model panels: a wire sphere, a dot cloud, and
// the two together.
function Sphere({
  r = 56,
  children,
}: {
  r?: number
  children?: React.ReactNode
}) {
  return (
    <svg
      viewBox="-80 -80 160 160"
      aria-hidden
      className="size-[260px] fill-none stroke-gray-1000"
    >
      <circle r={r} strokeWidth="1.25" />
      <ellipse rx={r} ry={r * 0.3} strokeWidth="1.25" />
      <ellipse rx={r * 0.5} ry={r} strokeWidth="1.25" />
      {children}
    </svg>
  )
}

const CLOUD: [number, number][] = [
  [0, -56],
  [-18, -20],
  [0, -12],
  [20, -22],
  [-46, 4],
  [-20, 2],
  [0, 0],
  [22, 2],
  [50, 0],
  [-20, 24],
  [0, 20],
  [22, 26],
  [0, 64],
]

export function BaseModel() {
  const cap = "absolute inset-x-0 bottom-14 text-center text-gray-1000"
  return (
    <ElevenSlide>
      <TwoTone
        first="Your own"
        second="model"
        className="absolute start-12 top-8"
      />
      <div className="absolute inset-x-12 top-[150px] bottom-12 flex gap-4">
        {[
          {
            n: "01",
            art: <Sphere />,
            cap: <p className={cn(cap, "text-heading-24")}>Base model</p>,
          },
          {
            n: "02",
            art: (
              <svg
                viewBox="-80 -80 160 160"
                aria-hidden
                className="size-[260px] fill-gray-1000"
              >
                {CLOUD.map(([x, y]) => (
                  <circle key={`${x}${y}`} cx={x} cy={y} r="3.5" />
                ))}
              </svg>
            ),
            cap: (
              <p className={cn(cap, "text-heading-32")}>
                Your data
                <br />
                and interactions
              </p>
            ),
          },
          {
            n: "03",
            art: (
              <Sphere r={66}>
                <g className="fill-gray-1000 stroke-none">
                  {[
                    [0, -66],
                    [0, 66],
                    [-66, 0],
                    [66, 0],
                    [-30, -22],
                    [0, -18],
                    [30, -22],
                    [-33, 0],
                    [0, 0],
                    [33, 0],
                    [-30, 22],
                    [0, 18],
                    [30, 22],
                  ].map(([x, y]) => (
                    <circle key={`${x}${y}`} cx={x} cy={y} r="4" />
                  ))}
                </g>
              </Sphere>
            ),
            cap: (
              <p className={cn(cap, "text-heading-40")}>
                Your model,
                <br />
                continuously improving
              </p>
            ),
          },
        ].map((p) => (
          <div
            key={p.n}
            className="relative flex flex-1 flex-col items-center rounded-lg bg-gray-alpha-100 pt-8"
          >
            <span className="text-label-16 text-gray-900">{p.n}</span>
            <div className="mt-6">{p.art}</div>
            {p.cap}
          </div>
        ))}
      </div>
    </ElevenSlide>
  )
}

const CHIPS: { label: string; solid?: boolean }[][] = [
  [{ label: "Speech to Text + Text to Speech" }, { label: "Speech to Speech" }],
  [
    { label: "Speech to Speech (Duplex)" },
    { label: "Fine-tuned Speech Models" },
  ],
  [
    { label: "Frontier LLM", solid: true },
    { label: "Open-source LLM", solid: true },
    { label: "Fine-tuned LLM", solid: true },
  ],
]

export function Adapt() {
  return (
    <ElevenSlide>
      <TwoTone
        first="Adapt models"
        second="to your interactions"
        className="absolute start-6 top-8"
      />
      <div className="absolute start-8 bottom-7 flex flex-col gap-2.5">
        {CHIPS.map((row, i) => (
          <div key={i} className="flex gap-2.5">
            {row.map((c) => (
              <span
                key={c.label}
                className={cn(
                  "flex h-11 items-center rounded-full border px-6 text-label-20",
                  c.solid
                    ? "border-gray-1000 bg-gray-1000 text-background-100"
                    : "border-gray-1000 text-gray-1000"
                )}
              >
                {c.label}
              </span>
            ))}
          </div>
        ))}
      </div>
    </ElevenSlide>
  )
}

const INTEGRATIONS = [
  ["Twilio", "Five9", "Salesforce", "Zendesk"],
  ["Genesys", "NiCE", "HubSpot", "Zapier"],
  ["Amazon Connect", "Shopify", "Stripe"],
]

export function FifteenM() {
  return (
    <ElevenSlide>
      <div
        className="absolute start-12 top-12 bottom-12 flex w-[480px] flex-col items-center justify-center gap-6 overflow-hidden rounded-xl"
        style={{
          background: [
            "radial-gradient(60% 50% at 80% 60%, color-mix(in oklch, var(--ds-purple-700) 25%, white), transparent 70%)",
            "radial-gradient(70% 60% at 100% 100%, color-mix(in oklch, var(--ds-blue-800) 70%, black), transparent 80%)",
            "linear-gradient(160deg, color-mix(in oklch, var(--ds-purple-700) 55%, white), color-mix(in oklch, var(--ds-blue-700) 60%, var(--ds-purple-800)))",
          ].join(", "),
        }}
      >
        <span className="text-heading-72 text-white">15M</span>
        <p className="text-center text-copy-24 text-white">
          conversations
          <br />
          every week
        </p>
      </div>
      <div className="absolute start-[560px] end-12 top-12 bottom-12 flex flex-col items-center rounded-xl bg-gray-alpha-100 pt-14">
        <h2 className="text-heading-40 text-gray-1000">Native integrations</h2>
        <div className="mt-14 flex gap-16">
          {INTEGRATIONS.map((col, i) => (
            <ul key={i} className="flex flex-col gap-6">
              {col.map((name) => (
                <li
                  key={name}
                  className="flex items-center gap-3 text-label-20 text-gray-1000"
                >
                  <span className="flex size-7 items-center justify-center rounded-full border-2 border-gray-1000 text-label-12">
                    {name[0]}
                  </span>
                  {name}
                </li>
              ))}
              {i === INTEGRATIONS.length - 1 && (
                <li className="text-label-20 text-gray-900">And more</li>
              )}
            </ul>
          ))}
        </div>
      </div>
    </ElevenSlide>
  )
}

const PRODUCTS: [string, string, OrbTone][] = [
  ["Support", "AI", "violet"],
  ["Insights", "AI", "magenta"],
  ["Engage", "AI", "blue"],
  ["Assist", "People and AI", "citrus"],
]

export function Accelerate() {
  return (
    <ElevenSlide>
      <TwoTone
        first="Accelerate your business and your team,"
        second="entirely orchestrated by ElevenAgents"
        className="absolute start-6 top-8"
      />
      <div className="absolute inset-x-6 top-[202px] bottom-7 flex gap-3">
        {PRODUCTS.map(([name, sub, tone], i) => (
          <div
            key={name}
            className="relative flex flex-1 flex-col overflow-hidden rounded-lg bg-gray-alpha-100 px-6 pt-6"
          >
            <span className="text-label-20 text-gray-900">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="mt-4 text-heading-32 text-gray-1000">{name}</span>
            <span className="mt-1 text-label-20 text-gray-900">{sub}</span>
            <Orb
              tone={tone}
              className="start-1/2 -bottom-[124px] size-[248px] -translate-x-1/2"
            />
          </div>
        ))}
      </div>
    </ElevenSlide>
  )
}

export function Support() {
  return (
    <ElevenSlide>
      <div className="absolute inset-y-10 start-4 end-4 flex gap-2.5">
        <div className="relative w-[672px] overflow-hidden rounded-lg bg-gray-alpha-100 px-6 pt-6">
          <span className="text-label-20 text-gray-900">01</span>
          <h2 className="mt-4 text-heading-56 text-gray-1000">
            AI Support
            <br />
            Agent
          </h2>
          <p className="mt-6 w-[340px] text-copy-24 text-gray-900">
            Resolves customer issues and captures demand you can’t serve yet
          </p>
          <Orb
            tone="violet"
            className="start-[64px] -bottom-[300px] size-[530px]"
            blur={24}
          />
        </div>
        {(
          [
            ["Architect", "magenta"],
            ["AI SDR", "blue"],
            ["ElevenAI", "citrus"],
          ] as [string, OrbTone][]
        ).map(([name, tone], i) => (
          <div
            key={name}
            className="relative flex flex-1 flex-col rounded-lg bg-gray-alpha-100 px-5 pt-6"
          >
            <span className="text-label-20 text-gray-900">0{i + 2}</span>
            <span className="mt-4 text-label-20 text-gray-1000">{name}</span>
            <Orb
              tone={tone}
              className="start-1/2 bottom-6 size-[140px] -translate-x-1/2"
              blur={10}
            />
          </div>
        ))}
      </div>
    </ElevenSlide>
  )
}

function FileChip({ kind }: { kind: "PDF" | "DOC" }) {
  return (
    <span
      className={cn(
        "flex h-[52px] w-11 items-center justify-center rounded-sm text-label-12 text-white",
        kind === "PDF" ? "bg-red-800" : "bg-blue-700"
      )}
    >
      {kind}
    </span>
  )
}

export function Architect() {
  return (
    <ElevenSlide field="aurora" streak="architect-wide" flip>
      <Dark className="absolute start-9 top-10 w-[420px]">
        <TwoTone
          first="Architect."
          second="Helping you get more from ElevenAgents."
          secondClassName="text-purple-1000"
        />
      </Dark>
      <div className="absolute start-[507px] top-[270px] flex w-[690px] flex-col material-modal px-6 pt-6 pb-4">
        <div className="flex gap-3">
          <FileChip kind="PDF" />
          <FileChip kind="PDF" />
          <FileChip kind="DOC" />
        </div>
        <p className="mt-5 text-copy-18 text-gray-1000">
          I need an agent that can set appointments… see the docs I’m sharing.
          Oh - and about half of our callers{" "}
          <span className="rounded-sm bg-purple-300">prefer Spanish.</span>
        </p>
        <div className="mt-4 flex items-center">
          <IconPlus className="size-5 text-gray-1000" />
          <span className="ms-auto flex size-10 items-center justify-center rounded-full bg-gray-1000 text-background-100">
            <IconPlayerStopFilled className="size-4" />
          </span>
          <span className="ms-2 flex size-10 items-center justify-center rounded-full bg-gray-1000 text-background-100">
            <IconArrowUp className="size-5" />
          </span>
        </div>
      </div>
    </ElevenSlide>
  )
}

const NAV: [React.ComponentType<{ className?: string }>, string][] = [
  [IconHome, "Home"],
  [IconMessages, "Conversations"],
  [IconMicrophone, "Dictations"],
  [IconBook, "Dictionary"],
  [IconTrophy, "Leaderboard"],
]

const NOTES: [string, string[], boolean?][] = [
  [
    "Recent performance",
    [
      "10.3x growth in agent usage over the past eight weeks",
      "91% resolution rate, despite the significant increase in volume",
    ],
  ],
  [
    "Key observations",
    [
      "Human handoffs have increased alongside usage",
      "Refund disputes above $500 account for a significant portion of these handoffs",
      "Escalations are driven by Harp Semiconductors’ existing approval policy, rather than agent performance",
    ],
    true,
  ],
  [
    "Points to discuss",
    [
      "Review how the rollout is progressing",
      "Explore opportunities to reduce unnecessary human handoffs",
    ],
  ],
]

const CHAT: [string, string][] = [
  ["You", "Great, thanks!"],
  [
    "Eleven",
    "Of course. I’ll follow along during the call and surface anything relevant.",
  ],
  [
    "You",
    "Actually, can you add these details to my notes? Would love to have them handy when I talk to him.",
  ],
  [
    "Eleven",
    "Done! I’ve added the meeting context, key performance metrics, and suggested discussion points to your notes.",
  ],
]

export function ElevenAI() {
  return (
    <ElevenSlide field="amber" streak="sdr-amber">
      <Dark className="absolute start-9 top-10 w-[360px]">
        <TwoTone
          first="ElevenAI."
          second="Amplify your work."
          className="text-heading-40"
          secondClassName="text-amber-1000"
        />
        <p className="mt-16 w-[330px] text-copy-20 text-gray-1000">
          Meeting notes, with live coaching and hand offs powered by
          ElevenAgents.
        </p>
        <p className="mt-4 w-[330px] text-copy-20 text-gray-1000">
          Context from every interaction compounds into better decisions
        </p>
      </Dark>
      <span className="absolute start-10 top-[436px] flex h-14 items-center gap-4 rounded-full bg-gray-1000 ps-5 pe-8 text-label-20 text-background-100">
        <span className="flex size-8 items-center justify-center rounded-full border-2 border-dashed border-background-100">
          <span className="size-2 rounded-full bg-background-100" />
        </span>
        Listening
      </span>
      <div className="absolute start-[400px] top-[136px] flex h-[546px] w-[845px] flex-col overflow-hidden material-modal">
        <div className="flex h-8 items-center gap-1.5 border-b border-gray-alpha-400 px-3">
          <span className="size-2.5 rounded-full bg-red-700" />
          <span className="size-2.5 rounded-full bg-amber-700" />
          <span className="size-2.5 rounded-full bg-green-700" />
          <IconChevronLeft className="ms-36 size-3.5 text-gray-900" />
          <IconChevronRight className="size-3.5 text-gray-900" />
          <span className="ms-4 flex items-center gap-1.5 text-label-12 text-gray-900">
            <IconSearch className="size-3.5" />
            Search
          </span>
        </div>
        <div className="flex min-h-0 flex-1">
          <div className="flex w-40 flex-col gap-0.5 border-e border-gray-alpha-400 bg-background-200 p-2">
            <IconPlayerPauseFilled className="ms-1 mb-3 size-3.5 text-gray-1000" />
            {NAV.map(([Icon, label]) => (
              <span
                key={label}
                className={cn(
                  "flex items-center gap-2 rounded-sm px-2 py-1 text-label-12 text-gray-1000",
                  label === "Conversations" && "bg-gray-alpha-200"
                )}
              >
                <Icon className="size-3.5 text-gray-900" />
                {label}
              </span>
            ))}
            <span className="mt-auto flex items-center gap-2 px-2 text-label-12 text-gray-900">
              <IconHelp className="size-3.5" />
              Help
            </span>
            <span className="mt-2 flex items-center gap-2 px-2 text-label-12 text-gray-1000">
              <span className="size-3.5 rounded-full bg-gray-500" />
              Luka
            </span>
          </div>
          <div className="flex min-w-0 flex-1 flex-col px-6">
            <div className="flex h-8 items-center gap-1.5 text-label-12 text-gray-1000">
              <IconLayoutSidebar className="-ms-3 me-3 size-3.5 text-gray-900" />
              Conversations
              <IconChevronRight className="size-3 text-gray-900" />
              Luka / Jackson (Harp Semiconductors)
              <IconDots className="ms-auto size-3.5 text-gray-900" />
            </div>
            <h3 className="mt-4 text-heading-16 text-gray-1000">
              Luka / Jackson (Harp Semiconductors)
            </h3>
            <div className="mt-3 flex items-center gap-4 text-label-12 text-gray-900">
              <span className="flex items-center gap-1">
                <IconCalendar className="size-3.5" />
                Nov 11, 2026 · 11:15am
              </span>
              <span>2 participants</span>
              <span className="flex items-center gap-1">
                <IconSparkles className="size-3.5" />
                Auto
                <IconChevronDown className="size-3" />
              </span>
            </div>
            <span className="mt-3 flex items-center gap-1.5 text-label-12 text-gray-1000">
              <IconPhone className="size-3.5 text-red-900" />
              End
            </span>
            <div className="mt-5 flex gap-5 border-b border-gray-alpha-400 text-label-12">
              <span className="border-b border-gray-1000 pb-2 text-gray-1000">
                My Notes
              </span>
              <span className="text-gray-900">Overview</span>
              <span className="text-gray-900">Transcript</span>
            </div>
            <div className="mt-4 flex flex-col gap-3">
              {NOTES.map(([head, items, ordered]) => {
                const List = ordered ? "ol" : "ul"
                return (
                  <div key={head}>
                    <span className="text-label-12 text-gray-1000">{head}</span>
                    <List
                      className={cn(
                        "ms-5 text-copy-13 text-gray-1000",
                        ordered ? "list-decimal" : "list-disc"
                      )}
                    >
                      {items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </List>
                  </div>
                )
              })}
            </div>
          </div>
          <div className="flex w-64 flex-col gap-3 border-s border-gray-alpha-400 p-3">
            <div className="flex items-center justify-between text-label-12 text-gray-1000">
              Eleven
              <span className="flex gap-1.5 text-gray-900">
                <IconHistory className="size-3.5" />
                <IconDots className="size-3.5" />
              </span>
            </div>
            {CHAT.map(([who, text], i) => (
              <div key={i} className="flex flex-col gap-1">
                <span className="flex items-center gap-1.5 text-label-12 text-gray-900">
                  <IconMessageCircle className="size-3" />
                  {who}
                </span>
                <p
                  className={cn(
                    "text-copy-13 text-gray-1000",
                    who === "Eleven" && "rounded-md bg-gray-alpha-100 p-2"
                  )}
                >
                  {text}
                </p>
              </div>
            ))}
            <div className="mt-auto flex items-center gap-2 border-t border-gray-alpha-400 pt-3 text-label-12 text-gray-900">
              <IconPlus className="size-3.5" />
              Say something, ask, or add context…
              <span className="ms-auto flex size-6 items-center justify-center rounded-full bg-gray-1000 text-background-100">
                <IconArrowUp className="size-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </ElevenSlide>
  )
}

const PARTNERS = [
  "2NV",
  "3pillar",
  "accenture",
  "alest",
  "Altimetrik",
  "ANKERCLOUD",
  "Apiwan",
  "ARTEFACT",
  "Avahi",
  "bandwidth",
  "Barphone",
  "Billennium",
  "bip.",
  "bleett",
  "BOND LABS",
  "CETDIGIT",
  "CI&T",
  "CÍRCULO",
  "coddero",
  "coderland",
  "CONTIAMO",
  "Datial",
  "Deloitte.",
  "devoteam",
  "DICOFRA",
  "DISTRITO",
  "DKM eco",
  "digital",
  "Eclipse AI",
  "ElevenXperience",
  "escola",
  "EUVIC",
  "evolutio",
  "ez",
  "fastcloud",
  "FAYE",
  "FCamara",
  "Fill",
  "FOTC",
  "FUTUREPROOF",
  "ASIAPACIFIC",
  "GAOGAO",
  "GENESYS",
  "GENFACTOR",
  "H&S",
  "grupo gbi",
  "haass",
  "incendo",
  "ingenia",
  "INNOAREA",
  "inter",
  "linezero",
  "MARTIN",
  "Master Concept",
  "MatrixCloud",
  "McKinsey & Co.",
  "MEDASOURCE",
  "METASIX",
  "MUUUH!",
  "nextdoor",
  "NiCE",
  "NTT DATA",
  "oohk",
  "pento",
  "PERFICIENT",
  "ProContacto",
  "qktech",
  "quantiphi",
  "REPLY",
  "ReStructure AI",
  "searce",
  "Shellkode",
  "SILVERSIDE",
  "sinch",
  "slalom",
  "SlipStream I.T.",
  "SPACEMAN",
  "SRL",
  "stratef",
  "Straticom AI",
  "sudolabs",
  "TelOnline",
  "TELUS Digital",
  "Think Forward AI",
  "truffle",
  "S4 Strategy",
  "ttec digital",
  "twilio",
  "Unit8",
  "vega IT",
  "wittel",
  "zeb",
]

export function Partners() {
  return (
    <ElevenSlide>
      <TwoTone
        first="ElevenLabs"
        second="Partner program"
        className="absolute start-9 top-10"
      />
      <div className="absolute start-10 end-8 top-[154px] grid grid-cols-11 gap-1.5">
        {PARTNERS.map((p) => (
          <span
            key={p}
            className="flex h-[53px] items-center justify-center truncate rounded-md bg-gray-alpha-100 px-1 text-label-13 text-gray-1000"
          >
            {p}
          </span>
        ))}
      </div>
    </ElevenSlide>
  )
}
