// Original educational curriculum. Stable IDs; append rather than reorder.
const extraLab = {
  "key": "mentalModelsMindset.v1",
  "models": [
    {
      "id": 1,
      "group": "Mindset heuristics",
      "title": "Front door law",
      "meaning": "This informal label is used here as a starting-friction heuristic: make the first useful action visible and easy rather than relying on enthusiasm. A tiny start creates information and momentum, but does not guarantee completion.",
      "scenario": "You want to study but your notes are buried in several folders.",
      "correct": "Put the current exercise on your desktop and start it for two minutes.",
      "incorrect": "Wait until you feel completely motivated.",
      "why": "Reducing setup cost makes the desired first action easier to initiate.",
      "limits": "Not a recognized universal law; difficult work can still require preparation and resources.",
      "exercise": "Choose one postponed task; remove one obstacle and record whether you start within a day.",
      "steps": [
        "Notice friction",
        "Design a first step",
        "Start",
        "Review"
      ],
      "prompt": "Coach me through this reflection on Front door law. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Choose one postponed task; remove one obstacle and record whether you start within a day.",
      "risk": "Setup obstacles remain and the task may be postponed again."
    },
    {
      "id": 2,
      "group": "Mindset heuristics",
      "title": "Solomon's paradox",
      "meaning": "People can reason more wisely about another person's problem than their own. Self-distancing, such as describing your situation in the third person, may help you consider uncertainty, opposing views and compromise.",
      "scenario": "A friend and you face similar workplace disagreements; you give them balanced advice but feel personally attacked in yours.",
      "correct": "Write advice to yourself as if you were advising a trusted friend.",
      "incorrect": "Decide immediately while defending your pride.",
      "why": "Distance can make conflict less personally threatening and widen the options you consider.",
      "limits": "An observed tendency, not an individual diagnosis; distance is not a substitute for facts or safety.",
      "exercise": "Describe a conflict twice: first in your own voice, then as an impartial adviser. Compare the options.",
      "steps": [
        "Personal involvement",
        "Create distance",
        "Consider alternatives",
        "Choose"
      ],
      "prompt": "Coach me through this reflection on Solomon's paradox. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Describe a conflict twice: first in your own voice, then as an impartial adviser. Compare the options.",
      "risk": "Personal involvement may narrow attention to defending your position.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/24916084/"
    },
    {
      "id": 3,
      "group": "Mindset heuristics",
      "title": "Law of diminishing intent",
      "meaning": "A useful action-planning saying, often associated with Jim Rohn: an intention may lose momentum when action is repeatedly delayed. Convert vague enthusiasm into a concrete cue, time and next action before other priorities take over.",
      "scenario": "After a workshop you intend to contact a mentor someday.",
      "correct": "Schedule a short outreach draft on tomorrow's calendar.",
      "incorrect": "Keep the idea in your head until inspiration returns.",
      "why": "A specific commitment reduces the gap between intention and behavior.",
      "limits": "A heuristic rather than a measured universal decay curve; deliberate delay can be wise.",
      "exercise": "Take one intention and write an if-then plan with an achievable first action and a follow-up date.",
      "steps": [
        "Intention",
        "Choose a cue",
        "Take action",
        "Follow through"
      ],
      "prompt": "Coach me through this reflection on Law of diminishing intent. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Take one intention and write an if-then plan with an achievable first action and a follow-up date.",
      "risk": "The plan has no trigger or commitment and may be displaced by competing demands.",
      "source": "https://www.success.com/rohn-how-to-turn-your-ideas-into-action"
    },
    {
      "id": 4,
      "group": "Mindset heuristics",
      "title": "Region-beta paradox",
      "meaning": "A more unpleasant situation may sometimes prompt a stronger corrective response than a mildly unpleasant one, so the worse situation may resolve sooner. The paradox concerns coping responses and thresholds, not a general benefit of suffering.",
      "scenario": "A mildly inconvenient commute persists for months because it never feels urgent enough to change.",
      "correct": "Set a review threshold and explore better routes before the difficulty escalates.",
      "incorrect": "Wait until the commute becomes intolerable.",
      "why": "Earlier deliberate action avoids depending on a crisis to trigger adaptation.",
      "limits": "Serious harm is not beneficial or necessary; resources and context determine recovery.",
      "exercise": "Identify one tolerable recurring problem, choose a trigger for change and take a reversible step.",
      "steps": [
        "Mild discomfort",
        "Inaction threshold",
        "Choose early response",
        "Review"
      ],
      "prompt": "Coach me through this reflection on Region-beta paradox. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Identify one tolerable recurring problem, choose a trigger for change and take a reversible step.",
      "risk": "Small recurring losses may accumulate while the situation stays below your action threshold.",
      "source": "https://pubmed.ncbi.nlm.nih.gov/14717826/"
    },
    {
      "id": 5,
      "group": "Mindset heuristics",
      "title": "Sturgeon's law",
      "meaning": "The saying that ninety percent of everything is poor quality is a humorous reminder that large collections vary in quality. Set selection criteria and sample evidence before investing attention rather than treating the percentage as a statistic.",
      "scenario": "You discover 200 online courses on a subject.",
      "correct": "Define prerequisites and evaluate three samples against a quality checklist.",
      "incorrect": "Assume exactly 180 courses are worthless.",
      "why": "A filter improves selection without mistaking a rhetorical number for measured data.",
      "limits": "Quality is contextual and diverse collections can contain valuable work; the 90% figure is not an empirical constant.",
      "exercise": "Make a three-item quality checklist for a resource you consume and apply it to five candidates.",
      "steps": [
        "Large pool",
        "Set criteria",
        "Sample",
        "Select"
      ],
      "prompt": "Coach me through this reflection on Sturgeon's law. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Make a three-item quality checklist for a resource you consume and apply it to five candidates.",
      "risk": "Potentially useful material is discarded without evidence."
    },
    {
      "id": 6,
      "group": "Mindset heuristics",
      "title": "Arrival fallacy",
      "meaning": "Reaching a desired milestone does not necessarily produce lasting fulfillment. People may adapt to achievements or replace one goal with another. Enjoy the achievement while designing meaningful routines beyond it.",
      "scenario": "You expect a promotion to make you permanently happy.",
      "correct": "Celebrate the promotion and plan sustainable activities, relationships and meaningful work.",
      "incorrect": "Assume all dissatisfaction will vanish once the job title changes.",
      "why": "A milestone can improve life without automatically satisfying every psychological need.",
      "limits": "Goals can materially improve circumstances; this is not advice to abandon ambition.",
      "exercise": "Write a desired milestone, the benefits it may bring and two sources of meaning available before reaching it.",
      "steps": [
        "Anticipation",
        "Achievement",
        "Adaptation",
        "Ongoing meaning"
      ],
      "prompt": "Coach me through this reflection on Arrival fallacy. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Write a desired milestone, the benefits it may bring and two sources of meaning available before reaching it.",
      "risk": "The promotion occurs but unrelated sources of dissatisfaction may remain."
    },
    {
      "id": 7,
      "group": "Mindset heuristics",
      "title": "FAFO principle",
      "meaning": "Informal slang for encountering consequences after testing limits. Treat it as a reminder to evaluate foreseeable outcomes, not a scientific law or justification for punishment. Learning from reversible experiments is different from recklessly risking harm.",
      "scenario": "A colleague suggests bypassing a review on a production change.",
      "correct": "Use a safe test environment and agree on rollback criteria.",
      "incorrect": "Skip safeguards to see what happens in production.",
      "why": "A controlled experiment provides feedback without exposing others to unnecessary risk.",
      "limits": "Consequences are not always fair or immediate; power and luck matter. Do not use this idea to excuse harm.",
      "exercise": "List one decision, possible consequences, who bears the risk and a safer experiment.",
      "steps": [
        "Proposed action",
        "Forecast effects",
        "Limit exposure",
        "Learn"
      ],
      "prompt": "Coach me through this reflection on FAFO principle. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: List one decision, possible consequences, who bears the risk and a safer experiment.",
      "risk": "Other people bear avoidable risks and feedback arrives too late."
    },
    {
      "id": 8,
      "group": "Human nature",
      "title": "Social conditioning",
      "meaning": "Family, peers, institutions and media transmit expectations through examples, rewards and repeated messages. These learned norms can guide behavior without conscious choice, but people also revise them as their experience changes.",
      "scenario": "You avoid a career because people around you say only one kind of work is respectable.",
      "correct": "Separate inherited assumptions from your priorities and test alternatives with evidence.",
      "incorrect": "Assume your community's preference is a universal fact.",
      "why": "Identifying the source of a belief allows deliberate evaluation without dismissing culture.",
      "limits": "Culture is diverse and individual agency varies; no upbringing determines every action.",
      "exercise": "Name one learned expectation, its origin and one observation that might challenge it.",
      "steps": [
        "Observe norm",
        "Internalize",
        "Question",
        "Choose"
      ],
      "prompt": "Coach me through this reflection on Social conditioning. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Name one learned expectation, its origin and one observation that might challenge it.",
      "risk": "An untested inherited norm may restrict your options."
    },
    {
      "id": 9,
      "group": "Human nature",
      "title": "Reward systems",
      "meaning": "Behavior changes through consequences and expectations. Reinforcement increases the likelihood of a behavior; the reward prediction and context matter as well as the reward itself. Dopamine participates in learning and motivation, not simply pleasure.",
      "scenario": "An app repeatedly gives unpredictable points and you keep checking it.",
      "correct": "Identify the behavior and its consequence, then change the cue or reward schedule.",
      "incorrect": "Assume every repeated action is caused by a lack of willpower.",
      "why": "Mapping contingencies explains how a system can maintain behavior and gives you a lever to change it.",
      "limits": "Not all motivation is reward-driven and dopamine cannot be inferred from behavior alone.",
      "exercise": "Track two repetitions of a routine and note cue, action, immediate consequence and later consequence.",
      "steps": [
        "Cue",
        "Action",
        "Outcome",
        "Update expectation"
      ],
      "prompt": "Coach me through this reflection on Reward systems. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Track two repetitions of a routine and note cue, action, immediate consequence and later consequence.",
      "risk": "The reinforcement schedule remains unchanged, so repeated checking may persist."
    },
    {
      "id": 10,
      "group": "Human nature",
      "title": "Human motivation",
      "meaning": "Motivation can arise from needs, expectations, interests, rewards and social context. Autonomy, competence and relatedness are useful lenses from self-determination theory; external incentives can help or interfere depending on design.",
      "scenario": "A teammate has stopped taking initiative despite a bonus.",
      "correct": "Ask whether they have clarity, ownership, capability and support.",
      "incorrect": "Increase the incentive without learning what has changed.",
      "why": "Different barriers require different supports; incentives alone do not resolve every problem.",
      "limits": "Motives are not directly observable and may coexist or conflict.",
      "exercise": "Pick a goal; rate choice, skill confidence and connection as personal observations, then change one barrier.",
      "steps": [
        "Goal",
        "Identify drivers",
        "Check barriers",
        "Adjust"
      ],
      "prompt": "Coach me through this reflection on Human motivation. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Pick a goal; rate choice, skill confidence and connection as personal observations, then change one barrier.",
      "risk": "The bonus may not address the real obstacle."
    },
    {
      "id": 11,
      "group": "Human nature",
      "title": "Fear of rejection",
      "meaning": "Anticipated exclusion may make a person avoid speaking, over-interpret ambiguous feedback or seek reassurance. Distinguish an observable event from your prediction of how others will respond.",
      "scenario": "A colleague has not answered your message and you conclude you are disliked.",
      "correct": "Consider alternative explanations and ask a neutral follow-up if needed.",
      "incorrect": "Withdraw from the team based on the silence alone.",
      "why": "Checking evidence can prevent a prediction from driving avoidant behavior.",
      "limits": "Rejection can be real, and risk varies by context; never force exposure in an unsafe situation.",
      "exercise": "Write the observable event, feared interpretation, two alternatives and one respectful action.",
      "steps": [
        "Ambiguous cue",
        "Prediction",
        "Evidence check",
        "Response"
      ],
      "prompt": "Coach me through this reflection on Fear of rejection. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Write the observable event, feared interpretation, two alternatives and one respectful action.",
      "risk": "Withdrawal prevents you from discovering whether the silence had another cause."
    },
    {
      "id": 12,
      "group": "Human nature",
      "title": "Self-interest",
      "meaning": "People often protect their own goals, resources and well-being, but they also act from fairness, identity, care and commitment. Good models of cooperation account for both personal incentives and shared outcomes.",
      "scenario": "Two teams must share limited engineering time.",
      "correct": "Identify constraints and interests on both sides and agree on a transparent allocation.",
      "incorrect": "Assume everyone is selfish and conceal your real constraints.",
      "why": "Making incentives visible enables mutually beneficial agreements and accountability.",
      "limits": "Not all actions maximize personal gain; avoid treating self-interest as a moral diagnosis.",
      "exercise": "Map your interests and a counterpart's plausible interests, then identify one aligned outcome.",
      "steps": [
        "Individual goals",
        "Shared constraints",
        "Aligned incentives",
        "Agreement"
      ],
      "prompt": "Coach me through this reflection on Self-interest. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Map your interests and a counterpart's plausible interests, then identify one aligned outcome.",
      "risk": "Concealed information can create distrust and misaligned allocation."
    }
  ],
  "links": [
    {
      "term": "The front door law",
      "title": "Front door law",
      "url": "#lesson-1"
    },
    {
      "term": "The law of diminishing intent",
      "title": "Law of diminishing intent",
      "url": "#lesson-3"
    },
    {
      "term": "The region-beta paradox",
      "title": "Region-beta paradox",
      "url": "#lesson-4"
    },
    {
      "term": "The arrival fallacy",
      "title": "Arrival fallacy",
      "url": "#lesson-6"
    },
    {
      "term": "The FAFO law",
      "title": "FAFO principle",
      "url": "#lesson-7"
    },
    {
      "term": "Motivations",
      "title": "Human motivation",
      "url": "#lesson-10"
    },
    {
      "term": "Hick's law",
      "title": "Hick's law",
      "url": "https://mental-models-academy.vercel.app/#lesson/2"
    },
    {
      "term": "Parkinson's law",
      "title": "Parkinson's law",
      "url": "https://mental-models-academy.vercel.app/#lesson/13"
    },
    {
      "term": "The treadmill effect",
      "title": "The treadmill effect",
      "url": "https://mental-models-academy.vercel.app/#lesson/12"
    },
    {
      "term": "Goodhart's law",
      "title": "Goodhart's law",
      "url": "https://mental-models-academy.vercel.app/#lesson/22"
    },
    {
      "term": "Cognitive dissonance",
      "title": "Cognitive dissonance",
      "url": "https://mental-models-academy.vercel.app/#lesson/173"
    },
    {
      "term": "Social identity",
      "title": "Social identity",
      "url": "https://mental-models-academy.vercel.app/#lesson/144"
    },
    {
      "term": "Self-fulfilling prophecy",
      "title": "Self-fulfilling prophecy",
      "url": "https://mental-models-academy.vercel.app/#lesson/148"
    },
    {
      "term": "Habit loops",
      "title": "Habit loops",
      "url": "https://mental-models-academy.vercel.app/#lesson/222"
    },
    {
      "term": "Present bias",
      "title": "Present bias",
      "url": "https://mental-models-academy.vercel.app/#lesson/229"
    },
    {
      "term": "Active listening",
      "title": "Active listening",
      "url": "https://mental-models-academy.vercel.app/#lesson/387"
    },
    {
      "term": "Communication",
      "title": "Communication",
      "url": "https://mental-models-academy.vercel.app/#lesson/391"
    },
    {
      "term": "Cognitive biases (complete library)",
      "title": "Cognitive biases",
      "url": "https://mental-models-academy.vercel.app/#library"
    },
    {
      "term": "Social comparison",
      "title": "Social comparison",
      "url": "https://mental-models-academy.vercel.app/#lesson/154"
    },
    {
      "term": "Group behavior",
      "title": "Group behavior",
      "url": "https://mental-models-academy.vercel.app/#lesson/132"
    },
    {
      "term": "Loss aversion",
      "title": "Loss aversion",
      "url": "https://mental-models-academy.vercel.app/#lesson/27"
    },
    {
      "term": "Reciprocity",
      "title": "Reciprocity",
      "url": "https://mental-models-academy.vercel.app/#lesson/160"
    },
    {
      "term": "Attachment styles",
      "title": "Attachment styles",
      "url": "https://objectiviselearnings.vercel.app/courses/world/index.html#lesson-36"
    },
    {
      "term": "Attachment",
      "title": "Attachment",
      "url": "https://objectiviselearnings.vercel.app/courses/world/index.html#lesson-36"
    },
    {
      "term": "Status seeking",
      "title": "Status seeking",
      "url": "https://objectiviselearnings.vercel.app/courses/world/index.html#lesson-39"
    }
  ]
};
const canonicalLessons = {};
if(typeof module!=='undefined') module.exports=extraLab;
