import * as React from "react"
import {
  IconBellOff,
  IconDeviceDesktop,
  IconEye,
  IconGitPullRequest,
  IconMail,
  IconPhone,
  IconPhoto,
  IconRepeat,
  IconSearch,
  IconTool,
  IconWorld,
} from "@tabler/icons-react"

import { cn } from "@/lib/utils"
import {
  Centered,
  Frame,
  Index,
  Node,
  Panel,
  Statement,
  Sweep,
  Title,
  Wire,
} from "@/components/decks/raising-adam/parts"
import {
  AdamDebrief,
  AdamFix,
  AdamPartyCall,
  AdamShirtCall,
} from "@/components/decks/raising-adam/phone/figures"

// Nafis Riza, "Raising Adam, my personal agent", BrisJS, December 2026.

export function Cover() {
  return (
    <Sweep>
      <h1 className="text-heading-72">
        <span className="block text-gray-1000">Raising Adam</span>
        <span className="block text-gray-900">my personal agent</span>
      </h1>
      <p className="mt-auto text-label-20 text-gray-900">
        Nafis Riza · BrisJS · December 14, 2026
      </p>
    </Sweep>
  )
}

// A two-tone title on the left and the blog's real iPhone on the right,
// running off the bottom of a grey panel. The phone plays when the slide is
// shown large and holds its last frame in thumbnails.
function PhoneSlide({
  first,
  second,
  sub,
  dark,
  children,
}: {
  first: React.ReactNode
  second?: React.ReactNode
  sub?: React.ReactNode
  dark?: boolean
  children: React.ReactNode
}) {
  return (
    <Frame className={cn("flex-row gap-12", dark && "dark")}>
      <div className="flex flex-1 flex-col">
        <Title first={first} second={second} />
        {sub && <p className="mt-auto text-copy-24 text-gray-900">{sub}</p>}
      </div>
      <Panel className="w-[34rem] shrink-0 self-stretch overflow-hidden p-0">
        {children}
      </Panel>
    </Frame>
  )
}

export function Party() {
  return (
    <PhoneSlide first="A party went a bit meh." second="So I texted Adam.">
      <AdamPartyCall className="size-full" />
    </PhoneSlide>
  )
}

const TRAITS: [string, string, React.ComponentType<{ className?: string }>][] =
  [
    ["Quiet", "most of the day", IconBellOff],
    ["Watching", "my inbox, calendar and training", IconEye],
    ["On the phone", "picks up, and rings me", IconPhone],
    ["Self-fixing", "opens his own pull requests", IconTool],
  ]

export function Adam() {
  return (
    <Frame first="Adam is my personal agent." second="He lives in iMessage.">
      <div className="mt-12 flex flex-1 gap-3">
        {TRAITS.map(([name, sub, Icon], i) => (
          <Panel key={name} className="flex-1 justify-between">
            <div className="flex items-center justify-between">
              <Index n={i + 1} />
              <Icon className="size-6 text-gray-900" />
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-heading-32">{name}</span>
              <span className="text-copy-20 text-gray-900">{sub}</span>
            </div>
          </Panel>
        ))}
      </div>
    </Frame>
  )
}

const PARTS = ["How he started", "How he works", "What a year taught me"]

export function Agenda() {
  return (
    <Frame className="flex-row justify-between">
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
  )
}

const SHAPES = [
  ["A plug", "An MCP server for my workout apps"],
  ["A headless agent", "Woken by webhooks, writing to Notion"],
  ["A name", "Moved onto eve and became Adam"],
  ["A text thread", "Lives in iMessage, wakes on anything"],
  ["A voice", "Picks up the phone, helps fix himself"],
]

export function Grew() {
  return (
    <Frame
      first="A year ago he didn't exist."
      second="Every shape taught me something."
    >
      <div className="mt-auto flex items-end gap-3">
        {SHAPES.map(([name, body], i) => {
          const now = i === SHAPES.length - 1
          return (
            <Panel
              key={name}
              solid={now}
              className="flex-1 justify-between"
              style={{ height: 184 + i * 64 }}
            >
              <Index n={i + 1} solid={now} />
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

const APPS = ["Garmin", "Strava", "Hevy"]

export function FewerApps() {
  // Three apps fan into one plug, and the plug out to any agent. The SVG
  // shares the diagram's 760×200 box: app nodes end at x 200 (centres y 28,
  // 100, 172), the plug spans x 280–520, the agent starts at x 600.
  return (
    <Frame first="I wanted fewer apps," second="not another one.">
      <div className="mt-auto flex items-end justify-between">
        <p className="w-[22rem] text-copy-24 text-gray-900">
          Is my 5k slower because{" "}
          <span className="text-gray-1000">I&apos;m getting worse,</span> or
          because I slept four hours?
        </p>
        <div className="relative h-[200px] w-[760px]">
          <svg
            aria-hidden
            viewBox="0 0 760 200"
            className="absolute inset-0 size-full stroke-gray-alpha-500"
            fill="none"
          >
            {[28, 100, 172].map((y) => (
              <path key={y} d={`M200 ${y}C240 ${y} 240 100 280 100`} />
            ))}
            <path d="M520 100h80" />
          </svg>
          <div className="absolute start-0 top-0 flex w-[200px] flex-col gap-4">
            {APPS.map((a) => (
              <Node key={a} className="h-14">
                {a}
              </Node>
            ))}
          </div>
          <Node
            solid
            className="absolute start-[280px] top-16 h-[72px] w-[240px] justify-center"
          >
            One MCP server
          </Node>
          <Node className="absolute start-[600px] top-16 h-[72px] w-[160px] justify-center">
            Any agent
          </Node>
        </div>
      </div>
    </Frame>
  )
}

export function PlugIn() {
  return (
    <Centered
      first="I started judging products"
      second="by whether I could plug them in."
      sub="If I can't get my data out, I'm less keen to put it in."
    />
  )
}

const PIPELINE = ["Workout ends", "Webhook", "Sandbox", "Headless agent"]

export function Unread() {
  return (
    <Frame first="The analysis was good." second="I never read it.">
      <div className="mt-auto flex items-center">
        {PIPELINE.map((p) => (
          <React.Fragment key={p}>
            <Node className="h-16 flex-1 justify-center">{p}</Node>
            <Wire />
          </React.Fragment>
        ))}
        <Node className="h-16 flex-1 justify-center border-dashed text-gray-900">
          A Notion page
        </Node>
      </div>
      <Panel solid className="mt-12 h-40 justify-center">
        <p className="text-heading-32">
          The tool should follow how I already live.
        </p>
        <p className="mt-2 text-copy-20 text-gray-500">
          And I already text all day.
        </p>
      </Panel>
    </Frame>
  )
}

export function Workarounds() {
  return (
    <Centered
      first="Workarounds break."
      second="Pay for the intelligence."
      sub="A fixed monthly budget for anything AI."
    />
  )
}

const EVE = [
  [
    "Durable by default",
    "Every turn is a workflow. A crash or a deploy picks up where it stopped.",
  ],
  [
    "A thread is a session",
    "Each iMessage thread is one long session, compacted for me. No database of my own.",
  ],
  [
    "One stack",
    "Workflow SDK, Sandbox and AI Gateway, all on Vercel. It costs me almost nothing to run.",
  ],
]

export function Eve() {
  return (
    <Frame
      first="Built on eve,"
      second="a TypeScript framework for durable agents."
    >
      <div className="mt-12 flex flex-1 gap-3">
        {EVE.map(([name, body], i) => (
          <Panel key={name} className="flex-1 justify-between">
            <Index n={i + 1} />
            <div className="flex flex-col gap-2">
              <span className="text-heading-32">{name}</span>
              <span className="text-copy-20 text-gray-900">{body}</span>
            </div>
          </Panel>
        ))}
      </div>
    </Frame>
  )
}

const FILES = [
  ["Instructions", "Who he is and how he texts"],
  ["Tools", "What he can do, one file each"],
  ["Channels", "Where messages come in and go out"],
  ["Schedules", "When he wakes up on his own"],
  ["Subagents", "Helpers with a context of their own"],
]

export function Folder() {
  return (
    <Frame first="An agent is a folder." second="Every capability is a file.">
      <div className="mt-auto border-t border-gray-alpha-400">
        {FILES.map(([kind, body]) => (
          <div
            key={kind}
            className="flex h-[4.5rem] items-center border-b border-gray-alpha-400"
          >
            <span className="w-[22rem] text-heading-24 text-gray-1000">
              {kind}
            </span>
            <span className="text-copy-24 text-gray-900">{body}</span>
          </div>
        ))}
      </div>
    </Frame>
  )
}

const PLUGINS: [string, string, React.ComponentType<{ className?: string }>][] =
  [
    ["Computer use", "A sandbox with its own browser", IconDeviceDesktop],
    ["Coding agents", "Spawns one and fixes himself", IconGitPullRequest],
    ["Media in and out", "Photos, voice notes, video", IconPhoto],
    ["Routines", "Reminders he sets at runtime", IconRepeat],
    ["Email", "An inbox of his own", IconMail],
    ["A phone number", "A voice agent on ElevenLabs", IconPhone],
    ["Deep research", "A helper with its own context", IconSearch],
    ["Web search", "Answers with sources", IconWorld],
  ]

const FOUNDATION = ["eve", "Workflow SDK", "Sandbox", "AI Gateway"]

export function PlugIns() {
  return (
    <Frame
      first="With the foundation in place,"
      second="a feature is a plug-in."
    >
      <div className="mt-12 grid flex-1 grid-cols-4 gap-3">
        {PLUGINS.map(([name, sub, Icon]) => (
          <Panel key={name} className="gap-6">
            <Icon className="size-6 text-gray-900" />
            <div className="flex flex-col gap-1">
              <span className="text-heading-24">{name}</span>
              <span className="text-copy-18 text-gray-900">{sub}</span>
            </div>
          </Panel>
        ))}
      </div>
      <Panel solid className="mt-3 h-20 flex-row items-center justify-between">
        <span className="text-heading-24">The foundation</span>
        <span className="flex gap-10 text-label-20 text-gray-500">
          {FOUNDATION.map((f) => (
            <span key={f}>{f}</span>
          ))}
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
      first="He helps fix himself."
      second="Broken at 7:51, merged by 7:58."
      sub="The feedback loop is just a conversation."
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
    <Frame className="flex-row justify-between">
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
  )
}

export function NoApp() {
  return (
    <Statement
      line="Adam has no app."
      sub="No dashboard, no settings page, no login screen. The only UI is a chat thread, and sometimes a phone call."
    />
  )
}

export function Thanks() {
  return (
    <Sweep>
      <h2 className="text-heading-72 text-gray-1000">Thank you</h2>
      <p className="mt-auto text-label-20 text-gray-900">
        nafisazizir.com/blogs/raising-adam · @nafisazizir
      </p>
    </Sweep>
  )
}
