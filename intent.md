# article by Amelia

Amelia Wattenberger 🪷
@Wattenberger
The easier it gets to build, the harder it gets to think
I keep catching myself doing this. I have so many fuzzy ideas of what I want to build, millions. Instead of really thinking them out, I throw them at an agent. 20 minutes later, I have something that's good enough. Not exactly what I want, but I'm not sure why. But because that amount of work used to be an hour of effort, it feels too precious to start over. And its existence makes it even harder to think things through from first principles. The way nothing iPhone-shaped can exist once I've used one for a while.
I keep building when I should be thinking. Building feels productive! You show someone a PR and it looks like progress. But I'm almost further away from what I actually wanted.
I think this is happening to a lot of people right now and nobody's talking about it, because it looks like productivity. You're shipping. You're iterating. You have more PRs this week than last month. From the outside, you're on fire.
From the inside, something feels off. You're moving fast, but when you stop and ask yourself what you've actually figured out this week, the answer is less than you'd expect.
Here's what I think is going on.
Building used to be slow. And the slowness had a hidden function. When it took three days to implement a feature, a lot of those three days were actually spent understanding the problem. Not on purpose. You'd be in the middle of writing code and realize the data model was wrong. Or that two features you'd been thinking of separately were actually the same thing. Or that the part you thought was hard was trivial, and the thing you'd been ignoring was the whole problem. The implementation was where the understanding happened. They were the same activity.
Now those activities have been separated. You describe, agents build, you review. The understanding has to happen somewhere else. But there's no somewhere else. There's no natural place for it in the workflow. There's no 3-day journey forcing you to sit with the problem, because just building it takes fifteen minutes. So the understanding just... never happens. Or it happens after the fact, with more effort. When you're looking at the code the agent wrote and trying to reverse-engineer what you should have thought about beforehand.
Think about painting. Painters make a few brushstrokes, then step back and look. That's when the hard thinking happens. It's where they judge whether the painting is becoming what they imagined, or becoming something else entirely. Without the stepping back, you just have someone moving paint around. All type 1 thinking.
The tools we have now are incredible at the actual painting part. They're not helping with the stepping back. If anything, they're making the stepping back harder, because every time you pause to look, you could be painting instead. The pause feels like waste. But the pause is the whole point.
The taste framing that's going around right now is in the neighborhood of this, but I think it misses the thing that matters. Taste is what you apply when you're looking at options: this one, not that one. It's a filter. Useful, but downstream. The bottleneck isn't choosing between options. It's the willingness to stay in the uncomfortable place before there are options. The gap between "I think there's something here" and "I know what to build." That gap used to last three days because the implementation forced it. Now nothing forces it. You have to choose it.
That gap is where the actual work is now. It doesn't look like work. You can't push it to a branch. Nobody will notice if you skip it. But it's the difference between building the right thing and building a polished version of a guess.
In part,  this is why we built Intent around a spec. As a forcing function. When you open a new space, the first thing that happens is the coordinator helps you articulate what you're trying to do. What's the problem. What are the pieces. What are you assuming. You write it down before anything gets built. It's an attempt to put the stepping-back into the workflow, because the tools won't do it for you and the momentum of building will happily carry you past it.
Momentum is not direction. And the faster the tools get, the more that distinction matters.

# research 
Augment Code and its new product Intent
Company overview and context engine

Augment Code is a U.S.–based AI‑software company founded in 2022 that has raised hundreds of millions of dollars in venture funding and employs roughly 150 people. The firm describes itself as “The Software Agent Company” and builds tools that allow AI agents to write, review and modify real‑world codebases. Its main differentiator is a Context Engine, a semantic search layer that maintains a live understanding of an entire software stack across repositories, dependencies and history. This engine supports very large context windows (hundreds of thousands of tokens) and keeps the AI agents synchronized across team members and branches.

Augment Code’s products include:

Augment Agents – AI coding assistants integrated into Visual Studio Code (VS Code), JetBrains and CLI (command‑line interface) environments. The company claims that its agents outperform GitHub Copilot in enterprise comparisons by using the Context Engine to provide deep understanding of large codebases.

Code Review – an AI reviewer that provides inline comments in GitHub and uses the Context Engine for greater precision.

Remote Agents and MCP integration – through the Model Context Protocol (MCP), developers can bring their own large language model (LLM) to Augment’s environment and still access the Context Engine.

The firm positions itself for enterprise adoption, offering SOC‑2–compliant security and integrations with GitHub, Jira, Linear, Notion, Slack and other tools. The overall goal is to shift development from manual coding to agent‑orchestrated workflows.

Why a new product was needed

AI coding tools have progressed from simple code completion to full multi‑agent systems. Early agentic workflows often required developers to run several agents concurrently across multiple terminal panes or IDE windows, manually copy‑pasting context, tracking branches, and orchestrating tasks. As the number of agents grew, developers spent more time coordinating them than writing code. Augment Code argues that the bottleneck in 2026 is no longer typing code but coordinating multiple AI agents and keeping them aligned. Existing IDEs provide sidebars for AI assistants but lack first‑class support for multi‑agent orchestration, prompting the company to design a new workspace.

What is Intent?

Intent is a macOS desktop application introduced by Augment Code in February 2026. It provides a developer workspace specifically designed for orchestrating multiple AI agents. According to the company’s product page, Intent lets developers define a specification, approve a plan and then let agents execute tasks without juggling terminals, branches or stale context. Each workspace is backed by an isolated git worktree, allowing work to proceed safely and independently. The idea is to treat “specs” rather than code as the primary artifact; agents read the specification, implement it and update the spec as they work.

Key features
Feature	Evidence	Notes
Agent orchestration & parallel execution	The Intent blog post states that developers run multiple agents in parallel without conflicts; a coordinator agent proposes a plan and fans work out to implementation agents, while a verifier checks results.	Coordination is automatic; the human defines the spec and approves the plan.
Isolated workspaces	Each Intent workspace is backed by its own git worktree, letting developers experiment without affecting other work.	Supports task isolation and easy context switching.
Living specification	Work begins from a specification that evolves as agents make progress; the spec remains the source of truth for both humans and agents.	Prevents stale documentation and ensures alignment across agents.
Full git workflow integration	The tool includes branch management, commit, pull‑request (PR) creation and merging inside the app.	Eliminates the need to switch between applications.
Bring Your Own Agent (BYOA)	Intent works with different agent providers (Claude Code, OpenAI Codex, OpenCode); Augment recommends its own agents for full Context Engine support.	Allows users to combine models; requires separate subscriptions for external LLMs.
Built‑in browser & terminal	The Medium review notes that Intent includes a Chrome browser for previewing local changes, full git integration and resumable sessions.	Facilitates end‑to‑end workflows.
Specialist agent personas	Intent ships with six specialist roles: Investigate, Implement, Verify, Critique, Debug and Code Review.	Users can customize or create their own specialist agents.
Architecture and workflow

Intent adopts a three‑agent architecture:

Coordinator agent – analyses the codebase and initial context, drafts a living specification, decomposes work into tasks and selects appropriate LLMs for each sub‑agent.

Specialist agents – six predefined personas execute tasks in parallel, such as implementation, debugging or investigation.

Verifier agent – validates outputs against the specification and flags inconsistencies before presenting results to the user.

Developers provide high‑level objectives and contextual documents once, and the coordinator agent manages context distribution to all specialists. Intent supports Bring Your Own Agent, meaning the coordinator can call out to third‑party LLMs (e.g., Claude or Codex) while still using Augment’s Context Engine for context retrieval.

Spec‑driven development (SDD)

Augment Code positions Intent as part of a spec‑driven development movement where executable specifications replace the code repository as the primary source of truth. According to AI CERTs, the Intent workspace stores structured requirements, acceptance tests and architecture rules inside a single versioned spec; AI agents read this spec, generate code and validate outputs automatically. The spec thus becomes the coordination layer that keeps agents aligned. This approach aims to reduce merge conflicts, duplicates and context mismatches in multi‑agent environments. However, spec‑driven development also introduces challenges: teams must invest in writing machine‑readable specs, maintain them over time and manage “spec rot”.

Release status and updates

Intent entered public beta in early February 2026. The release notes for version 0.2.6 (February 19 2026) list improvements such as Material file type icons, support for dotfiles, improved display of browser tool calls, enhanced prompt buttons, auto‑rebase for conflict‑free merges, better PR conflict detection and Windows compatibility fixes. The beta is free but currently macOS‑only; a Windows waitlist is available. Pricing for the final product has not been announced.

External perspectives and reception
Reviews and commentary

Medium field report – After spending several days building a production application with Intent, Dr. Tali Režun described the tool as the most significant shift in his agent workflow since MCP. He highlights the shift from manual orchestration (in platforms like Antigravity) to an AI coordinator that generates a living spec, decomposes tasks and deploys specialists in parallel. Režun appreciated the minimalist UI, built‑in browser and full git integration, as well as the ability to provide context once and let the coordinator manage it. He warns, however, that Intent does not fully solve the “open‑loop problem”—agents still struggle to autonomously test production deployments, especially those requiring authentication or external services.

LinkedIn posts – Several engineering leaders note that Intent introduces a new way of working: each task becomes its own workspace with a shared spec, enabling multiple workstreams to run in parallel. Users can inspect progress and steer execution without losing context. One post describes how switching between workspaces helps maintain flow state, letting developers review one feature while others continue executing.

AI CERTs analysis – An article on AI CERTs News positions Intent as part of a broader trend away from linear Git workflows. Augment Code argues that multi‑agent speed exposes Git’s collaboration limits and proposes executable specs as the new system of record. The article notes that vendors such as GitHub and AWS are releasing similar spec‑first toolkits, indicating a market shift towards spec‑driven delivery.

Ry Walker research report – A research piece summarises key takeaways: Intent introduces spec‑driven development where living specs evolve as agents implement and update them; the multi‑agent architecture uses a Coordinator–Specialists–Verifier pattern; the tool works with Augment’s Context Engine or third‑party agents via BYOA; each workspace is backed by an isolated git worktree; and the application includes a built‑in browser and full git workflow. Walker emphasises that the paradigm is novel but cautions that the beta may have instability, is macOS‑only and requires learning a new mental model.

Reddit discussion – Users on the AugmentCodeAI subreddit refer to Intent as a multi‑agent AI IDE where agents handle tasks in parallel (coordinator plus specialists), with built‑in Chrome and git, resumable sessions and model mixing.

Criticism and challenges

While Intent introduces a promising paradigm, there are open questions:

Spec complexity and maintenance – AI CERTs warns that machine‑readable specs require significant upfront effort and can become harder to grasp than code; poorly maintained specs may amplify review overload.

Beta instability – Ry Walker notes that the public beta is still unstable and missing features.

Platform limitations – Intent currently supports macOS only; Windows is on a waitlist and there is no Linux timeline.

Learning curve – Spec‑driven development is a new mental model for developers accustomed to code‑centric workflows.

Testing and open‑loop problem – Field reports indicate that the tool does not yet enable agents to autonomously test production deployments, requiring manual verification for certain workflows.

Conclusion

Augment Code’s Intent aims to move software development beyond the integrated development environment (IDE) into a world where specifications drive implementation and AI agents orchestrate tasks. Backed by a powerful Context Engine, Intent provides a workspace where developers define what should be built and let coordinator and specialist agents execute the plan in parallel. Key innovations include living specs, multi‑agent orchestration, isolated git workspaces and BYOA flexibility. External reviewers describe the tool as a significant shift in agent workflows and see it as part of a broader trend toward spec‑driven development, though they caution that it is still in early beta and requires new practices. The product underscores Augment Code’s vision of post‑IDE software engineering, where human developers focus on setting intent and reviewing high‑level outcomes while AI agents handle the implementation details.