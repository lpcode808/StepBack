# 🎛️ Elisa Building an AI-powered project with local or cloud APIs

**Created:** 2/22/2026 15:45:07  
**Updated:** 2/22/2026 21:07:33  
**Exported:** 2/22/2026 23:37:28  
**Link:** [https://claude.ai/chat/7555df02-3ea6-4a65-9382-8b280932a2da](https://claude.ai/chat/7555df02-3ea6-4a65-9382-8b280932a2da)  

## Prompt:
2/22/2026, 3:45:10 PM

clone https://github.com/zoidbergclawd/elisa , learn from it, see how it applies to this Project, and how we could make our own. i assume we need some api connectino to some AI, whether cloud or local, to fully make use of it?



## Response:
2/22/2026, 3:46:37 PM

````plaintext
Thought process: Thinking about analyzing an AI project and designing a similar system with API integration.

The user wants me to clone and analyze a GitHub repository called "zoidbergclawd/elisa", understand what it does, and then discuss how it relates to their project and how they could build their own version. Let me start by fetching the repo to understand what it is.
````

Let me fetch and analyze that repo first.

````plaintext
Web Fetch: Fetched: GitHub - zoidbergclawd/elisa
````

````plaintext
Thought process: Sought architectural documentation for comprehensive project understanding.

Great, now let me get the ARCHITECTURE.md for deeper understanding.
````

Fascinating — this is a rich project. Let me grab the architecture doc and some key source files to understand the internals.

````plaintext
Web Fetch: Failed to fetch: https://github.com/zoidbergclawd/elisa/blob/main/ARCHITECTURE.md
````

````plaintext
Thought process

Let me try the raw URL.
````

````plaintext
Web Fetch: Failed to fetch: https://raw.githubusercontent.com/zoidbergclawd/elisa/main/ARCHITECTURE.md
````

````plaintext
Thought process

The domain isn't in my allowed list. Let me search for the architecture doc content.
````

````plaintext
Web Search: zoidbergclawd elisa ARCHITECTURE.md block programming AI agents
````

> **GitHub - zoidbergclawd/elisa** [github.com](https://github.com/zoidbergclawd/elisa)
>
> **Elisa Visual Programming for Kids Uses Claude Agents to Generate Real Code — Latest Analysis and 3 Opportunities | AI News Detail** [blockchain.news](https://blockchain.news/ainews/elisa-visual-programming-for-kids-uses-claude-agents-to-generate-real-code-latest-analysis-and-3-opportunities)
>
> **GitHub - elizaOS/eliza: Autonomous agents for everyone** [github.com](https://github.com/elizaOS/eliza)
>
> **Eliza: A Web3 friendly AI Agent Operating System** [arxiv.org](https://arxiv.org/html/2501.06781v1)
>
> **AI-Assisted Development at Block | Block Engineering Blog** [block.xyz](https://engineering.block.xyz/blog/ai-assisted-development-at-block)
>
> **ElizaOS | The Official Eliza Website** [elizaos.ai](https://elizaos.ai/)
>
> **AGENTS.md Emerges as Open Standard for AI Coding Agents - InfoQ** [infoq.com](https://www.infoq.com/news/2025/08/agents-md/)
>
> **Overview - ElizaOS Documentation** [elizaos.ai](https://docs.elizaos.ai)
>
> **An Introduction to Character Building for the Eliza AI Agent System | by TheNewAutonomy | Medium** [medium.com](https://thenewautonomy.medium.com/an-introduction-to-character-building-for-the-eliza-ai-agent-system-da797071e559)
>
> **Create AI Agents with ai16z Eliza | by Chris St. John | AI Dev Tips | Medium** [medium.com](https://medium.com/ai-dev-tips/create-ai-agents-with-ai16z-in-15-minutes-639751e6ea69)
>
````plaintext
Thought process: Examined project relevance and synthesized existing knowledge.

Now let me also search the project knowledge to see how this relates to the user's existing project work.
````

Now let me check your project context to see how this connects to your work.

````plaintext
Tool: Searching project
````

````plaintext
Thought process

Now let me also search for more context on the user's project goals.
````

````plaintext
Tool: Searching project
````

````plaintext
Thought process: Synthesized Elisa's architecture and strategized custom AI-assisted coding implementation.

Now I have a clear picture. Let me synthesize what Elisa is, how it connects to this user's project (which is clearly about CS education, bridging Scratch to AI-assisted coding), and give strategic advice on building their own version.
````

Okay, I've got a solid picture now. Let me break down what Elisa is, how it maps to your project, and the strategic options for building your own.

---

## What Elisa Actually Is

Elisa is a **spec-driven IDE** (Integrated Development Environment) where the user's job is to *describe* what they want via drag-and-drop blocks, and AI agents *build it*. The key insight from the README:

> "The artifacts the software creator cares about are the specs and the tests, not the code. The code is a generated artifact, like a compiled binary."

Here's the flow:

```
User snaps blocks together → blocks compile into a "ProjectSpec" (JSON)
    → MetaPlanner decomposes spec into a task DAG (Directed Acyclic Graph)
        → AgentRunner assigns tasks to AI agents (builder, tester, reviewer)
            → Agents call Claude's API via SDK query() calls
                → Code appears, gets tested, gets committed to git
                    → User watches the whole thing happen in real time
```

**Key acronyms/concepts:**
- **DAG** = Directed Acyclic Graph — a dependency tree where tasks flow one direction (no loops). Task B can't start until Task A finishes.
- **SDK** = Software Development Kit — here it means the Anthropic Python/Node library for calling Claude.
- **SPA** = Single Page Application — the whole frontend is one HTML page that React dynamically updates.
- **WebSocket** = a persistent two-way connection between browser and server (unlike HTTP where the browser asks and the server replies, WebSocket lets the server *push* updates — essential for showing live agent activity).

## The Tech Stack

| Layer | Tech | Why it matters |
|-------|------|----------------|
| Frontend | React 19 + Vite + Google Blockly | Blockly is the same library behind Scratch 3.0's block editor |
| Backend | Express 5 (Node.js) | Lightweight server, handles WebSocket for real-time updates |
| AI | Anthropic Claude API | Each agent is an isolated `query()` call — stateless, composable |
| Hardware | ESP32 + MicroPython | Optional physical computing target (LEDs, sensors, etc.) |
| State | In-memory only | No database. Session dies when server restarts. Intentionally simple. |

## How This Maps to Your Project

Your work is fundamentally about **bridging Scratch to AI-assisted development** for middle/high school students. Elisa is essentially a working prototype of that exact bridge, but designed by a parent for his 12-year-old daughter.

The overlap is striking:

- **Your thesis**: Students should build apps first ("vibes and intuition"), then learn the underlying principles by tinkering with what was generated.
- **Elisa's approach**: Kids describe what they want in blocks, AI builds it, and a "Teaching Engine" surfaces age-appropriate explanations *while agents work*.

The differences are also instructive. Elisa is aimed at a power-user kid who wants to build *real software* (including hardware). Your angle is more pedagogical — you care about the *learning journey*, not just the output artifact.

## To Answer Your Direct Question: Yes, You Need an AI API

There's no way around it. The core value proposition — "describe what you want, AI builds it" — requires an LLM (Large Language Model) that can generate code from natural language specs. You have three real options:

### Option A: Cloud API (Anthropic Claude, OpenAI, etc.)

**How it works:** Your backend sends the student's spec to Claude/GPT via API. The model returns code, explanations, etc.

**Pros:**
- Most capable models available immediately
- No hardware requirements for students/schools
- Elisa already proves this works with Claude's API
- You can use the same model for *both* code generation and teaching explanations

**Cons:**
- Costs money per request (~$3-15 per million tokens depending on model)
- Requires internet access (not all schools have reliable connectivity)
- Data privacy concerns with student data leaving the school network — COPPA (Children's Online Privacy Protection Act) compliance is a real issue for K-8
- API key management in a classroom is a logistics headache

**Cost reality:** A classroom of 30 students each doing 5-10 builds per session would probably run $5-20/day depending on complexity. Not trivial, but not insane for a school budget.

### Option B: Local Model (Ollama + open-source models)

**How it works:** Run a smaller LLM locally on a teacher's machine or school server. Models like Llama 3, CodeLlama, or Qwen-Coder run on decent hardware.

**Pros:**
- Zero ongoing cost after setup
- No internet dependency
- Full data privacy — nothing leaves the building
- Students can see "the AI is a program running on a computer," which is itself educational

**Cons:**
- Requires a machine with a decent GPU (or a very patient CPU) — minimum ~8GB VRAM for a useful coding model
- Quality is meaningfully worse than Claude/GPT-4 for complex code generation
- More setup burden on the teacher/IT department
- Slower response times

### Option C: Hybrid (local for simple tasks, cloud for complex)

**How it works:** Route simple requests (explain this block, generate a basic function) to a local model. Route complex builds (multi-file apps, hardware integration) to a cloud API.

**Pros:**
- Best of both worlds — fast/cheap for the 80% of simple cases
- Cloud API only needed for ambitious projects
- Teaches students about the tradeoffs of different AI models (itself a valuable lesson)

**Cons:**
- Most complex to build and maintain
- Routing logic adds engineering overhead
- Two failure modes instead of one

**My actual recommendation:** Start with Option A (cloud API) for prototyping and proving the concept works. The hybrid approach is where you'd want to land eventually for a school deployment, but it's premature optimization to build that first.

## If You Were to Build Your Own — Strategic Approach

Given your project's educational focus, I'd suggest a *much simpler* version of Elisa that prioritizes the learning journey over the build pipeline:

### Phase 1: "Describe & Generate" (Quick Win — 2-4 weeks)

A single-page web app where students:
1. Describe what they want in structured natural language (not even blocks yet — just a form with fields like "What should it do?", "What should it look like?", "Who is it for?")
2. Hit "Build" → sends to Claude API → returns a working HTML/JS artifact
3. See the generated code side-by-side with the running app
4. A "What just happened?" panel that explains the key concepts

This is essentially what you demoed in your KSEdTech talk with the Wa'er app, but productized.

**Tech:** Plain HTML + vanilla JS for the frontend (or React if you want). A tiny Express server (or even a serverless function) that proxies the API call. Deploy to GitHub Pages (frontend) + a free-tier service for the proxy.

### Phase 2: "Tinker & Learn" (Foundation — 4-8 weeks)

Add the educational scaffolding:
- Code annotation layer (AI explains each section on hover)
- "What if I change this?" — students modify the generated code and see live results
- Concept map that tracks what CS concepts the student has encountered
- Explorable explanations (à la Bret Victor) embedded in the output

### Phase 3: "Block Editor + Agent Visibility" (The Elisa-like experience)

*Only now* do you add Blockly or a block-based interface. By this point you've validated the core loop and know what blocks students actually need.

This phasing matters because **Blockly integration is a significant engineering lift** and the block categories are design decisions you want to make with real student usage data, not guesses.

---

Want me to generate a flow diagram of the architecture, or dive deeper into any of these phases? I can also do a more detailed comparison of Elisa's block categories against what would make sense for your middle school context.



## Prompt:
2/22/2026, 3:52:12 PM

hmm. for our latest pilot, I gave students a super prompt that constrained it to simple HTML, JS, CSS, and so on and so forth, as you've seen in this project knowledge. Then they actually used Gemini Canvas directly. That wasn't too bad, but for the next round, we need to build some basic VS Code, editing HTML by hand so they don't have to waste tokens.
I'm also trying to build out some local UI tooling, which is just document management for them to check in and check out data-wise. It's a sort of notebook to keep track of things, inspired by intent by augment code (just came out) . I don't know. Do we need a UI that has the AI baked in, or is Gemini Canvas good enough? I'm not sure if this is worth exploring, or at least see what I can glean from his exploration.
Even if my new students aren't directly using this tool, maybe we replicate it for collective learning's sake and eventually give it to power users. I don't know. Those are my thoughts.



## Response:
2/22/2026, 3:53:21 PM

````plaintext
Thought process: Thinking about balancing local editing tools versus AI-integrated interfaces for student learning.

The user is thinking through several interconnected questions about their educational tooling strategy. Let me search project knowledge for more context about their pilot, the super prompt, and their tooling approach.
````

````plaintext
Tool: Searching project
````

````plaintext
Thought process

Now let me search for Augment Code to understand what the user is referencing.
````

````plaintext
Web Search: Augment Code notebook document management 2025
````

> **Auto Document Your Code: Tools & Best Practices Guide 2025 | Augment Code** [augmentcode.com](https://www.augmentcode.com/learn/auto-document-your-code-tools-and-best-practices)
>
> **Jupyter Notebook v7 Wiki | Augment Code | Augment Code** [augmentcode.com](https://www.augmentcode.com/open-source/jupyter/notebook)
>
> **IDE Agents | Augment Code** [augmentcode.com](https://www.augmentcode.com/product)
>
> **Augment Code In-Depth Review (2025): The AI Assistant That Finally Understands Real-World Codebases** [skywork.ai](https://skywork.ai/skypage/en/Augment-Code-In-Depth-Review-(2025)-The-AI-Assistant-That-Finally-Understands-Real-World-Codebases/1974388171984269312)
>
> **Top IT Management Software for Augment Code in 2025** [slashdot.org](https://slashdot.org/software/it-management/for-augment-code/)
>
> **Augment Code: an AI coding assistant for large codebases - AI Productivity Tools** [kdjingpai.com](https://www.kdjingpai.com/en/augment-code/)
>
> **10 Enterprise Code Documentation Best Practices - Augment Code** [augmentcode.com](https://www.augmentcode.com/guides/10-enterprise-code-documentation-best-practices)
>
> **Augment Blog | Augment Code | Augment Code** [augmentcode.com](https://www.augmentcode.com/blog)
>
> **Augment Code Reviews, Pricing & Alternatives (2025) | VibeCodingTools** [vibecodingtools.com](https://www.vibecodingtools.com/augment-code)
>
> **Rules & Guidelines for Agent and Chat - Augment** [augmentcode.com](https://docs.augmentcode.com/setup-augment/guidelines)
>
````plaintext
Thought process: Synthesized pilot feedback and weighed custom UI necessity against existing tools.

Now I understand the user's full picture. Let me synthesize what they're asking:

1. Their pilot used a super-prompt + Gemini Canvas for students to vibe-code single-file HTML apps
2. For the next round, they want students editing HTML by hand in VS Code (to save tokens and build real skills)
3. They're building a local UI tool for document management — a "notebook" for students to track their work, inspired by Augment Code's memory/guidelines approach
4. The core question: Do they need to build a custom UI with AI baked in (like Elisa), or is Gemini Canvas good enough as the AI layer?


5. There's also the question of whether building an Elisa-like tool makes sense as a learning exercise, even if students won't use it directly — it could be valuable for power users down the line.

Let me think about this carefully and give practical advice.
````

Okay, now I see the full picture. You're juggling several related but distinct needs, and I think it helps to separate them before deciding what to build.

## The Three Things You're Actually Talking About

**Thing 1: The code editing environment.** Students currently generate code in Gemini Canvas, then download an HTML file. Next round you want them editing that file by hand in VS Code. This is the "basic VS Code, editing HTML by hand so they don't have to waste tokens" piece.

**Thing 2: The student notebook / document management.** A local tool where students check in/check out their work, track iterations, keep notes on what they learned. Inspired by Augment Code's memory and guidelines system — where the tool accumulates context about the project and the user over time.

**Thing 3: The "should we build an Elisa-like IDE" question.** Whether to create a unified UI with AI baked in, or keep using Gemini Canvas as a separate AI layer and build lighter tooling around it.

Let me address each one, then how they connect.

---

## Thing 1: VS Code for Hand-Editing

This is the right move and it's basically free. VS Code is already installed on most school machines or trivially installable. The workflow becomes:

```
Student describes app → Gemini generates HTML file → Student downloads it
    → Opens in VS Code → Edits by hand → Opens in browser to see changes
        → When stuck, copies specific code back into Gemini to ask questions
```

The key pedagogical win here is that **editing existing code is a fundamentally different cognitive task than generating code from scratch**, and it maps perfectly to your "build first, learn later" thesis. The student has a working artifact they care about, and now they're motivated to understand it because they want to change something specific.

What you need to build for this: basically nothing. Maybe a one-page "getting started" guide for students on how to open an HTML file in VS Code and use Live Server extension (auto-refreshes the browser when they save). That's the whole setup.

## Thing 2: The Student Notebook

This is where it gets interesting and where Augment Code's approach is genuinely inspiring. What Augment does that's relevant:

- **Memories**: The AI automatically captures decisions, patterns, and corrections from your work sessions. You review and approve them.
- **Guidelines/Rules**: Persistent instructions that shape future AI interactions — accumulated project context.
- **The key insight**: The tool gets smarter about *your* project over time, rather than starting fresh every conversation.

For students, a notebook like this would serve a different but equally valuable purpose. It's not about making the AI smarter (though it could do that too). It's about **making the student's learning visible to themselves and to you as the teacher**. Think of it as a structured design journal that also happens to be useful context for AI conversations.

Here's what a minimal version looks like:

```
Student Notebook (local web app)
├── Project: Wa'er App
│   ├── Idea & Purpose (text the student writes)
│   ├── Iteration Log
│   │   ├── v1: "Generated initial prototype" [date] [screenshot]
│   │   ├── v2: "Changed the color scheme by editing CSS" [date]
│   │   └── v3: "Added a new page for the store" [date]
│   ├── Concepts I've Learned
│   │   ├── "CSS changes how things look"
│   │   ├── "JavaScript handles the button clicks"
│   │   └── "localStorage saves data in the browser"
│   ├── Questions / Stuck Points
│   └── Export as Context (copies a summary for pasting into Gemini)
```

That last piece — "Export as Context" — is the bridge between the notebook and the AI. Instead of starting every Gemini conversation from zero, the student can paste their project context in. It's a manual version of what Augment does automatically with memories, but the manual-ness is actually a feature here because the student has to *think about what context matters*.

**Implementation-wise**, this could be:
- A single-file HTML/JS app (eating your own dog food — built the same way students build their apps)
- Uses `localStorage` for persistence (no server needed, works offline)
- Could eventually sync via a simple JSON file in a shared Google Drive folder if you want teacher visibility

## Thing 3: Do You Need AI Baked In?

Here's where I want to push back a little on the Elisa comparison, because I think the answer depends on which students you're serving.

**For your current middle school pilot students**: No. Gemini Canvas as a separate tool is actually *better* pedagogically. Here's why — when the AI is baked into the IDE, the boundary between "what I did" and "what the AI did" gets blurry. For learners who are building foundational understanding, that separation matters. They go to Gemini, they describe what they want, they get code back, they bring it into their own environment, they modify it by hand. Each step is a conscious act. Elisa's whole design is about making that boundary invisible, which is great for productivity but potentially counterproductive for learning.

**For power users (your advanced students, or eventually)**: A more integrated experience starts to make sense. But even then, the Augment Code model (AI as a sidebar assistant in a real editor) is probably more appropriate than the Elisa model (AI as the entire build pipeline). Your students should be *gaining* agency over the code over time, not delegating more of it.

**For your own learning and eventual curriculum development**: Yes, replicating pieces of Elisa is worthwhile. Not the whole thing, but understanding how the orchestration works — how a spec gets decomposed into tasks, how agents get assigned, how the teaching engine surfaces concepts — that knowledge directly informs how you design the scaffolding for students.

## So What Should You Actually Build?

Here's my suggested priority stack, in order:

### Now (this week): VS Code Setup Guide
A one-pager for students. Install VS Code, install Live Server extension, open your HTML file, edit, save, see changes. Done. Zero engineering.

### Next (1-2 weeks): Student Notebook v1
A local HTML/JS app. Project tracker, iteration log, concept tracker, export-as-context button. Ship it as a single HTML file students can bookmark. This is your "document management" piece and it directly serves the next pilot.

### Then (2-4 weeks): Enhanced Super-Prompt with Notebook Integration
Take the current super-prompt and make it context-aware. The "Export as Context" from the notebook gets prepended to the super-prompt, so Gemini knows what the student has already built, what they've learned, and what they're trying to do next. This is where you get the Augment-like memory behavior without building any AI infrastructure.

### Eventually (when you have evidence it's needed): Lightweight AI Sidebar
A VS Code extension or a companion web panel that connects to Gemini's API and is pre-loaded with the student's notebook context. Only worth building if you find students are losing too much time context-switching between VS Code and Gemini Canvas.

### Maybe Never: Full Elisa Clone
Unless you're building a product, the full block-editor-to-agent-pipeline is over-engineered for your educational context. The pieces of Elisa worth stealing are conceptual (spec-driven development, teaching moments, visible AI reasoning), not architectural.

---

The counterargument to my "keep it simple" stance: there's real value in having a *single, opinionated environment* that students open and everything just works. The notebook + VS Code + Gemini Canvas combo is three different tools, which is cognitive overhead for middle schoolers. If you find that the context-switching is the bottleneck, that's your signal to integrate. But I'd want to see that signal from actual student behavior before building it.

Want me to start on the Student Notebook design? That feels like the highest-leverage thing you don't already have.



## Prompt:
2/22/2026, 4:01:54 PM

So go to the other extreme. Obviously, this was a very motivated dad who helped out the daughter. How might the Elisa prototype or some variant thereof fit in a classroom with students with a bit more understanding under their belts? Again, knowing that coding by hand is not something that they have to do, it's more of appreciating the process and knowing what's going on under the hood.



## Response:
2/22/2026, 4:03:24 PM

````plaintext
Thought process: Envisioning classroom integration of Elisa with foundational student knowledge.

The user wants me to think about how Elisa (or a variant) could actually work in a classroom setting — not dismissing it, but imagining the other extreme where we actually give students something like this. The students have some foundation (they've done Scratch, maybe the vibe coding pilot), and the goal isn't hand-coding mastery but understanding what's happening under the hood while they direct AI agents to build things.

Let me search project knowledge for more context on the pedagogical goals and student levels.
````

````plaintext
Tool: Searching project
````

````plaintext
Thought process: Envisioning classroom applications emphasizing conceptual understanding over manual coding.

The user wants me to go to the other extreme — imagine how Elisa or something like it could actually work in a classroom. Not as a "maybe someday" thing, but as a serious pedagogical tool. The key framing: students don't need to code by hand, they need to appreciate the process and understand what's under the hood. This maps to the "students as project managers" and "AI orchestrators" concepts throughout the project knowledge.

Let me think about this seriously. What would it look like if you gave students an Elisa-like tool where they're directing AI agents to build software, watching the process, and learning from it?
````

````plaintext
Tool: Searching project
````

````plaintext
Thought process: Reframed Elisa as visibility tool, not coding mastery.

Now I have a great picture. Let me think about this from the other extreme — what does a classroom Elisa look like? The user wants me to take the Elisa concept seriously and imagine how it could work with students who have some foundation (post-Scratch, maybe post-pilot) where the goal is appreciation and understanding, not hand-coding mastery.

The key reframe: Elisa isn't about building software. It's about making the *process* of building software visible and understandable. That's exactly what Bret Victor advocates — making the invisible visible. And that's exactly what the "students as project managers" framework calls for.
````

This is actually the more exciting thought experiment, and I think it lands in a really different place than where I was steering you.

## The Reframe: Elisa Isn't a Coding Tool. It's a Process Visibility Tool.

Here's what clicked when I re-read the Elisa README against your project knowledge: the whole point of the "Mission Control" panel and the "Teaching Moments" engine and the visible task DAG isn't about making software. It's about **making the process of making software watchable and understandable**. The kid isn't coding. The kid is *directing and observing*.

That's a fundamentally different activity than what your pilot students did with Gemini Canvas. In the Gemini workflow, the student types a prompt, waits, gets a blob of code back. It's a black box. They see the input and the output but nothing in between. Elisa cracks that box open.

Think about what the student actually sees in Elisa:

```
Student snaps blocks: "I want a water tracker app with a points system"
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
   MetaPlanner          (visible)           Student sees:
   decomposes into      task graph           "Oh, it broke my idea
   5 tasks              appears              into 5 separate pieces"
        │                                        │
        ▼                                        ▼
   Agent 1: "Building    Agent 2: "Creating   Student sees agents
   HTML structure..."     CSS styles..."       working IN PARALLEL
        │                     │               on different concerns
        ▼                     ▼                    │
   Agent 3: "Writing     Agent 4: "Adding         ▼
   JavaScript logic..."  localStorage..."     "Oh, HTML/CSS/JS are
        │                     │               separate things that
        ▼                     ▼               do separate jobs"
   Agent 5 (Tester):                              │
   "Running tests...                              ▼
    2 passed, 1 failed"                      "Oh, you TEST things
        │                                    after building them"
        ▼                                         │
   Teaching Engine:                               ▼
   "The agents just used                     "Oh, THAT'S what a
   something called a                        variable is — it's
   variable to track                         the points counter"
   your points..."
```

This is Bret Victor's "Learnable Programming" thesis made real — *make the process visible*. But instead of making the *execution* of code visible (Victor's original focus), Elisa makes the *creation* of code visible. The student watches the AI "think out loud" about how to decompose a problem, how to structure a solution, how to test it.

## What This Looks Like in Your Classroom

Imagine students who've done the Scratch curriculum, done the vibe coding pilot, and now have some vocabulary. They know what HTML is, they've hand-edited CSS colors, they've seen JavaScript do things. They don't need to *write* code, but they're ready to *understand process*.

### The Classroom Elisa: "Mission Control for App Building"

The student's experience would be:

**Step 1 — Spec it.** Not blocks necessarily (blocks are one interface choice, but a guided form works too). The student fills out structured fields: What does the app do? Who is it for? What are the main screens? What data does it track? This is the PRD (Product Requirements Document) skill — the thing your implementation notes call "students as project managers."

**Step 2 — Watch it get planned.** The system shows the student how the AI decomposed their spec into tasks. "Your app needs: a user interface (HTML), visual styling (CSS), interaction logic (JS), and data storage (localStorage)." This isn't a black box. The student sees the DAG — which pieces depend on which other pieces. This is **decomposition** made tangible, which is one of the four pillars of computational thinking they've been building since Scratch.

**Step 3 — Watch it get built.** Each agent works on its piece and the student sees the code appearing in real time, with annotations. Not just "here's your code" but "Agent-Builder is creating the navigation bar. It's using an HTML `<nav>` element with three `<a>` links inside it. Navigation bars let users move between different sections of an app." This is the Teaching Engine — Elisa's most underappreciated feature.

**Step 4 — The gate.** This is Elisa's "Human-in-the-Loop" feature and it's pedagogically crucial. The system pauses and asks: "The builder wants to use a grid layout for your points display. Here's what that looks like [preview]. Should it proceed, or do you want something different?" The student is making *design decisions* without writing code. They're the project manager approving work from their team.

**Step 5 — Watch it get tested.** The tester agent runs checks and some fail. The student sees: "Test failed: when user clicks 'add points' button, nothing happens. The event listener isn't connected to the right element." The student doesn't have to *fix* this — the system will — but they *see* what testing means, what a bug looks like, how it gets described.

**Step 6 — Tinker.** Now the student has a working app AND a full history of how it was built. They can go into the code (which is heavily commented by the Teaching Engine), change things, break things, understand things. This is your existing pilot workflow, but now the student has *context* for what they're looking at.

## Why This Is Actually Defensible Pedagogy (Not Just Cool Tech)

Your project knowledge is full of the theoretical backing for this, so let me connect the dots explicitly:

**Papert's constructionism.** The student is still *making* something that matters to them. The AI didn't choose the app idea. The student did. The AI is more like a construction crew that the student is directing. The artifact is still personal.

**Victor's visible process.** The entire point of Learnable Programming is that you shouldn't have to simulate the computer in your head. Elisa's Mission Control *externalizes* the build process the same way Victor's tools externalize code execution. The student develops intuition by watching, not by memorizing.

**The "students as project managers" framework.** Your own research keeps returning to this: the most transferable skill isn't writing code, it's orchestrating systems. A classroom Elisa literally puts the student in the PM chair. They write specs, approve work, make design decisions, and observe how a complex system gets decomposed and executed.

**The Cora/Klaassen model at a student level.** Klaassen directs 5-10 AI agents in parallel. That's the professional reality these students will enter. A classroom Elisa is a training ground for that exact skill, just with training wheels.

## Okay But What Would You Actually Build

Here's where it gets practical. You don't need to replicate Elisa's full architecture. The expensive parts of Elisa are Blockly integration (weeks of work) and the hardware pipeline (ESP32 stuff you don't need). The *valuable* parts are:

**The decomposition view.** Show the student how their spec becomes tasks. This is one API call — you send the student's spec to Claude and ask it to return a structured task breakdown. Display it as a simple tree or flowchart.

**The annotated build stream.** Show code appearing with explanations. This is the same API call you'd make anyway to generate the code, but you stream the response and format it as a live feed rather than dumping a finished file.

**The approval gates.** Pause the build at key decision points and ask the student. This is just UI logic — insert checkpoints in the generation pipeline where the student confirms before proceeding.

**The teaching sidebar.** As concepts appear in the code, surface explanations. This could be as simple as a glossary that highlights when a new concept is used for the first time.

A stripped-down version of this — no Blockly, no hardware, no multi-agent orchestration, just a single AI call with visible decomposition and teaching annotations — could be a React app with a Node backend, maybe 2-3 weeks of work. You'd call it something like **"Build Studio"** or **"App Mission Control"** and the student-facing experience would feel like they're commanding a build team.

## The Strategic Question: Build It or Glean From It?

You said "maybe we replicate it for collective learning's sake and eventually give it to power users." I think that's exactly right, and here's how I'd stage it:

**Stage 1 — Glean.** Clone Elisa, run it locally, understand how the orchestration and teaching engine work. Use that understanding to inform how you design *any* tooling, even if it's just better super-prompts. This costs nothing but your time and is immediately valuable.

**Stage 2 — Prototype the decomposition view.** This is the single highest-value Elisa concept. Build a simple web page where the student pastes their app idea, and instead of getting code back immediately, they get a *plan* first — a visual breakdown of what will be built and why. Then they approve the plan, and *then* the code generates. This transforms the black box experience of Gemini Canvas into something transparent. You could build this in a weekend.

**Stage 3 — Add the teaching stream.** Take the code generation step and make it narrated. Instead of receiving a finished file, the student watches the code appear with inline explanations. "Now I'm creating the header section. Headers typically contain your app's name and navigation..." This requires streaming API responses, which is a bit more work but not massive.

**Stage 4 — Give it to power users.** Once you have stages 2-3 working, your advanced students (the ones who've been through a full semester) get access to the full tool. Regular students still use the simpler Gemini + VS Code workflow, but they see demonstrations of Mission Control in class so they understand the concepts.

The thing I like about this progression: Stage 2 is useful *tomorrow*, even if you never build stages 3-4. Showing students the plan before the code changes the entire pedagogical dynamic, regardless of what tool generates the code.



## Prompt:
2/22/2026, 4:06:41 PM

> File: intent.md

ok sorry, branching things, but keeping it in main thread. given all the contex,t heres basic reseach on what intent by augment does. how might a local version of intent by augment look like as a personal, still analog ish version for students to document their learning?



## Response:
2/22/2026, 4:08:22 PM

````plaintext
Thought process: Examined Intent feature, envisioned analog learning documentation system.

The user uploaded a file about Augment's Intent feature. Let me read it first, then think about how a local, analog-ish version could work for students documenting their learning.
````

````plaintext
View: Reading the Intent by Augment research document
````

````plaintext
Thought process: Synthesized learning documentation framework bridging Intent's forcing function with student thinking.

This is a great document. The user wants to think about how a local, analog-ish version of Intent by Augment could work for students to document their learning. Let me think about this carefully.

The key insight from Amelia Wattenberger's essay is brilliant: "The easier it gets to build, the harder it gets to think." The implementation used to force understanding. Now you have to create a space for that understanding deliberately.

Intent's solution is the "living spec" — a forcing function that makes you articulate what you're building before anything gets built.

For students, this maps perfectly to the "students as project managers" thesis. But the student version shouldn't be about orchestrating AI agents. It should be about the thinking and documenting process itself.
 
So what would this actually look like in practice? A student-facing version would need to capture that same forcing function — making students articulate their learning goals and thinking process before diving into the work itself.
````

This is a really important document. Amelia Wattenberger's essay in particular — that's the sharpest articulation I've seen of the exact problem your curriculum is trying to solve. Let me sit with this for a second before jumping to solutions.

## The Core Problem She's Naming

The money quote: *"Building used to be slow. And the slowness had a hidden function... The implementation was where the understanding happened. They were the same activity. Now those activities have been separated."*

This is the exact tension in your pilot. Students use Gemini Canvas, get a working app in 42 seconds, and... then what? The app exists but the understanding didn't happen *during* the making. Your instinct to have them hand-edit code in VS Code is already an attempt to reintroduce that friction — to force them back into the code where understanding lives. But Wattenberger is pointing at something upstream of the code: the *thinking before and during* that used to happen naturally and now has to be designed in.

Intent's answer for professional developers: a living spec that evolves as agents work. The spec is the forcing function for thought.

## What "Intent for Students" Actually Means

Here's what I'd take from Intent and what I'd leave behind:

**Take: The spec as primary artifact.** The student's *description of what they want and why* is the thing that matters, not the code. The code is generated. The spec is authored. This aligns perfectly with your "students as project managers" framework and with spec-driven development (SDD) where the spec is the source of truth.

**Take: The living document.** The spec isn't a one-time assignment. It evolves. The student writes a rough idea, gets feedback (from AI, from peers, from teacher), refines it, watches it get built, and then *updates the spec based on what they learned*. The document is alive.

**Take: The "stepping back" as a designed moment.** Wattenberger's painter metaphor — brushstrokes, then step back. Intent forces this by requiring spec approval before agents work. A student version forces it by requiring reflection *between* iterations.

**Leave behind: Multi-agent orchestration.** Students don't need coordinator/specialist/verifier agents. That's engineering infrastructure for professionals managing complex codebases.

**Leave behind: Git worktrees and branch management.** Way too much cognitive overhead for the audience. Version history, yes. Git mechanics, no.

**Leave behind: The desktop app.** It should be a single HTML file or a simple web page. Eat your own dog food — built the same way students build their apps.

## Student Intent: The Learning Notebook

Here's what I'm picturing. It's a local HTML/JS app (no server, no account, works offline) that structures the student's *thinking process* around their app project. It's part design journal, part spec document, part reflection log. It's deliberately *not* integrated with the AI — the student has to move between this notebook and Gemini Canvas manually, and that friction is the feature.

```
┌─────────────────────────────────────────────────────┐
│  🎯 MY APP: Wa'er - Water Conservation Tracker      │
│  Started: Feb 15   |   Iteration: 3   |   Status: 🟡│
├─────────────────────────────────────────────────────┤
│                                                     │
│  📋 THE SPEC (what I want to build)                 │
│  ┌─────────────────────────────────────────────┐    │
│  │ Purpose: Help people track recycling and     │    │
│  │ earn points they can spend in a store        │    │
│  │                                              │    │
│  │ Who it's for: Students at my school          │    │
│  │                                              │    │
│  │ Main screens:                                │    │
│  │  • Sign up page                              │    │
│  │  • Task list (things you can do for points)  │    │
│  │  • Points tracker                            │    │
│  │  • Store to spend points                     │    │
│  │                                              │    │
│  │ What data it tracks: username, points,       │    │
│  │ completed tasks, purchases                   │    │
│  │                                              │    │
│  │ [✏️ Edit spec]                                │    │
│  └─────────────────────────────────────────────┘    │
│                                                     │
│  🔄 ITERATION LOG                                   │
│  ┌─────────────────────────────────────────────┐    │
│  │ v3 - Feb 20                                  │    │
│  │ What I changed: Added the store page         │    │
│  │ Why: Users in testing said "what do I do     │    │
│  │   with the points?"                          │    │
│  │ What I learned: I had to add a new section   │    │
│  │   of JavaScript to subtract points when you  │    │
│  │   buy something. The AI called this "state   │    │
│  │   management" — keeping track of a number    │    │
│  │   that changes.                              │    │
│  │ What surprised me: The store page needed     │    │
│  │   to check if you have ENOUGH points before  │    │
│  │   letting you buy. That's a "conditional."   │    │
│  │                                              │    │
│  │ v2 - Feb 18                                  │    │
│  │ What I changed: Made it look better (CSS)    │    │
│  │ Why: It worked but looked ugly                │    │
│  │ What I learned: CSS is separate from HTML.   │    │
│  │   HTML is the skeleton, CSS is the clothes.  │    │
│  │ What surprised me: Changing one CSS rule     │    │
│  │   changed ALL the buttons at once. That's    │    │
│  │   the point — you style types of things,     │    │
│  │   not individual things.                     │    │
│  │                                              │    │
│  │ v1 - Feb 15                                  │    │
│  │ What I changed: First version from AI        │    │
│  │ Why: Starting the project                    │    │
│  │ What I learned: An HTML file can hold        │    │
│  │   everything — structure, style, behavior    │    │
│  │ What surprised me: It actually worked when   │    │
│  │   I just opened the file in Chrome           │    │
│  └─────────────────────────────────────────────┘    │
│                                                     │
│  🧠 CONCEPTS I'VE MET                               │
│  ┌─────────────────────────────────────────────┐    │
│  │ ✅ HTML = structure (learned v1)              │    │
│  │ ✅ CSS = styling (learned v2)                 │    │
│  │ ✅ JavaScript = behavior (learned v1)         │    │
│  │ ✅ Conditional = if/then check (learned v3)   │    │
│  │ ✅ State = data that changes (learned v3)     │    │
│  │ 🔲 Event listener = ?                        │    │
│  │ 🔲 localStorage = ?                          │    │
│  │ 🔲 Function = ?                              │    │
│  └─────────────────────────────────────────────┘    │
│                                                     │
│  📤 EXPORT CONTEXT FOR AI                           │
│  [Copy spec + history for Gemini] [Copy just spec]  │
│                                                     │
│  🪞 STEP BACK (Wattenberger pause)                  │
│  ┌─────────────────────────────────────────────┐    │
│  │ Before your next iteration, answer:          │    │
│  │                                              │    │
│  │ Is this becoming what I imagined?            │    │
│  │ > Kind of, but the store feels clunky.       │    │
│  │   I want it to feel more like a real app     │    │
│  │   with animations or something.              │    │
│  │                                              │    │
│  │ What's the ONE thing that would make this    │    │
│  │ better?                                      │    │
│  │ > The points should update without having    │    │
│  │   to reload the whole page                   │    │
│  │                                              │    │
│  │ What am I avoiding thinking about?           │    │
│  │ > I don't really understand how the points   │    │
│  │   are being saved. What happens if someone   │    │
│  │   closes the browser?                        │    │
│  └─────────────────────────────────────────────┘    │
│                                                     │
└─────────────────────────────────────────────────────┘
```

## Why Each Section Exists

**The Spec** is Intent's living specification, simplified. It answers four questions: What does it do? Who is it for? What are the screens? What data does it track? This is the PRD at its most basic. The student updates it as the project evolves — that's the "living" part. Crucially, the student writes this *before* going to Gemini.

**The Iteration Log** is where understanding gets captured. Each entry has four fields that map directly to learning outcomes:
- *What I changed* — concrete action (observable)
- *Why* — reasoning, usually driven by user feedback or personal dissatisfaction
- *What I learned* — the concept that emerged from the change
- *What surprised me* — this is the gold. Surprise means a mental model got updated. This is where real learning lives.

**Concepts I've Met** is a personal glossary that grows organically. Not a textbook-imposed vocabulary list, but concepts the student *encountered in their own project*. The checkboxes give the student (and you as teacher) a sense of progression. The unchecked items are things they've seen but don't yet understand — that's your opening for targeted instruction.

**Export Context for AI** is the bridge to Gemini Canvas. Instead of starting each AI conversation from scratch, the student copies their spec and history. This gives the AI continuity *without* requiring API integration. It's the manual version of Augment's Context Engine, and the manual-ness is pedagogically valuable because the student has to decide what context matters.

**Step Back** is the Wattenberger pause, made structural. Three questions, answered before the student goes back to building. This is the painter stepping back from the canvas. It's the most important section and the one students will want to skip. Making it a required part of the workflow (teacher checks for it) is the forcing function.

## What Makes This "Analog-ish"

The tool is digital, but the *thinking it requires is analog*. The student is writing in their own words, not generating with AI. The iteration log is a journal entry, not a commit message. The "Step Back" section is reflective writing. The concepts list is self-assessed.

This is the key distinction from Intent (the professional tool). Intent's spec is machine-readable — agents consume it. The student notebook's spec is *human-readable* — the student and teacher consume it. The AI gets it secondhand, via copy-paste, and that's fine. The notebook's audience is the student's own future self and their teacher, not an AI coordinator.

It's also deliberately **not a grading instrument**. It's a thinking tool that happens to produce evidence of learning. If you grade it too formally, students will optimize for what looks good in the log rather than what they actually experienced. Better to use it as the basis for conversations: "I see you hit a wall with localStorage in v3 — want to talk through what that means?"

## Implementation: Absurdly Simple

This is a single HTML file with localStorage persistence. Maybe 200-300 lines of code. CSS for the layout, JS for adding/editing entries and exporting text. No framework, no build step, no server. The student opens it in their browser just like they open their app projects. You could build it with your own super-prompt in Gemini Canvas in about 10 minutes, which is itself a nice demonstration of the workflow.

Dependencies: zero. Hosting: none needed (it's a local file). Data: stays on the student's machine. Privacy: no COPPA concerns since nothing leaves the device.

If you wanted to get student data as the teacher, the simplest path is: student clicks "Export for Teacher," it copies a JSON blob or formatted text, they paste it into a shared Google Doc or Form. No infrastructure required.

## How This Connects to Everything Else

The notebook slots into your existing workflow without replacing anything:

```
BEFORE (current pilot):
  Student idea → Gemini Canvas → code blob → VS Code edits → done(?)

AFTER (with notebook):
  Student idea → NOTEBOOK: write spec → Gemini Canvas → code blob
       → VS Code edits → NOTEBOOK: log iteration + what I learned
            → NOTEBOOK: step back → next iteration or done
```

And if you eventually build the "Mission Control" decomposition view from our Elisa discussion, the notebook becomes the natural home for observing the plan. The spec section feeds into the decomposition, and the iteration log captures what the student observed during the build.

But even if you never build any of that, the notebook stands alone as the missing piece between "students make apps" and "students understand what they made."

Want me to build v1 of this notebook?



## Prompt:
2/22/2026, 4:08:57 PM

dont build it, but build a prd so that future you (Claude) or other capable agents can do it



## Response:
2/22/2026, 4:12:05 PM

````plaintext
Thought process: Architected comprehensive PRD framework for future AI implementation.

The user wants a PRD (Product Requirements Document) for the Student Learning Notebook. They want it structured so that an AI agent (Claude or otherwise) could pick it up and build it. Let me create a thorough but practical PRD that captures all the context from our conversation.

Let me read the relevant skills for creating a good document.
````

````plaintext
View: Reading the markdown skill for creating the PRD
````

````plaintext
Thought process: Pivoted to markdown format for future agent implementation.

The user wants a markdown PRD, not a docx. Let me just create a well-structured markdown file that captures everything we've discussed and is actionable for a future AI agent to build from.
````

Good call — a markdown PRD is the right format here. Let me pull together everything from our conversation into something an agent can actually execute against.

````plaintext
Create File: Creating a comprehensive PRD for the Student Learning Notebook, informed by Intent by Augment, Wattenberger's essay, Elisa's teaching engine, Bret Victor's principles, and the full project context around bridging Scratch to vibe coding.
````

````plaintext
Thought process

Now let me present this file to the user.
````

````plaintext
Present File: /home/claude/student-learning-notebook-prd.md
````

````plaintext
Thought process: Prepared deliverable for user implementation.

Good, the file is ready for the user.
````

Here's the PRD. A few things worth noting about how I structured it for agent-buildability:

**Section 8 (Implementation Notes)** is the section a future Claude or Cursor agent will care about most. It specifies vanilla JS, no framework, localStorage with schema versioning, auto-save on blur, and specific testing priorities. An agent should be able to read that section and start building immediately.

**Section 6 (Technical Specification)** includes the full data schema as JSON, which gives the builder a concrete contract to code against rather than inferring structure from prose.

**Section 10 (Future Directions)** exists specifically so the builder doesn't accidentally over-engineer v1. It says "here's where this is going, but don't build it yet" — which prevents the common agent problem of gold-plating features you didn't ask for.

**The "What NOT to Build" list** is arguably the most important part of the whole document for agent execution. Without it, a capable agent will likely add AI integration, gamification, or a teacher dashboard because they seem like obvious improvements. The explicit exclusion list keeps scope tight.

One open question for you: the PRD currently frames this as a **standalone tool** that lives alongside Gemini Canvas and VS Code. But there's an alternate architecture where the notebook *is* the student's landing page — they open it first, and it links out to their app file, their AI chat, etc. Almost like a personal launchpad. That would change the UX significantly but might reduce the "three separate tools" friction. Worth thinking about before building, but not worth blocking on.

> File: /home/claude/student-learning-notebook-prd.md



