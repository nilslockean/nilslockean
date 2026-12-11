---
title: What is good code in the age of AI?
date: "2026-12-11"
description: If the cost of change is the most meaningful measure of code quality, what happens to our understanding of quality when AI fundamentally changes that cost?
---

I consider the cost of change to be the most meaningful measure of code quality.

If changing a piece of software requires considerable time and effort and introduces significant risk, the quality of the codebase is poor. If we can introduce changes quickly and confidently, the quality is high. It's a remarkably simple definition because it connects technical quality to something every business understands: money.

My belief is that this is at the heart of why we as developers have invested so heavily in test-driven development, SOLID principles, design patterns and meaningful abstractions. We've developed an entire discipline around making software easier for human beings to understand and change. But what happens when human beings are no longer the main drivers of the code base?

## The economics of code quality

A change that previously required a developer to spend two days navigating an unfamiliar, poorly structured codebase might now take an agent a matter of minutes to implement. The codebase hasn't necessarily improved according to our traditional understanding of code quality. Yet the cost of making certain changes has decreased dramatically.

Much of what we consider good software engineering practice has evolved around the limitations of human beings. We have limited working memory, struggle to reason about large amounts of code simultaneously and find repetitive tasks tedious. We've spent decades developing practices to compensate for these limitations. But if human beings are no longer the primary authors and consumers of source code, which of these practices still make economic sense?

If an agent can replace an implementation more economically than a human developer can carefully refactor it, what exactly are we achieving by insisting on the latter? There is, however, an important distinction to make.

**The cost of generating a change is not the same as the cost of delivering a change with confidence.**

If the economics of the former have changed, perhaps we should reconsider how we approach the latter.

## The quality of the parts

Russell Ackoff, one of the most influential proponents of systems thinking, argued that the performance of a system depends on the interactions between its parts rather than the performance of those parts independently. Improving every individual component does not necessarily improve the system as a whole. It can even make it worse.

Software engineers have a tendency to lose sight of this. We debate naming conventions, the responsibilities of individual classes, the appropriate level of abstraction and the elegance of particular implementations. But a beautifully written function provides no intrinsic value to a customer. Its value lies in its contribution to the system as a whole, including how economically that system can be maintained and changed.

I've spent much of my career advocating for clean code and sound architectural principles. I'm not suggesting that these things have suddenly become worthless. But I think we owe it to ourselves to distinguish between the practices we value and the outcomes those practices were intended to produce. Perhaps we've become so accustomed to associating craftsmanship with quality that we've forgotten why we valued craftsmanship in the first place.

## Is it time to flip the test pyramid?

If the implementation becomes increasingly inexpensive to replace, where should we invest our time? I'd argue that we should invest more heavily in specifying and verifying the behaviour of the system.

The traditional test pyramid is, at least partly, an economic model. Unit tests are generally inexpensive to write, execute and maintain compared with tests that exercise larger portions of a system. But AI is changing some of those costs.

Imagine a codebase where our most valuable asset is a comprehensive, executable specification of its behaviour, expressed using something like Gherkin.

    Feature: Course registration

      Scenario: A course is fully booked
        Given a course with no available places
        When a participant attempts to register
        Then the registration is rejected
        And no payment is collected

This specification says absolutely nothing about programming languages, frameworks, databases or architectural patterns. Nor should it. It describes a behaviour that the system must exhibit, regardless of how it is implemented.

Such a specification could survive the replacement of individual components, architectural changes or even a complete rewrite of the implementation. Instead of spending hours reviewing the internal structure of AI-generated code, we could spend more of that time discussing expected behaviour, identifying edge cases and establishing the constraints within which the software must operate.

That doesn't necessarily mean replacing every unit test with an end-to-end test. The cost of executing tests, diagnosing failures and maintaining reliable feedback loops hasn't disappeared. Security, performance and reliability still matter. But perhaps the distribution of our engineering investment deserves reconsideration.

The specification becomes the durable asset. The implementation becomes increasingly replaceable.

Is the next logical step for us to figure out how to get the speed of writing and running E2E tests up to the same bar as unit tests?
