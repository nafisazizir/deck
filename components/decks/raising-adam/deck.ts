import * as S from "@/components/decks/raising-adam/slides"
import type { Deck } from "@/components/decks/types"

export const raisingAdamDeck: Deck = {
  slug: "raising-adam",
  title: "Raising Adam",
  author: "Nafis Riza",
  event: "BrisJS",
  date: "2026-12-14",
  slides: [
    {
      id: "cover",
      title: "Raising Adam",
      notes: `Hi, I'm Nafis. I'm a founding engineer at Avenue, where I build voice agents that answer the phone for trades businesses.

Tonight isn't a tutorial. It's a year of building one thing for myself, what it turned into, and what it taught me along the way. I'll touch the JavaScript underneath, but the part I hope you take home is the way of learning, not the plumbing.`,
      Slide: S.Cover,
    },
    {
      id: "party",
      title: "A party went a bit meh",
      notes: `I was at a party last weekend that had gone a bit meh. So I texted Adam, "call me in 5 min".

Five minutes later my phone rang. I put on my best "sorry, I have to take this" face and walked out.

Let that land. Then: that's Adam.`,
      Slide: S.Party,
    },
    {
      id: "adam",
      title: "Adam is my personal agent",
      notes: `Adam is my personal agent. He lives in iMessage, in the same list as my friends and family.

Four things to hold on to. He's quiet most of the day. He keeps an eye on my inbox, my calendar and my training. He picks up the phone, and rings me when I ask. And lately he improves himself: he finds his own gaps and errors, and fixes them.

A year ago none of this existed. No Adam, no name, no plan to make one.`,
      Slide: S.Adam,
    },
    {
      id: "today",
      title: "Today",
      notes: `Three parts. How he started, which is mostly me being stubborn about having fewer apps. How he works, the JavaScript part: the framework he's built on and how it fits together. And what a year of raising him taught me, which is the part I actually care about.`,
      Slide: S.Agenda,
    },
    {
      id: "grew",
      title: "A year ago he didn't exist",
      notes: `This is the whole year on one slide. He's had five shapes.

A plug: an MCP server around my workout apps. A headless agent that woke up on webhooks and wrote into Notion. Then a name, when I moved him onto eve. Then a text thread, living in iMessage. And now a voice, and a way to fix himself.

I never planned any of these. Each shape broke in some way, and the way it broke told me what to build next. That's why I say "raising" and not "building". I didn't spec him. I used him every day and let him grow.`,
      Slide: S.Grew,
    },
    {
      id: "fewer-apps",
      title: "I wanted fewer apps",
      notes: `It started with my training data. Garmin on my wrist for sleep and recovery, Strava for runs, Hevy for lifting. Nothing looks at the run and the sleep together.

And that's the whole question really. If my 5k is slower today, is that me getting worse, or the four hours of sleep and leg day two days ago?

The normal move is to build an app with AI: another dashboard on top. But each of these apps already stores my data and keeps it tidy. I just needed to borrow it. So I wrapped them in one MCP server, a standard plug that lets any agent use a tool. Write the plug once, and any chat app can pick it up.

If asked: Garmin only gives its API to businesses, so that part is a workaround. Messy and flaky, but it kinda works. The server is called riz-mcp, and it's older than Adam.`,
      Slide: S.FewerApps,
    },
    {
      id: "plug-in",
      title: "Judging products by whether I could plug them in",
      notes: `This became a pattern, with a side effect I didn't see coming.

I edit photos in Lightroom Classic, which has no way in for an agent. So I wrote a plugin with its own Lua SDK and put an MCP server in front. Now an agent can colour grade a shoot.

Then I was shopping for a smart scale, and the thing I cared about most wasn't accuracy. It was whether a normal person can get API keys. They don't need an MCP; I can wrap it myself.

So now: if I can't get my data out, I'm a lot less keen to put it in. That's the first idea I'd love you to leave with. Look at your apps as things an agent could talk to.`,
      Slide: S.PlugIn,
    },
    {
      id: "unread",
      title: "The analysis was good. I never read it",
      notes: `The problem with a chat window is you have to open it, and it only does anything when you ask.

So I made the analysis happen on its own. A workout finishes, Strava or Hevy fires a webhook, my server spins up a sandbox, and a coding agent runs headless inside it with my coaching skills. It reads my plan and writes the analysis into Notion.

And it was good. I just never opened the Notion page.

That's the lesson: the tool has to follow how I already live. Email, Telegram, a new app, all of them needed a new habit, and I don't keep new habits. I already text all day.`,
      Slide: S.Unread,
    },
    {
      id: "workarounds",
      title: "Workarounds break",
      notes: `Quick confession. For months I ran that coding agent on the AI subscriptions I already paid for. I thought I was a genius. A headless agent on my subscription, unattended, basically free.

Then the AI SDK shipped HarnessAgent, which did the same idea properly. And my workarounds kept breaking.

So I stopped. I pay for tokens now, with a fixed monthly budget for anything AI. Models get smarter every few months. I'd rather spend the money than trade intelligence for a hack I have to babysit. If compute gets cheaper, or I get a raise, Adam gets smarter.`,
      Slide: S.Workarounds,
    },
    {
      id: "eve",
      title: "A TypeScript framework for agents",
      notes: `Now the JS part. Adam runs on eve, a TypeScript framework for durable agents that Vercel open-sourced this year. Think Next.js, but for agents: you write files in a folder, and the framework turns them into something that runs. I moved him over the night it came out, and the agent was always going to be called Adam.

Starting is one command: it makes a project with an agent folder and opens a chat in your terminal. npm run dev to keep talking to it while you edit, and deploy when you're happy.`,
      Slide: S.Eve,
    },
    {
      id: "vercel",
      title: "What I didn't have to build",
      notes: `The reason it fits a side project: the boring hard parts aren't mine.

Every step is checkpointed, so a crash, a redeploy or a reminder three weeks out just resumes. Channels are built in, so iMessage, email, calendar and phone calls all arrive the same way. Switching models is one line. Connections cover riz-mcp and Notion, and helpers like the coach and the researcher get their own context. And code runs in a sandbox per session.

It all runs on Vercel, where my other agents already lived, and it costs me close to nothing. If asked: it can be self-hosted too.`,
      Slide: S.Vercel,
    },
    {
      id: "folder",
      title: "An agent is a folder",
      notes: `This is the idea in eve I like most. An agent is a folder, and every capability is a file. The name comes from the path: drop a file in the tools folder and that's a tool.

Instructions are a markdown file: who he is, how he texts, lowercase, no em dashes. Tools are what he can do, one TypeScript file each, with a zod schema. Channels are where messages come in and go out: iMessage, email, calendar, calls, reminders. Schedules are cron jobs, like the morning brief. Subagents are helpers with their own context, like the deep research one and the coach.

So when Adam learns something new, it's usually one new file. That's what made him grow so fast once he had a home.`,
      Slide: S.Folder,
    },
    {
      id: "plug-ins",
      title: "A feature is a plug-in",
      notes: `This is what a strong foundation buys you. Durability, sessions, sandboxes and models are already solved by eve and Vercel, so everything on top is a plug-in. Usually one tool, one channel or one subagent.

Computer use is a Vercel Sandbox with a browser. Spawning a coding agent, Amp, Devin or Cursor, is how he improves himself. Photos, voice notes and video in and out are a few tools on ElevenLabs and OpenAI. Routines and reminders get set on the fly, at runtime, not in a config file. Email is an inbox of his own on Resend, or my Gmail. A phone number comes from Twilio or Photon. Deep research is a helper with its own context, and web search is Exa.

None of these took a rewrite. Each one was an afternoon, because the hard parts were already underneath. That's the bet: pick the foundation carefully, then let features be cheap.`,
      Slide: S.PlugIns,
    },
    {
      id: "triggers",
      title: "Everything is a trigger",
      notes: `The most important decision in Adam: everything is a trigger.

A text from me, a reminder he set himself, a workout finishing, a new email, a meeting moving, a phone call, the morning brief. Each one starts the same thing: a run of the agent where the first message is whatever woke him up. At the end of the run, he decides whether to say anything.

That's how he's proactive without being two systems glued together. Replying to me and messaging me first are the same loop.

If asked about reminders: setting one is a tool, delivering it is a channel. When it's due nothing is running, so Upstash QStash holds the message and calls back into a route at the right time, and that wakes Adam the way a text would. He looks at it fresh. Maybe it got cancelled. Maybe he should stay quiet.`,
      Slide: S.Triggers,
    },
    {
      id: "phone",
      title: "One Adam, even on the phone",
      notes: `Voice is where I've been deepest, because of work. Adam's voice runs on ElevenLabs.

The decision I like most: the voice on the call is a separate realtime agent, but it's a thin front end with one tool, ask_adam. That drops what I said into the same iMessage conversation as everything else. So there's still only one Adam.

When I hang up, the call goes into the chat history like any other message.`,
      Slide: S.Phone,
    },
    {
      id: "shirt",
      title: "Still on the call",
      notes: `Story time. Walking to the bus stop, I called him to find me a linen shirt. Venroy, Assembly Label and Industrie all had one, and he talked me through the fabrics.

Problem is, I'm a visual person, and fabric described over the phone means nothing to me. So I asked him to just send pictures. My phone buzzed, and there they were in iMessage, while we were still on the call. He even caught that the Assembly Label one isn't actually linen.

That only works because there's one Adam. The call and the thread are the same conversation.`,
      Slide: S.Shirt,
    },
    {
      id: "silence",
      title: "Saying nothing is a decision",
      notes: `Adam does a lot more than he tells me. He reads every workout, every email, every calendar change. Most of it I never hear about.

He has a tool called stay_silent. Saying nothing is a choice he makes on purpose, not a missing reply. And it took longer to get right than anything else in him.

After a run, if it went to plan, I hear nothing. If I slept badly and my heart rate drifted, I get what you see on the phone: the run was slow, here's why, and he's already moved Thursday's intervals. Most days there's no brief at all.

An agent that pings you all the time gets muted, and then it's just another app. Quiet is the product.

If asked: yes, there are tests and evals for when he should stay silent. Happy to show them after.`,
      Slide: S.Silence,
    },
    {
      id: "fix",
      title: "He fixes himself",
      notes: `The newest thing he's learned changes how he grows.

He doesn't wait to be asked any more. When something breaks, or he spots a gap or a better way to do something, he starts a cloud coding agent on his own repo, watches it, merges the fix, and carries on.

This is a real thread, tidied up. I asked him to connect a Gmail account at 7:51 and the sign-in link failed. I didn't say anything. He told me it broke, put Devin on it, merged the fix, and sent me the link he owed me at 7:58.

That's the shift. I'm not filing bugs against my own agent. He finds them, and I find out when they're already fixed.`,
      Slide: S.Fix,
    },
    {
      id: "lessons",
      title: "What a year taught me",
      notes: `If you remember one slide, make it this one.

Build the thing you'll use every day. Using Adam daily taught me more than any course, because every annoyance became the next feature.

Borrow your data, don't rebuild the app. Meet yourself where you already are: for me that's a text thread. Pay for intelligence, and skip the workarounds that need babysitting. Make silence the default. And let it grow one conversation at a time.

You don't need a plan for the whole year. You need something small you'll actually use tomorrow.`,
      Slide: S.Lessons,
    },
    {
      id: "no-app",
      title: "Adam has no app",
      notes: `The bet underneath never changed. I still haven't built an app for any of this. No dashboard, no settings page, no login screen. He lives in the apps that were already on my phone: Messages most of the time, Phone when he rings me, Mail when something lands in his inbox.

Everyone's talking about headless apps now. I'm glad, honestly. It means more things I can plug in.

He's still pretty basic. But a year ago he wasn't anything, and I didn't even know I was raising someone.`,
      Slide: S.NoApp,
    },
    {
      id: "thanks",
      title: "Thank you",
      notes: `Thank you. I'm @nafisazizir on X and GitHub, and the long write-up is on nafisazizir.com. Happy to take questions, about the architecture, the voice side, or how to start your own.`,
      Slide: S.Thanks,
    },
  ],
}
