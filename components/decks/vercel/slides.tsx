import * as React from "react"
import {
  IconAsterisk,
  IconBraces,
  IconBrandOpenai,
  IconCopy,
  IconCpu,
  IconDatabase,
  IconFolder,
  IconLink,
  IconPercentage,
  IconSettings,
  IconSparkles,
  IconTerminal2,
} from "@tabler/icons-react"

import { cn } from "@/lib/utils"
import {
  ProductMark,
  ShipSlide,
  Triangle,
  Zoom,
} from "@/components/decks/vercel/parts"

// Vercel Ship 2025 and Ship 26 (London, New York, San Francisco). Black
// stage, one phrase or number per screen, small mono uppercase captions and
// hairline diagrams. Every coordinate is read off the 1280×720 captures.

export function ShipThings() {
  return (
    <ShipSlide event="25">
      <h1 className="absolute inset-x-0 top-[294px] text-center text-heading-48 text-gray-1000">
        You can just ship things.
      </h1>
    </ShipSlide>
  )
}

const STATS_25 = [
  ["32M", "Active domains"],
  ["140B", "Weekly requests"],
  ["1T", "Fluid invocations"],
]

export function Stats25() {
  return (
    <ShipSlide event="25">
      <div className="absolute start-[147px] top-[294px] flex">
        {STATS_25.map(([n, label]) => (
          <div key={n} className="flex w-[226px] flex-col items-center gap-6">
            <Zoom scale={1.3} className="text-heading-72 text-gray-1000">
              {n}
            </Zoom>
            <span className="text-label-16 text-gray-1000">{label}</span>
          </div>
        ))}
      </div>
    </ShipSlide>
  )
}

export function Deployments() {
  return (
    <ShipSlide event="SF">
      <div className="absolute inset-x-0 top-[160px] flex flex-col items-center">
        <Zoom scale={2.6} className="text-heading-72 text-gray-1000">
          1B
        </Zoom>
        <span className="mt-6 text-heading-32 text-gray-900">Deployments</span>
      </div>
      <span className="absolute inset-x-0 top-[552px] text-center text-label-14-mono text-gray-1000">
        LAST 4 MONTHS
      </span>
    </ShipSlide>
  )
}

// The chart's points, read off the capture.
const CURVE: [number, number][] = [
  [185, 540],
  [262, 517],
  [340, 502],
  [412, 506],
  [484, 488],
  [554, 435],
  [624, 438],
  [690, 378],
  [756, 280],
  [822, 207],
  [888, 183],
  [951, 177],
]

export function Agents17x() {
  return (
    <ShipSlide event="LDN">
      <div className="absolute start-[170px] top-[74px]">
        <Zoom
          scale={2.2}
          align="start"
          className="text-heading-72 text-gray-1000"
        >
          17X
        </Zoom>
        <p className="ms-3 mt-2 text-heading-24 text-gray-900">
          More deployments triggered by agents
        </p>
      </div>
      <svg
        viewBox="0 0 1280 720"
        aria-hidden
        className="absolute inset-0 size-full"
      >
        <polyline
          points={CURVE.map((p) => p.join(",")).join(" ")}
          className="fill-none stroke-gray-1000"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {[CURVE[0], CURVE[CURVE.length - 1]].map(([x, y]) => (
          <rect
            key={x}
            x={x - 4}
            y={y - 4}
            width="8"
            height="8"
            className="fill-gray-1000"
          />
        ))}
      </svg>
      <span className="absolute start-[180px] top-[478px] text-label-16-mono text-gray-900">
        2.9%
      </span>
      <span className="absolute start-[914px] top-[116px] text-label-16-mono text-gray-900">
        50.1%
      </span>
    </ShipSlide>
  )
}

export function Generation() {
  return (
    <ShipSlide event="NYC">
      <div className="absolute inset-x-0 top-[242px] flex flex-col items-center">
        <Zoom scale={1.15} lh={56} className="text-heading-56 text-gray-900">
          Every new generation of software demands
        </Zoom>
        <Zoom scale={2.8} lh={20} className="text-label-16-mono text-gray-1000">
          a new generation of infrastructure
        </Zoom>
      </div>
    </ShipSlide>
  )
}

export function Think() {
  return (
    <ShipSlide event="NYC">
      <div className="absolute inset-x-0 top-[198px] flex flex-col items-center gap-3">
        <Zoom scale={1.12} className="text-heading-72 text-gray-900">
          We’re building software
        </Zoom>
        <Zoom scale={3.3} lh={20} className="text-label-16-mono text-gray-1000">
          that can think.
        </Zoom>
      </div>
    </ShipSlide>
  )
}

export function CompanyBuilding() {
  return (
    <ShipSlide event="SF">
      <div className="absolute inset-x-0 top-[222px]">
        <Zoom scale={1.25} className="text-heading-72 text-gray-1000">
          Company building
        </Zoom>
        <Zoom scale={1.25} className="text-heading-72 text-gray-1000">
          is <span className="text-gray-900">agent</span> building
        </Zoom>
      </div>
    </ShipSlide>
  )
}

export function AgenticInfrastructure() {
  return (
    <ShipSlide event="NYC">
      {/* The glow: hue blobs from the ramp around a gray-1000 core, blurred.
          The ds vars flip with the theme like the utilities do. */}
      <div
        aria-hidden
        className="absolute start-[360px] top-[70px] h-[420px] w-[520px] blur-2xl"
        style={{
          background: [
            "radial-gradient(24% 26% at 51% 56%, var(--ds-gray-1000) 35%, transparent 100%)",
            "radial-gradient(18% 20% at 44% 34%, var(--ds-gray-1000) 0%, transparent 100%)",
            "radial-gradient(24% 30% at 30% 52%, var(--ds-red-700), transparent 100%)",
            "radial-gradient(26% 28% at 38% 30%, var(--ds-pink-700), transparent 100%)",
            "radial-gradient(22% 28% at 70% 58%, var(--ds-blue-700), transparent 100%)",
            "radial-gradient(22% 24% at 60% 30%, var(--ds-purple-700), transparent 100%)",
            "radial-gradient(12% 12% at 54% 80%, var(--ds-green-700), transparent 100%)",
          ].join(", "),
        }}
      />
      <Triangle className="absolute start-[572px] top-[186px] w-[178px] fill-background-100" />
      <h1 className="absolute inset-x-0 top-[428px] text-center text-heading-56 text-gray-1000">
        Agentic Infrastructure
      </h1>
    </ShipSlide>
  )
}

function Pinch() {
  // The bright pinch between two stacked panels: a stub and a fading bar.
  return (
    <div aria-hidden className="relative flex h-5 justify-center">
      <div className="w-px bg-gray-1000" />
      <div
        className="absolute inset-x-[30%] top-1/2 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, var(--ds-gray-alpha-700), transparent)",
        }}
      />
    </div>
  )
}

const STACK = ["Frontends", "Backends", "Agents"]

export function Stack() {
  return (
    <ShipSlide event="NYC">
      <div className="absolute start-[280px] top-[18px] flex items-center gap-1">
        <Triangle className="w-7" />
        <span className="text-heading-32 text-gray-1000">Vercel</span>
      </div>
      <div className="absolute start-[282px] top-[100px] w-[758px]">
        {STACK.map((s) => (
          <React.Fragment key={s}>
            <div className="flex h-[74px] items-center rounded-lg border border-gray-alpha-500 px-9 text-heading-20 text-gray-1000">
              {s}
            </div>
            <Pinch />
          </React.Fragment>
        ))}
        <div className="flex h-[174px] flex-col justify-center gap-6 rounded-lg border border-gray-alpha-500 px-9">
          <span className="text-heading-56 text-gray-1000">
            Databases &amp; Integrations
          </span>
          <div className="flex justify-between pe-12">
            {["Amazon Aurora", "auth0", "Sanity", "shopify"].map((l) => (
              <span key={l} className="text-heading-24 text-gray-1000">
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </ShipSlide>
  )
}

const LAYERS = [
  {
    icon: IconPercentage,
    label: ["CONNECT", "TO MODELS"],
    cells: [
      {
        mark: (
          <ProductMark name="AI" badge="SDK" nameClassName="text-heading-24" />
        ),
        n: "16M+",
        unit: ["WEEKLY", "DOWNLOADS"],
      },
      {
        mark: (
          <ProductMark
            name="AI"
            badge="GATEWAY"
            nameClassName="text-heading-24"
          />
        ),
        n: "1T+",
        unit: ["DAILY", "TOKENS"],
      },
    ],
  },
  {
    icon: IconTerminal2,
    label: ["EXECUTE COMPLEX", "WORKFLOWS"],
    cells: [
      {
        mark: (
          <ProductMark
            name={
              <span className="flex items-center gap-1.5">
                <Triangle className="w-4" />
                Workflow
              </span>
            }
            nameClassName="text-heading-20"
          />
        ),
        n: "256M+",
        unit: ["STEPS"],
      },
      {
        mark: (
          <ProductMark
            name={
              <span className="flex items-center gap-1.5">
                <IconTerminal2 className="size-5" stroke={1.5} />
                Sandbox
              </span>
            }
            nameClassName="text-heading-20"
          />
        ),
        n: "20M+",
        unit: ["MONTHLY", "INVOCATIONS"],
      },
    ],
  },
  {
    icon: IconLink,
    label: ["CONNECT TO", "DATA & APPS"],
    cells: [
      {
        mark: <ProductMark name="Connect" nameClassName="text-heading-20" />,
        n: "20+",
        unit: ["CONNECTORS"],
      },
      {
        mark: (
          <ProductMark
            name="Chat"
            badge="SDK"
            nameClassName="text-heading-20"
          />
        ),
        n: "25+",
        unit: ["ADAPTERS"],
      },
    ],
  },
]

export function AgentStack() {
  return (
    <ShipSlide event="NYC">
      <h1 className="absolute start-[122px] top-[228px] w-56 text-heading-56 text-gray-1000">
        Agent stack
      </h1>
      <div className="absolute start-[358px] top-[22px] flex h-[532px] w-[842px] flex-col divide-y divide-gray-alpha-500 border border-gray-alpha-500">
        {LAYERS.map(({ icon: Icon, label, cells }) => (
          <div key={label[0]} className="flex flex-1 items-stretch gap-3 p-3">
            <div className="flex w-[228px] flex-col justify-center gap-4 ps-6">
              <Icon className="size-5 text-gray-1000" stroke={1.5} />
              <span className="text-label-16-mono text-gray-1000">
                {label[0]}
                <br />
                {label[1]}
              </span>
            </div>
            {cells.map((c) => (
              <div
                key={c.n}
                className="flex flex-1 flex-col justify-between rounded-md border border-dotted border-gray-alpha-500 px-5 pt-4 pb-5"
              >
                {c.mark}
                <div className="flex items-end justify-between">
                  <Zoom
                    scale={2.2}
                    lh={20}
                    align="start"
                    className="text-label-16-mono text-gray-1000"
                  >
                    {c.n}
                  </Zoom>
                  <span className="text-end text-label-16-mono text-gray-1000">
                    {c.unit.map((u) => (
                      <span key={u} className="block">
                        {u}
                      </span>
                    ))}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </ShipSlide>
  )
}

// AI SDK fan-out: column x ranges and row centres from the capture.
const COLS: [number, number, string | null][] = [
  [329, 479, null],
  [541, 761, "INVOKE TOOLS"],
  [820, 958, "STREAM"],
  [1022, 1198, "PARSE DATA"],
]
const ROWS = [
  { y: 175, Icon: IconAsterisk },
  { y: 289, Icon: IconSparkles },
  { y: 403, Icon: IconBrandOpenai },
]

export function AiSdk() {
  return (
    <ShipSlide event="NYC">
      <ProductMark
        name="AI"
        badge="SDK"
        className="absolute start-[296px] top-[34px]"
      />
      <div className="absolute start-[294px] top-[98px] h-[380px] w-[941px] border border-gray-alpha-500" />
      <div className="absolute start-[122px] top-[250px] flex h-[76px] w-[144px] items-center justify-center rounded-md bg-gray-1000 text-label-16 text-background-100">
        AGENT
      </div>
      <svg
        viewBox="0 0 1280 720"
        aria-hidden
        className="absolute inset-0 size-full"
      >
        <defs>
          <marker
            id="vercel-arrow"
            viewBox="0 0 8 8"
            refX="8"
            refY="4"
            markerWidth="8"
            markerHeight="8"
            orient="auto"
          >
            <path d="M0 0 8 4 0 8Z" className="fill-gray-1000" />
          </marker>
        </defs>
        <g className="stroke-gray-1000" strokeWidth="1.5" fill="none">
          <path d="M266 289H296M296 175V403" />
          {ROWS.map(({ y }) => (
            <React.Fragment key={y}>
              <path
                d={`M296 ${y}H${COLS[0][0] - 2}`}
                markerEnd="url(#vercel-arrow)"
              />
              {COLS.slice(1).map(([x0], i) => (
                <path
                  key={x0}
                  d={`M${COLS[i][1]} ${y}H${x0 - 2}`}
                  markerEnd="url(#vercel-arrow)"
                />
              ))}
            </React.Fragment>
          ))}
        </g>
      </svg>
      {ROWS.map(({ y, Icon }) =>
        COLS.map(([x0, x1, label]) => (
          <div
            key={`${y}-${x0}`}
            className="absolute flex h-[76px] items-center justify-center rounded-md border border-gray-alpha-500 text-label-16-mono text-gray-1000"
            style={{ insetInlineStart: x0, top: y - 38, width: x1 - x0 }}
          >
            {label ? (
              <Zoom scale={1.2} lh={20} className="text-label-16-mono">
                {label}
              </Zoom>
            ) : (
              <Icon className="size-6" stroke={1.5} />
            )}
          </div>
        ))
      )}
    </ShipSlide>
  )
}

const CODE: React.ReactNode[] = [
  <>
    <span className="text-pink-900">import</span> {"{ "}
    <span className="text-blue-900">streamText</span>
    {" }"} <span className="text-pink-900">from</span>{" "}
    <span className="text-green-900">&apos;ai&apos;</span>
  </>,
  "",
  <>
    <span className="text-pink-900">const</span> result ={" "}
    <span className="text-blue-900">streamText</span>({"{"}
  </>,
  <>
    {"  "}model:{" "}
    <span className="text-green-900">&apos;openai/gpt-5.5&apos;</span>,
  </>,
  <>
    {"  "}prompt:{" "}
    <span className="text-green-900">&apos;Why is the sky blue?&apos;</span>
  </>,
  "})",
  "",
  "",
  "",
]

export function Gateway() {
  return (
    <ShipSlide
      event="NYC"
      product={
        <ProductMark
          name="AI"
          badge="GATEWAY"
          nameClassName="text-heading-24"
          className="ms-12 -mt-2"
        />
      }
    >
      <h1 className="absolute start-[118px] top-[156px] text-heading-56 text-gray-1000">
        The token
        <br />
        delivery network
      </h1>
      <p className="absolute start-[122px] top-[304px] w-[27rem] text-copy-18 text-gray-1000">
        Manages model routing, provider failover, and secure access to
        embeddings or retrieval.
      </p>
      <div className="absolute start-[703px] top-[88px] h-[232px] w-[497px] rounded-md border border-gray-alpha-400">
        <div className="flex gap-6 px-4 pt-2.5 text-label-12">
          <span className="text-gray-1000">AI SDK</span>
          <span className="text-gray-900">Python</span>
          <span className="text-gray-900">OpenAI HTTP</span>
        </div>
        <IconCopy
          className="absolute end-4 top-12 size-4 text-gray-900"
          stroke={1.5}
        />
        <ol className="mt-5 px-4">
          {CODE.map((line, i) => (
            <li
              key={i}
              className="flex gap-4 text-label-12-mono text-gray-1000"
            >
              <span className="w-2 text-gray-900">{i + 1}</span>
              <span className="whitespace-pre">{line}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="absolute start-[706px] top-[338px] flex items-center gap-5 text-label-12 text-gray-1000">
        <span>Use it with</span>
        <span className="flex items-center gap-1 rounded-full border border-gray-alpha-500 px-3 py-1.5">
          <IconBrandOpenai className="size-3.5" stroke={1.5} />
          OpenAI
        </span>
        <span className="text-gray-900">xAI</span>
        <span className="text-gray-900">Anthropic</span>
        <span>
          and <span className="underline">many more</span>
        </span>
      </div>
      <div
        className="absolute inset-x-[120px] top-[504px] flex justify-between"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 25%, black 75%, transparent)",
        }}
      >
        {["Adapta", "mercado libre", "zapier", "Poke", "Browserbase"].map(
          (l) => (
            <span key={l} className="text-heading-24 text-gray-1000">
              {l}
            </span>
          )
        )}
      </div>
    </ShipSlide>
  )
}

export function Tokens() {
  return (
    <ShipSlide event="SF">
      <ProductMark
        name="AI"
        badge="GATEWAY"
        nameClassName="text-heading-24"
        className="absolute inset-x-0 top-[68px] justify-center"
      />
      <div className="absolute inset-x-0 top-[282px] flex flex-col items-center">
        <Zoom
          scale={1.3}
          className="text-heading-72 text-gray-1000 tabular-nums"
        >
          4,000,000,000,000
        </Zoom>
        <div className="mt-8">
          <Zoom
            scale={1.6}
            lh={20}
            className="text-label-16-mono text-gray-900"
          >
            TOKENS PER DAY
          </Zoom>
        </div>
      </div>
    </ShipSlide>
  )
}

const STATS_NYC = [
  ["2X+", "Agent workloads"],
  ["20T+", "Tokens per month"],
]

export function Workloads() {
  return (
    <ShipSlide event="NYC">
      <div className="absolute inset-x-[120px] top-[136px] grid grid-cols-2">
        {STATS_NYC.map(([n, label]) => (
          <div key={n} className="flex flex-col items-center gap-6">
            <Zoom scale={2.6} className="text-heading-72 text-gray-1000">
              {n}
            </Zoom>
            <span className="text-heading-32 text-gray-900">{label}</span>
          </div>
        ))}
      </div>
    </ShipSlide>
  )
}

const FLUID = [
  ["30 MIN", "DURATION"],
  ["5 GB", "FUNCTION", "SIZE"],
  ["VPC", "PEERING", "AND VPNs"],
  ["DOCKER", "SUPPORT"],
  ["VERCEL", "SERVICES"],
  ["OS", "FLEXIBILITY"],
  ["REAL NODE", "& PYTHON"],
  ["LARGE", "UPLOADS"],
  ["WEBSOCKETS"],
  ["ACTIVE CPU", "PRICING"],
]

export function Fluid() {
  return (
    <ShipSlide event="NYC">
      <div className="absolute inset-x-0 top-[64px] flex items-center justify-center gap-3">
        <IconCpu className="size-12 text-gray-1000" stroke={2} />
        <span className="text-heading-24 text-gray-1000">
          Fluid <span className="text-label-16-mono">2.0</span>
          <br />
          Compute
        </span>
      </div>
      <div className="absolute start-[182px] top-[190px] grid w-[952px] grid-cols-5 gap-x-5 gap-y-4">
        {FLUID.map((lines) => (
          <div
            key={lines.join()}
            className="flex h-[146px] items-center justify-center rounded-xl border border-gray-alpha-500 text-center text-label-16-mono text-gray-1000"
          >
            <span>
              {lines.map((l) => (
                <Zoom
                  key={l}
                  scale={1.15}
                  lh={22}
                  className="text-label-16-mono"
                >
                  {l}
                </Zoom>
              ))}
            </span>
          </div>
        ))}
      </div>
    </ShipSlide>
  )
}

export function Price() {
  return (
    <ShipSlide event="NYC">
      <div className="absolute inset-x-[220px] top-[196px] grid grid-cols-2">
        <div className="flex flex-col items-center gap-8">
          <div className="relative">
            <Zoom
              scale={10}
              lh={20}
              className="text-label-16-mono text-gray-900"
            >
              15¢
            </Zoom>
            <div className="absolute inset-x-[-150px] top-[78px] h-2 bg-gray-900" />
          </div>
          <span className="text-heading-32 text-gray-900">CPU-hour</span>
        </div>
        <div className="flex flex-col items-center gap-8">
          <Zoom
            scale={10}
            lh={20}
            className="text-label-16-mono text-gray-1000"
          >
            58¢
          </Zoom>
          <span className="text-heading-32 text-gray-900">CPU-hour on EC2</span>
        </div>
      </div>
      <p className="absolute inset-x-0 top-[544px] text-center text-label-20 text-gray-1000">
        Based on average 8% attained utilization
      </p>
    </ShipSlide>
  )
}

export function Quote() {
  return (
    <ShipSlide event="NYC">
      <div className="absolute inset-x-0 top-[66px] flex justify-center">
        <Zoom scale={1.6} className="text-heading-72 text-gray-1000">
          “
        </Zoom>
      </div>
      <blockquote className="absolute inset-x-0 top-[208px]">
        <Zoom scale={1.08} lh={56} className="text-heading-56 text-gray-900">
          Everyone says Vercel is expensive,
        </Zoom>
        <Zoom scale={1.08} lh={56} className="text-heading-56 text-gray-1000">
          but our costs are 3-4x lower
        </Zoom>
        <Zoom scale={1.08} lh={56} className="text-heading-56 text-gray-1000">
          than when we self-hosted.
        </Zoom>
      </blockquote>
      <div className="absolute inset-x-0 top-[464px] flex flex-col items-center">
        <span className="text-label-14 text-gray-1000">◆◆</span>
        <span className="text-heading-24 text-gray-1000">DURABLE</span>
      </div>
    </ShipSlide>
  )
}

const SANDBOXES: [string, boolean, string, string, string][] = [
  [
    "amber-theoretical-heverfly-Ba6j75",
    true,
    "2x CPU · 4 GiB",
    "1m 10s ago",
    "1m 10s ago",
  ],
  [
    "amber-uniform-amphibian-qvnveo",
    false,
    "2x CPU · 4 GiB",
    "1m 11s ago",
    "31m 11s ago",
  ],
  [
    "amaranth-remaining-asp-L8HHMV",
    true,
    "4x CPU · 8 GiB",
    "1m 11s ago",
    "1m 11s ago",
  ],
  [
    "coffee-likely-walrus-4TqcKi",
    false,
    "2x CPU · 4 GiB",
    "1m 11s ago",
    "31m 12s ago",
  ],
  [
    "blue-corresponding-reptile-3qr1Fk",
    false,
    "2x CPU · 4 GiB",
    "1m 12s ago",
    "31m 13s ago",
  ],
  [
    "tan-weary-hornet-P4fzbZ",
    false,
    "2x CPU · 4 GiB",
    "1m 12s ago",
    "31m 13s ago",
  ],
  [
    "bronze-military-rat-ENq268",
    true,
    "2x CPU · 4 GiB",
    "1m 13s ago",
    "1m 13s ago",
  ],
  [
    "green-selfish-lion-QqHN5E",
    false,
    "2x CPU · 4 GiB",
    "1m 13s ago",
    "31m 14s ago",
  ],
  [
    "coral-tricky-platypus-Ec4uKk",
    true,
    "2x CPU · 4 GiB",
    "1m 13s ago",
    "1m 13s ago",
  ],
  [
    "rose-informal-heron-uKUGUk",
    false,
    "2x CPU · 4 GiB",
    "1m 14s ago",
    "31m 15s ago",
  ],
  [
    "plum-delighted-marmot-mtPZYf",
    true,
    "2x CPU · 4 GiB",
    "1m 14s ago",
    "1m 14s ago",
  ],
  [
    "olive-dear-bat-txzftP",
    false,
    "2x CPU · 4 GiB",
    "1m 14s ago",
    "31m 15s ago",
  ],
]

export function Sandbox() {
  return (
    <ShipSlide
      event="LDN"
      product={
        <span className="-mt-1.5 flex items-center gap-1.5 text-heading-24 text-gray-1000">
          <IconTerminal2 className="size-7" stroke={1.5} />
          Sandbox
        </span>
      }
    >
      <h1 className="absolute start-[76px] top-[194px] text-heading-64 text-gray-1000">
        The safest way
        <br />
        to run code
        <br />
        you didn’t write.
      </h1>
      <p className="absolute start-[78px] top-[410px] w-[26rem] text-copy-18 text-gray-900">
        Modern apps increasingly need to execute code they didn’t author. From
        AI agents, customer scripts, or dynamic systems.
      </p>
      <div
        className="absolute start-[632px] top-[175px] h-[296px] w-[555px] overflow-hidden rounded-md border border-gray-alpha-400"
        style={{
          maskImage: "linear-gradient(to bottom, black 70%, transparent)",
        }}
      >
        <div className="flex items-center justify-between border-b border-gray-alpha-400 px-3 py-2 text-label-12 text-gray-900">
          <span>⌕ Search sandboxes…</span>
          <span className="flex gap-4">
            <span>Tags</span>
            <span>Last Used</span>
          </span>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-alpha-400">
              {["Name", "Status", "Resources", "Last Used", "Created At"].map(
                (h) => (
                  <th
                    key={h}
                    className="h-7 ps-3 text-start text-label-12 text-gray-900"
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {SANDBOXES.map(([name, running, res, used, created]) => (
              <tr
                key={name}
                className="border-b border-gray-alpha-400 text-label-12 text-gray-900"
              >
                <td className="h-[19.5px] ps-3 text-gray-1000">{name}</td>
                <td className="ps-3">
                  <span className="flex items-center gap-1.5">
                    <span
                      className={cn(
                        "size-1.5 rounded-full",
                        running ? "bg-red-800" : "bg-gray-700"
                      )}
                    />
                    {running ? "Running" : "Stopped"}
                  </span>
                </td>
                <td className="ps-3">{res}</td>
                <td className="ps-3">{used}</td>
                <td className="ps-3">{created}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="absolute inset-x-[80px] top-[600px] flex items-center justify-between">
        {["MUX", "FLORA", "DOORDASH", "durable", "Whop"].map((l) => (
          <span key={l} className="text-heading-24 text-gray-1000">
            {l}
          </span>
        ))}
      </div>
    </ShipSlide>
  )
}

// Connect's hub: branches leave the ring and fan out to four integrations.
const BRANCHES = [
  {
    d: "M817 305H850Q866 305 872 290L882 262",
    at: [891, 237],
    Icon: IconSettings,
  },
  {
    d: "M818 312H930Q944 312 952 300L960 288",
    at: [968, 270],
    Icon: IconDatabase,
  },
  {
    d: "M818 318H930Q944 318 952 330L960 345",
    at: [968, 360],
    Icon: IconFolder,
  },
  {
    d: "M817 323H850Q866 323 872 338L882 370",
    at: [891, 392],
    Icon: IconBraces,
  },
]

export function Connect() {
  return (
    <ShipSlide event="LDN">
      <span className="absolute start-[90px] top-[186px] flex items-center gap-2 text-heading-24 text-gray-1000">
        <IconLink className="size-7" stroke={1.5} />
        Connect
      </span>
      <h1 className="absolute start-[94px] top-[256px] text-heading-48 text-gray-1000">
        Secure connections
        <br />
        to every integration
        <br />
        your agent needs
      </h1>
      <svg
        viewBox="0 0 1280 720"
        aria-hidden
        className="absolute inset-0 size-full"
      >
        <defs>
          <linearGradient id="vercel-lead" x1="0" x2="1">
            <stop offset="0" stopColor="var(--ds-gray-1000)" stopOpacity="0" />
            <stop offset="1" stopColor="var(--ds-gray-1000)" />
          </linearGradient>
        </defs>
        <path d="M570 314H750" stroke="url(#vercel-lead)" strokeWidth="2" />
        <circle
          cx="784"
          cy="314"
          r="33"
          className="fill-none stroke-gray-1000"
          strokeWidth="2"
        />
        <g className="fill-none stroke-gray-1000" strokeWidth="1.5">
          {BRANCHES.map((b) => (
            <path key={b.d} d={b.d} />
          ))}
        </g>
      </svg>
      <IconLink
        className="absolute start-[773px] top-[303px] size-[22px] text-gray-1000"
        stroke={1.75}
      />
      {BRANCHES.map(({ at: [x, y], Icon }) => (
        <Icon
          key={x * y}
          className="absolute size-4 text-gray-1000"
          stroke={1.75}
          style={{ insetInlineStart: x - 8, top: y - 8 }}
        />
      ))}
    </ShipSlide>
  )
}

export function SupportAgent() {
  return (
    <ShipSlide event="NYC">
      <div className="absolute start-[122px] top-[97px] flex h-[459px] w-[1076px] items-center border border-gray-alpha-500 ps-20">
        <div className="flex w-[520px] flex-col items-start gap-10">
          <span className="rounded-sm border border-gray-1000 px-2 py-1 text-label-16 text-gray-1000">
            VERTEX
          </span>
          <h2 className="w-80 text-heading-56 text-gray-1000">
            Customer support agent
          </h2>
        </div>
        <div className="flex flex-col items-center gap-8">
          <Zoom
            scale={7.5}
            lh={20}
            className="text-label-16-mono text-gray-1000"
          >
            91%
          </Zoom>
          <span className="text-heading-32 text-gray-900">
            support tickets resolved
          </span>
        </div>
      </div>
    </ShipSlide>
  )
}

const LESSONS = [
  "Same problem solved over and over",
  "Agents reading different knowledge bases",
  "We had no visibility",
  "Adoption chaos",
]

export function Lessons() {
  return (
    <ShipSlide event="LDN">
      <h2 className="absolute inset-x-0 top-[110px] text-center text-heading-56 text-gray-1000">
        Hard lessons learned
      </h2>
      <ol className="absolute start-[381px] top-[210px] w-[447px] divide-y divide-gray-alpha-500 border border-gray-alpha-500">
        {LESSONS.map((l, i) => (
          <li key={l} className="flex h-[72px] items-center">
            <span className="flex h-full w-[68px] items-center justify-center border-e border-gray-alpha-500 text-label-16-mono text-gray-900">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="ps-5 text-label-18 text-gray-1000">{l}</span>
          </li>
        ))}
      </ol>
    </ShipSlide>
  )
}

// The scatter of dashed cells behind the launch, read off the capture:
// [x, y, what sits inside].
const CELLS: [number, number, "tri" | "sq" | "dot" | null][] = [
  [176, 17, "tri"],
  [249, 17, "sq"],
  [391, 19, "dot"],
  [104, 87, null],
  [105, 157, "sq"],
  [32, 227, null],
  [32, 440, null],
  [1088, 298, null],
  [1088, 368, null],
  [1233, 368, "sq"],
  [1018, 438, null],
  [1018, 508, null],
  [808, 508, "sq"],
  [600, 577, null],
  [670, 577, null],
  [740, 577, null],
]
const LOOSE: [number, number, "tri" | "sq" | "dot"][] = [
  [80, 10, "tri"],
  [474, 26, "tri"],
  [690, 8, "dot"],
  [812, 25, "sq"],
  [1193, 294, "sq"],
  [1211, 328, "tri"],
  [1238, 478, "dot"],
  [1130, 512, "dot"],
  [1176, 506, "tri"],
]

function Glyph({
  kind,
  className,
}: {
  kind: "tri" | "sq" | "dot"
  className?: string
}) {
  if (kind === "tri")
    return <Triangle className={cn("w-3 fill-gray-700", className)} />
  return (
    <span
      className={cn(
        "block size-3 bg-gray-700",
        kind === "dot" && "rounded-full",
        className
      )}
    />
  )
}

export function Enterprise() {
  return (
    <ShipSlide event="NYC">
      {CELLS.map(([x, y, inner]) => (
        <div
          key={`${x}-${y}`}
          className="absolute flex size-[54px] items-center justify-center border border-dashed border-gray-alpha-500"
          style={{ insetInlineStart: x, top: y }}
        >
          {inner && <Glyph kind={inner} className="size-2.5" />}
        </div>
      ))}
      {LOOSE.map(([x, y, kind]) => (
        <span
          key={`${x}-${y}`}
          className="absolute"
          style={{ insetInlineStart: x, top: y }}
        >
          <Glyph kind={kind} />
        </span>
      ))}
      <span className="absolute start-[585px] top-[134px] rounded-md border border-gray-1000 px-2 py-1.5 text-label-16-mono text-gray-1000">
        INTRODUCING
      </span>
      <h1 className="absolute inset-x-0 top-[218px] flex flex-col items-center text-heading-72 text-gray-1000">
        <span className="flex items-center gap-6">
          <Triangle className="w-16" />
          Vercel for Enterprise
        </span>
        <span>Apps &amp; Agents</span>
      </h1>
      <div className="absolute inset-x-0 top-[416px]">
        <Zoom
          scale={1.25}
          lh={20}
          className="text-label-16-mono text-gray-1000"
        >
          IDENTITY AND ACCESS BUILT IN
        </Zoom>
      </div>
    </ShipSlide>
  )
}
