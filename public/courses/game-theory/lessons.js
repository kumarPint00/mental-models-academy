const LESSONS = [
  {
    "id": 1,
    "level": 1,
    "title": "Zero-Sum Game",
    "meaning": "The total payoff is fixed: what one player gains, the other loses. Not all competition works this way.",
    "scenario": "Two candidates compete for a single promotion.",
    "actions": [
      "Invest in prep",
      "Save effort"
    ],
    "opponent": [
      "Rival prepares",
      "Rival saves effort"
    ],
    "payoffs": [
      [
        0,
        0
      ],
      [
        3,
        -3
      ],
      [
        -3,
        3
      ],
      [
        0,
        0
      ]
    ],
    "analysis": "The promotion is scarce, but collaboration on other projects can still grow the pie.",
    "mistake": "Assuming every workplace interaction is zero-sum.",
    "question": "Which condition defines zero-sum?",
    "answers": [
      "The sum of payoffs is constant at zero",
      "Everyone loses",
      "Both must cooperate"
    ],
    "exercise": "Find a competition in your life and identify whether expanding the available rewards is possible."
  },
  {
    "id": 2,
    "level": 1,
    "title": "The Prisoner's Dilemma",
    "meaning": "Defection can dominate individual choices even though mutual cooperation improves joint welfare.",
    "scenario": "Two teams decide whether to share reusable code or hoard it.",
    "actions": [
      "Share",
      "Hoard"
    ],
    "opponent": [
      "Share",
      "Hoard"
    ],
    "payoffs": [
      [
        3,
        3
      ],
      [
        0,
        5
      ],
      [
        5,
        0
      ],
      [
        1,
        1
      ]
    ],
    "analysis": "Both hoarding is a Nash equilibrium here; both sharing yields greater combined payoff.",
    "mistake": "Confusing individual incentives with the group optimum.",
    "question": "What is the dominant action in this matrix?",
    "answers": [
      "Hoard",
      "Share",
      "Neither action"
    ],
    "exercise": "Design a shared reward that makes cooperation individually attractive."
  },
  {
    "id": 3,
    "level": 1,
    "title": "The Game of Chicken",
    "meaning": "Each player prefers the other to yield, but mutual refusal is the worst outcome for both.",
    "scenario": "Two teams dispute ownership of a deadline-sensitive release.",
    "actions": [
      "Yield",
      "Insist"
    ],
    "opponent": [
      "Yield",
      "Insist"
    ],
    "payoffs": [
      [
        2,
        2
      ],
      [
        1,
        4
      ],
      [
        4,
        1
      ],
      [
        -5,
        -5
      ]
    ],
    "analysis": "There are two asymmetric pure equilibria: one insists and the other yields.",
    "mistake": "Escalating a conflict without an exit that preserves dignity.",
    "question": "Why is mutual insistence dangerous?",
    "answers": [
      "Both bear the collision cost",
      "It guarantees a fair split",
      "It is always cooperative"
    ],
    "exercise": "Find a face-saving compromise that makes yielding less costly."
  },
  {
    "id": 4,
    "level": 2,
    "title": "First-Mover Advantage",
    "meaning": "Early entry can secure reputation, distribution or switching costs, but pioneers also bear discovery risk.",
    "scenario": "You launch a product before an established competitor.",
    "actions": [
      "Launch early",
      "Wait and learn"
    ],
    "opponent": [
      "Market grows",
      "Market stalls"
    ],
    "payoffs": [
      [
        8,
        3
      ],
      [
        -4,
        0
      ],
      [
        4,
        6
      ],
      [
        0,
        1
      ]
    ],
    "analysis": "Early entry gains more when demand grows; waiting limits losses if adoption stalls. These are scenario payoffs, not predictions.",
    "mistake": "Treating speed as inherently better than distribution and product quality.",
    "question": "When is pioneering valuable?",
    "answers": [
      "When durable advantages exceed discovery costs",
      "Whenever you launch first",
      "When customers cannot test products"
    ],
    "exercise": "List one defensible advantage and one uncertainty for a product launch."
  },
  {
    "id": 5,
    "level": 2,
    "title": "Nash Equilibrium",
    "meaning": "At equilibrium, no player can improve payoff by changing their strategy alone, holding the other strategy fixed.",
    "scenario": "Two firms choose compatible or incompatible technical standards.",
    "actions": [
      "Standard A",
      "Standard B"
    ],
    "opponent": [
      "Standard A",
      "Standard B"
    ],
    "payoffs": [
      [
        4,
        4
      ],
      [
        0,
        1
      ],
      [
        1,
        0
      ],
      [
        3,
        3
      ]
    ],
    "analysis": "Both A/A and B/B are equilibria; A/A gives both higher payoffs. Equilibrium need not be best for everyone.",
    "mistake": "Assuming an equilibrium is unique or socially optimal.",
    "question": "What identifies a Nash equilibrium?",
    "answers": [
      "No profitable unilateral deviation",
      "Maximum total payoff only",
      "Equal payoffs always"
    ],
    "exercise": "Check all four outcomes for unilateral improvements."
  },
  {
    "id": 6,
    "level": 2,
    "title": "Tit for Tat",
    "meaning": "Start by cooperating, then copy the other player's preceding action. It rewards cooperation and responds to defection in repeated games.",
    "scenario": "Two suppliers negotiate recurring orders.",
    "actions": [
      "Cooperate",
      "Defect"
    ],
    "opponent": [
      "Cooperate",
      "Defect"
    ],
    "payoffs": [
      [
        3,
        3
      ],
      [
        0,
        5
      ],
      [
        5,
        0
      ],
      [
        1,
        1
      ]
    ],
    "analysis": "Play multiple rounds: the opponent begins cooperatively and mirrors your previous move. Noise can trigger retaliation loops.",
    "mistake": "Treating retaliation as punishment forever; forgiveness can repair mistakes.",
    "question": "How does Tit for Tat begin?",
    "answers": [
      "Cooperate",
      "Defect",
      "Choose the highest price"
    ],
    "exercise": "Try five cooperative rounds, then defect once and return to cooperation."
  },
  {
    "id": 7,
    "level": 3,
    "title": "The Free Rider Problem",
    "meaning": "People may benefit from collective contributions without contributing themselves; individually rational choices can underfund public goods.",
    "scenario": "Two employees maintain a shared internal library.",
    "actions": [
      "Contribute",
      "Free ride"
    ],
    "opponent": [
      "Contribute",
      "Free ride"
    ],
    "payoffs": [
      [
        4,
        4
      ],
      [
        1,
        6
      ],
      [
        6,
        1
      ],
      [
        0,
        0
      ]
    ],
    "analysis": "Contribution benefits both, but free riding is tempting when the other contributes.",
    "mistake": "Assuming appeals to goodwill solve structural incentives.",
    "question": "What encourages free riding?",
    "answers": [
      "Benefits available without contribution",
      "Exclusive access",
      "Perfect cost sharing"
    ],
    "exercise": "Suggest a voluntary recognition or contribution rule that changes incentives."
  },
  {
    "id": 8,
    "level": 3,
    "title": "Information Asymmetry",
    "meaning": "One side knows more relevant information, creating bargaining and quality risks. Disclosure and verification can narrow the gap.",
    "scenario": "A buyer evaluates a used car without knowing hidden defects.",
    "actions": [
      "Inspect first",
      "Buy blind"
    ],
    "opponent": [
      "Good car",
      "Defective car"
    ],
    "payoffs": [
      [
        6,
        4
      ],
      [
        -1,
        1
      ],
      [
        8,
        5
      ],
      [
        -8,
        7
      ]
    ],
    "analysis": "Inspection is costly but limits losses when hidden defects exist. The columns represent hidden quality, not chosen moves.",
    "mistake": "Interpreting a seller's confidence as proof of quality.",
    "question": "What most directly reduces the information gap?",
    "answers": [
      "Independent inspection",
      "A faster purchase",
      "An expensive advertisement"
    ],
    "exercise": "Identify three independently verifiable facts before your next major purchase."
  },
  {
    "id": 9,
    "level": 3,
    "title": "The Winner's Curse",
    "meaning": "In common-value auctions, the winning estimate tends to be unusually optimistic; account for selection bias.",
    "scenario": "You bid on a property with uncertain resale value.",
    "actions": [
      "Bid conservatively",
      "Bid aggressively"
    ],
    "opponent": [
      "Value high",
      "Value low"
    ],
    "payoffs": [
      [
        4,
        3
      ],
      [
        0,
        1
      ],
      [
        6,
        7
      ],
      [
        -6,
        7
      ]
    ],
    "analysis": "Aggressive bidding can win more often but loses money in the low-value scenario. Actual values are uncertain.",
    "mistake": "Assuming the winning bidder necessarily got a bargain.",
    "question": "Why can the winner overpay?",
    "answers": [
      "Winning selects unusually high estimates",
      "Sellers always lie",
      "Bids always equal value"
    ],
    "exercise": "Set a maximum bid using conservative evidence rather than rival bids."
  },
  {
    "id": 10,
    "level": 4,
    "title": "Costly Signaling",
    "meaning": "A signal is credible when it is harder for low-quality types to imitate than high-quality types, not simply expensive.",
    "scenario": "A contractor provides a useful warranty rather than a marketing promise.",
    "actions": [
      "Verify warranty",
      "Trust claim"
    ],
    "opponent": [
      "Reliable provider",
      "Unreliable provider"
    ],
    "payoffs": [
      [
        5,
        5
      ],
      [
        1,
        0
      ],
      [
        7,
        5
      ],
      [
        -6,
        6
      ]
    ],
    "analysis": "The warranty works only if it is enforceable and costly for an unreliable contractor to honor.",
    "mistake": "Mistaking expensive branding for reliable evidence.",
    "question": "What makes a signal credible?",
    "answers": [
      "Different imitation costs by type",
      "Its visual polish",
      "Any high price"
    ],
    "exercise": "Choose a credential or evidence sample that weak performers would struggle to fake."
  },
  {
    "id": 11,
    "level": 4,
    "title": "Burning the Ships",
    "meaning": "A commitment can change incentives by removing future options. It can also destroy valuable flexibility.",
    "scenario": "A project team chooses a reversible pilot or irreversible rollout.",
    "actions": [
      "Commit fully",
      "Pilot first"
    ],
    "opponent": [
      "Strong adoption",
      "Weak adoption"
    ],
    "payoffs": [
      [
        9,
        6
      ],
      [
        -8,
        -3
      ],
      [
        5,
        3
      ],
      [
        -1,
        0
      ]
    ],
    "analysis": "Commitment can accelerate adoption, but a pilot preserves an exit under uncertainty.",
    "mistake": "Removing safety nets merely to feel confident.",
    "question": "What is the tradeoff in irreversible commitment?",
    "answers": [
      "Credibility versus flexibility",
      "Certainty versus popularity",
      "Speed without downside"
    ],
    "exercise": "Identify a reversible commitment that still holds you accountable."
  },
  {
    "id": 12,
    "level": 4,
    "title": "The Ultimatum Game",
    "meaning": "A proposer offers a split; a responder accepts or rejects. Rejection leaves both with zero. Fairness preferences can alter predictions.",
    "scenario": "You split ten bonus points with a colleague.",
    "actions": [
      "Offer 5",
      "Offer 1"
    ],
    "opponent": [
      "Accept",
      "Reject"
    ],
    "payoffs": [
      [
        5,
        5
      ],
      [
        0,
        0
      ],
      [
        9,
        1
      ],
      [
        0,
        0
      ]
    ],
    "analysis": "A self-interested responder may accept any positive amount, but perceived unfairness may trigger rejection.",
    "mistake": "Assuming people always maximize cash regardless of fairness.",
    "question": "What happens after rejection?",
    "answers": [
      "Both get zero",
      "Proposer keeps all",
      "Responder gets half"
    ],
    "exercise": "Try both offers with the fairness threshold switched between accepting any positive amount and requiring five."
  },
  {
    "id": 13,
    "level": 5,
    "title": "Schelling Point",
    "meaning": "A prominent default can coordinate expectations without communication, especially when players share cultural context.",
    "scenario": "Two colleagues must choose a meeting location independently.",
    "actions": [
      "Main entrance",
      "Cafe"
    ],
    "opponent": [
      "Main entrance",
      "Cafe"
    ],
    "payoffs": [
      [
        4,
        4
      ],
      [
        0,
        0
      ],
      [
        0,
        0
      ],
      [
        4,
        4
      ]
    ],
    "analysis": "Both matches succeed. An obvious shared landmark can make one outcome focal.",
    "mistake": "Assuming your own default is obvious to everyone.",
    "question": "What makes a focal point effective?",
    "answers": [
      "Shared salience",
      "Secret instructions",
      "Random disagreement"
    ],
    "exercise": "Pick a recognizable default location for your next group meeting."
  },
  {
    "id": 14,
    "level": 5,
    "title": "Principal-Agent Problem",
    "meaning": "A principal delegates to an agent whose objectives or information may differ. Incentives and monitoring can align effort.",
    "scenario": "A manager delegates quality testing to a vendor.",
    "actions": [
      "Audit outcomes",
      "Pay per task"
    ],
    "opponent": [
      "High-quality work",
      "Shortcut"
    ],
    "payoffs": [
      [
        7,
        5
      ],
      [
        2,
        1
      ],
      [
        5,
        7
      ],
      [
        -4,
        8
      ]
    ],
    "analysis": "Monitoring reduces shortcut rewards but has a cost. Outcome measures must not invite gaming.",
    "mistake": "Optimizing activity counts rather than user outcomes.",
    "question": "What causes the agency problem?",
    "answers": [
      "Different incentives and imperfect monitoring",
      "Identical goals",
      "No delegation"
    ],
    "exercise": "Rewrite a team metric to reward quality rather than volume."
  },
  {
    "id": 15,
    "level": 5,
    "title": "Moral Hazard",
    "meaning": "After protection is in place, a party may take greater risks because it bears less of the downside.",
    "scenario": "A team has a rollback guarantee on a release.",
    "actions": [
      "Stage release",
      "Skip safeguards"
    ],
    "opponent": [
      "Failure occurs",
      "No failure"
    ],
    "payoffs": [
      [
        1,
        2
      ],
      [
        5,
        5
      ],
      [
        -5,
        1
      ],
      [
        8,
        6
      ]
    ],
    "analysis": "Safeguards lower loss if failure occurs; insulation from losses could encourage skipped safeguards.",
    "mistake": "Confusing post-contract behavior with pre-contract hidden types.",
    "question": "When does moral hazard arise?",
    "answers": [
      "After risk shifts to another party",
      "Only at contract signing",
      "Only when quality is public"
    ],
    "exercise": "Design a shared incident accountability rule without discouraging reporting."
  },
  {
    "id": 16,
    "level": 5,
    "title": "Adverse Selection",
    "meaning": "Hidden characteristics before a contract can cause worse-quality participants to dominate, driving good participants away.",
    "scenario": "A marketplace chooses whether to verify sellers.",
    "actions": [
      "Verify",
      "Accept all"
    ],
    "opponent": [
      "Reliable seller",
      "Low-quality seller"
    ],
    "payoffs": [
      [
        6,
        5
      ],
      [
        0,
        0
      ],
      [
        8,
        6
      ],
      [
        -7,
        7
      ]
    ],
    "analysis": "Verification can deter poor-quality sellers, but imposes friction on reliable ones too.",
    "mistake": "Treating all participation as a sign of marketplace health.",
    "question": "When does adverse selection occur?",
    "answers": [
      "Before agreement through hidden type",
      "Only after a loss",
      "Only when everyone has perfect information"
    ],
    "exercise": "Design a fair screening mechanism with an appeal path."
  },
  {
    "id": 17,
    "level": 5,
    "title": "Pareto Efficiency",
    "meaning": "An outcome is Pareto efficient when no feasible alternative improves someone without making anyone else worse off.",
    "scenario": "Two teams allocate a shared training budget.",
    "actions": [
      "Balanced plan",
      "Specialize"
    ],
    "opponent": [
      "Balanced plan",
      "Specialize"
    ],
    "payoffs": [
      [
        4,
        4
      ],
      [
        2,
        6
      ],
      [
        6,
        2
      ],
      [
        5,
        5
      ]
    ],
    "analysis": "5/5 dominates 4/4; 6/2 and 2/6 are also efficient among these four outcomes. Efficiency does not imply fairness.",
    "mistake": "Calling the largest total payoff the only efficient outcome.",
    "question": "Which outcome is Pareto dominated?",
    "answers": [
      "4/4",
      "6/2",
      "2/6"
    ],
    "exercise": "Find an improvement that helps one person and leaves nobody worse off."
  },
  {
    "id": 18,
    "level": 5,
    "title": "Mechanism Design",
    "meaning": "Design rules so that incentives produce desirable outcomes, even with private preferences or information.",
    "scenario": "A team allocates scarce compute credits.",
    "actions": [
      "Use clear quotas",
      "Unrestricted requests"
    ],
    "opponent": [
      "Honest requests",
      "Inflated requests"
    ],
    "payoffs": [
      [
        6,
        6
      ],
      [
        4,
        3
      ],
      [
        7,
        6
      ],
      [
        -3,
        9
      ]
    ],
    "analysis": "Quotas can discourage inflated demand while tradeoffs include unused capacity and rigidity.",
    "mistake": "Optimizing the rule for compliant users only.",
    "question": "What is the focus of mechanism design?",
    "answers": [
      "Rules that shape strategic incentives",
      "Guessing intentions",
      "Eliminating all private information"
    ],
    "exercise": "Design a rule to allocate shared equipment fairly and resist gaming."
  },
  {
    "id": 19,
    "level": 5,
    "title": "Repeated Games",
    "meaning": "Future rounds change incentives because actions affect reputation and future cooperation.",
    "scenario": "Two teams exchange engineering expertise each sprint.",
    "actions": [
      "Cooperate",
      "Defect"
    ],
    "opponent": [
      "Cooperate",
      "Defect"
    ],
    "payoffs": [
      [
        3,
        3
      ],
      [
        0,
        5
      ],
      [
        5,
        0
      ],
      [
        1,
        1
      ]
    ],
    "analysis": "Try a reactive opponent over several rounds. Short-run defection may damage future joint gains; horizons and forgiveness matter.",
    "mistake": "Applying single-round reasoning to a long-term relationship.",
    "question": "Why may repetition support cooperation?",
    "answers": [
      "Future rewards can outweigh one-time gains",
      "All repeated games guarantee cooperation",
      "Payoffs cease to matter"
    ],
    "exercise": "Compare the cumulative results of cooperation and alternating actions."
  },
  {
    "id": 20,
    "level": 5,
    "title": "Mixed Strategy",
    "meaning": "A mixed strategy assigns probabilities to actions so opponents cannot predict your move in games where predictability is costly.",
    "scenario": "You play matching pennies with an opponent.",
    "actions": [
      "Heads",
      "Tails"
    ],
    "opponent": [
      "Heads",
      "Tails"
    ],
    "payoffs": [
      [
        1,
        -1
      ],
      [
        -1,
        1
      ],
      [
        -1,
        1
      ],
      [
        1,
        -1
      ]
    ],
    "analysis": "Neither pure outcome is stable; in this symmetric game each player randomizes 50/50 at equilibrium.",
    "mistake": "Calling arbitrary unpredictability an optimal strategy in every context.",
    "question": "What is a mixed strategy?",
    "answers": [
      "A probability distribution over actions",
      "Choosing both simultaneously",
      "Always changing the last move"
    ],
    "exercise": "Play the computer repeatedly using a fixed choice, then use random play."
  },
  {
    "id": 21,
    "level": 5,
    "title": "Tragedy of the Commons",
    "meaning": "Individual overuse can deplete a rival shared resource when private rewards exceed private costs.",
    "scenario": "Two teams draw from a limited API quota.",
    "actions": [
      "Conserve",
      "Overuse"
    ],
    "opponent": [
      "Conserve",
      "Overuse"
    ],
    "payoffs": [
      [
        4,
        4
      ],
      [
        1,
        6
      ],
      [
        6,
        1
      ],
      [
        -2,
        -2
      ]
    ],
    "analysis": "When both overuse, availability collapses. Monitoring, quotas and collective governance can change incentives.",
    "mistake": "Treating shared resources as inevitably doomed regardless of governance.",
    "question": "What drives depletion?",
    "answers": [
      "Private benefit and shared cost",
      "Unlimited supply",
      "Equal stewardship"
    ],
    "exercise": "Propose a quota and feedback mechanism for shared compute."
  },
  {
    "id": 22,
    "level": 5,
    "title": "Backward Induction",
    "meaning": "In a finite sequential game, solve the last decision first and work backward, assuming rational choices.",
    "scenario": "A firm decides whether to enter a market; the incumbent reacts only if it enters.",
    "actions": [
      "Enter",
      "Stay out"
    ],
    "opponent": [
      "Accommodate",
      "Fight"
    ],
    "payoffs": [
      [
        5,
        5
      ],
      [
        -4,
        1
      ],
      [
        0,
        8
      ],
      [
        0,
        8
      ]
    ],
    "analysis": "If you enter, accommodation earns the incumbent 5 instead of 1; anticipate accommodation and enter. Staying out ends the game.",
    "mistake": "Treating an off-path threat as credible without checking later incentives.",
    "question": "What step comes first?",
    "answers": [
      "Solve the final decision",
      "Choose the first move blindly",
      "Average every payoff"
    ],
    "exercise": "Explain why the incumbent would accommodate after entry."
  },
  {
    "id": 23,
    "level": 5,
    "title": "Credible Threats",
    "meaning": "A threat is credible if carrying it out is in the threatening player's interest when the moment comes, or enforceable by commitment.",
    "scenario": "A buyer considers rejecting an inflated price; a seller might walk away.",
    "actions": [
      "Hold firm",
      "Accept price"
    ],
    "opponent": [
      "Seller discounts",
      "Seller walks"
    ],
    "payoffs": [
      [
        7,
        4
      ],
      [
        0,
        0
      ],
      [
        4,
        8
      ],
      [
        4,
        8
      ]
    ],
    "analysis": "Holding firm matters if the seller believes you can walk away. A real outside option strengthens your position, not mere bluffing.",
    "mistake": "Threatening an action that hurts you more than compliance.",
    "question": "What makes a threat credible?",
    "answers": [
      "A feasible incentive to follow through",
      "A louder voice",
      "A dramatic deadline alone"
    ],
    "exercise": "List real alternatives before negotiating a price."
  },
  {
    "id": 24,
    "level": 5,
    "title": "Bayesian Games",
    "meaning": "Players choose strategies using beliefs about hidden types, update when evidence arrives, and maximize expected utility conditional on those beliefs.",
    "scenario": "An engineer decides whether to invest in a risky integration.",
    "actions": [
      "Build",
      "Prototype"
    ],
    "opponent": [
      "API stable",
      "API fragile"
    ],
    "payoffs": [
      [
        9,
        6
      ],
      [
        -7,
        -3
      ],
      [
        4,
        3
      ],
      [
        1,
        1
      ]
    ],
    "analysis": "At 50% stability, build has expected payoff 1 while prototype has 2.5. At 80% stability, build has 5.8 versus 3.4. Beliefs change the optimum.",
    "mistake": "Treating uncertain beliefs as known facts.",
    "question": "What should guide a Bayesian choice?",
    "answers": [
      "Expected payoff weighted by beliefs",
      "Only the best possible outcome",
      "Ignore new evidence"
    ],
    "exercise": "Change the stability probability and find when building becomes preferable."
  }
];
if (typeof module !== 'undefined') module.exports = LESSONS;
