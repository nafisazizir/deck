import * as React from "react"
import {
  IconBellOff,
  IconBrandGithub,
  IconBrandX,
  IconBox,
  IconFileText,
  IconRun,
  IconWebhook,
  IconMessageCircle,
  IconMicrophone,
  IconPlug,
  IconSignature,
  IconTerminal2,
  IconEye,
  IconPhone,
  IconRepeat,
  IconDeviceDesktop,
  IconGitPullRequest,
  IconMail,
  IconPhoto,
  IconSearch,
  IconTool,
  IconWorld,
} from "@tabler/icons-react"

import { Baked } from "@/components/decks/baked"
import { Streak, type StreakLook } from "@/components/decks/elevenlabs/streak"
import { RECREATIONS } from "@/components/labs/streaks/recreations"
import { cn } from "@/lib/utils"
import { ADAM_LOOP, AdamLine } from "@/components/decks/raising-adam/adam"
import {
  Centered,
  Frame,
  Node,
  Panel,
  Title,
} from "@/components/decks/raising-adam/parts"
import {
  AdamDebrief,
  AdamFix,
  AdamPartyCall,
  AdamShirtCall,
} from "@/components/decks/raising-adam/phone/figures"
import { Dock } from "@/components/decks/raising-adam/dock"
import { Logo, type LogoName } from "@/components/decks/raising-adam/logos"

// Nafis Riza, "Raising Adam, my personal agent", BrisJS, December 2026.

// The blog header's Adam comes down from past the top, looking at the title
// centred under him. His body spans x 64–365 of his 384 frame, so he shifts
// left 8% of the width to read as centred. He is baked as a video of the
// whole slide behind the title, so the cover runs no SVG masks.
export function Cover() {
  return (
    <div className="relative isolate flex size-full flex-col items-center overflow-hidden bg-background-100 p-10 text-center">
      <h1 className="mt-14 text-heading-72">
        <span className="block text-gray-1000">Raising Adam</span>
        <span className="block text-gray-900">my personal agent</span>
      </h1>
      <p className="mt-6 text-label-20 text-gray-900">Nafis Riza</p>
      {/* Flipped, Adam rises from below and looks up at the title. His
          asterisk eyes are symmetric, so they survive the flip. */}
      <Baked
        id="raising-adam/cover-adam"
        loop={ADAM_LOOP}
        themed
        className="absolute inset-0 -z-10"
      >
        <AdamLine className="absolute inset-x-0 -bottom-16 w-full -translate-x-[8%] -scale-y-100 text-gray-1000" />
      </Baked>
    </div>
  )
}

// Grok Bot's colour slides: one hue at step 700 under washes of its
// neighbours, with white type. The field reads the dark ramp in both
// themes, where the hues are softer, while the phone's panel follows the
// theme, floating on it like Grok's app window. The panel is opaque
// gray-100, the grey the phone videos were baked on.
type Tone = "purple" | "blue" | "teal"

const TONES: Record<Tone, string> = {
  purple:
    "radial-gradient(70% 90% at 15% 10%, var(--ds-purple-800), transparent 70%), radial-gradient(60% 80% at 60% 100%, var(--ds-pink-700), transparent 70%), var(--ds-purple-700)",
  blue: "radial-gradient(70% 90% at 10% 0%, var(--ds-blue-800), transparent 70%), radial-gradient(60% 80% at 65% 100%, var(--ds-purple-700), transparent 70%), var(--ds-blue-700)",
  teal: "radial-gradient(70% 90% at 15% 10%, var(--ds-teal-800), transparent 70%), radial-gradient(60% 80% at 60% 100%, var(--ds-blue-700), transparent 70%), var(--ds-teal-700)",
}

function Field({ tone }: { tone: Tone }) {
  return (
    <div
      aria-hidden
      className="dark absolute inset-0 -z-10"
      style={{ background: TONES[tone] }}
    />
  )
}

// A two-tone title on the left and the blog's real iPhone on the right,
// running off the bottom of a grey panel, on a colour field. The phone
// plays when the slide is shown large and holds its last frame in
// thumbnails.
function PhoneSlide({
  first,
  second,
  sub,
  tone,
  children,
}: {
  first: React.ReactNode
  second?: React.ReactNode
  sub?: React.ReactNode
  tone: Tone
  children: React.ReactNode
}) {
  return (
    <Frame className="isolate flex-row gap-12">
      <Field tone={tone} />
      <div className="flex flex-1 flex-col">
        <h2 className="text-heading-48">
          <span className="block text-white">{first}</span>
          <span className="block text-white/70">{second}</span>
        </h2>
        {sub && <p className="mt-auto text-copy-24 text-white/70">{sub}</p>}
      </div>
      <Panel className="w-[34rem] shrink-0 self-stretch overflow-hidden bg-gray-100 p-0">
        {children}
      </Panel>
    </Frame>
  )
}

// The hook: a bigger two-tone title, centred down the left column, next to
// the phone playing the story.
export function Party() {
  return (
    <Frame className="isolate flex-row gap-12">
      <Field tone="purple" />
      <h2 className="my-auto flex-1 text-heading-64">
        <span className="block text-white">A party went a bit meh.</span>
        <span className="block text-white/70">So I texted Adam.</span>
      </h2>
      <Panel className="w-[34rem] shrink-0 self-stretch overflow-hidden bg-gray-100 p-0">
        <AdamPartyCall className="size-full" />
      </Panel>
    </Frame>
  )
}

const TRAITS: [string, string, React.ComponentType<{ className?: string }>][] =
  [
    ["Quiet", "most of the day", IconBellOff],
    ["Watching", "my inbox, calendar and training", IconEye],
    ["On the phone", "picks up, and rings me", IconPhone],
    ["Self-improving", "finds his own gaps and fixes them", IconTool],
  ]

export function Adam() {
  return (
    <Frame first="Adam is my personal agent." second="He lives in iMessage.">
      <div className="mt-12 flex flex-1 gap-3">
        {TRAITS.map(([name, sub, Icon]) => (
          <Panel key={name} className="flex-1 justify-between">
            <Icon className="size-8 text-gray-900" />
            <div className="flex flex-col gap-2">
              <span className="text-heading-32">{name}</span>
              {/* Two lines tall either way (copy-20 sets 36px lines), so the
                  titles line up whether a caption wraps or not. */}
              <span className="h-[4.5rem] text-copy-20 text-gray-900">
                {sub}
              </span>
            </div>
          </Panel>
        ))}
      </div>
    </Frame>
  )
}

// The orange streak's film grain, for looks with none of their own. It
// dithers the gradients, which band once exported without it.
const GRAIN = RECREATIONS.find((r) => r.id === "netherlands-amber")!.layers

// The section and statement slides sit on one of the site's streaks, so the
// talk has colour between its monochrome content slides. Streaks are opaque
// artwork, so the slide is a .dark subtree and reads the same in both
// themes; the slide inside it drops its own background. The streak is
// dimmed, and the muted grey turns translucent white, which reads on its
// pale bands where the grey would sink.
function StreakSlide({
  look,
  flip,
  children,
}: {
  look: StreakLook
  flip?: boolean
  children: React.ReactNode
}) {
  const own = RECREATIONS.find((r) => r.id === look)!.layers
  return (
    <div className="dark relative isolate size-full overflow-hidden bg-background-100">
      <Baked
        id={`raising-adam/streak-${look}${flip ? "-flipped" : ""}`}
        className="absolute inset-0 -z-10"
      >
        <Streak
          look={look}
          flip={flip}
          layers={own ?? GRAIN}
          className="brightness-[.75]"
        />
      </Baked>
      <div className="contents [--ds-gray-900:oklch(1_0_0/0.7)]">
        {children}
      </div>
    </div>
  )
}

const PARTS = ["How he started", "How he works", "What a year taught me"]

export function Agenda() {
  return (
    <StreakSlide look="atom-band">
      <Frame className="flex-row justify-between bg-transparent">
        <h2 className="text-heading-48 text-gray-1000">Today</h2>
        <ol className="w-[44rem] self-center border-t border-gray-1000">
          {PARTS.map((p, i) => (
            <li
              key={p}
              className="flex h-24 items-center gap-12 border-b border-gray-1000"
            >
              <span className="w-12 text-heading-32 text-gray-900 tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-heading-40 text-gray-1000">{p}</span>
            </li>
          ))}
        </ol>
      </Frame>
    </StreakSlide>
  )
}

const SHAPES: [string, string, React.ComponentType<{ className?: string }>][] =
  [
    ["A plug", "An MCP server for my workout apps", IconPlug],
    ["A headless agent", "Woken by webhooks, writing to Notion", IconTerminal2],
    ["A name", "Moved onto eve and became Adam", IconSignature],
    [
      "A text thread",
      "Lives in iMessage, wakes on anything",
      IconMessageCircle,
    ],
    ["A voice", "Picks up the phone, helps fix himself", IconMicrophone],
  ]

export function Grew() {
  return (
    <Frame
      first="A year ago he didn't exist."
      second="Every shape taught me something."
    >
      <div className="mt-auto flex items-end gap-3">
        {SHAPES.map(([name, body, Icon], i) => {
          const now = i === SHAPES.length - 1
          return (
            <Panel
              key={name}
              solid={now}
              className="flex-1 justify-between"
              style={{ height: 184 + i * 64 }}
            >
              <Icon
                className={cn(
                  "size-8",
                  now ? "text-gray-500" : "text-gray-900"
                )}
              />
              <div className="flex flex-col gap-2">
                <span className="text-heading-24">{name}</span>
                <span
                  className={cn(
                    "text-copy-18",
                    now ? "text-gray-500" : "text-gray-900"
                  )}
                >
                  {body}
                </span>
              </div>
            </Panel>
          )
        })}
      </div>
    </Frame>
  )
}

const APPS: [string, string, LogoName][] = [
  ["Garmin", "Sleep, HRV and recovery", "garmin"],
  ["Strava", "Runs and rides", "strava"],
  ["Hevy", "Every lift", "hevy"],
]

// Three apps that each know part of the story, joined underneath by one
// inverted bar: the plug any agent can read all three through.
export function FewerApps() {
  return (
    <Frame first="I wanted fewer apps," second="not another one.">
      <div className="mt-12 grid flex-1 grid-cols-3 gap-3">
        {APPS.map(([name, holds, logo]) => (
          <Panel key={name} className="justify-between">
            <Logo name={logo} className="h-8 self-start text-gray-1000" />
            <div className="flex flex-col gap-2">
              <span className="text-heading-32">{name}</span>
              <span className="text-copy-20 text-gray-900">{holds}</span>
            </div>
          </Panel>
        ))}
      </div>
      <Panel solid className="mt-3 h-24 flex-row items-center gap-4">
        <Logo name="mcp" className="h-8" />
        <span className="text-heading-32">One MCP server</span>
      </Panel>
    </Frame>
  )
}

export function PlugIn() {
  return (
    <StreakSlide look="detect-navy" flip>
      <Centered
        first="I started judging products"
        second="by whether I could plug them in."
        sub="If I can't get my data out, I'm less keen to put it in."
        className="bg-transparent"
      />
    </StreakSlide>
  )
}

const PIPELINE: [string, React.ComponentType<{ className?: string }>][] = [
  ["A workout ends", IconRun],
  ["A webhook fires", IconWebhook],
  ["A sandbox spins up", IconBox],
  ["A headless agent analyses it", IconTerminal2],
]

// The same split as the phone slides: the lesson on the left, and on the
// right the pipeline as a list that ends at the page nobody opened.
export function Unread() {
  return (
    <Frame className="flex-row gap-12">
      <div className="flex flex-1 flex-col">
        <Title first="The analysis was good." second="I never read it." />
        <p className="mt-auto text-heading-32 text-gray-900">
          <span className="block text-gray-1000">
            The tool should follow how I already live.
          </span>
          <span className="block">And I already text all day.</span>
        </p>
      </div>
      {/* Five even rows fill the panel; the last one, where the work
          ended up, sits in grey. */}
      <Panel className="w-[34rem] shrink-0 self-stretch p-0">
        {[...PIPELINE, ["A Notion page, unread", IconFileText] as const].map(
          ([step, Icon], i) => {
            const last = i === PIPELINE.length
            return (
              <div
                key={step}
                className={cn(
                  "flex flex-1 items-center gap-5 px-8",
                  !last && "border-b border-gray-alpha-400"
                )}
              >
                <Icon className="size-7 shrink-0 text-gray-900" />
                <span
                  className={cn(
                    "text-heading-24",
                    last ? "text-gray-900" : "text-gray-1000"
                  )}
                >
                  {step}
                </span>
              </div>
            )
          }
        )}
      </Panel>
    </Frame>
  )
}

export function Workarounds() {
  return (
    <StreakSlide look="sdr-oxblood">
      <Centered
        first="Workarounds break."
        second="Pay for the intelligence."
        sub="A fixed monthly budget for anything AI."
        className="bg-transparent"
      />
    </StreakSlide>
  )
}

// eve's wordmark from eve.dev, split into its six bars so each can wipe in.
// Order: the first e top to bottom, the slash of the v, then the last e.
const EVE_BARS = [
  "M75.52 8.47H0V0h75.52z",
  "M38.66 30.55H0v-8.47h38.66z",
  "M45.87 52.98H0V44.5h45.87z",
  "M169 8.47h-51.39L81.73 53H70.36L113 0H169z",
  "M169 30.55h-38.66v-8.47H169z",
  "M169 44.51v8.47h-45.87V44.5z",
]

function EveMark({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-label="eve"
      viewBox="0 0 169 53"
      className={cn("fill-gray-1000", className)}
    >
      {EVE_BARS.map((d, i) => (
        <path
          key={d}
          d={d}
          className="eve-bar"
          style={{ animationDelay: `${200 + i * 90}ms` }}
        />
      ))}
    </svg>
  )
}

// eve.dev's own lockup: the Vercel triangle, a grey slash, the eve
// wordmark. Geist's slash glyph and the site's proportions, at 4x.
function EveLockup() {
  return (
    <div className="flex items-center gap-8">
      <svg
        aria-label="Vercel"
        role="img"
        viewBox="0 0 115 100"
        className="h-24 w-auto fill-gray-1000"
      >
        <path d="M57.5 0 115 100H0z" />
      </svg>
      <svg aria-hidden viewBox="0 0 16 16" className="size-28 fill-gray-500">
        <path d="m4.02 15.4.3-.7 6-14 .29-.68 1.37.59-.3.69-6 14-.29.68z" />
      </svg>
      <EveMark className="h-24 w-auto" />
    </div>
  )
}

// Centred like a title card: the lockup, one line, the one command.
export function Eve() {
  return (
    <div className="dark flex size-full flex-col items-center justify-center bg-background-100 p-10 text-center">
      <EveLockup />
      <p className="mt-14 text-heading-40 text-gray-900">
        A TypeScript framework for agents.
      </p>
      <span className="mt-10 flex h-14 items-center gap-3 rounded-full border border-gray-alpha-400 px-6 text-label-16-mono text-gray-1000">
        <span className="text-gray-900">$</span>
        npx eve@latest init my-agent
      </span>
    </div>
  )
}

// What the framework handles, so Adam's repo is only Adam.
const SHIP = [
  ["Durability", "Crashes, redeploys and week-long waits resume"],
  ["Channels", "iMessage, email, calendar and calls come in one way"],
  ["Models", "Switching is one line"],
  ["Connections", "riz-mcp, Notion, and helpers with their own context"],
  ["Sandboxes", "Somewhere safe to run code, per session"],
]

export function Vercel() {
  return (
    <Frame
      first="What I didn't have to build."
      second="The framework handles it."
      className="dark"
    >
      <div className="mt-auto border-t border-gray-alpha-400">
        {SHIP.map(([feature, use]) => (
          <div
            key={feature}
            className="flex h-[4.5rem] items-center border-b border-gray-alpha-400"
          >
            <span className="w-[22rem] text-heading-24 text-gray-1000">
              {feature}
            </span>
            <span className="text-copy-24 text-gray-900">{use}</span>
          </div>
        ))}
      </div>
    </Frame>
  )
}

// Adam's real agent folder, trimmed, as an editor's file tree. Depth sets
// the indent; the open file is the one with `open`.
const TREE: { name: string; depth: number; open?: boolean }[] = [
  { name: "instructions.md", depth: 0 },
  { name: "agent.ts", depth: 0 },
  { name: "channels/", depth: 0 },
  { name: "photon.ts", depth: 1 },
  { name: "calls.ts", depth: 1 },
  { name: "reminders.ts", depth: 1 },
  { name: "tools/", depth: 0 },
  { name: "schedule_reminder.ts", depth: 1 },
  { name: "stay_silent.ts", depth: 1, open: true },
  { name: "schedules/", depth: 0 },
  { name: "briefing.ts", depth: 1 },
  { name: "subagents/", depth: 0 },
  { name: "coach/", depth: 1 },
]

// tools/stay_silent.ts from the adam repo, its description shortened.
// Monochrome highlighting: keywords and names full contrast, the rest grey.
const CODE: React.ReactNode[] = [
  <>
    <K>import</K> {"{ defineTool }"} <K>from</K> <S>&quot;eve/tools&quot;</S>
  </>,
  <>
    <K>import</K> {"{ z }"} <K>from</K> <S>&quot;zod&quot;</S>
  </>,
  "",
  <>
    <K>export default</K> defineTool({"{"}
  </>,
  <>
    {"  "}description: <S>&quot;Send nothing this turn.&quot;</S>,
  </>,
  <>
    {"  "}endsTurn: <K>true</K>,
  </>,
  <>
    {"  "}inputSchema: z.object({"{}"}),
  </>,
  <>
    {"  "}
    <K>async</K> execute() {"{"}
  </>,
  <>
    {"    "}
    <K>return</K> {"{ silent: "}
    <K>true</K>
    {" }"}
  </>,
  <>{"  },"}</>,
  <>{"})"}</>,
]

function K({ children }: { children: React.ReactNode }) {
  return <span className="text-gray-1000">{children}</span>
}

function S({ children }: { children: React.ReactNode }) {
  return <span className="text-gray-700">{children}</span>
}

export function Folder() {
  return (
    <Frame first="An agent is a folder." second="Every capability is a file.">
      {/* An editor window that stays dark in both themes, like a code
          panel: the .dark subtree flips the ramp underneath it. */}
      <div className="dark mt-10 flex flex-1 overflow-hidden rounded-lg border border-gray-alpha-400 bg-background-100">
        <div className="flex w-[22rem] shrink-0 flex-col border-e border-gray-alpha-400">
          <div className="flex h-14 shrink-0 items-center border-b border-gray-alpha-400 px-6 text-label-18 text-gray-1000">
            agent/
          </div>
          <ul className="flex flex-col py-3">
            {TREE.map((f) => (
              <li
                key={f.name}
                style={{ paddingInlineStart: 24 + f.depth * 20 }}
                className={cn(
                  "mx-3 flex h-[1.875rem] items-center rounded-md text-label-16",
                  f.open
                    ? "bg-gray-alpha-200 text-gray-1000"
                    : f.name.endsWith("/")
                      ? "text-gray-1000"
                      : "text-gray-900"
                )}
              >
                {f.name}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-14 shrink-0 items-center justify-between border-b border-gray-alpha-400 px-6">
            <span className="text-label-18 text-gray-1000">
              tools/stay_silent.ts
            </span>
            <span className="text-label-16 text-gray-900">
              The file name is the tool&apos;s name
            </span>
          </div>
          <ol className="flex flex-col gap-2 py-6 text-label-16-mono whitespace-pre text-gray-900">
            {CODE.map((line, i) => (
              <li key={i} className="flex">
                <span className="w-16 shrink-0 pe-6 text-end text-gray-700 tabular-nums">
                  {i + 1}
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Frame>
  )
}

// Each feature's icon, and the products it plugs in, if any.
const PLUGINS: [
  string,
  string,
  React.ComponentType<{ className?: string }>,
  LogoName[],
][] = [
  [
    "Computer use",
    "A sandbox with its own browser",
    IconDeviceDesktop,
    ["vercel"],
  ],
  [
    "Coding agents",
    "Spawns one to fix and improve himself",
    IconGitPullRequest,
    ["amp", "devin", "cursor"],
  ],
  [
    "Media in and out",
    "Photos, voice notes, video",
    IconPhoto,
    ["elevenlabs", "openai"],
  ],
  ["Routines", "Reminders he sets at runtime", IconRepeat, []],
  ["Email", "An inbox of his own", IconMail, ["resend", "gmail"]],
  [
    "A phone number",
    "Calls and texts of his own",
    IconPhone,
    ["twilio", "photon"],
  ],
  ["Deep research", "A helper with its own context", IconSearch, []],
  ["Web search", "Answers with sources", IconWorld, ["exa"]],
]

// The foundation, as the marks themselves: eve, the Workflow SDK, and
// Vercel's Sandbox and AI Gateway.
export function PlugIns() {
  return (
    <Frame
      first="With the foundation in place,"
      second="a feature is a plug-in."
    >
      <div className="mt-12 grid flex-1 grid-cols-4 gap-3">
        {PLUGINS.map(([name, sub, Icon, marks]) => (
          <Panel key={name} className="gap-6">
            <div className="flex items-center justify-between">
              <Icon className="size-6 text-gray-900" />
              <span className="flex items-center gap-2.5 text-gray-700">
                {marks.map((m) => (
                  <Logo key={m} name={m} className="h-4" />
                ))}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-heading-24">{name}</span>
              <span className="text-copy-18 text-gray-900">{sub}</span>
            </div>
          </Panel>
        ))}
      </div>
      <Panel solid className="mt-3 h-20 flex-row items-center justify-between">
        <span className="text-heading-24">The foundation</span>
        <span className="flex items-center gap-10 text-label-20">
          <Logo name="eve" className="h-[19px]" />
          <Logo name="workflow" className="h-[19px]" />
          <span className="flex items-center gap-2.5">
            <Logo name="vercel" className="h-5" />
            Sandbox
          </span>
          <span className="flex items-center gap-2.5">
            <Logo name="vercel" className="h-5" />
            AI Gateway
          </span>
        </span>
      </Panel>
    </Frame>
  )
}

const TRIGGERS = [
  "A text from me",
  "A reminder he set",
  "A workout finishing",
  "A new email",
  "A meeting moving",
  "A phone call",
  "The morning brief",
]

export function Triggers() {
  // A 1200×408 box shared with the SVG: seven 48px triggers 12px apart end
  // at x 320; the run spans x 440–760 centred on y 204; the two outcomes
  // start at x 880, centred on y 120 and 288.
  return (
    <Frame
      first="Everything is a trigger."
      second="Replying and reaching out are one loop."
    >
      <div className="relative mt-auto h-[408px]">
        <svg
          aria-hidden
          viewBox="0 0 1200 408"
          className="absolute inset-0 size-full stroke-gray-alpha-500"
          fill="none"
        >
          {TRIGGERS.map((_, i) => (
            <path
              key={i}
              d={`M320 ${24 + i * 60}C380 ${24 + i * 60} 380 204 440 204`}
            />
          ))}
          <path d="M760 204C820 204 820 120 880 120M760 204C820 204 820 288 880 288" />
        </svg>
        <div className="absolute start-0 top-0 flex w-[320px] flex-col gap-3">
          {TRIGGERS.map((t) => (
            <Node key={t} className="h-12">
              {t}
            </Node>
          ))}
        </div>
        <Node className="absolute start-[440px] top-[144px] h-[120px] w-[320px] flex-col items-start justify-center gap-1">
          <span className="text-label-20">One run of Adam</span>
          <span className="text-label-16 text-gray-900">
            The first message is what woke him
          </span>
        </Node>
        <Node
          solid
          className="absolute start-[880px] top-[84px] h-[72px] w-[320px] justify-center"
        >
          Text me
        </Node>
        <Node className="absolute start-[880px] top-[252px] h-[72px] w-[320px] justify-center">
          Stay silent
        </Node>
      </div>
    </Frame>
  )
}

export function Phone() {
  // A 1200×240 box shared with the SVG: the call (centre y 56) runs through
  // the voice agent (x 360–680) and the text (centre y 184) straight across;
  // both elbow into the thread at x 840, centre y 120.
  return (
    <Frame first="One Adam," second="even on the phone.">
      <div className="relative mt-auto h-[240px]">
        <svg
          aria-hidden
          viewBox="0 0 1200 240"
          className="absolute inset-0 size-full stroke-gray-alpha-500"
          fill="none"
        >
          <path d="M240 56h120M680 56h80v64h80M240 184h520v-64" />
        </svg>
        <Node className="absolute start-0 top-6 h-16 w-[240px]">
          A phone call
        </Node>
        <Node className="absolute start-[360px] top-6 h-16 w-[320px] justify-center">
          A voice agent with one tool
        </Node>
        <Node className="absolute start-0 top-[152px] h-16 w-[240px]">
          A text
        </Node>
        <Node
          solid
          className="absolute start-[840px] top-[72px] h-24 w-[360px] justify-center"
        >
          The same iMessage thread
        </Node>
      </div>
      <p className="mt-12 w-[52rem] text-copy-24 text-gray-900">
        The call remembers yesterday&apos;s texts. Photos land in the thread
        while we&apos;re still talking.
      </p>
    </Frame>
  )
}

export function Shirt() {
  return (
    <PhoneSlide
      tone="blue"
      first="Still on the call."
      second="The photos land in the thread."
      sub="I asked for linen shirts out loud, and he answered in pictures."
    >
      <AdamShirtCall className="size-full" />
    </PhoneSlide>
  )
}

export function Silence() {
  return (
    <div className="dark flex size-full gap-12 bg-background-100 p-10">
      <div className="flex flex-1 flex-col">
        <h2 className="text-heading-72 text-gray-1000">
          Saying nothing is a decision.
        </h2>
        <p className="mt-auto text-copy-24 text-gray-900">
          An agent that pings you all day gets muted, and then it&apos;s just
          another app.
        </p>
      </div>
      <Panel className="w-[34rem] shrink-0 self-stretch overflow-hidden p-0">
        <AdamDebrief className="size-full" />
      </Panel>
    </div>
  )
}

export function Fix() {
  return (
    <PhoneSlide
      tone="teal"
      first="He fixes himself."
      second="Broken at 7:51, fixed by 7:58."
      sub="He spots the gap, fixes it, and carries on."
    >
      <AdamFix className="size-full" />
    </PhoneSlide>
  )
}

const LESSONS = [
  "Build the thing you'll use every day",
  "Borrow your data, don't rebuild the app",
  "Meet yourself where you already are",
  "Pay for intelligence, skip the workarounds",
  "Make silence the default",
  "Let it grow one conversation at a time",
]

export function Lessons() {
  return (
    <StreakSlide look="fedramp-oxblood" flip>
      <Frame className="flex-row justify-between bg-transparent">
        <h2 className="text-heading-48">
          <span className="block text-gray-1000">What a year</span>
          <span className="block text-gray-900">taught me</span>
        </h2>
        <ol className="w-[46rem] self-center border-t border-gray-1000">
          {LESSONS.map((l, i) => (
            <li
              key={l}
              className="flex h-[4.5rem] items-center gap-10 border-b border-gray-1000"
            >
              <span className="w-10 text-heading-24 text-gray-900 tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-heading-32 text-gray-1000">{l}</span>
            </li>
          ))}
        </ol>
      </Frame>
    </StreakSlide>
  )
}

// "Adam has no app", said with no words: a macOS dock of the three apps he
// lives in, on one of the site's streaks for a wallpaper, which gives its
// glass something to blur. The opacity filter makes the slide the glass's
// backdrop root; without it Chrome skips the blur under the slide frame's
// squircle clip.
export function NoApp() {
  return (
    <Baked id="raising-adam/no-app" className="size-full">
      <div className="relative flex size-full items-center justify-center overflow-hidden [filter:opacity(1)]">
        <Streak look="netherlands-amber" />
        <div className="relative">
          <Dock />
        </div>
      </div>
    </Baked>
  )
}

// "Thank you" alone in the middle, and one quiet row of where to find me.
export function Thanks() {
  return (
    <StreakSlide look="agents-pale">
      <div className="flex size-full flex-col items-center p-12">
        <h2 className="my-auto text-heading-72 text-gray-1000">Thank you</h2>
        <div className="flex items-center gap-12 text-copy-24 text-gray-900">
          <span className="flex items-center gap-3">
            <IconBrandX className="size-6" />
            <IconBrandGithub className="size-6" />
            <span className="text-gray-1000">@nafisazizir</span>
          </span>
          <span className="flex items-center gap-3">
            <IconWorld className="size-6" />
            <span className="text-gray-1000">nafisazizir.com</span>
          </span>
          <span>Nafis Riza</span>
        </div>
      </div>
    </StreakSlide>
  )
}
