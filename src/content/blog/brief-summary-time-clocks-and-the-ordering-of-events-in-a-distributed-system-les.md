---
title: "Time, Clocks, and the Ordering of Events in a Distributed System"
excerpt: "Core Question: How can computers coordinate events without sharing a synchronized physical clock?"
date: 2026-10-24
coverImage: "/blog-covers/brief-summary-time-clocks-and-the-ordering-of-events-in-a-distributed-system-les.jpg"
published: true
---

Three key ideas:

1. Happened-Before Relation (→): Defines causal relationships between events. Some events are causally ordered, while others are concurrent.
2. Logical Clocks: Assign numerical timestamps to events to preserve causal ordering without relying on physical time.
3. Total Ordering: Combines logical timestamps with process IDs to create a consistent sequence of events across distributed systems.

If event A causally precedes event B, A must have a smaller logical timestamp. The reverse is not necessarily true.

Why it matters: These concepts underpin distributed databases, synchronization, and event coordination.

Main takeaway: In distributed systems, causal relationships matter more than physical timestamps. Computers can coordinate by tracking the order of events rather than agreeing on the exact time.