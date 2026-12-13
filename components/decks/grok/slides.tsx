import * as React from "react"

import { cn } from "@/lib/utils"
import { Blob, CodePanel, GrokSlide, Node } from "@/components/decks/grok/parts"

// Lee Robinson, "How always-on agents work", Stanford CS146S, Oct 2026.
// Light slides, the title top-left, one purple path per diagram.

export function Title() {
  return (
    <div className="dark relative flex size-full flex-col overflow-hidden bg-background-100 px-10 pt-8">
      {/* The original's light sweep, drawn from the dark ramp: a soft band
          of gray-alpha across a background-200 floor. Like the statement
          slides, it stays dark in both themes. */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 60% at 75% 95%, var(--ds-gray-alpha-500), transparent 60%), radial-gradient(80% 40% at 40% 110%, var(--ds-gray-alpha-300), transparent 70%), linear-gradient(to bottom, var(--ds-background-100), var(--ds-background-200))",
        }}
      />
      <h1 className="relative w-[44rem] text-heading-72 text-gray-1000">
        How always-on agents work
      </h1>
      <p className="relative mt-8 text-label-20 text-gray-900">
        Lee Robinson · Stanford CS146S · October 8, 2026
      </p>
    </div>
  )
}

export function WeekOne() {
  return (
    <GrokSlide title="You built this in week one">
      <div className="mt-14 flex items-start gap-10">
        <CodePanel className="w-[34rem] py-12">
          {`messages = [system_prompt, user_message]

while True:
    reply = llm(messages, tools=TOOLS)
    messages.append(reply)
    if not reply.tool_calls:
        print(reply.text)
        break
    for call in reply.tool_calls:
        messages.append(run_tool(call))`}
        </CodePanel>
        <div className="mt-2 flex w-[22rem] flex-col gap-6">
          <p className="text-heading-24 text-gray-1000">
            This agent stops when you close the terminal.
          </p>
          <p className="text-copy-20 text-gray-900">
            Today: how to build one that keeps running, and why that makes it a
            different kind of product.
          </p>
        </div>
      </div>
    </GrokSlide>
  )
}

const VS: [string, string][] = [
  [
    "Runs in your terminal",
    "Runs on a server, so it survives crashes, deploys, and a closed laptop",
  ],
  [
    "Uses your laptop",
    "Has its own cloud computer: a small virtual machine with a desktop, browser, and files",
  ],
  [
    "Remembers only the messages list",
    "Saves its state, memory, and skills, and summarizes old messages",
  ],
  [
    "Prints every model reply",
    "Only messages you when it calls a send tool, so it can stay quiet",
  ],
  [
    "Starts when you type",
    "Starts on events: your messages, schedules, Slack, phone calls, finished work",
  ],
  [
    "Does one task, then exits",
    "Works for months with the same memory, across many conversations",
  ],
]

export function VsTable() {
  return (
    <GrokSlide title="Your agent vs. an always-on agent">
      <Blob
        shape="circle"
        className="-end-10 -bottom-44 size-96 fill-purple-700"
        eyes="left"
      />
      <Blob shape="triangle" className="end-24 top-72 size-28 fill-pink-700" />
      <Blob shape="square" className="end-64 top-96 size-20 fill-green-700" />
      <Blob
        shape="drop"
        className="-end-6 top-[22rem] size-24 fill-amber-700"
      />
      <table className="relative mt-8 w-full max-w-[75rem] border-collapse">
        <thead>
          <tr className="border-b border-gray-alpha-400">
            <th className="w-[25rem] py-4 text-start text-label-18 text-gray-900">
              Your week-one agent
            </th>
            <th className="py-4 text-start text-label-18 text-purple-900">
              An always-on agent
            </th>
          </tr>
        </thead>
        <tbody>
          {VS.map(([a, b]) => (
            <tr key={a} className="border-b border-gray-alpha-400">
              <td className="h-20 text-label-18 text-gray-900">{a}</td>
              <td className="h-20">
                <p className="w-[29rem] text-copy-18 text-gray-1000">{b}</p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </GrokSlide>
  )
}

const AGENDA = [
  "How we got here",
  "What changed in the models",
  "Inside an always-on agent",
  "The harness",
  "Context engineering",
  "Where this is going",
  "Q&A",
]

export function Agenda() {
  return (
    <GrokSlide className="flex-row justify-between">
      <h2 className="text-heading-64 text-gray-1000">Agenda</h2>
      <ol className="w-[40rem] border-t border-gray-1000">
        {AGENDA.map((item, i) => (
          <li
            key={item}
            className="flex h-[4.5rem] items-center gap-16 border-b border-gray-1000"
          >
            <span className="w-12 text-heading-32 text-gray-900 tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-heading-40 text-gray-1000">{item}</span>
          </li>
        ))}
      </ol>
    </GrokSlide>
  )
}

const ERAS = [
  {
    year: "2022–23",
    name: "Copy and paste",
    body: "Chat in a browser tab. You paste code in and copy answers back by hand.",
  },
  {
    year: "2024–25",
    name: "Agents in the terminal",
    body: "The agent edits files and runs commands in a loop. You approve each step.",
  },
  {
    year: "2025–26",
    name: "Apps built for agents",
    body: "Many agents run in parallel, in the background or the cloud. You review the finished changes.",
  },
  {
    year: "Now",
    name: "Always-on agents",
    body: "You text an agent that has its own computer, tools, and memory. It keeps working after you leave.",
  },
]

export function Timeline() {
  return (
    <GrokSlide title="How developers work with AI">
      <div className="absolute end-10 top-32 flex h-[33rem] flex-col items-end">
        <span className="text-label-16 text-gray-900">
          How much the AI does
        </span>
        <div className="me-2 mt-3 w-px flex-1 bg-gray-alpha-500" />
      </div>
      <div className="absolute start-10 end-24 bottom-14 flex items-end gap-5">
        {ERAS.map((era, i) => {
          const now = i === ERAS.length - 1
          return (
            <div
              key={era.year}
              style={{ height: 220 + i * 80 }}
              className={cn(
                "relative flex flex-1 flex-col gap-2 overflow-hidden rounded-sm border p-6",
                now
                  ? "border-purple-700 bg-amber-100"
                  : "border-amber-400 bg-amber-100"
              )}
            >
              <span
                className={cn(
                  "text-label-16",
                  now ? "text-purple-900" : "text-gray-900"
                )}
              >
                {era.year}
              </span>
              <span className="text-heading-24 text-gray-1000">{era.name}</span>
              <p className="text-copy-18 text-gray-900">{era.body}</p>
              {now && (
                <>
                  <Blob
                    shape="cloud"
                    className="-end-6 -bottom-16 size-44 fill-purple-700"
                  />
                  <Blob
                    shape="triangle"
                    className="start-12 -bottom-4 size-24 fill-pink-700"
                  />
                </>
              )}
            </div>
          )
        })}
      </div>
    </GrokSlide>
  )
}

const BOTS = [
  ["Sales Outbound", "Need your yes on the…", "fill-pink-700"],
  ["Chief of Staff", "Drafted 8 outreaches t…", "fill-amber-700"],
  ["Inbox Manager", "Inbox triaged. 3 unread.", "fill-green-700"],
  ["Website launch", "John: checkout's clean…", "fill-blue-700"],
  ["Debug", "Caught 3 bugs in chec…", "fill-red-700"],
  ["Keith", "Acme's wobbling. Draf…", "fill-pink-700"],
  ["Tyler", "14 receipts in. Still mis…", "fill-blue-700"],
]

export function Simpler() {
  return (
    <div className="relative flex size-full overflow-hidden bg-purple-700">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 90% at 15% 10%, var(--ds-purple-800), transparent 70%), radial-gradient(60% 80% at 60% 100%, var(--ds-pink-600), transparent 70%)",
        }}
      />
      <div className="relative flex w-[30rem] flex-col gap-10 px-10 pt-8">
        <h2 className="text-heading-64 text-white">
          As models get more capable, the interface gets simpler.
        </h2>
        <p className="text-copy-24 text-white">
          Our implementation of this always-on agent is called a Bot.
        </p>
      </div>
      {/* The app window: a modal-tier surface, the one floating thing on the
          slide, holding a sidebar of bots and one conversation. */}
      <div className="relative ms-auto mt-8 flex h-[44rem] w-[44rem] overflow-hidden material-modal rounded-e-none">
        <div className="flex w-56 flex-col gap-1 border-e border-gray-alpha-400 bg-background-200 p-3">
          <div className="mb-3 flex gap-1.5 p-1">
            <span className="size-3 rounded-full bg-red-700" />
            <span className="size-3 rounded-full bg-amber-700" />
            <span className="size-3 rounded-full bg-green-700" />
          </div>
          {BOTS.map(([name, sub, fill], i) => (
            <div
              key={name}
              className={cn(
                "flex items-center gap-2.5 rounded-md p-2",
                i === 0 && "bg-gray-alpha-200"
              )}
            >
              <svg
                viewBox="0 0 100 100"
                className={cn("size-7 shrink-0", fill)}
              >
                <rect x="4" y="4" width="92" height="92" rx="34" />
                <g className="fill-white">
                  <rect x="34" y="34" width="10" height="24" rx="5" />
                  <rect x="56" y="34" width="10" height="24" rx="5" />
                </g>
              </svg>
              <div className="flex min-w-0 flex-col">
                <span className="text-label-13 text-gray-1000">{name}</span>
                <span className="truncate text-label-12 text-gray-900">
                  {sub}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-1 flex-col gap-4 bg-background-100 p-5">
          <span className="self-center rounded-full border border-gray-alpha-400 px-3 py-1 text-label-13 text-gray-1000">
            Sales Outbound
          </span>
          <p className="w-fit rounded-xl bg-gray-100 px-4 py-2.5 text-copy-14 text-gray-1000">
            Hey, good to meet you. What can I help with?
          </p>
          <p className="ms-10 rounded-xl bg-gray-1000 px-4 py-2.5 text-copy-14 text-background-100">
            Overnight pipeline generation and outbound. Pick eligible prospects,
            research them on the web, grab context from Hex and Salesforce.
          </p>
          <span className="self-center text-label-12 text-gray-900">
            Created Sales Outbound routine
          </span>
          <p className="w-fit rounded-xl bg-gray-100 px-4 py-2.5 text-copy-14 text-gray-1000">
            Salesforce isn&apos;t connected right now.
          </p>
          <div className="flex flex-col gap-3 rounded-xl bg-gray-100 p-4">
            <div className="flex justify-between">
              <span className="text-label-14 text-gray-1000">
                <strong>Computer</strong>
              </span>
              <span className="text-label-12 text-amber-900">Working</span>
            </div>
            <p className="text-copy-13 text-gray-900">
              Sign in to Salesforce so I can see the accounts you own.
            </p>
            <div className="relative h-28 overflow-hidden rounded-md bg-pink-200">
              <Blob
                shape="cloud"
                className="start-1/2 top-1/2 size-16 -translate-1/2 fill-pink-700"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const CAPS = [
  [
    "1. Work for hours",
    "Models can now work for hours and follow complex instructions the entire time.",
  ],
  [
    "2. Hand off to helpers",
    "A main agent gives tasks to helper agents, each with a fresh context, so the total work isn't limited by one context window.",
  ],
  [
    "3. Use real tools",
    "A shell, files, a browser, and app APIs through MCP: the same tools you use on your computer.",
  ],
  [
    "4. Use a computer",
    "They can look at a screen and click, so they can use apps that have no API.",
  ],
  [
    "5. Keep knowledge in files",
    "Skills and memories are stored as plain files that the agent reads and updates itself.",
  ],
  [
    "6. Learn by watching",
    "Show it how you do a task on its computer, and it saves the steps as a skill it can reuse.",
  ],
]

export function Capabilities() {
  return (
    <GrokSlide
      title="Six new model capabilities"
      className="flex-row gap-16"
      titleClassName="w-72 shrink-0 text-heading-40"
    >
      <Blob
        shape="circle"
        className="-start-24 -bottom-52 size-[26rem] fill-purple-700"
      />
      <div className="grid flex-1 grid-cols-2 gap-3">
        {CAPS.map(([name, body]) => (
          <div key={name} className="flex flex-col gap-1 bg-gray-100 p-6">
            <span className="text-label-20 text-gray-1000">{name}</span>
            <p className="text-copy-18 text-gray-900">{body}</p>
          </div>
        ))}
      </div>
    </GrokSlide>
  )
}

const TREE = [
  ["memory/", ""],
  ["  profile.md", "always in the prompt"],
  ["  log/2026-10.md", "dated facts, one per line"],
  ["skills/", ""],
  ["  linkedin-sourcing/", ""],
  ["    SKILL.md", "\u201cUse this when\u2026\u201d"],
  ["  weekly-metrics/", ""],
  ["    SKILL.md", ""],
  ["routines/", ""],
  ["  morning-brief", "prompt + weekdays 8:00"],
]

export function Files() {
  return (
    <GrokSlide title="What the agent knows lives in files">
      <div className="mt-10 flex items-start gap-10">
        <div className="flex flex-col gap-3">
          <CodePanel className="w-[42rem]">
            {TREE.map(([path, note], i) => (
              <span key={i} className="flex">
                <span className="w-[17rem]">{path}</span>
                <span className="text-gray-900">{note}</span>
              </span>
            ))}
          </CodePanel>
          <span className="text-label-13 text-gray-900">
            Simplified example
          </span>
        </div>
        <div className="flex flex-col gap-12">
          <ul className="flex list-disc flex-col gap-2 ps-5 text-copy-18 text-gray-1000 marker:text-gray-1000">
            <li>
              Models are extremely good at using Linux and running shell
              commands
            </li>
            <li>
              Plain text, so you and the agent can both read, search, and edit
              it
            </li>
            <li>
              The agent keeps it up to date. Tell it a preference once and it
              saves it to memory
            </li>
            <li>
              Skills load only when needed, so having many of them is cheap
            </li>
          </ul>
          <p className="text-copy-20 text-gray-1000">
            “Everything is computer”
          </p>
        </div>
      </div>
    </GrokSlide>
  )
}

const WAKERS = [
  "You, on any app",
  "A routine: schedule or webhook",
  "A Slack mention, DM, or thread",
  "A phone call or meeting",
  "Another agent",
  "Background work finishing",
  "A scheduled check-in",
]

export function Wakes() {
  // Seven sources fan into one router. Lines run from each box's end edge
  // (x 336) to the router's start edge (x 416, y 230 in the diagram box).
  return (
    <GrokSlide title="What wakes the agent">
      <div className="relative mt-8 h-[27rem]">
        <svg
          aria-hidden
          className="absolute inset-0 size-full stroke-gray-700"
          viewBox="0 0 1200 432"
          preserveAspectRatio="none"
          fill="none"
        >
          {WAKERS.map((_, i) => (
            <line key={i} x1="338" y1={26 + i * 62} x2="414" y2="214" />
          ))}
          <path d="M638 214h32M896 214h32" />
          <path d="M1024 138V86M1024 290v62" />
        </svg>
        <ul className="absolute start-0 top-0 flex w-[21rem] flex-col gap-3">
          {WAKERS.map((w) => (
            <Node key={w} className="h-[3.125rem]">
              {w}
            </Node>
          ))}
        </ul>
        <Node
          accent="soft"
          className="absolute start-[26rem] top-[10.5rem] h-24 w-[14rem] justify-center text-center"
        >
          Router: drops duplicates, picks the conversation
        </Node>
        <Node className="absolute start-[42rem] top-[10.5rem] h-24 w-[14rem] justify-center text-center">
          Conversation queue: one turn at a time
        </Node>
        <div className="absolute start-[58rem] top-[8.625rem] flex size-[9.5rem] items-center justify-center">
          <div className="absolute size-[6.75rem] rotate-45 border border-purple-700 bg-background-100" />
          <span className="relative text-center text-label-16 text-gray-1000">
            Anything
            <br />
            worth
            <br />
            saying?
          </span>
        </div>
        <Node
          accent="solid"
          className="absolute start-[56.5rem] top-0 h-20 w-[14.5rem] justify-center text-center"
        >
          Send a message to the right place
        </Node>
        <span className="absolute start-[65rem] top-[6rem] text-label-14 text-gray-900">
          yes
        </span>
        <span className="absolute start-[65rem] top-[19rem] text-label-14 text-gray-900">
          no
        </span>
        <Node className="absolute start-[56.5rem] top-[22rem] h-20 w-[14.5rem] justify-center">
          Stay quiet
        </Node>
      </div>
      <p className="mt-auto text-copy-18 text-gray-900">
        Every wake-up records where it came from, so the agent can tell whether
        you asked, a routine ran, or an outside service sent it.
      </p>
    </GrokSlide>
  )
}

// Black statement slide. It stays black in both themes: a .dark subtree on
// background-100 rather than a literal colour.
export function Statement({
  line,
  sub,
}: {
  line: React.ReactNode
  sub: string
}) {
  return (
    <div className="dark flex size-full flex-col bg-background-100 px-10 pt-8 pb-12">
      <h2 className="w-[54rem] text-heading-72 text-gray-1000">{line}</h2>
      <p className="mt-auto w-[48rem] text-copy-20 text-gray-900">{sub}</p>
    </div>
  )
}

export function Save() {
  return (
    <div className="dark flex size-full flex-col bg-background-100 px-10 pt-8">
      <h2 className="w-[40rem] text-heading-72 text-gray-1000">
        Save everything on the server.
      </h2>
      <p className="mt-8 text-copy-20 text-gray-900">
        The virtual machine can then always be rebuilt.
      </p>
    </div>
  )
}

export function Delete() {
  return (
    <Statement
      line="Delete the product."
      sub="Assume models will get much better. Build as little as you can around them, and remove what they no longer need."
    />
  )
}

const TOOLS = [
  "Shell",
  "Files",
  "Browser",
  "Desktop",
  "Memory",
  "Skills",
  "Helper agents",
  "Cloud agents",
  "App connectors",
  "Web search",
  "Image generation",
  "Screen recording",
]
const PLACES = ["Desktop", "Web", "Mobile", "Slack", "Email", "Voice"]
const RULES = [
  ["Thinking stays private", "The model's regular text is never shown to you"],
  ["Quiet is allowed", "If there's nothing new, it doesn't message you"],
  ["Rich messages", "Text, files, multiple choice, and secure password entry"],
  [
    "One less step",
    "The last message can end the turn without another model call",
  ],
]

export function OneTool() {
  return (
    <GrokSlide title="One tool for talking to you">
      <div className="mt-8 flex items-center gap-4">
        <div className="flex flex-col gap-2">
          <span className="text-label-14 text-gray-900">
            Tools for doing work
          </span>
          <div className="grid w-[31rem] grid-cols-3 gap-1.5">
            {TOOLS.map((t) => (
              <Node
                key={t}
                className="h-12 justify-center text-label-14 whitespace-nowrap"
              >
                {t}
              </Node>
            ))}
          </div>
        </div>
        <div className="mt-6 h-px w-8 bg-gray-700" />
        <Node
          accent="solid"
          className="mt-6 h-16 w-48 justify-center rounded-md text-label-20"
        >
          SendToUser
        </Node>
        <div className="mt-6 h-px w-8 bg-gray-700" />
        <div className="flex flex-col gap-2">
          <span className="text-label-14 text-gray-900">
            Where your messages show up
          </span>
          <div className="grid w-[24rem] grid-cols-2 gap-1.5">
            {PLACES.map((p) => (
              <Node
                key={p}
                accent="soft"
                className="h-10 justify-center rounded-md text-label-14"
              >
                {p}
              </Node>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-10 grid grid-cols-4 gap-3">
        {RULES.map(([t, b]) => (
          <div key={t} className="flex h-40 flex-col gap-2 bg-gray-100 p-6">
            <span className="text-label-20 text-gray-1000">{t}</span>
            <p className="text-copy-16 text-gray-900">{b}</p>
          </div>
        ))}
      </div>
    </GrokSlide>
  )
}

const STEPS = [
  "What it already knows",
  "An app's API (connector)",
  "Web search",
  "Its own signed-in browser",
  "The full desktop",
  "Ask you",
]

export function Cheapest() {
  return (
    <GrokSlide title="Try the cheapest option first">
      <p className="mt-4 text-copy-20 text-gray-900">
        If a connector is broken, the agent shouldn&apos;t work around it with
        the browser. It should tell you and ask.
      </p>
      <div className="mt-auto flex items-end gap-4">
        {STEPS.map((s, i) => {
          const last = i === STEPS.length - 1
          return (
            <div
              key={s}
              style={{ height: 100 + i * 64 }}
              className={cn(
                "relative flex flex-1 flex-col gap-1 overflow-hidden rounded-sm border p-4",
                last
                  ? "border-purple-700 bg-purple-100"
                  : "border-amber-400 bg-amber-100"
              )}
            >
              <span
                className={cn(
                  "text-label-14",
                  last ? "text-purple-900" : "text-gray-900"
                )}
              >
                {i + 1}
              </span>
              <span className="text-label-18 text-gray-1000">{s}</span>
              {last && (
                <Blob
                  shape="cloud"
                  className="-end-6 top-24 size-32 fill-purple-700"
                />
              )}
            </div>
          )
        })}
      </div>
      <div className="mt-4 h-px bg-gray-alpha-500" />
      <span className="mt-3 self-end text-label-14 text-gray-900">
        Slower, more expensive, and riskier
      </span>
    </GrokSlide>
  )
}

const HELPERS = [
  ["General helper", "Shell, web, app connectors, cloud agents"],
  ["Computer-use helper", "Browser and desktop, one task at a time"],
  ["Video helper", "Watches and reviews video files"],
  ["Cloud coding agent", "Code changes in its own virtual machine"],
]

export function Helpers() {
  return (
    <GrokSlide title="One main agent, many helpers">
      <div className="relative mt-8 h-[25rem]">
        <svg
          aria-hidden
          viewBox="0 0 1200 400"
          className="absolute inset-0 size-full stroke-gray-700"
          fill="none"
        >
          <path d="M120 160h52" />
          {HELPERS.map((_, i) => (
            <line key={i} x1="490" y1="160" x2="598" y2={36 + i * 104} />
          ))}
          <path d="M340 262v66h430v-24" strokeDasharray="4 4" />
        </svg>
        <Node className="absolute start-0 top-[7.5rem] h-20 w-28 justify-center text-label-20">
          You
        </Node>
        <div className="absolute start-[11rem] top-[3.5rem] flex h-[12.5rem] w-[19rem] flex-col justify-center gap-3 rounded-sm border border-purple-700 bg-purple-100 p-6">
          <span className="text-heading-24 text-gray-1000">Main agent</span>
          <p className="text-copy-16 text-gray-1000">
            Answers quick questions itself. Hands bigger tasks to a helper, so
            it can keep talking to you.
          </p>
        </div>
        <span className="absolute start-[30.5rem] -top-4 w-28 text-label-13 text-gray-900">
          Hands off a complete task description
        </span>
        <ul className="absolute start-[37.5rem] top-0 flex w-[37rem] flex-col gap-3">
          {HELPERS.map(([n, d]) => (
            <li
              key={n}
              className="flex h-[5.75rem] flex-col justify-center gap-1 bg-gray-100 px-5"
            >
              <span className="text-label-18 text-gray-1000">{n}</span>
              <span className="text-label-14 text-gray-900">{d}</span>
            </li>
          ))}
        </ul>
        <span className="absolute start-[22rem] top-[21.25rem] bg-background-100 px-2 text-label-13 text-gray-900">
          Gets back a short report
        </span>
      </div>
      <div className="mt-auto grid grid-cols-4 gap-3">
        {[
          "A to-do list tracks every request",
          "Check on a helper",
          "Send a helper a message",
          "Stop all helpers",
        ].map((t) => (
          <Node
            key={t}
            className="h-11 justify-center bg-background-100 text-label-14"
          >
            {t}
          </Node>
        ))}
      </div>
    </GrokSlide>
  )
}

const ROW = 26
function Cells({ parts }: { parts: [number, string][] }) {
  const cells = parts.flatMap(([n, c]) => Array.from({ length: n }, () => c))
  return (
    <div className="grid grid-cols-[repeat(26,1fr)] gap-1.5">
      {cells.map((c, i) => (
        <span key={i} className={cn("aspect-square", c)} />
      ))}
    </div>
  )
}

const FREE = "border border-gray-alpha-400"
export function ToolSearch() {
  const legend: [string, string][] = [
    ["bg-gray-1000", "System prompt"],
    ["bg-purple-700", "Tool details"],
    ["bg-purple-400", "Tool names"],
    ["bg-gray-300", "Conversation"],
    [FREE, "Free space"],
  ]
  return (
    <GrokSlide title="Load tool details only when needed">
      <div className="mt-6 flex gap-8">
        {legend.map(([c, l]) => (
          <span
            key={l}
            className="flex items-center gap-2 text-label-14 text-gray-900"
          >
            <span className={cn("size-4", c)} />
            {l}
          </span>
        ))}
      </div>
      <span className="mt-6 text-label-16 text-gray-1000">
        Every tool loaded up front
      </span>
      <div className="mt-2">
        <Cells
          parts={[
            [6, "bg-gray-1000"],
            [ROW * 3 - 6 - 8, "bg-purple-700"],
            [8 + 18, "bg-gray-300"],
            [8, FREE],
          ]}
        />
      </div>
      <span className="mt-6 text-label-16 text-gray-1000">
        Names first, details on demand
      </span>
      <div className="mt-2">
        <Cells
          parts={[
            [6, "bg-gray-1000"],
            [6, "bg-purple-700"],
            [2, "bg-purple-400"],
            [12 + 12, "bg-gray-300"],
            [ROW * 4 - 38, FREE],
          ]}
        />
      </div>
    </GrokSlide>
  )
}

const LANES = [
  ["A big turn ends", "The prompt was over 100,000 tokens"],
  ["About 10 minutes pass", "The provider's cache is still warm"],
  [
    "Write a summary",
    "Uses the same start of the prompt, so it reuses the cache",
  ],
  ["Your next message", "Starts from the short summary"],
]

export function Summarize() {
  return (
    <GrokSlide title="Summarize while you're away">
      <div className="relative mt-20 grid grid-cols-4">
        <div className="absolute inset-x-4 top-[3.25rem] h-px bg-gray-alpha-500" />
        {LANES.map(([t, b]) => (
          <div
            key={t}
            className="relative flex flex-col items-center gap-4 text-center"
          >
            <span className="text-label-20 text-gray-1000">{t}</span>
            <span className="size-5 rounded-full bg-purple-700" />
            <p className="w-60 text-copy-16 text-gray-900">{b}</p>
          </div>
        ))}
      </div>
      <div className="mt-auto grid grid-cols-3 gap-3">
        {[
          "Skipped if background work is about to wake the agent anyway",
          "The agent's last few messages to you are kept word for word",
          "If a turn gets too long, it can summarize in the middle",
        ].map((t) => (
          <p
            key={t}
            className="h-32 bg-gray-100 p-6 text-copy-18 text-gray-1000"
          >
            {t}
          </p>
        ))}
      </div>
    </GrokSlide>
  )
}

const WEB = ["A server", "A database", "A cache", "A CRUD interface"]
const AGENT = [
  "Durable workflows",
  "Can use a computer",
  "Memory and skills",
  "Triggers and scheduled jobs",
  "Connectors and auth",
  "Text and voice channels",
  "Payments and identity",
  "Evals and observability",
]

export function Blocks() {
  return (
    <GrokSlide title="The new building blocks">
      <div className="mt-10 flex items-center gap-6">
        <div className="flex w-[22rem] flex-col gap-3 rounded-md bg-gray-100 p-5">
          <span className="text-label-16 text-gray-900">Every web app had</span>
          {WEB.map((w) => (
            <Node
              key={w}
              className="h-11 justify-center rounded-md bg-background-100 text-label-14"
            >
              {w}
            </Node>
          ))}
        </div>
        <div className="h-px w-12 bg-gray-700" />
        <div className="flex flex-1 flex-col gap-3 rounded-md border border-purple-600 bg-purple-100 p-5">
          <span className="text-label-16 text-purple-1000">
            Every agent product will have
          </span>
          <div className="grid grid-cols-2 gap-3">
            {AGENT.map((a) => (
              <div
                key={a}
                className="flex h-11 items-center justify-center rounded-md border border-purple-600 bg-background-100 text-label-14 text-purple-1000"
              >
                {a}
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-6 text-copy-16 text-gray-900">
        Many products will look alike but build these pieces very differently.
        Expect a long tail of specialized, best-in-class versions of each.
      </p>
    </GrokSlide>
  )
}

export function Thanks() {
  return (
    <div className="dark relative flex size-full flex-col overflow-hidden bg-background-100 px-10 pt-8">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 60% at 75% 95%, var(--ds-gray-alpha-500), transparent 60%), radial-gradient(80% 40% at 40% 110%, var(--ds-gray-alpha-300), transparent 70%)",
        }}
      />
      <h2 className="relative text-heading-72 text-gray-1000">Thank you</h2>
      <p className="relative mt-4 text-label-20 text-gray-900">
        Questions? · Lee Robinson · @leerob
      </p>
    </div>
  )
}
