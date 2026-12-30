const thinkingModels = [
  {
    "id": 1,
    "title": "First principles",
    "group": "Foundations",
    "meaning": "Break assumptions into facts and constraints before rebuilding a solution.",
    "scenario": "Your API is slow. A team suggests Kubernetes before measuring the bottleneck.",
    "correct": "Measure request latency, queries and resource limits first.",
    "incorrect": "Adopt Kubernetes because larger companies use it.",
    "why": "The measured bottleneck determines the design; orchestration may not address it.",
    "limits": "Evidence can be costly to gather; reuse proven patterns when the context matches.",
    "exercise": "List three assumptions about a project and one test for each.",
    "steps": [
      "Assumptions",
      "Evidence",
      "Constraints",
      "Design"
    ],
    "prompt": "Separate verified facts from assumptions and propose two designs that satisfy the actual constraints.",
    "existingId": 503
  },
  {
    "id": 2,
    "title": "Inversion",
    "group": "Foundations",
    "meaning": "Work backward from failure to discover safeguards.",
    "scenario": "You plan to release a new authentication flow.",
    "correct": "List failure modes, then test recovery and rollback.",
    "incorrect": "Only plan the happy path.",
    "why": "Failure-first planning reveals missing safeguards before release.",
    "limits": "Do not let a list of possible failures paralyze reversible experiments.",
    "exercise": "Imagine your next project fails. List five causes and practical mitigations.",
    "steps": [
      "Failure",
      "Causes",
      "Safeguards",
      "Test"
    ],
    "prompt": "Run a pre-mortem for this plan and suggest concrete preventive controls.",
    "existingId": 516
  },
  {
    "id": 3,
    "title": "Second-order thinking",
    "group": "Foundations",
    "meaning": "Trace consequences beyond the immediate benefit.",
    "scenario": "Management introduces a metric rewarding tickets closed per day.",
    "correct": "Track repeat complaints and customer outcomes alongside speed.",
    "incorrect": "Reward closure counts alone.",
    "why": "Employees may adapt to the metric by closing unresolved tickets.",
    "limits": "Future consequences are uncertain; monitor signals instead of treating scenarios as predictions.",
    "exercise": "Trace one decision through immediate impact, adaptation and downstream effects.",
    "steps": [
      "Decision",
      "Immediate effect",
      "Adaptation",
      "Outcome"
    ],
    "prompt": "Identify first-, second- and third-order effects, including changes in behavior.",
    "existingId": 504
  },
  {
    "id": 4,
    "title": "Cross-industry thinking",
    "group": "Creative reasoning",
    "meaning": "Transfer mechanisms from a different domain, adapting them to the new context.",
    "scenario": "A learning app struggles with long-term engagement.",
    "correct": "Adapt game progression using opt-in milestones and meaningful mastery.",
    "incorrect": "Copy every feature of a popular game.",
    "why": "The useful mechanism is visible progression, not blindly copying the source.",
    "limits": "Analogies can fail when incentives or constraints differ.",
    "exercise": "Take one idea from hospitals, logistics or games and adapt it to a software problem.",
    "steps": [
      "Source field",
      "Mechanism",
      "Fit check",
      "Adaptation"
    ],
    "prompt": "Find three analogous solutions in unrelated industries and explain transferable mechanisms and limits.",
    "existingId": null
  },
  {
    "id": 5,
    "title": "Counterfactual thinking",
    "group": "Creative reasoning",
    "meaning": "Compare an observed outcome to plausible alternative decisions.",
    "scenario": "A release was delayed after your team chose an unfamiliar database.",
    "correct": "Compare alternatives using information available at the time.",
    "incorrect": "Assume the familiar database would definitely have prevented delay.",
    "why": "A plausible alternative helps investigate causality, but a hypothetical is not observed evidence.",
    "limits": "Watch for hindsight bias; account for unknown factors and selection effects.",
    "exercise": "Write one past decision, two alternatives and the evidence that could distinguish them.",
    "steps": [
      "Observed choice",
      "Outcome",
      "Alternative",
      "Evidence"
    ],
    "prompt": "Generate plausible counterfactuals and identify which claims could actually be tested.",
    "existingId": null
  },
  {
    "id": 6,
    "title": "Radical thinking",
    "group": "Creative reasoning",
    "meaning": "Question inherited constraints and consider alternatives outside conventional assumptions.",
    "scenario": "A small company believes every customer question requires a new support agent.",
    "correct": "Explore self-service, product fixes and redesigned incentives.",
    "incorrect": "Hire indefinitely without investigating demand.",
    "why": "Changing the constraint can open options that incremental optimization misses.",
    "limits": "Legal, physical and ethical constraints are not arbitrary; test feasibility carefully.",
    "exercise": "Name one assumed rule and design an ethical small-scale experiment without it.",
    "steps": [
      "Assumed limit",
      "Challenge",
      "New option",
      "Pilot"
    ],
    "prompt": "Challenge inherited constraints, preserve genuine safety requirements, and propose a reversible experiment.",
    "existingId": null
  },
  {
    "id": 7,
    "title": "Systems thinking",
    "group": "Foundations",
    "meaning": "Study how components interact, especially feedback, delays and bottlenecks.",
    "scenario": "Adding workers increases database contention and slows checkout.",
    "correct": "Measure end-to-end throughput and the shared queue.",
    "incorrect": "Keep adding workers until utilization rises.",
    "why": "Local optimization can worsen the whole system when a downstream constraint dominates.",
    "limits": "A causal diagram is a hypothesis; validate links against real measurements.",
    "exercise": "Draw a feedback loop for a recurring problem and select one measurable intervention.",
    "steps": [
      "Component",
      "Shared resource",
      "Outcome",
      "Feedback"
    ],
    "prompt": "Map stocks, flows, constraints, feedback loops and measurement points for this system.",
    "existingId": 505
  },
  {
    "id": 8,
    "title": "Abductive reasoning",
    "group": "Evidence & judgment",
    "meaning": "Choose provisional explanations that fit observations, then test them.",
    "scenario": "An intermittent outage occurs after a deployment, but traffic also surged.",
    "correct": "Compare deployment, traffic and dependency hypotheses using logs.",
    "incorrect": "Declare the deployment responsible based on timing alone.",
    "why": "Competing hypotheses and discriminating tests reduce premature closure.",
    "limits": "The most plausible explanation may still be false or incomplete.",
    "exercise": "List three possible explanations for a surprise and one observation each predicts.",
    "steps": [
      "Observation",
      "Hypotheses",
      "Test",
      "Revise"
    ],
    "prompt": "Generate competing explanations and specify evidence that would discriminate among them.",
    "existingId": null
  },
  {
    "id": 9,
    "title": "Falsification",
    "group": "Evidence & judgment",
    "meaning": "Design tests that could demonstrate that your preferred claim is wrong.",
    "scenario": "A team believes caching reduces checkout latency.",
    "correct": "Define a benchmark and conditions under which the claim would fail.",
    "incorrect": "Collect only the fastest cached requests.",
    "why": "A claim becomes testable when observable failure criteria are specified.",
    "limits": "A negative result may reflect a poor test design rather than a false claim.",
    "exercise": "Write a claim and a measurable observation that would make you reconsider it.",
    "steps": [
      "Claim",
      "Prediction",
      "Test",
      "Update"
    ],
    "prompt": "State falsifiable predictions, disconfirming evidence and a fair test.",
    "existingId": null
  },
  {
    "id": 10,
    "title": "Reference-class forecasting",
    "group": "Evidence & judgment",
    "meaning": "Start estimates with outcomes from comparable past projects, then adjust.",
    "scenario": "A migration is estimated at two weeks with no historical comparison.",
    "correct": "Review comparable migrations and adjust for scope and team differences.",
    "incorrect": "Assume this migration is exceptional and ignore past delays.",
    "why": "Historical distributions can correct overconfidence in an inside-view estimate.",
    "limits": "Bad reference classes mislead; compare genuinely similar work and explain differences.",
    "exercise": "Find three comparable tasks and estimate a range rather than a single duration.",
    "steps": [
      "Comparable cases",
      "Distribution",
      "Adjustments",
      "Estimate"
    ],
    "prompt": "Suggest relevant reference classes and explain how to update the forecast for known differences.",
    "existingId": null
  },
  {
    "id": 11,
    "title": "Steelman thinking",
    "group": "Evidence & judgment",
    "meaning": "Reconstruct the strongest fair version of an opposing argument before responding.",
    "scenario": "A colleague prefers a modular monolith while you favor microservices.",
    "correct": "Explain the strongest case for their option before evaluating trade-offs.",
    "incorrect": "Dismiss their position as resistance to change.",
    "why": "Fairly evaluating the opposing case exposes overlooked assumptions.",
    "limits": "Do not invent an argument the person never endorsed or ignore strong contrary evidence.",
    "exercise": "Write a position you oppose and its strongest defensible argument.",
    "steps": [
      "Opponent claim",
      "Strongest rationale",
      "Trade-offs",
      "Judgment"
    ],
    "prompt": "Steelman both positions and identify evidence that could change each conclusion.",
    "existingId": null
  },
  {
    "id": 12,
    "title": "Chesterton’s fence",
    "group": "Creative reasoning",
    "meaning": "Understand why an existing rule or system exists before removing it.",
    "scenario": "An old rate limiter appears unnecessary because traffic is low.",
    "correct": "Investigate its original incident and current threat model first.",
    "incorrect": "Delete it because nobody remembers the reason.",
    "why": "Understanding the original function helps avoid reintroducing a hidden failure.",
    "limits": "Legacy safeguards can become obsolete; investigation should not become an excuse for inertia.",
    "exercise": "Choose one legacy rule and document its purpose, current evidence and removal criteria.",
    "steps": [
      "Existing rule",
      "Original purpose",
      "Current need",
      "Decision"
    ],
    "prompt": "Investigate the rationale for this constraint and propose safe criteria for keeping or removing it.",
    "existingId": null
  },
  {
    "id": 13,
    "title": "Occam’s razor",
    "group": "Evidence & judgment",
    "meaning": "Prefer adequately supported explanations requiring fewer unnecessary assumptions.",
    "scenario": "A failed job has both a clear expired-token error and a speculative infrastructure theory.",
    "correct": "Test token renewal and verify the failure disappears.",
    "incorrect": "Assume several unrelated services failed at exactly the same time.",
    "why": "The simpler adequately fitting hypothesis needs fewer unsupported assumptions.",
    "limits": "Complex systems sometimes have complex causes; simplicity does not prove truth.",
    "exercise": "Compare two explanations and count their unsupported assumptions.",
    "steps": [
      "Observations",
      "Candidate explanations",
      "Assumptions",
      "Test"
    ],
    "prompt": "Compare plausible explanations by evidence and unnecessary assumptions, without ignoring contradictory facts.",
    "existingId": null
  },
  {
    "id": 14,
    "title": "Hanlon’s razor",
    "group": "Evidence & judgment",
    "meaning": "Consider ordinary error or misunderstanding before attributing malice.",
    "scenario": "A teammate misses a handoff and your deployment is delayed.",
    "correct": "Check communication, workload and the handoff process.",
    "incorrect": "Immediately accuse them of deliberately sabotaging the release.",
    "why": "Checking mundane causes reduces unnecessary conflict while gathering evidence.",
    "limits": "Intentional harm can occur; this heuristic is not a reason to dismiss repeated evidence.",
    "exercise": "Describe an upsetting event and generate two non-malicious explanations to investigate.",
    "steps": [
      "Event",
      "Benign hypotheses",
      "Evidence",
      "Response"
    ],
    "prompt": "Suggest benign and adverse explanations without assuming intent; identify evidence and proportionate next steps.",
    "existingId": null
  },
  {
    "id": 15,
    "title": "Regret minimization",
    "group": "Decision design",
    "meaning": "Evaluate choices against the long-term regret of action and inaction.",
    "scenario": "You want to learn a new technology but fear wasting time on the wrong one.",
    "correct": "Run a bounded two-week prototype and reevaluate.",
    "incorrect": "Commit a full year merely to avoid missing out.",
    "why": "A small experiment balances regret about missed opportunity with regret about wasted effort.",
    "limits": "Imagined future regret is subjective; weigh costs, obligations and uncertainty.",
    "exercise": "Write two possible regrets for each choice and choose a bounded experiment.",
    "steps": [
      "Options",
      "Future regret",
      "Reversible test",
      "Review"
    ],
    "prompt": "Compare regret from action and inaction at different horizons while respecting constraints.",
    "existingId": null
  },
  {
    "id": 16,
    "title": "Reversibility and two-way doors",
    "group": "Decision design",
    "meaning": "Decide faster when a choice is cheap to reverse; scrutinize irreversible commitments.",
    "scenario": "You are changing a configuration that can be restored in minutes.",
    "correct": "Deploy a small canary with tested rollback.",
    "incorrect": "Treat the change like a permanent migration and postpone indefinitely.",
    "why": "A tested rollback makes learning cheaper; high-impact changes still deserve review.",
    "limits": "Some apparent reversals fail because data or trust has already changed.",
    "exercise": "Classify three decisions by reversal cost and design safeguards for each.",
    "steps": [
      "Decision",
      "Reversal cost",
      "Controls",
      "Commit"
    ],
    "prompt": "Classify decisions by reversibility and propose safe rollback or review thresholds.",
    "existingId": null
  },
  {
    "id": 17,
    "title": "Theory of constraints",
    "group": "Decision design",
    "meaning": "Improve the bottleneck governing system-wide throughput before optimizing other steps.",
    "scenario": "A CI pipeline spends 40 minutes waiting for a scarce runner and five minutes compiling.",
    "correct": "Reduce runner queue time and measure throughput.",
    "incorrect": "Optimize compilation by one minute first.",
    "why": "Optimizing the limiting step improves the whole flow; a non-bottleneck improvement may not.",
    "limits": "Bottlenecks move after improvements, and optimizing throughput alone can compromise quality.",
    "exercise": "Measure each stage of a workflow and propose one bottleneck intervention.",
    "steps": [
      "Measure flow",
      "Identify constraint",
      "Improve",
      "Recheck"
    ],
    "prompt": "Find the current throughput constraint and propose a measurable intervention with quality guardrails.",
    "existingId": null
  },
  {
    "id": 18,
    "title": "Decision journaling",
    "group": "Decision design",
    "meaning": "Record assumptions, alternatives and confidence before the outcome is known.",
    "scenario": "You are deciding between two database architectures.",
    "correct": "Record current evidence, forecast, trade-offs and review date.",
    "incorrect": "Judge the choice solely by whether it later succeeded.",
    "why": "A journal separates decision quality from luck and improves calibration over repeated reviews.",
    "limits": "Records help only if you revisit and score them honestly.",
    "exercise": "Write today's important decision, forecast, evidence and a review date.",
    "steps": [
      "Options",
      "Forecast",
      "Decision",
      "Review"
    ],
    "prompt": "Create a decision journal template with assumptions, probability estimates, review date and reversal criteria.",
    "existingId": null
  }
];
if(typeof module!=='undefined')module.exports=thinkingModels;
