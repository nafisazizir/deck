#!/usr/bin/env node
// Exports every <Baked> on the slides into public/baked and records it in
// components/decks/baked.json, which the slides then show in place of the
// live code. See .agents/skills/deck/SKILL.md.
//
//   pnpm bake                     every deck; drops art no slide uses now
//   pnpm bake raising-adam/fix    ids starting with this (or one deck)
//   --url http://localhost:3000   a running `pnpm dev` or `pnpm start`
//   --fps 30                      frame rate of the loops
//
// Stills are the reduced-motion frame. Loops run on a fake clock: each frame
// advances timers, Date and requestAnimationFrame by 1/fps and seeks every
// CSS animation and transition to match, so they are the same on a slow orb
// as on a fast Mac and end where they start.

import { execFileSync } from "node:child_process"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { chromium } from "playwright-core"

const args = process.argv.slice(2)
const option = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i < 0 ? fallback : args.splice(i, 2)[1]
}
const url = option("url", process.env.BAKE_URL ?? "http://localhost:3000")
const fps = Number(option("fps", 30))
const filter = args[0] ?? ""

const ROOT = path.resolve(import.meta.dirname, "..")
const OUT = path.join(ROOT, "public/baked")
const MANIFEST = path.join(ROOT, "components/decks/baked.json")
const SCALE = 2
const THEME_KEY = "deck-study-theme"

// The orb's Chrome for Testing (agent-browser's), CHROME_PATH, or the Chrome
// installed on a Mac.
function launchOptions() {
  const exe =
    process.env.CHROME_PATH ??
    fs
      .globSync(
        path.join(os.homedir(), ".agent-browser/browsers/chrome-*/chrome")
      )
      .sort()
      .at(-1)
  return {
    ...(exe ? { executablePath: exe } : { channel: "chrome" }),
    // No GPU in an orb: WebGL falls back to SwiftShader.
    args: [
      "--enable-unsafe-swiftshader",
      "--ignore-gpu-blocklist",
      "--hide-scrollbars",
      "--force-color-profile=srgb",
    ],
  }
}

const matches = (id) => id.startsWith(filter) || filter.startsWith(`${id}/`)
const deckOf = (href) => href.split("/")[2]

const browser = await chromium.launch(launchOptions())
const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"))

try {
  const index = await browser.newPage()
  await index.goto(`${url}/bake`)
  const slides = (
    await index.$$eval("a[data-slide]", (as) =>
      as.map((a) => a.getAttribute("href"))
    )
  ).filter((href) => {
    const deck = deckOf(href)
    return !filter || filter.startsWith(deck) || deck.startsWith(filter)
  })
  await index.close()

  const found = []
  for (const href of slides) {
    const page = await newPage({ motion: false })
    // Finding the Baked boxes needs only the DOM: skip the shaders, which
    // take half a minute a slide on an orb's software GPU.
    await page.addInitScript(() => {
      const get = HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
        return type.startsWith("webgl") ? null : get.call(this, type, ...rest)
      }
    })
    await open(page, href)
    const bakes = await page.$$eval("[data-bake]", (els) =>
      els.map((el) => ({
        id: el.dataset.bake,
        loop: el.dataset.bakeLoop ? Number(el.dataset.bakeLoop) : undefined,
        // A .dark subtree looks the same in both themes.
        themed:
          "bakeThemed" in el.dataset && !el.parentElement.closest(".dark"),
      }))
    )
    await page.context().close()
    for (const b of bakes) found.push({ ...b, href })
  }

  const ids = new Set()
  for (const bake of found) {
    if (ids.has(bake.id)) throw new Error(`Two Baked share the id ${bake.id}`)
    ids.add(bake.id)
  }

  const todo = found.filter((b) => matches(b.id))
  if (!todo.length) console.log(`Nothing to bake for "${filter}".`)
  for (const bake of todo) {
    const started = Date.now()
    fs.mkdirSync(path.dirname(path.join(OUT, bake.id)), { recursive: true })
    for (const f of artFiles(bake.id)) fs.rmSync(f)
    const themes = bake.themed ? ["light", "dark"] : [undefined]
    let size
    for (const theme of themes) {
      size = await still(bake, theme)
      if (bake.loop) await video(bake, theme)
    }
    manifest[bake.id] = {
      kind: bake.loop ? "video" : "image",
      themes: bake.themed ? themes : [],
      width: size.width,
      height: size.height,
      slide: bake.href.replace("/bake/", ""),
    }
    console.log(
      `${bake.id}: ${bake.loop ? "video" : "image"}${bake.themed ? ", light and dark" : ""} (${((Date.now() - started) / 1000).toFixed(1)}s)`
    )
  }

  // A full run forgets art whose Baked is gone.
  if (!filter) {
    for (const id of Object.keys(manifest)) {
      if (ids.has(id)) continue
      for (const f of artFiles(id)) fs.rmSync(f)
      delete manifest[id]
      console.log(`${id}: removed, no slide uses it`)
    }
  }

  const sorted = Object.fromEntries(
    Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b))
  )
  fs.writeFileSync(MANIFEST, `${JSON.stringify(sorted, null, 2)}\n`)
} finally {
  await browser.close()
}

function artFiles(id) {
  const dir = path.dirname(path.join(OUT, id))
  const base = path.basename(id)
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) =>
      /^(\.(light|dark))?\.(webp|jpg|mp4)$/.test(f.slice(base.length))
    )
    .filter((f) => f.startsWith(base))
    .map((f) => path.join(dir, f))
}

function fileFor(id, theme, ext) {
  return path.join(OUT, `${id}${theme ? `.${theme}` : ""}.${ext}`)
}

async function newPage({ motion, theme = "light", clock = false }) {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: SCALE,
    reducedMotion: motion ? "no-preference" : "reduce",
  })
  await context.addInitScript(
    ([key, value]) => localStorage.setItem(key, value),
    [THEME_KEY, theme]
  )
  if (clock) {
    await context.clock.install({ time: 0 })
    await context.clock.pauseAt(1000)
  }
  return context.newPage()
}

async function open(page, href) {
  // A live streak beside a live phone can hold the main thread past
  // Playwright's 30 s default on an orb's software GPU.
  await page.goto(url + href, { waitUntil: "networkidle", timeout: 180_000 })
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all(
      [...document.images].map((img) => img.decode().catch(() => {}))
    )
  })
  // Shaders and layout effects settle on the next frames.
  await page.waitForTimeout(500)
}

// Hides everything drawn beside or over the Baked box and returns the box,
// in CSS pixels, cut to the slide. Its ancestors stay, so what sits under it
// (a panel, the slide's background) is part of the art. A `display:
// contents` box draws nothing itself and ignores opacity, so its children
// are hidden instead.
function isolate(page, id) {
  return page.evaluate((id) => {
    const target = document.querySelector(`[data-bake="${CSS.escape(id)}"]`)
    const hide = (n) =>
      getComputedStyle(n).display === "contents"
        ? [...n.children].forEach(hide)
        : n.style.setProperty("opacity", "0", "important")
    for (let el = target; el.parentElement; el = el.parentElement) {
      for (const sib of el.parentElement.children) {
        if (sib !== el) hide(sib)
      }
    }
    const r = target.getBoundingClientRect()
    const s = target.closest("[data-slide-canvas]").getBoundingClientRect()
    const x = Math.round(Math.max(r.left, s.left))
    const y = Math.round(Math.max(r.top, s.top))
    return {
      x,
      y,
      width: Math.round(Math.min(r.right, s.right)) - x,
      height: Math.round(Math.min(r.bottom, s.bottom)) - y,
    }
  }, id)
}

async function still(bake, theme) {
  const page = await newPage({ motion: false, theme })
  try {
    await open(page, bake.href)
    const clip = await isolate(page, bake.id)
    const png = path.join(os.tmpdir(), `bake-${process.pid}.png`)
    await page.screenshot({ clip, path: png })
    ffmpeg([
      "-i",
      png,
      "-c:v",
      "libwebp",
      "-quality",
      "92",
      fileFor(bake.id, theme, "webp"),
    ])
    // The PDF export's copy (components/decks/baked.tsx says why).
    ffmpeg(["-i", png, "-q:v", "4", fileFor(bake.id, theme, "jpg")])
    fs.rmSync(png)
    return clip
  } finally {
    await page.context().close()
  }
}

async function video(bake, theme) {
  const page = await newPage({ motion: true, theme, clock: true })
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bake-"))
  try {
    await open(page, bake.href)
    const clip = await isolate(page, bake.id)
    const frames = Math.round((bake.loop * fps) / 1000)
    let elapsed = 0
    for (let i = 0; i < frames; i++) {
      const at = Math.round((i * 1000) / fps)
      if (at > elapsed) await page.clock.runFor(at - elapsed)
      elapsed = at
      await settle(page)
      await page.screenshot({
        clip,
        path: path.join(dir, `${String(i).padStart(5, "0")}.png`),
      })
    }
    ffmpeg([
      "-framerate",
      String(fps),
      "-i",
      path.join(dir, "%05d.png"),
      "-vf",
      "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
      "-colorspace",
      "bt709",
      "-color_primaries",
      "bt709",
      "-color_trc",
      "bt709",
      "-c:v",
      "libx264",
      "-preset",
      "slow",
      "-crf",
      "18",
      "-movflags",
      "+faststart",
      "-an",
      fileFor(bake.id, theme, "mp4"),
    ])
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
    await page.context().close()
  }
}

// Lets React commit what the timers just did (its scheduler runs on real
// message events, which the fake clock leaves alone), then seeks every CSS
// animation and transition to the fake time since it first appeared.
async function settle(page) {
  await page.evaluate(
    () =>
      new Promise((resolve) => {
        const ch = new MessageChannel()
        let n = 0
        ch.port1.onmessage = () =>
          ++n < 4 ? ch.port2.postMessage(0) : resolve()
        ch.port2.postMessage(0)
      })
  )
  await page.evaluate(() => {
    const born = (window.__bakeBorn ??= new WeakMap())
    const now = performance.now()
    for (const a of document.getAnimations()) {
      if (!born.has(a)) born.set(a, now)
      a.pause()
      a.currentTime = now - born.get(a)
    }
  })
}

function ffmpeg(args) {
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...args], {
    stdio: "inherit",
  })
}
