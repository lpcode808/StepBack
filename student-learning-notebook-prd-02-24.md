# PRD: Student Learning Notebook ("Step Back")

**Version:** 1.1
**Date:** February 23, 2026
**Status:** Ready for implementation
**Target builder:** Claude, Cursor, or any capable AI coding agent
**Changelog:**
- v1.1 (Feb 23): Added launchpad model — "Pick Up Where I Left Off" section, My Links, P7 design principle, updated workflow diagram, expanded scope boundaries and testing priorities. Based on classroom observation that students lose first 3-5 minutes reconstructing context, and that 5+ tabs are typical with off-task drift.

---

## 1. What This Is

A local, single-file HTML/JS/CSS application that serves as the student's **home base** for their AI-assisted app-building workflow. It is the first thing they open when they sit down to work. It orients them ("where was I? what's next?"), structures their thinking (specs, iterations, reflections), links out to their other tools (Gemini Canvas, VS Code, app preview, Drive), and captures what they've learned. It is deliberately separate from the AI coding tool to preserve the cognitive boundary between "thinking" and "building," but it is the **launchpad** that connects everything.

**Working name options:** Step Back, App Notebook, Build Journal, Launchpad, Home Base

**This is NOT:** an IDE, a code editor, an AI chatbot wrapper, a grading tool, a file manager, or a portfolio site. It is a thinking tool and orientation hub that produces evidence of learning as a byproduct.

**The launchpad model:** Classroom observation reveals that students lose the first 3-5 minutes of every session reconstructing context: what was I working on, where are my files, what should I do next. The notebook solves this by auto-composing a "Pick Up Where I Left Off" section from the student's own prior reflections. The payoff of writing Step Back reflections becomes immediate and personal — yesterday's reflection is today's warm start.

---

## 2. Why This Exists

### The problem (from Amelia Wattenberger, Augment Code)

> "Building used to be slow. And the slowness had a hidden function... The implementation was where the understanding happened. They were the same activity. Now those activities have been separated."

AI-assisted coding (vibe coding) lets students generate working apps in under a minute. The app exists but the understanding didn't happen during the making. There is no natural place in the current workflow for the "stepping back" — the painter looking at the canvas — that is where real learning happens.

### The inspiration

- **Intent by Augment Code** — a professional developer workspace where the first act is writing a living specification before any agent builds anything. The spec is the forcing function for thought. We adapt this for students: their spec is human-readable (for themselves and their teacher), not machine-readable.
- **Elisa's Teaching Engine** — surfaces age-appropriate explanations of programming concepts as AI agents work. We adapt this: students self-document concepts they encounter, building a personal glossary through their own project experience.
- **Bret Victor's Learnable Programming** — the process should be visible. This notebook makes the student's own learning process visible to themselves.
- **Constructionism (Papert/Resnick)** — students learn by making things that matter to them. The notebook preserves this: the student chose the project, the student authors the spec, the student reflects on what they learned.

### The current workflow gap

```
CURRENT (pilot):
  Student opens Chromebook → "What was I doing?" → asks teacher
    → finds file in Downloads → Gemini Canvas → code file → VS Code edits → ...done?
  (No structured reflection. Understanding is accidental. Context is lost between sessions.)

WITH NOTEBOOK AS LAUNCHPAD:
  Student opens Chromebook → opens NOTEBOOK (first tab, always)
    → reads "Pick Up Where I Left Off" (auto-composed from last session's reflection)
    → clicks through to tools via My Links
      → NOTEBOOK: write/update spec before building
        → Gemini Canvas → code file → VS Code edits
          → NOTEBOOK: log what changed, what I learned, what surprised me
            → NOTEBOOK: "Step Back" reflection → (feeds tomorrow's "Pick Up Where I Left Off")
```

---

## 3. User Profiles

### Primary: Middle school students (grades 6-8)

- Have completed Scratch curriculum (understand loops, events, conditionals, variables as concepts)
- Have done at least one round of the vibe coding pilot (generated an app with AI)
- Are NOT expected to write code from scratch
- ARE expected to edit existing code by hand (HTML/CSS/JS in VS Code)
- Varying levels of English fluency (Hawai'i public school context)
- Access: school Chromebooks or personal devices, intermittent internet

### Secondary: The teacher

- Uses the notebook to understand where each student is in their learning
- Does NOT grade the notebook formally — uses it as the basis for conversations
- May view exported summaries via Google Form/Doc/shared folder
- Needs to see: which concepts each student has encountered, where they're stuck, quality of their reflections

### Tertiary: Advanced / power-user students

- Students who move faster and want more structure
- May eventually connect their notebook context to AI conversations more deliberately
- Could use it across multiple projects over a semester

---

## 4. Design Principles

### P1: Analog-ish
The tool is digital but the thinking it requires is analog. Students write in their own words. The iteration log is a journal entry, not a commit message. The "Step Back" section is reflective writing. No AI generates any content inside this notebook.

### P2: Friction is the feature (but orientation is free)
The notebook is deliberately NOT integrated with Gemini Canvas. The student manually moves between tools. Copying context from the notebook into the AI is a conscious act that requires the student to decide what matters. This separation is pedagogically intentional. However, the *navigation* between tools should be frictionless — one click from the notebook to Gemini, to VS Code, to the app preview. The friction is in the thinking, not the clicking.

### P3: Low floor, no ceiling
First use should take under 2 minutes (type project name, write one sentence about purpose). Over time, the notebook accumulates depth. Never force fields — everything beyond project name is optional but encouraged.

### P4: Works offline, stays local
No server. No account. No login. No data leaves the device unless the student explicitly exports it. Uses localStorage for persistence. COPPA/FERPA concerns are eliminated by architecture.

### P5: Eats its own dog food
Built as a single HTML file — the same technology students are building their apps with. A student could open the notebook's source code and understand its structure. This is itself a teaching moment.

### P6: The spec is the primary artifact
Borrowing from Intent/Augment and Elisa: the student's description of what they want to build is more important than the code. The notebook centers the spec, not the code.

### P7: First tab, every time
The notebook is the student's starting point. When they open their Chromebook, this is what they open first. It tells them where they left off, what to do next, and links to all their tools. This is not a tool that competes for attention with 5+ other tabs — it is the tab that makes the other tabs useful. The "Pick Up Where I Left Off" section rewards past reflection with present orientation, creating a virtuous cycle: reflect well today → start faster tomorrow.

---

## 5. Features and Sections

### 5.0 Pick Up Where I Left Off (Launchpad)

This is the first thing the student sees when they open the notebook. It is auto-composed from the student's own data — they do not fill this section in directly. It solves the "first 5 minutes" problem observed in the pilot classroom: students opening their Chromebooks and needing reminders on what to do and where things are.

**Content (auto-generated):**
- **Last session date** — pulled from the most recent iteration log entry's date
- **I was working on** — pulled from the most recent iteration log entry's "What I changed" field
- **My next step** — pulled from the most recent Step Back entry's Q2 answer ("What's the ONE thing that would make this better?")
- **Current status** — the project status indicator (🟢🟡🔴)

**If no data exists yet** (new project, first session): Show a friendly welcome state instead — "Ready to start! Begin by writing your spec below." This avoids an empty/broken-looking section on first use.

**My Links (student-configured):**
A simple editable list of URLs/paths the student uses for this project. Configured once, then one-click access every session.

Suggested default labels (pre-populated but editable, URLs blank until student fills them):
- My app file — the HTML file they're building (could be a file:// path or hosted URL)
- AI Chat — link to their Gemini Canvas / AI Studio conversation
- Code Editor — link to VS Code Web, or instructions for opening VS Code locally
- My Folder — Google Drive folder, Downloads subfolder, or wherever they keep project files

**Behavior:**
- Links open in new tabs (the notebook does NOT embed or iframe other tools)
- Students can add, edit, reorder, and remove links
- Links persist per-project (different projects can have different link sets)
- Maximum ~8 links to prevent clutter (soft limit in UI, not enforced in data)
- Invalid or empty URLs show gracefully (no broken link errors — just show the label as plain text)

**What this section is NOT:**
- Not a file manager — it stores URLs the student typed in, it does not browse folders or upload files
- Not a tab manager — it does not control the student's other tabs
- Not a task manager — the "next step" comes from the student's own reflection, not an assigned task list
- Not an embedded browser — links open in new tabs, period

### 5.1 Project Header

**Fields:**
- Project name (required, editable)
- One-line description (optional)
- Started date (auto-filled on creation)
- Current iteration number (auto-incremented)
- Status indicator: 🟢 Going well | 🟡 Working on it | 🔴 Stuck (student self-selects)

**Behavior:**
- Students can have multiple projects (tabs or a project switcher)
- Each project is independent with its own spec, log, concepts, reflections

### 5.2 The Spec

This is the "living specification" — adapted from Intent by Augment for a student audience.

**Fields (guided prompts, not rigid form):**
- **What does it do?** — plain language description of the app's purpose
- **Who is it for?** — the intended user (could be themselves, classmates, family, community)
- **Main screens or parts** — list of the key views/pages/sections
- **What data does it track?** — what information the app needs to remember
- **What's the hardest part?** — what they think will be tricky (this reveals assumptions worth examining)

**Behavior:**
- Editable at any time (this is the "living" part)
- When edited, the previous version is saved with a timestamp so the student can see how their thinking evolved
- A small "Spec history" toggle shows previous versions

**Why these specific fields:** They map to real software engineering concepts (requirements, user stories, information architecture, data modeling, risk identification) without using jargon. A teacher can later connect: "Remember when you listed your screens? That's called information architecture."

### 5.3 Iteration Log

Each iteration is a structured journal entry created after the student makes changes to their app.

**Fields per entry:**
- **Version number** (auto-incremented: v1, v2, v3...)
- **Date** (auto-filled)
- **What I changed** — concrete description of what's different
- **Why** — what motivated the change (user feedback, personal dissatisfaction, new idea, teacher suggestion)
- **What I learned** — the concept or skill that emerged from making this change
- **What surprised me** — where a mental model got updated. This is the highest-value field pedagogically. Surprise = learning.

**Behavior:**
- Newest entry at top (reverse chronological)
- Entries are editable after creation (students often realize what they learned a day later)
- Collapsible older entries to keep the view manageable
- Minimum viable entry: just "What I changed" — don't block students who aren't ready to reflect deeply yet

### 5.4 Concepts I've Met

A personal glossary that grows organically as the student encounters programming concepts in their own project.

**Structure per concept:**
- Concept name (e.g., "CSS", "conditional", "event listener", "localStorage")
- Status: ✅ I get this | 🟡 Kinda get it | 🔲 Seen it but don't understand yet
- My explanation (in the student's own words — NOT a textbook definition)
- Where I first met it (links to iteration entry, e.g., "v3 — when I added the store page")

**Behavior:**
- Students add concepts manually (no auto-detection — that would require AI integration we're avoiding)
- Searchable/filterable by status
- Teacher can see this as a quick diagnostic: "This student has encountered 12 concepts and feels confident in 7"

**Starter concepts (pre-populated but hidden until the student "discovers" them):**
Consider providing a hidden bank of common concepts that surface as suggestions when the student types related words. For v1, skip this — just let students type freely. Revisit if students consistently misspell or use inconsistent terminology.

### 5.5 Step Back (The Wattenberger Pause)

Three reflection questions answered BEFORE starting the next iteration. This is the forcing function — the painter stepping back from the canvas.

**Questions:**
1. **Is this becoming what I imagined?** — checks alignment between vision and reality
2. **What's the ONE thing that would make this better?** — forces prioritization (not a wish list)
3. **What am I avoiding thinking about?** — surfaces the hard problems the student is deferring

**Behavior:**
- A new "Step Back" entry is prompted when the student creates a new iteration log entry (soft prompt, not blocking)
- Previous Step Back entries are visible in a timeline
- The answer to Q2 ("the ONE thing") could auto-populate as a suggested focus for the next iteration's "What I changed" field

**Why three specific questions:** Q1 is evaluative (meta-awareness of the project). Q2 is strategic (prioritization skill). Q3 is the deepest — it's a metacognitive probe that surfaces avoidance, which is where the most important learning opportunities hide. Professional developers (per Wattenberger) struggle with this too; training students to ask it early is valuable.

### 5.6 Export Context for AI

Generates a formatted text block the student can copy-paste into Gemini Canvas (or any AI chat) to give the AI continuity without requiring API integration.

**Export options:**
- **Full context** — spec + all iteration entries + concepts list + latest Step Back. For starting a new AI conversation with maximum context.
- **Spec only** — just the current spec. For a focused "build this" prompt.
- **Latest iteration + spec** — for "I need to make this specific change" prompts.
- **Stuck report** — spec + latest Step Back Q3 + most recent "What surprised me" entries. For when the student needs help understanding something.

**Format:** Plain text, formatted for readability when pasted into a chat window. Not JSON. Not markdown. Just clean, readable text with clear section labels that an AI can parse naturally.

**Example output of "Full context" export:**

```
=== MY APP: Wa'er ===
Purpose: Help people track recycling and earn points
Who it's for: Students at my school
Main screens: Sign up, Task list, Points tracker, Store
Data it tracks: username, points, completed tasks, purchases

=== LATEST VERSION (v3, Feb 20) ===
Changed: Added the store page
Why: Users said "what do I do with points?"
Learned: State management — keeping track of a changing number
Surprised by: Need to check if you have ENOUGH points (conditional)

=== CONCEPTS I KNOW ===
HTML (structure), CSS (styling), JavaScript (behavior), conditionals, state

=== WHAT I'M THINKING ABOUT ===
Not sure how points are saved when browser closes. Want the points
to update without reloading the whole page.
```

### 5.7 Export for Teacher

Generates a summary that the student can share with the teacher.

**Format options:**
- Copy to clipboard (paste into Google Form, Doc, or email)
- Download as .txt or .json file

**Content:** All sections, with metadata (project name, date range, number of iterations, concept count by status). The teacher gets a snapshot without needing access to the student's device.

---

## 6. Technical Specification

### Architecture

**Single HTML file.** All CSS and JS inline. No external dependencies, no CDN links, no build step, no framework. Opens in any modern browser. This constraint is non-negotiable — it mirrors the student's own app-building approach and eliminates deployment/access issues.

### Data Storage

- **localStorage** for persistence. Each project is a JSON object keyed by project ID.
- **Data schema version field** in stored JSON to allow future migrations.
- If localStorage is unavailable (rare, but possible on some school Chromebooks), show a gentle warning and still work as a session-only tool.

### Data Schema (v1)

```json
{
  "schemaVersion": 1,
  "projects": [
    {
      "id": "uuid-string",
      "name": "Wa'er",
      "description": "Water conservation tracker with points",
      "createdAt": "2026-02-15T10:00:00Z",
      "status": "yellow",
      "spec": {
        "current": {
          "whatItDoes": "...",
          "whoItsFor": "...",
          "mainScreens": "...",
          "dataItTracks": "...",
          "hardestPart": "..."
        },
        "history": [
          {
            "timestamp": "2026-02-15T10:00:00Z",
            "snapshot": { ... }
          }
        ]
      },
      "iterations": [
        {
          "id": "uuid-string",
          "version": 3,
          "date": "2026-02-20T14:30:00Z",
          "whatChanged": "...",
          "why": "...",
          "whatLearned": "...",
          "whatSurprised": "..."
        }
      ],
      "concepts": [
        {
          "id": "uuid-string",
          "name": "conditional",
          "status": "confident",
          "myExplanation": "An if/then check...",
          "firstMet": "iteration-id-ref",
          "addedAt": "2026-02-20T14:35:00Z"
        }
      ],
      "stepBacks": [
        {
          "id": "uuid-string",
          "date": "2026-02-20T15:00:00Z",
          "becomingWhatIImagined": "...",
          "oneThingBetter": "...",
          "avoidingThinkingAbout": "..."
        }
      ],
      "links": [
        {
          "id": "uuid-string",
          "label": "My app file",
          "url": "file:///home/student/projects/waer/index.html",
          "order": 0
        },
        {
          "id": "uuid-string",
          "label": "AI Chat",
          "url": "https://aistudio.google.com/...",
          "order": 1
        },
        {
          "id": "uuid-string",
          "label": "Code Editor",
          "url": "",
          "order": 2
        },
        {
          "id": "uuid-string",
          "label": "My Folder",
          "url": "https://drive.google.com/...",
          "order": 3
        }
      ]
    }
  ]
}
```

### UI/UX Requirements

**Layout:** Single-column, scrollable. No complex grid layouts. Think of it like a long-form note or journal, not a dashboard. Should feel closer to Apple Notes or a Google Doc than to an IDE.

**Typography:** System font stack. Large, readable type (16px+ body). High contrast. Remember: middle schoolers on potentially low-quality Chromebook screens.

**Interaction patterns:**
- Click to edit any field (inline editing, not modal forms)
- Collapsible sections (spec, each iteration entry, concepts list)
- Clear visual hierarchy: **launchpad ("Pick Up Where I Left Off" + links)** > project header > spec > latest iteration > concepts > step back > exports
- Gentle color coding for concept status (green/yellow/gray, not red — avoid deficit framing)
- No delete confirmation for concepts/iterations — just soft-delete with undo (accidental deletion should be easy to reverse, but we don't want students agonizing over permanence)

**Mobile considerations:** Should be usable on a phone in portrait mode (some students may access on personal devices). Single-column layout handles this naturally. Touch targets should be minimum 44px.

**Accessibility:** Semantic HTML. Keyboard navigable. Works with screen readers. Color is never the only indicator of status (use icons alongside colors).

### What NOT to Build (v1 Scope Control)

- No AI integration of any kind
- No server or cloud sync
- No user accounts or authentication
- No image upload or screenshot capture
- No code editing or code display
- No automatic concept detection
- No gamification (badges, streaks, points)
- No peer sharing or collaboration features
- No teacher dashboard (teacher sees exported snapshots only)
- No onboarding tutorial (the tool should be self-evident; if it needs a tutorial, simplify the tool)
- No file management — the links section stores URLs, it does not browse/upload/move files
- No embedded browsing — links open in new tabs, never in iframes
- No tab management or window orchestration
- No task assignment or due dates — "next step" comes from student reflection, not teacher input

---

## 7. Visual Design Direction

**Aesthetic:** Clean, warm, approachable. Not corporate. Not "edtech." Not gamified. Think: a nice notebook you'd actually want to write in. Subtle rounded corners, generous whitespace, soft shadows.

**Color palette suggestion (not prescriptive):**
- Background: warm off-white (#FAFAF8 or similar)
- Text: near-black (#1A1A1A)
- Accent: one muted color for interactive elements (a teal, a warm blue, or a sage green — nothing that screams "kids' app")
- Status colors: soft green, amber, light gray

**Avoid:** Bright primary colors, cartoonish elements, excessive iconography, dark mode (keep it simple for v1). The notebook should feel like a tool, not a toy. Students respond better to being treated as capable than to being visually condescended to.

---

## 8. Implementation Notes for the Builder Agent

### Build approach

1. Create the complete file iteratively — start with the data layer (localStorage read/write/migrate), then build each section's UI, then add export functionality.
2. Use vanilla JavaScript. No React, no Vue, no framework. Template literals for dynamic HTML. Event delegation on a root container for efficiency.
3. CSS should use custom properties (variables) for the color palette so the teacher or future developer can retheme easily.
4. Generate UUIDs for IDs using `crypto.randomUUID()` (supported in all modern browsers).

### Key implementation details

- **Auto-save:** Save to localStorage on every meaningful change (field blur, entry creation, status toggle). No "save button." Students should never lose work because they forgot to save.
- **Spec history:** When the spec is edited, snapshot the previous state before overwriting. Keep last 10 snapshots to avoid unbounded storage growth.
- **Export formatting:** The "Export Context for AI" output should be plain text optimized for pasting into a chat interface. No markdown formatting (many AI chats render markdown, which can make the pasted context look messy). Use simple delimiters like `===` and line breaks.
- **Data migration:** The schemaVersion field enables future format changes. On load, check schemaVersion and run migration functions if needed. This is essential — students will use this across a semester and we can't lose their data when we update the tool.
- **Print-friendly:** A simple print stylesheet that produces a clean paper version of the current project. Students may be asked to print their notebook for portfolio reviews or parent conferences.

### Testing priorities

1. Data persistence — close browser, reopen, data is there
2. Multiple projects — create 3 projects, switch between them, data stays separate
3. Export — all four export types produce correct, readable output
4. Edit flow — inline editing works, auto-saves, doesn't lose partial input
5. Mobile — usable on phone-width screen (360px minimum)
6. Offline — works with no internet connection (no external resources)
7. Launchpad auto-composition — "Pick Up Where I Left Off" correctly pulls from latest iteration and latest Step Back; shows welcome state when no data exists
8. Links — add, edit, reorder, remove links; links with URLs open in new tabs; links without URLs display gracefully as plain text
9. First-run experience — new project creation flows smoothly from empty state through first spec entry

---

## 9. Success Metrics (How We'll Know It's Working)

These are qualitative and observational — this is a pilot tool, not a SaaS product.

**Launchpad effectiveness:**
- **Students open it first** when they sit down (signal: it's become the home base, not an afterthought)
- **First 5 minutes are productive** — less "what was I doing?" and less teacher re-orienting (signal: the auto-composed context works)
- **Students maintain their links** — they actually configure and use the My Links section rather than ignoring it (signal: the navigation hub is valued)

**Reflection quality:**
- **Students voluntarily update it** beyond minimum requirements (signal: intrinsic value)
- **Spec quality improves over iterations** (signal: the forcing function works)
- **"What surprised me" entries show genuine discovery** (signal: metacognitive engagement)
- **Students reference their notebook when talking about their projects** (signal: it's become a thinking tool, not just a compliance artifact)

**Ecosystem value:**
- **Teacher can quickly assess where a student is** from an exported summary (signal: useful diagnostic)
- **Students export context to AI and report better AI responses** (signal: the context bridge works)
- **Step Back Q2 answers ("the ONE thing") align with what students actually work on next** (signal: reflection is driving action, not just documenting it)

---

## 10. Future Directions (NOT v1, but worth knowing about)

These inform architectural decisions without being built now.

### v2 possibilities
- **Concept bank with suggestions:** A hidden list of common concepts that surfaces matches as the student types, reducing inconsistent terminology
- **Teacher view:** A simple web page where students paste their export JSON and the teacher sees an aggregated class view
- **Peer sharing:** Students can export and import each other's specs for peer review
- **Screenshot capture:** Embed screenshots of each iteration alongside the log entry
- **Diff view:** Show what changed in the spec between versions, highlighted

### v3 / advanced possibilities
- **AI integration:** An optional "Ask about this" button next to any concept or iteration entry that opens a pre-contextualized AI chat (would require API key configuration)
- **Decomposition view (from Elisa):** After writing a spec, show the student a visual breakdown of how an AI would decompose it into tasks — making the planning process visible without executing it
- **Concept map visualization:** A visual graph showing how concepts connect (e.g., "event listener" connects to "JavaScript" and "interactivity")
- **Portfolio export:** Generate a polished HTML page or PDF summarizing the student's journey across all projects for the semester

### Connection to broader curriculum tools
- The notebook's export format could become a standard input for any AI-assisted coding tool the curriculum adopts
- The spec format could evolve to match a simplified version of Intent's living specification schema, creating a natural progression from student notebook → professional spec-driven development
- The concept tracking could feed into a class-wide concept map, showing which concepts are well-covered and which need more explicit instruction

---

## 11. Context for the Builder (Background Reading)

The following project knowledge informed this PRD. A builder agent should review these for deeper context on the pedagogical rationale:

- **Amelia Wattenberger's essay** (uploaded as intent.md) — the philosophical foundation for why the "Step Back" section exists
- **KS EdTech Vibe Coding 2025-06** — the pilot workflow this notebook integrates into, including the super-prompt approach and Gemini Canvas usage
- **2025-05 Implementation: Bridging Scratch to Vibes** — the Research → Generate → Tweak → Deploy → Iterate framework this supports
- **P4: Every Cora / 2 devs, 15 workers** — the "students as project managers" framing
- **P6: Foundational Principles** — Bret Victor's principles on immediate feedback and visible process
- **Computational Thinking document** — Papert's constructionism and the Scratch-to-text-coding bridge
- **Creative Computing Curriculum** — the design journal and process-oriented assessment approaches this notebook adapts

---

## 12. Open Questions (For the Teacher/Curriculum Designer to Decide)

1. **Should the "Step Back" section be required before creating a new iteration?** Forcing it guarantees reflection; making it optional respects student autonomy. Recommendation: soft prompt, not a gate. The teacher enforces through class norms, not the tool.

2. **Should there be a maximum number of projects?** Unlimited projects could lead to shallow engagement across many; limiting to 2-3 active projects encourages depth. Recommendation: no technical limit, but class assignment structures this.

3. **Should the concept status include a "I can teach this to someone" level?** This aligns with Bloom's Taxonomy and the Feynman technique. It's powerful but adds complexity. Recommendation: add it in v2 if students naturally start explaining concepts to each other.

4. **What's the right prompt for "What surprised me"?** The current phrasing assumes surprise is always present. Some iterations may be routine. Consider allowing "Nothing surprised me this time, because..." as a valid response that still prompts reflection.

5. **How should the teacher introduce this tool?** Recommendation: model it. The teacher fills out a notebook entry for their OWN project (the curriculum itself) in front of the class. Show the "Pick Up Where I Left Off" section working in real time — "See, yesterday I wrote that I wanted to improve the rubric. Today when I opened my notebook, it reminded me." This normalizes reflection and demonstrates the immediate payoff of the launchpad model.

6. **Should the "Pick Up Where I Left Off" section be collapsible after the student has oriented?** Once the student knows what they're doing, the launchpad takes up prime screen real estate. Consider: auto-collapse after the student clicks any link or scrolls past it, but always expandable. This keeps the notebook feeling like a journal (scrollable) rather than a dashboard (fixed panels).
