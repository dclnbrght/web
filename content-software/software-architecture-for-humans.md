---
title: Software Architecture for Humans
description: Use AI for software architecture design but keep the important parts human.
keywords: "software architecture, design process, ADD, attribute driven design, AI agent, SDLC, human bias, argumentative theory"
date: 2026-12-24
updated: 2026-12-24
pagination:
  data: paths
  size: 1
  alias: path
paths:
  - software
permalink: "/{{ path }}/software-architecture-for-humans/"
tags: article
---

# {{ title }}

AI agents now write most of the code for many engineering teams. When code is cheap to produce, the value software engineers provide moves to other parts of the software development lifecycle. Software architecture design is a good place to start, but it has to be approached in the right way.

<img src="/content-software/images/software-architecture-for-humans.webp" alt="Software Architecture for Humans" class="article-image-header" />

AI can be used to define a software architecture, but that comes with risks. AI can fill gaps in requirements with plausible assumptions, lean towards popular options, and agree with whatever framing you give it.

Some points in the architecture design process need to stay human, so that we keep decision authority, accountability and a real understanding of the systems we build.

This builds on my previous article on [Attribute Driven Design (ADD) in Software Architecture](/software-architecture-attribute-driven-design/).

<div id="toc" class="table-of-contents"></div>

## Cheap code, costly decisions

Software architecture design is mostly about the decisions that are costly to change: the structure of the system, how its components relate, and the quality attributes it must satisfy. AI has made code cheaper to produce, but it may not make a wrong structural decision any cheaper to undo. If anything, it can make such decisions more expensive, because an agent can build on top of a poor foundation long before anyone notices.

The high-value skill is no longer typing the code. It’s deciding what should be built, weighing up the trade-offs, and understanding why the system is structured the way it is.

## The first challenge is us

Before looking at AI, it is worth reflecting on ourselves. Try this [reasoning test](/box/wason-selection-task/) and select your answer before reading on. Did you get it right? Many people don’t.

We instinctively look for evidence that supports our opinion rather than evidence that could disprove it. Like it or not, we’re all biased. That is how our human brains work.

When designing software, that can mean latching onto the first solution we think of and then constructing reasons to justify it. Writing an *“architecture design document”* for the system you already intend to build (or have already built) is just documentation, not architecture design.

## Blind agreement and the context barrier

If you’ve spent any time working with large language models, you’ll know that they tend to agree with the framing you give them. Ask for a microservices architecture and you will get one, complete with a confident justification. Ask whether your existing design is sound and you will probably be told that it is. 

However, this is improving as models advance. AI is getting better at challenging your thought process, but you generally need to ask it to do that. It’s not a solved problem, not just yet!

Another issue is the context barrier. You might think you have provided an AI agent with all the relevant context but your background experience and domain knowledge will always contain more context than you can write down. 

That implicit context assists with your judgement, helps you identify missing requirements and weigh up the relative importance of quality attributes. Without a full understanding of these nuances from the start, an AI agent can make mistakes that compound as the system evolves.

None of this means AI is bad at design. A [2025 study](https://arxiv.org/pdf/2504.20781) that asked five LLMs available at the time to generate design rationale for real architecture decisions found that they identified most of the factors human experts had considered, and added many further arguments, most of them useful and a small number potentially misleading. AI is strong on breadth. The human contribution is judging what matters.

## Arguing amongst friends

Another way to counter our natural bias is to argue amongst friends and colleagues. Not in a combative way but with professional discussion.

Our human reasoning is very good at justifying our own thought process, but not very good at challenging it. However, we are quite good at judging and producing arguments against other people’s ideas.

[Hugo Mercier](https://sites.google.com/site/hugomercier/) and [Dan Sperber](https://www.dan.sperber.fr/) explore this in *[The Enigma of Reason](https://www.hup.harvard.edu/books/9780674237827)*. Their argumentative theory suggests that groups of people with different views, arguing towards a shared goal, reach better decisions than individuals. 

This is why it’s important to discuss design decisions with human colleagues. Many times I’ve seen a design discussion between colleagues start with two options but conclude, after robust debate, with a third option that was far superior.

An AI that agrees with your framing does not provide the benefits of argumentative discussion, so you are effectively reasoning alone, just with a very articulate echo. 

## Countering bias with process

The [Attribute Driven Design (ADD)](/software-architecture-attribute-driven-design/) process comes from the Software Engineering Institute at Carnegie Mellon University, and I’ve used an adapted version of it for many years. 

It counters our human bias in three ways:

* **Separates the problem space from the solution space.** Design inputs are captured before any solution is considered.  
* **At least two options are always explored.** Listing the pros and cons of each makes it much easier to identify flaws in your first idea.  
* **Peer review and recorded rationale.** Decisions are challenged by other people and the reasoning is written down.

That structure and its benefits also suit an AI-assisted process. I have built agents that follow it: a *software-architect* that orchestrates the design process, assisted by a *technical-analyst* that gathers and summarises context, and a *security-analyst* that performs threat modelling.

## Where the human stays in the loop

The AI agents do a lot of the work, but there are points where a person needs to make the call.

**Design Inputs.** AI can gather and summarise context well. Deciding which quality attributes matter, and in what order, depends on knowledge of the business, the customers and the team that the agent does not have.

**Design Concepts.** AI generates options quickly, but it generates the options it has seen most often. The human adds the ones it would not suggest, including combinations and variations suggested by colleagues.

**Design Decisions.** AI can propose a decision and write a convincing rationale. We need to challenge it, verify it and own it. Accountability cannot be delegated to an AI agent.

**Threat Models.** Security output is easy to trust because it looks thorough. It still needs someone who understands the system to check that it reflects reality.

Every AI-generated design iteration should be reviewed and updated by a person who understands how to evaluate a software architecture. Because mistakes compound, skipping a review does not delay the problem. It buries it.

## Habits for working with AI on architecture design

You do not need special tooling to apply this. A few habits go a long way:

* Ask the AI to list the assumptions it made before it proposes a design.
* Ask for at least two alternatives and the trade-offs between them.
* Tell it to ask you questions about the inputs before designing anything.
* Ask it to argue against its own recommendation.
* Review every iteration with colleagues before the next begins.
* Record the decisions and rationale yourself, in your own words.

## Try it yourself

If you want to try it out, I have built a set of agents and skills that follow the process. 

The *software-architect* agent definitions and skills are available in the [Software Architect AI Toolbox](https://github.com/dclnbrght/software-architect-ai-toolbox) repo. 

The *security-analyst* agent definitions are available in the [AI-Assisted Threat Modelling](https://github.com/dclnbrght/ai-assisted-threat-modelling) repo.

## Conclusion

AI is a capable design assistant, and it is going to take on more of the work. But design is a thinking process, not a document. Keeping human judgement in the right places in the process means we keep decision authority, accountability and an understanding of the systems we build.

<div id="comments" class="comments"></div>