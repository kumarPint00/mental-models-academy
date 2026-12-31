// Original educational scenarios; stable lesson IDs.
const extraLab = {
  "key": "mentalModelsWealth.v1",
  "models": [
    {
      "id": 1,
      "group": "Strategy & wealth",
      "title": "Volatility decay and geometric compounding",
      "meaning": "Multiplicative returns compound through products, not arithmetic averages. A 20% rise followed by a 20% fall leaves 96% of the starting amount, despite an arithmetic average of zero. Geometric return describes the equivalent constant growth rate.",
      "scenario": "A hypothetical portfolio starts at 100, gains 20%, then loses 20%.",
      "correct": "Compute 100 × 1.2 × 0.8 = 96 and compare geometric return.",
      "incorrect": "Average the two percentages and assume the value stays at 100.",
      "why": "Multiplication reveals the actual path-dependent result.",
      "limits": "Volatility decay does not imply all volatile investments fall or forecast future returns; taxes and fees are omitted.",
      "exercise": "Compare paths +10% then -10% and +20% then -20%; calculate ending values and explain the difference.",
      "steps": [
        "Start capital",
        "Apply gain",
        "Apply loss",
        "Compare outcome"
      ],
      "prompt": "Guide me through this educational exercise on Volatility decay and geometric compounding. Compare paths +10% then -10% and +20% then -20%; calculate ending values and explain the difference. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "Averages alone can overstate compounded growth.",
      "calculator": "volatility"
    },
    {
      "id": 2,
      "group": "Strategy & wealth",
      "title": "Progressive overload in business and wealth",
      "meaning": "Borrowed from training, progressive overload is an analogy for increasing the difficulty or capacity of a skill or system gradually after measuring adaptation. In business this might mean serving more customers only when quality and resources support it.",
      "scenario": "A team wants to double the number of clients it serves.",
      "correct": "Increase capacity in measured stages while monitoring quality, cash and workload.",
      "incorrect": "Double commitments immediately because growth is always good.",
      "why": "Controlled scaling exposes bottlenecks before they become severe.",
      "limits": "Businesses are not muscles; market demand and financial risk can be nonlinear.",
      "exercise": "Define a baseline, one sustainable growth experiment, leading metric and stop condition.",
      "steps": [
        "Measure baseline",
        "Increase challenge",
        "Observe results",
        "Adjust"
      ],
      "prompt": "Guide me through this educational exercise on Progressive overload in business and wealth. Define a baseline, one sustainable growth experiment, leading metric and stop condition. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "Uncontrolled growth can amplify losses and overload people."
    },
    {
      "id": 3,
      "group": "Strategy & wealth",
      "title": "Deload weeks and burnout prevention",
      "meaning": "Deloading is originally a training concept involving temporarily reduced stress. Applied carefully to work, it means creating planned recovery and maintenance capacity instead of indefinitely increasing demands. Recovery is not a substitute for correcting harmful workplace conditions.",
      "scenario": "A team has repeated overtime and rising defects.",
      "correct": "Reduce nonessential commitments, address systemic workload causes and reassess capacity.",
      "incorrect": "Keep increasing workload until everyone adapts.",
      "why": "Planned capacity relief can create room for recovery and process improvements.",
      "limits": "Burnout is an occupational phenomenon; persistent distress deserves appropriate support and organizational change.",
      "exercise": "Review a workload schedule, identify one avoidable demand and propose a sustainable maintenance week.",
      "steps": [
        "Detect strain",
        "Reduce demand",
        "Restore capacity",
        "Review system"
      ],
      "prompt": "Guide me through this educational exercise on Deload weeks and burnout prevention. Review a workload schedule, identify one avoidable demand and propose a sustainable maintenance week. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "Persistent overload may increase errors and disengagement.",
      "source": "https://www.who.int/standards/classifications/frequently-asked-questions/burn-out-an-occupational-phenomenon"
    },
    {
      "id": 4,
      "group": "Strategy & wealth",
      "title": "Naval's four forms of leverage",
      "meaning": "A popular entrepreneurship framework distinguishes labor, capital, code and media as ways to multiply output. Code and media can have low marginal replication costs, while capital and labor require resources and accountability. This is a heuristic, not a complete economic theory.",
      "scenario": "You build a repeated manual reporting service.",
      "correct": "Compare automating reusable code, documenting knowledge, capital costs and delegation.",
      "incorrect": "Hire more people before identifying the repeated task.",
      "why": "Choosing a suitable kind of leverage may reduce recurring effort.",
      "limits": "Leverage also magnifies errors, costs and inequities; scaling does not guarantee demand.",
      "exercise": "Map a project to the four forms; estimate marginal cost, dependencies and one failure mode for each.",
      "steps": [
        "Identify repeated work",
        "Compare leverage",
        "Pilot",
        "Review effects"
      ],
      "prompt": "Guide me through this educational exercise on Naval's four forms of leverage. Map a project to the four forms; estimate marginal cost, dependencies and one failure mode for each. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "Scaling an inefficient process can multiply waste."
    },
    {
      "id": 5,
      "group": "Strategy & wealth",
      "title": "Minimum effective dose",
      "meaning": "Minimum effective dose is a useful experimentation analogy: find the smallest intervention that produces a meaningful measured effect. It is not a universal optimum, and medical dosing must not be inferred from this metaphor.",
      "scenario": "A team wants to improve onboarding with ten new meetings.",
      "correct": "Pilot one targeted change and compare the chosen outcome with baseline.",
      "incorrect": "Change everything simultaneously and call it efficient.",
      "why": "Small tests reduce waste and improve attribution.",
      "limits": "Some problems require comprehensive change; measurements may lag or miss important harms.",
      "exercise": "Define a desired effect, testable intervention, baseline and threshold; specify when to expand.",
      "steps": [
        "Define effect",
        "Pilot small change",
        "Measure",
        "Adjust"
      ],
      "prompt": "Guide me through this educational exercise on Minimum effective dose. Define a desired effect, testable intervention, baseline and threshold; specify when to expand. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "Too many changes make causes difficult to identify."
    },
    {
      "id": 6,
      "group": "Strategy & wealth",
      "title": "Consistency over intensity",
      "meaning": "Repeated sustainable practice can accumulate learning and output with lower disruption than occasional bursts. The principle does not mean intensity never matters; useful repetition requires feedback, recovery and adaptation.",
      "scenario": "A founder alternates all-night work with long stretches of exhaustion.",
      "correct": "Set a repeatable routine with measurable review and room for recovery.",
      "incorrect": "Rely exclusively on rare maximal-effort sessions.",
      "why": "A maintainable cadence makes progress easier to observe and adapt.",
      "limits": "Some work requires short intense efforts; structural constraints may limit consistency.",
      "exercise": "Design a two-week practice cadence with a quality measure and a fallback on busy days.",
      "steps": [
        "Set manageable rhythm",
        "Repeat",
        "Review feedback",
        "Adapt"
      ],
      "prompt": "Guide me through this educational exercise on Consistency over intensity. Design a two-week practice cadence with a quality measure and a fallback on busy days. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "Extreme bursts may produce uneven progress."
    },
    {
      "id": 7,
      "group": "Strategy & wealth",
      "title": "Cash runway and unit economics",
      "meaning": "Cash runway estimates how long available cash lasts at a given net burn rate: cash divided by monthly net burn when burn is positive. Unit economics examines contribution per customer or sale. A profitable unit does not automatically mean a business has sufficient cash.",
      "scenario": "A business holds 120,000 in cash and spends 20,000 more than it receives each month.",
      "correct": "Estimate six months of runway and test changes in burn and margin.",
      "incorrect": "Use revenue alone to forecast survival.",
      "why": "The burn-based estimate helps identify when financing or cost changes may be needed.",
      "limits": "Constant burn is a simplification; timing, debt, seasonality and taxes matter. This is education, not financial advice.",
      "exercise": "Calculate runway for monthly burns of 15,000 and 30,000; compare with an existing unit economics calculation.",
      "steps": [
        "Measure cash",
        "Estimate net burn",
        "Calculate runway",
        "Stress test"
      ],
      "prompt": "Guide me through this educational exercise on Cash runway and unit economics. Calculate runway for monthly burns of 15,000 and 30,000; compare with an existing unit economics calculation. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "Revenue alone can conceal cash exhaustion.",
      "calculator": "runway"
    }
  ],
  "links": [
    {
      "term": "Volatility decay and geometric compounding",
      "title": "Volatility decay and geometric compounding",
      "url": "#lesson-1"
    },
    {
      "term": "Progressive overload in business and wealth",
      "title": "Progressive overload in business and wealth",
      "url": "#lesson-2"
    },
    {
      "term": "Deload weeks and burnout prevention",
      "title": "Deload weeks and burnout prevention",
      "url": "#lesson-3"
    },
    {
      "term": "Naval's four forms of leverage",
      "title": "Naval's four forms of leverage",
      "url": "#lesson-4"
    },
    {
      "term": "Minimum effective dose",
      "title": "Minimum effective dose",
      "url": "#lesson-5"
    },
    {
      "term": "Consistency over intensity",
      "title": "Consistency over intensity",
      "url": "#lesson-6"
    },
    {
      "term": "Cash runway and unit economics",
      "title": "Cash runway and unit economics",
      "url": "#lesson-7"
    },
    {
      "term": "Theory of Constraints",
      "title": "Theory of Constraints",
      "url": "https://mental-models-academy.vercel.app/#lesson/371"
    },
    {
      "term": "Barbell strategy",
      "title": "Barbell strategy",
      "url": "https://mental-models-academy.vercel.app/#lesson/340"
    },
    {
      "term": "SOPs and standard work",
      "title": "SOPs and standard work",
      "url": "https://mental-models-academy.vercel.app/#lesson/494"
    },
    {
      "term": "Habit automation and implementation intentions",
      "title": "Habit automation and implementation intentions",
      "url": "https://objectiviselearnings.vercel.app/courses/practical/index.html#lesson-11"
    },
    {
      "term": "Habit stacking",
      "title": "Habit stacking",
      "url": "https://objectiviselearnings.vercel.app/courses/practical/index.html#lesson-12"
    },
    {
      "term": "Unit economics calculator",
      "title": "Unit economics calculator",
      "url": "https://objectiviselearnings.vercel.app/courses/practical/index.html#lesson-24"
    },
    {
      "term": "Cash flow calculator",
      "title": "Cash flow calculator",
      "url": "https://objectiviselearnings.vercel.app/courses/practical/index.html#lesson-23"
    },
    {
      "term": "Compound interest calculator",
      "title": "Compound interest calculator",
      "url": "https://objectiviselearnings.vercel.app/courses/practical/index.html#lesson-22"
    }
  ]
};
const canonicalLessons = {};
if(typeof module!=='undefined')module.exports=extraLab;
