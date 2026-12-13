import * as S from "@/components/decks/elevenlabs/slides"
import type { Deck } from "@/components/decks/types"

export const elevenlabsDeck: Deck = {
  slug: "elevenlabs",
  title: "Building the interaction layer for AI",
  author: "Mati Staniszewski",
  event: "ElevenLabs Summit NYC",
  date: "2026-11-11",
  slides: [
    {
      id: "welcome",
      title: "Welcome",
      notes: "Welcome everyone to the Summit in New York.",
      Slide: S.Welcome,
    },
    {
      id: "intelligence",
      title: "Intelligence",
      notes:
        "AI is more capable than ever. The question now is how people actually reach that intelligence.",
      Slide: S.Intelligence,
    },
    {
      id: "question",
      title: "How should people and AI work together?",
      notes:
        "Frame the talk around three challenges: communication, understanding and collaboration.",
      Slide: S.Question,
    },
    {
      id: "duplex",
      title: "Duplex model",
      notes:
        "A preview of the duplex model: it listens and speaks at the same time, so conversations feel natural instead of turn by turn.",
      Slide: S.Duplex,
    },
    {
      id: "scribe",
      title: "Scribe v3 Live Medical",
      notes:
        "Show the live call. Scribe catches the drug names correctly in real time, and the agent queues the prescription for signature.",
      Slide: S.Scribe,
    },
    {
      id: "basemodel",
      title: "Your own model",
      notes:
        "Start from a base model, add your data and interactions, and you get a model that keeps improving on your conversations.",
      Slide: S.BaseModel,
    },
    {
      id: "adapt",
      title: "Adapt models",
      notes:
        "Every part of the stack can be adapted to your interactions, from speech to text through to the LLM.",
      Slide: S.Adapt,
    },
    {
      id: "15m",
      title: "15M conversations",
      notes:
        "Fifteen million conversations every week, plugged into the systems customers already run.",
      Slide: S.FifteenM,
    },
    {
      id: "accelerate",
      title: "Accelerate your business",
      notes:
        "Four ways ElevenAgents works across a business: support, insights, engagement, and assisting people directly.",
      Slide: S.Accelerate,
    },
    {
      id: "support",
      title: "AI Support Agent",
      notes:
        "Recap the demo: support resolves issues and captures demand, then Architect, the AI SDR and ElevenAI take it from there.",
      Slide: S.Support,
    },
    {
      id: "architect",
      title: "Architect",
      notes:
        "Architect builds an agent from a plain request and the docs you share, including details like half the callers preferring Spanish.",
      Slide: S.Architect,
    },
    {
      id: "elevenai",
      title: "ElevenAI",
      notes:
        "ElevenAI joins your meetings with live coaching and hand-offs. Free early access starts today.",
      Slide: S.ElevenAI,
    },
    {
      id: "partners",
      title: "Partner program",
      notes:
        "Close with the Partner Program, now over 550 partners, and the Marketplace for industry agents.",
      Slide: S.Partners,
    },
  ],
}
