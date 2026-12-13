import * as S from "@/components/decks/grok/slides"
import type { Deck } from "@/components/decks/types"

export const grokDeck: Deck = {
  slug: "grok-bot",
  title: "How always-on agents work",
  author: "Lee Robinson",
  event: "Stanford CS146S",
  date: "2026-10-08",
  slides: [
    {
      id: "title",
      title: "How always-on agents work",
      notes:
        "Introduce yourself. Today is about agents that keep running after you close the laptop, and what it takes to build one.",
      Slide: S.Title,
    },
    {
      id: "week-one",
      title: "You built this in week one",
      notes:
        "This loop is the whole agent you built in week one: call the model, run its tools, repeat. It works, but it dies with the terminal.",
      Slide: S.WeekOne,
    },
    {
      id: "vs",
      title: "Your agent vs. an always-on agent",
      notes:
        "Walk the table row by row. Every row on the right is something the harness has to own: where it runs, what it remembers, when it speaks, what wakes it.",
      Slide: S.VsTable,
    },
    {
      id: "agenda",
      title: "Agenda",
      notes:
        "Seven parts. History first, then the model changes that made this possible, then the inside of the agent, and Q&A at the end.",
      Slide: S.Agenda,
    },
    {
      id: "timeline",
      title: "How developers work with AI",
      notes:
        "Each era hands more of the work to the AI. We went from pasting code into a chat tab to texting an agent that has its own computer.",
      Slide: S.Timeline,
    },
    {
      id: "simpler",
      title: "The interface gets simpler",
      notes:
        "As models get more capable, the interface gets simpler. Our version of this is called a Bot: a list of agents and a conversation with each.",
      Slide: S.Simpler,
    },
    {
      id: "capabilities",
      title: "Six new model capabilities",
      notes:
        "These six are why this works now and didn't a year ago. Spend the most time on helpers and computer use; the rest follow from them.",
      Slide: S.Capabilities,
    },
    {
      id: "files",
      title: "What the agent knows lives in files",
      notes:
        "Memory, skills and routines are plain files. Models are great at Linux, and you can read and edit the same files the agent does. Everything is computer.",
      Slide: S.Files,
    },
    {
      id: "wakes",
      title: "What wakes the agent",
      notes:
        "Many triggers, one router, one queue. The key decision is at the end: most of the time there's nothing worth saying, so it stays quiet.",
      Slide: S.Wakes,
    },
    {
      id: "save",
      title: "Save everything on the server.",
      notes:
        "Pause here. If the state lives on the server, the virtual machine is disposable and can always be rebuilt.",
      Slide: S.Save,
    },
    {
      id: "one-tool",
      title: "One tool for talking to you",
      notes:
        "The model's text is private by default. It only reaches you through one send tool, which is what lets it stay quiet and reach you anywhere.",
      Slide: S.OneTool,
    },
    {
      id: "tool-search",
      title: "Load tool details only when needed",
      notes:
        "Loading every tool up front eats the context window. Send names first and load details on demand, and most of the window stays free.",
      Slide: S.ToolSearch,
    },
    {
      id: "cheapest",
      title: "Try the cheapest option first",
      notes:
        "Each step up is slower, costlier and riskier. If a connector is broken, the agent shouldn't fight through the browser; it should ask you.",
      Slide: S.Cheapest,
    },
    {
      id: "helpers",
      title: "One main agent, many helpers",
      notes:
        "The main agent stays responsive by handing big tasks to helpers with fresh context. Helpers get a full task description and report back briefly.",
      Slide: S.Helpers,
    },
    {
      id: "summarize",
      title: "Summarize while you're away",
      notes:
        "Summarize while the cache is still warm, so the summary is cheap and your next message starts small.",
      Slide: S.Summarize,
    },
    {
      id: "delete",
      title: "Delete the product.",
      notes:
        "The punchline. Assume models get much better, build as little as you can around them, and remove what they no longer need.",
      Slide: S.Delete,
    },
    {
      id: "blocks",
      title: "The new building blocks",
      notes:
        "Web apps all had a server, a database and a cache. Agent products will all have these eight pieces, each with its own best-in-class version.",
      Slide: S.Blocks,
    },
    {
      id: "thanks",
      title: "Thank you",
      notes: "Thank the class and open for questions.",
      Slide: S.Thanks,
    },
  ],
}
