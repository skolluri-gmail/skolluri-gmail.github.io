---
title: "What AI Actually Changes About Running an Engineering Team"
summary: "AI is changing more than how engineers write code. It's changing how we plan work, structure teams, measure productivity and maintain technical standards."
topic: leadership
kind: essay
pubDate: 2026-12-01
---

When I think about how I ran engineering teams five or six years ago versus how I would run one today, the difference goes well beyond the tools engineers use to write code.

Having spent several years as a software engineer before moving into engineering management, and more recently getting back into hands-on development building AI-powered applications, I've had the opportunity to experience this shift from both sides.

The conversation around AI in software engineering still revolves largely around developer productivity. But as an engineering leader, I find the implications for how we organize, plan, measure and deliver work far more interesting.

Giving every engineer access to AI coding tools is probably the easiest part. Figuring out how to run an engineering organization around these capabilities is where things get complicated.

## 1. Writing code is becoming less of a bottleneck

We've moved well beyond code autocomplete. Coding agents can now navigate repositories, implement features across multiple files, run tests, troubleshoot errors and create pull requests. Engineers can delegate multiple tasks to agents and work on them in parallel.

Having used tools like Claude Code and Cursor myself, I can see how significantly they change the development experience, particularly when working with unfamiliar codebases, prototyping solutions or implementing repetitive functionality.

But writing code was never the entirety of software engineering.

Understanding business requirements, making architectural decisions, managing dependencies, coordinating across teams and ensuring production readiness still take time.

If engineers are generating code twice as fast but pull requests are sitting in review for three days, what have we really gained?

This is where engineering managers need to look beyond individual productivity and examine the entire delivery process.

The bottleneck may have simply moved somewhere else.

## 2. We need to rethink how we plan and estimate work

Traditional sprint planning assumes a certain relationship between engineering capacity, complexity and development effort.

That relationship is becoming less predictable.

A feature that previously took an engineer three days to implement might now take a few hours. Another seemingly straightforward task could take just as long as before because the AI-generated solution requires extensive correction and validation.

The gains are not uniform across engineers, codebases or types of work.

I wouldn't rush to increase sprint commitments simply because the team has started using AI. Instead, I'd spend time understanding where the actual capacity gains are happening and adjust expectations based on that.

There is also an opportunity to use some of that additional capacity for work that engineering teams have historically struggled to prioritize: technical debt, test automation, documentation, observability and infrastructure improvements.

Having managed teams where we constantly had to negotiate between delivering new features and addressing technical debt, I find this particularly promising.

We don't necessarily need to fill every hour saved with another feature.

## 3. Technical standards matter more than before

One of the things that concerns me about AI-assisted development is how easy it has become to introduce complexity into a system.

An AI agent can generate a working solution without necessarily understanding why a particular architectural decision was made three years ago, why a service boundary exists or why a seemingly redundant validation is actually a critical business requirement.

Having worked extensively in payments and fraud prevention, I know how much business logic can be embedded in seemingly ordinary code. There are decisions around transaction handling, reconciliation, security and failure scenarios that are not always obvious from reading the implementation.

A solution can pass its tests and still be wrong for the business.

Engineering leaders need to invest more deliberately in making this context accessible. Architecture decision records, coding standards, domain documentation, API contracts and repository-level instructions are becoming essential inputs to AI-assisted development.

Code reviews also need to evolve. Automated reviews can help identify common defects, security issues and inconsistencies, allowing engineers to spend more time evaluating design decisions, business logic and unintended consequences.

I would expect every engineer on my team to understand and take responsibility for the code they submit, regardless of how much of it was written by AI.

That expectation hasn't changed.

## 4. How we measure engineering productivity needs to change

I've used sprint velocity, throughput, cycle time, deployment frequency and operational metrics to understand team performance throughout my management career.

These metrics still have value, but AI changes how we should interpret some of them.

More pull requests, more commits and more completed stories don't necessarily mean we are delivering more value. In fact, the additional code may create a larger maintenance burden for the team.

Some of the things I would pay closer attention to today are:

- Lead time from requirement to production, including time spent waiting for reviews.
- The amount of rework required before AI-assisted changes are ready to ship.
- Production defects, change failure rates and system reliability.
- Whether the team is reducing or accumulating technical debt.
- The cost of AI tooling and agent execution relative to the benefits.
- Whether we are delivering meaningful improvements for our customers.

I would also be careful about using AI adoption as an individual performance metric. Measuring how frequently an engineer uses AI or what percentage of their code is AI-generated can incentivize the wrong behavior.

An engineer who simplifies an architecture and eliminates the need for hundreds of lines of code may have contributed more than someone who generated thousands of them.

## 5. Team structures and roles are becoming more fluid

Historically, engineering teams have been organized around relatively distinct skill sets: frontend, backend, quality engineering, DevOps and, more recently, data and AI engineering.

AI is making it easier for engineers to work outside their primary areas of expertise.

A backend engineer can build a reasonable frontend prototype. A frontend engineer can navigate backend services and implement API changes. Engineers can generate infrastructure configurations, develop automated tests and investigate production issues with less dependency on another team for initial assistance.

For smaller organizations and startups, this can have a particularly significant impact.

But being able to implement something is different from having the expertise to make good decisions about it.

I wouldn't eliminate specialized skills simply because AI makes them more accessible. I would, however, reconsider how teams are structured, where ownership sits and how many handoffs are genuinely necessary.

There is an opportunity to give engineers broader ownership of features, from design through deployment and production support, with specialists involved where their expertise is needed.

## 6. Developing junior engineers becomes a more deliberate responsibility

This is something I think engineering leaders need to pay particular attention to.

Much of what I learned as a software engineer came from debugging difficult problems, reading other people's code, experimenting with different approaches and occasionally getting things wrong.

Those experiences helped me develop the technical judgment I relied on later as an engineering manager.

If AI takes over many of the simpler implementation and troubleshooting tasks that junior engineers traditionally learn from, how do they develop that same depth of understanding?

Rather than discouraging junior engineers from using AI, I'd change how we mentor them.

I'd want them to explain why a solution works, discuss alternative approaches, identify potential failure scenarios and understand the implications of the changes they are making.

I'd also make sure they have opportunities to participate in architecture discussions, production troubleshooting and code reviews alongside experienced engineers.

We need to think beyond how productive junior engineers can be today and consider how we are developing the senior engineers and architects we will need five years from now.

## 7. Managing AI agents becomes part of engineering operations

As coding agents become more autonomous, engineering managers have an additional set of operational concerns.

What repositories can agents access? What tools and environments can they interact with? Can they execute database queries, modify infrastructure or access customer data? Which actions require human approval?

These aren't just questions for the security team.

They have implications for how engineering teams develop software, manage risk and respond when something goes wrong.

I'd approach autonomous agents with many of the same principles we apply to other automated systems: least-privilege access, isolated execution environments, audit trails, automated quality checks and clearly defined approval requirements.

There is also a financial aspect to this. As engineers move from interactive coding assistance to running multiple agents that execute tasks independently, subscription costs are only part of the equation. Model consumption, execution costs and the engineering time required to review agent output all need to be considered.

Engineering leaders will increasingly need to understand these trade-offs when making technology and capacity planning decisions.

## 8. Engineering managers need to stay technically engaged

I've always believed that engineering managers need to stay close enough to the technology to understand the challenges their teams are dealing with.

AI makes that even more important.

It is difficult to set realistic expectations around AI-assisted development if you haven't experienced its capabilities and limitations yourself.

Using these tools firsthand helps you understand where engineers are saving time, where they are struggling and why certain tasks are still difficult.

It also opens up opportunities for engineering managers themselves. Reviewing architectural proposals, analyzing incidents, identifying delivery risks, understanding unfamiliar parts of a codebase and exploring technical alternatives are all areas where AI can be useful.

But I wouldn't want managers to rely on AI-generated summaries as a substitute for conversations with their engineers. Understanding why a team is struggling with a particular system or why a technical decision is creating friction often requires context that won't show up in a dashboard or a generated report.

## Where does this leave engineering leadership?

I don't think AI makes engineering management easier. It makes certain aspects of software development easier while introducing a different set of management challenges.

We have to reconsider how we allocate capacity, evaluate performance, structure teams, develop engineers, maintain technical standards and manage operational risk.

And we have to do this while the capabilities of the technology itself continue to change.

If I were running an engineering organization today, one of my first priorities would be to understand where AI is genuinely helping the team and where it is creating additional work. I'd experiment with changes to our development process, measure the results and adjust rather than commit to an entirely new operating model based on what the tools promise.

Ultimately, I'm less interested in how much code an engineering team can produce with AI and more interested in what that team can accomplish that it couldn't before.

Can we tackle problems we previously didn't have the capacity for? Can we improve the reliability of our systems? Can we deliver better products without burning out our engineers? Can we give engineers more time to think, learn and solve interesting problems?

Those are the outcomes I'd want to pursue as an engineering leader.
