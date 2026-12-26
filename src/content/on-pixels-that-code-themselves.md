---
title: "On Pixels That Code Themselves"
publishedAt: "2025-10-05"
summary: "Notes and reflections on the evolving role of a frontend engineer in an AI First world and design to dev."
---

As cliche the title sounds, this is the best that I could come up with, The idea of writing this up came in while exploring Figma to UI products for a couple of recent projects.

In the pre-LLMs-being-everywhere world, traditionally a Frontend engineer gets a design prototype typically built on tools like Figma, post which, the developer, starts building the initial structure of the UIs — often these UIs follow some design system, so an oversimplification of this phase would be to pick up the relevant components and place it to “match” the design. Post which the task of making the UI actually functional, integrating and stitching the flows, making it talk to the relevant backend handling all possible error states and loading states would be picked up.

In the current world, I have seen several design to code tools emerge, there are some like [lovable](https://lovable.dev/), [v0.dev](https://v0.app/) which take it a step further to just build UIs from textual prompts and description, making it more easier than ever to build UIs and prototypes from scratch.

## AI-First Frontend dev

In my experience, one common use of these design to code tools has become to reduce the redundant, boilerplate work. It’s becoming easier to generate boiler-plates that look similar to the intended designs, these act as my starter code, If done using an IDE with knowledge of your codebase, with the right prompting, you can get it to use correct design system elements, tokens and match the standards of your codebase to a certain extent.

With this initial - partially functional boilerplate in place, comes the task of making it functional, an oversimplification of this involves ensuring pixel perfection of the generated UI, fixes and modifications over AI generated code and eventually bringing life by fixing interactions, handling UI states etc.

Notice one thing here, my role now evolves from a “***code generator***” to more of a “***code editor***”, with an additional overhead of understanding what the AI is generating.

Another thing where modern AI tools help a lot is prototyping interactions —

Imagining how Flow A will transition to Flow B or imagining parts of the user journey or building dashboards, standard components etc.

Not just that, If you use LLMs frequently in your dev workflows, they could help you uncover more knowledge, say I get a Typescript error I don’t understand, or a development config issue I could not make sense of, often LLMs either explain or solve those for me or at-least point me to the relevant docs to understand those myself. It’s like having access to a pair-programmer always.

## Where it gets messy

One trap that heavy automation risks falling into, is over-reliance. Especially while using coding agents, there is a temptation to keep hitting the “accept” button when suggested changes are made, if done frequently without understanding the code being generated, it could result in long-term code maintainability, security, performance and what-not issues.

I have done this at times, and been left with some code slop that I had to rewrite from scratch 🥲

This also means, that my role evolves into being a ***good code-reviewer***, understanding where to let the machine do it’s thing and when to take the steering wheel in your hand is another important thing.

All of the above roles, again, require a deep understanding of your fundamentals, without which, you risk running into the above trap of accepting everything and ending up with issues on production

## Taste and care for the craft

In my opinion, with the initial heavy-load automated away, things like actually caring for what you build becomes important. This list includes but is not exclusive to caring about things like -

- **Performance**
- **Micro-interactions**
- **Code-quality**

And most importantly building a ***taste of good experiences***, because that’s what a frontend engineer is supposed to do — understand what good UX is and implement in practice, when should you have a loading state, when to seek eliminating those or when should some page be pre-fetched, when to avoid it or when to load something on the client vs the server, the list is endless.

Things as simple as adding error boundaries to components, handling server errors, long response times etc. get easily overlooked while building stuff.

Your ***debugging skills*** also are extremely valuable, while I have seen models like [o3](https://openai.com/index/introducing-o3-and-o4-mini/) doing a good job at debugging complex issues, there are some issues that need you to go deep into browser specs, read through issues on open source repositories, understanding those discussions or sometimes even library source-codes, and applying those learnings based on your context and config.

## Advice for newbie devs

With new models being launched by frontier labs and each of them getting better at coding or building UIs, it’s natural to feel threatened, it’s our human survival instinct. Generally, you get these thoughts that - is this field even relevant to imagine a long term future in.

In my opinion, there’s a no better time to learn to code, right from the fundamentals. The thing I have observed often with folks entering into Frontend development is starting with the abstractions or getting into frameworks and libraries immediately. One advice here would be to build a ***deep understanding of your fundamentals***. Start from how the browser works, the quirks of the Javascript language. How each of HTML, CSS, JS layers exist and get interpreted by the browser. Another important thing is to think about systems as a whole, not just the frontend-part of it, that may also involve evolving your skills to be more of a full-stack dev.

Your knowledge of your fundamentals, is your armour when navigating the ever evolving nature of technology.

While I can’t predict the future 🔮 - LLMs at it’s core with an oversimplification are text generating systems given a set of context, they will need a human pilot to drive direction and review what they generate at least till the near future.

So, build deep knowledge of your fundamentals, because a good engineer, armoured with good tools, having the understanding of how and when to use them correctly can do magical stuff.

Companies are still looking out for good engineers and armouring them with AI, some are also going to the extent of evaluating how well are they able to use AI tooling in their dev workflows, build on to these skills and you will be in a reasonably good place ❤️
