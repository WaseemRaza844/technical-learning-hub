window.RL = {
  "title": "Reinforcement Learning — MDPs, Q-learning & actor-critic",
  "short": "Reinforcement Learning",
  "topics": [
    "1. MDPs, rewards & policies",
    "2. Value-based learning",
    "3. Policy gradients & actor-critic",
    "4. Practical RL & evaluation"
  ],
  "primer": [
    {
      "topic": 0,
      "title": "The RL problem",
      "paragraphs": [
        "An agent observes state s, chooses action a, receives reward r and transitions to s′. The goal is to maximize expected cumulative return rather than classify labeled examples. An MDP is defined by states, actions, transition dynamics, rewards and discount factor γ. A Markov state summarizes the information necessary to predict the next transition given the action.",
        "Return G_t=r_{t+1}+γr_{t+2}+γ²r_{t+3}+… . Lower γ emphasizes near-term rewards. A policy π(a|s) defines action selection; Vπ(s)=expected return from state, Qπ(s,a)=expected return after taking action and following policy. Exploration gathers information; exploitation uses known good actions."
      ],
      "sections": [
        {
          "heading": "Agent–environment interaction",
          "text": "An agent observes state s, chooses action a, receives reward r and transitions to s′. The goal is to maximize expected cumulative return rather than classify labeled examples. An MDP is defined by states, actions, transition dynamics, rewards and discount factor γ. A Markov state summarizes the information necessary to predict the next transition given the action."
        },
        {
          "heading": "Return, value and exploration",
          "text": "Return G_t=r_{t+1}+γr_{t+2}+γ²r_{t+3}+… . Lower γ emphasizes near-term rewards. A policy π(a|s) defines action selection; Vπ(s)=expected return from state, Qπ(s,a)=expected return after taking action and following policy. Exploration gathers information; exploitation uses known good actions."
        }
      ],
      "worked": "For rewards [2,4,6], γ=.5: return=2+.5×4+.25×6=5.5. Discounting changes how strongly future outcomes influence the current decision.",
      "takeaway": "In wireless control, state might include recent load and coverage, actions are bounded adjustments, and rewards balance service quality and energy. State sufficiency and safe action bounds matter.",
      "comparison": {
        "title": "Core terms",
        "headers": [
          "Term",
          "Meaning",
          "Example"
        ],
        "rows": [
          [
            "State",
            "Available decision context",
            "Cell load and coverage"
          ],
          [
            "Action",
            "Agent's decision",
            "Adjust power"
          ],
          [
            "Reward",
            "Immediate objective signal",
            "Coverage gain minus cost"
          ],
          [
            "Policy",
            "Action selection rule",
            "π(a|s)"
          ],
          [
            "Value",
            "Expected return",
            "Long-term service quality"
          ]
        ]
      }
    },
    {
      "topic": 1,
      "title": "Value learning",
      "paragraphs": [
        "Bellman expectation relates a value to immediate reward plus discounted successor value. Dynamic programming uses known dynamics; Monte Carlo estimates returns after trajectories; temporal difference bootstraps from estimated values.",
        "Q-learning update: Q(s,a)←Q(s,a)+α[r+γ max_a′Q(s′,a′)−Q(s,a)] for nonterminal transitions. Terminal target is r. SARSA uses the actually chosen next action instead of max, making it on-policy under its usual setup. ε-greedy selects random actions with probability ε, otherwise chooses a greedy action.",
        "DQN approximates Q with a neural network; experience replay reduces temporal correlation and target networks stabilize bootstrapped targets. Double DQN decouples action selection and evaluation to reduce overestimation. DQN naturally handles discrete actions; continuous actions often use policy methods."
      ],
      "sections": [
        {
          "heading": "Bellman backups and learning methods",
          "text": "Bellman expectation relates a value to immediate reward plus discounted successor value. Dynamic programming uses known dynamics; Monte Carlo estimates returns after trajectories; temporal difference bootstraps from estimated values."
        },
        {
          "heading": "Q-learning and exploration",
          "text": "Q-learning update: Q(s,a)←Q(s,a)+α[r+γ max_a′Q(s′,a′)−Q(s,a)] for nonterminal transitions. Terminal target is r. SARSA uses the actually chosen next action instead of max, making it on-policy under its usual setup. ε-greedy selects random actions with probability ε, otherwise chooses a greedy action."
        },
        {
          "heading": "Deep Q-networks",
          "text": "DQN approximates Q with a neural network; experience replay reduces temporal correlation and target networks stabilize bootstrapped targets. Double DQN decouples action selection and evaluation to reduce overestimation. DQN naturally handles discrete actions; continuous actions often use policy methods."
        }
      ],
      "worked": "Nonterminal Q update: Q=2, r=1, γ=.9, max next Q=4, α=.1 → target=4.6 → error=2.6 → updated Q=2.26. Terminal target is just r.",
      "takeaway": "Monte Carlo waits for observed returns, TD bootstraps and dynamic programming requires a model. Q-learning learns a greedy target even with exploration; SARSA uses the next action taken.",
      "comparison": {
        "title": "Value methods",
        "headers": [
          "Method",
          "Learning target",
          "Policy / model"
        ],
        "rows": [
          [
            "MC",
            "Observed return",
            "No dynamics required"
          ],
          [
            "TD(0)",
            "r+γV(s′)",
            "Bootstrapped"
          ],
          [
            "SARSA",
            "r+γQ(s′,a′)",
            "Typically on-policy"
          ],
          [
            "Q-learning",
            "r+γ max Q(s′,a′)",
            "Off-policy"
          ],
          [
            "DQN",
            "Neural Q approximation",
            "Replay + target network"
          ]
        ]
      }
    },
    {
      "topic": 2,
      "title": "Policy optimization",
      "paragraphs": [
        "Policy gradients directly optimize expected return through a parameterized policy. REINFORCE uses sampled returns to weight ∇logπ(a|s), often high variance. A baseline can reduce variance without bias under suitable conditions; advantage estimates how much better an action is than the state baseline.",
        "Actor-critic combines a policy (actor) with a value estimator (critic), often using temporal-difference advantage. PPO uses a clipped probability-ratio surrogate objective to limit overly large policy changes; clipping is not a strict trust-region guarantee. SAC is an off-policy maximum-entropy method often used for continuous control."
      ],
      "sections": [
        {
          "heading": "Direct policy optimization",
          "text": "Policy gradients directly optimize expected return through a parameterized policy. REINFORCE uses sampled returns to weight ∇logπ(a|s), often high variance. A baseline can reduce variance without bias under suitable conditions; advantage estimates how much better an action is than the state baseline."
        },
        {
          "heading": "Actor-critic and modern algorithms",
          "text": "Actor-critic combines a policy (actor) with a value estimator (critic), often using temporal-difference advantage. PPO uses a clipped probability-ratio surrogate objective to limit overly large policy changes; clipping is not a strict trust-region guarantee. SAC is an off-policy maximum-entropy method often used for continuous control."
        }
      ],
      "worked": "Policy-gradient intuition: increase log-probability of actions that yielded positive advantage and decrease it for negative advantage. The critic estimates a baseline or return; estimation error can bias learning.",
      "takeaway": "PPO commonly uses the clipped likelihood ratio between new and old policies. SAC optimizes return plus entropy and reuses replay data; algorithm choice depends on sample cost and action space.",
      "comparison": {
        "title": "Algorithm selection",
        "headers": [
          "Algorithm",
          "Family",
          "Typical use"
        ],
        "rows": [
          [
            "REINFORCE",
            "Policy gradient",
            "Simple episodic baseline"
          ],
          [
            "DQN",
            "Value-based off-policy",
            "Discrete actions"
          ],
          [
            "PPO",
            "On-policy actor-critic",
            "General simulation/control"
          ],
          [
            "SAC",
            "Off-policy actor-critic",
            "Continuous action control"
          ]
        ]
      }
    },
    {
      "topic": 3,
      "title": "Operational decisions",
      "paragraphs": [
        "On-policy learning uses data generated by the current behavior policy (e.g., typical SARSA/PPO); off-policy can learn a target policy from other behavior data (e.g., Q-learning/DQN). Model-based RL learns or uses transition/reward dynamics for planning; model-free learns policy/value directly.",
        "Reward design matters: poorly specified rewards can incentivize undesirable actions. In wireless power control, balance throughput, outage, energy and interference; enforce hard constraints externally where needed. Evaluate across unseen scenarios, random seeds and relevant baselines, and report return plus safety/service metrics.",
        "Offline RL learns from fixed historical data and must address distribution shift; online exploration may be unsafe in real networks. Use simulation, constrained actions, monitoring and fallback controls before live deployment."
      ],
      "sections": [
        {
          "heading": "Data collection and dynamics",
          "text": "On-policy learning uses data generated by the current behavior policy (e.g., typical SARSA/PPO); off-policy can learn a target policy from other behavior data (e.g., Q-learning/DQN). Model-based RL learns or uses transition/reward dynamics for planning; model-free learns policy/value directly."
        },
        {
          "heading": "Reward design and constraints",
          "text": "Reward design matters: poorly specified rewards can incentivize undesirable actions. In wireless power control, balance throughput, outage, energy and interference; enforce hard constraints externally where needed. Evaluate across unseen scenarios, random seeds and relevant baselines, and report return plus safety/service metrics."
        },
        {
          "heading": "Offline RL and robust evaluation",
          "text": "Offline RL learns from fixed historical data and must address distribution shift; online exploration may be unsafe in real networks. Use simulation, constrained actions, monitoring and fallback controls before live deployment."
        }
      ],
      "worked": "If coverage reward is the only objective, a power-control agent may cause interference or energy waste. Add cost terms, but enforce regulatory and operational limits separately as hard constraints.",
      "takeaway": "Evaluate against rule-based baselines on unseen environments and multiple random seeds. Report service outcomes and constraint violations, not merely mean reward.",
      "comparison": {
        "title": "Deployment checklist",
        "headers": [
          "Stage",
          "What to verify"
        ],
        "rows": [
          [
            "Simulation",
            "Realistic transitions and reward"
          ],
          [
            "Validation",
            "Unseen traffic/topology scenarios"
          ],
          [
            "Safety",
            "Action limits and fallback"
          ],
          [
            "Monitoring",
            "Return, coverage, interference, drift"
          ]
        ]
      }
    }
  ],
  "practice": "practice_rl.py",
  "oral": [
    {
      "id": "rl-o1",
      "topic": 0,
      "question": "How does reinforcement learning differ from supervised learning?",
      "answer": "Supervised learning fits labeled targets. RL learns sequential decisions from rewards, where actions affect future observations and delayed outcomes. The goal is maximizing expected cumulative reward under a policy; exploration is important.",
      "rubric": "Labels vs rewards; interaction; long-term return.",
      "detail": "RL data depends on the policy's actions, and rewards can be delayed. A supervised model could predict coverage from KPIs; an RL agent could choose power adjustments to maximize coverage over multiple steps. The second requires an environment or logged transitions and a well-defined objective."
    },
    {
      "id": "rl-o2",
      "topic": 0,
      "question": "Define an MDP, state, action, reward, transition and policy.",
      "answer": "An MDP comprises state and action spaces, transition dynamics, reward function and discount factor. The Markov property means current state and action are sufficient for predicting the next transition distribution. A policy maps states to action probabilities.",
      "rubric": "Components, Markov property, policy.",
      "detail": "Formally, an MDP uses transition probabilities P(s′|s,a) and a reward signal. A policy may be deterministic or stochastic. If important state information is hidden, the problem may be partially observable and history or a belief state can help."
    },
    {
      "id": "rl-o3",
      "topic": 0,
      "question": "Explain return and discount factor. Math: rewards 2, 4, 6 and γ=0.5.",
      "answer": "Discounted return is 2+0.5×4+0.5²×6=5.5. Gamma controls the relative importance of delayed rewards; episodic or discounted continuing formulations ensure meaningful objectives.",
      "rubric": "Discounting; calculation.",
      "detail": "The discount factor weights each future reward by another power of γ; it is distinct from the learning rate. With γ=0 only immediate reward matters. With γ close to 1, delayed consequences matter more; episodic length and continuing-task assumptions are important."
    },
    {
      "id": "rl-o4",
      "topic": 0,
      "question": "What is exploration versus exploitation? Explain epsilon-greedy.",
      "answer": "Exploration tries actions to gather information; exploitation chooses actions currently estimated to be good. Epsilon-greedy chooses a random action with probability ε and a greedy one otherwise. Decay may reduce exploration but requires care.",
      "rubric": "Trade-off, ε, schedule.",
      "detail": "For ε=.1, exploration selects a random action 10% of the time; exploitation selects a greedy action 90% of the time, though random exploration can also select it. In real networks, exploration must remain within safe action bounds."
    },
    {
      "id": "rl-o5",
      "topic": 1,
      "question": "What is the difference between V(s), Q(s,a), and advantage?",
      "answer": "V is expected return starting at a state under a policy; Q conditions on the first action; advantage A=Q−V measures relative benefit of that action against the state baseline.",
      "rubric": "State vs state-action; relative value.",
      "detail": "Vπ(s)=∑ₐπ(a|s)Qπ(s,a); advantage subtracts that state baseline. A positive advantage says the action is better than the policy's average action in that state. Actor-critic uses such comparisons to guide policy updates."
    },
    {
      "id": "rl-o6",
      "topic": 1,
      "question": "Compare Monte Carlo, TD learning and dynamic programming.",
      "answer": "Monte Carlo estimates from observed complete returns; TD bootstraps from successor estimates and can update before an episode ends. Dynamic programming uses known transition/reward dynamics for expectation-based backups. Each has different bias, variance and data requirements.",
      "rubric": "Full returns, bootstrap, known model.",
      "detail": "MC targets realized return and can have high variance; TD uses r+γV(s′), introducing dependence on the current estimate but enabling incremental updates. Dynamic programming computes expected backups using known transition probabilities. The choice depends on model availability and episode structure."
    },
    {
      "id": "rl-o7",
      "topic": 1,
      "question": "Explain Q-learning and SARSA. What is on-policy versus off-policy?",
      "answer": "Q-learning uses the max estimated next-action value and learns a greedy target policy even from exploratory behavior; SARSA uses the next action taken by the current policy. This distinguishes standard off-policy Q-learning and on-policy SARSA.",
      "rubric": "Targets, actual action vs max.",
      "detail": "SARSA target r+γQ(s′,a′) includes the exploratory next action, whereas Q-learning uses r+γ maxₐ′Q(s′,a′). Under their usual assumptions, SARSA learns the behavior policy and Q-learning can learn a greedy target from exploratory data."
    },
    {
      "id": "rl-o8",
      "topic": 1,
      "question": "Math: Q=2, reward=1, γ=0.9, max next Q=4, α=0.1. Compute the new Q.",
      "answer": "Target=1+0.9×4=4.6. TD error=4.6−2=2.6. New Q=2+0.1×2.6=2.26. For terminal state, omit the future term.",
      "rubric": "Target, TD error, update.",
      "detail": "The update moves Q toward the target, not directly to it unless α=1. Here the increment is .26. For a terminal transition with the same r and α, target=1 and Q_new=1.9."
    },
    {
      "id": "rl-o9",
      "topic": 1,
      "question": "What is DQN and why use experience replay and a target network?",
      "answer": "DQN approximates Q-values with a neural network. Replay samples past transitions to reduce correlation and reuse data; a slowly updated target network reduces instability from moving bootstrap targets. It is commonly used for discrete action spaces.",
      "rubric": "Q approximation, replay, stability.",
      "detail": "Replay stores (s,a,r,s′,done) transitions and samples minibatches rather than using only adjacent observations. A target network supplies relatively stable bootstrap values. Double DQN separates selecting the greedy action from evaluating it to mitigate overestimation."
    },
    {
      "id": "rl-o10",
      "topic": 2,
      "question": "Compare value-based and policy-based RL.",
      "answer": "Value methods estimate returns then derive actions, e.g., Q-learning. Policy methods directly optimize a parameterized action distribution and can naturally represent stochastic or continuous actions. Actor-critic combines both.",
      "rubric": "Value vs policy; action spaces.",
      "detail": "Value methods need a way to choose actions from Q, which is straightforward for discrete choices but can be hard in continuous spaces. Policy gradients output action distributions directly, and actor-critic uses value estimates to improve their learning signal."
    },
    {
      "id": "rl-o11",
      "topic": 2,
      "question": "Explain actor-critic and its advantages.",
      "answer": "The actor selects actions through a policy; the critic estimates V or Q and supplies a learning signal such as TD advantage. This often reduces variance compared with raw-return policy gradients, at the cost of possible bias and additional estimation complexity.",
      "rubric": "Actor, critic, advantage, trade-off.",
      "detail": "The actor may update with ∇logπ(a|s) times advantage. The critic can estimate advantage using a TD error r+γV(s′)−V(s). Compared with complete Monte Carlo returns, bootstrapping may reduce variance but introduce bias."
    },
    {
      "id": "rl-o12",
      "topic": 2,
      "question": "What is PPO? How does it differ from DQN and SAC?",
      "answer": "PPO is commonly on-policy and optimizes a clipped policy surrogate, often with an actor-critic. DQN is off-policy value-based for discrete actions; SAC is off-policy actor-critic maximizing reward plus entropy, often continuous control. Select based on action space and sample constraints.",
      "rubric": "On/off policy, objectives, action space.",
      "detail": "PPO limits large probability-ratio changes through a clipped surrogate, commonly using fresh on-policy rollouts. SAC reuses transitions and rewards entropy; it is often more sample-efficient in continuous control. DQN directly estimates action values, usually for discrete actions."
    },
    {
      "id": "rl-o13",
      "topic": 3,
      "question": "What is reward shaping and reward hacking?",
      "answer": "Reward shaping adds learning signals to guide behavior; poorly specified rewards can be exploited in unintended ways. Validate against true objectives and hard constraints; potential-based shaping can preserve optimal policies under suitable assumptions.",
      "rubric": "Reward proxy, unintended behavior, constraints.",
      "detail": "Reward shaping can provide intermediate guidance, for example rewarding gradual coverage recovery rather than only final recovery. But an agent may exploit an incomplete proxy, such as increasing power despite interference. Hard safety constraints should be independent of the scalar reward."
    },
    {
      "id": "rl-o14",
      "topic": 3,
      "question": "How would you apply RL to 5G cell outage compensation?",
      "answer": "State may include neighboring cell load, coverage and signal KPIs; actions adjust permitted power/antenna settings; reward balances coverage recovery, interference and energy. Train in simulation, compare heuristic baselines, constrain actions, test across scenarios and use rollback before deployment.",
      "rubric": "State, actions, reward, safety and evaluation.",
      "detail": "Use a simulator with diverse outage locations, traffic loads and propagation conditions. Compare RL with static power adjustments and optimization heuristics. Define service and interference metrics, bound action changes, and never rely solely on training reward before live trials."
    },
    {
      "id": "rl-o15",
      "topic": 3,
      "question": "How do you evaluate RL policies reliably?",
      "answer": "Use held-out scenarios and multiple random seeds, track mean/variance of episodic return and domain metrics, compare strong baselines, distinguish training exploration from evaluation policy, and monitor constraint violations and robustness. Avoid selecting on test scenarios.",
      "rubric": "Seeds, baselines, metrics, constraints.",
      "detail": "Evaluate fixed policies under held-out conditions with multiple seeds and confidence intervals or variability summaries. Track safety metrics separately from reward and use consistent environment budgets. Offline evaluation must account for actions poorly represented in logged data."
    }
  ],
  "mcq": [
    {
      "id": "rl-m1",
      "topic": 0,
      "question": "Which condition defines the Markov property?",
      "options": [
        "Future transitions depend on current state and action rather than additional history",
        "Every action gives equal reward",
        "Rewards are always positive",
        "A policy must be deterministic"
      ],
      "correct": 0,
      "explanation": "A sufficient state makes history unnecessary for conditional transition prediction."
    },
    {
      "id": "rl-m2",
      "topic": 0,
      "question": "With γ=0, an agent values:",
      "options": [
        "All future rewards equally",
        "Only the final reward",
        "The immediate reward",
        "No reward"
      ],
      "correct": 2,
      "explanation": "All delayed reward terms receive zero weight."
    },
    {
      "id": "rl-m3",
      "topic": 1,
      "question": "Q-learning's nonterminal target is:",
      "options": [
        "r",
        "r+γ max Q(s′,a′)",
        "r−Q(s,a)",
        "γ only"
      ],
      "correct": 1,
      "explanation": "Q-learning bootstraps from the greedy next-action value."
    },
    {
      "id": "rl-m4",
      "topic": 1,
      "question": "For a terminal transition, the Q-learning target is:",
      "options": [
        "The max action value at terminal",
        "Zero regardless of reward",
        "The previous Q-value",
        "The immediate reward"
      ],
      "correct": 3,
      "explanation": "A terminal transition has no future return."
    },
    {
      "id": "rl-m5",
      "topic": 1,
      "question": "Which method uses the actual next action in its standard update?",
      "options": [
        "SARSA",
        "Q-learning",
        "K-means",
        "PCA"
      ],
      "correct": 0,
      "explanation": "SARSA's next action comes from the behavior policy."
    },
    {
      "id": "rl-m6",
      "topic": 2,
      "question": "What does the critic estimate in actor-critic?",
      "options": [
        "The network's input dimension",
        "The learning rate directly",
        "A value function or related return estimate",
        "A tokenizer vocabulary"
      ],
      "correct": 2,
      "explanation": "The critic estimates return and helps guide the actor."
    },
    {
      "id": "rl-m7",
      "topic": 2,
      "question": "Which algorithm is typically off-policy and uses entropy regularization?",
      "options": [
        "PPO",
        "SAC",
        "REINFORCE",
        "Standard SARSA"
      ],
      "correct": 1,
      "explanation": "SAC is a maximum-entropy off-policy actor-critic method."
    },
    {
      "id": "rl-m8",
      "topic": 3,
      "question": "A network RL agent increases power without limit to improve coverage. What should be added?",
      "options": [
        "More reward for high power only",
        "Remove constraints",
        "Ignore interference",
        "Explicit power/interference constraints and balanced reward"
      ],
      "correct": 3,
      "explanation": "Operational constraints should be enforced and reward should reflect trade-offs."
    },
    {
      "id": "rl-m9",
      "topic": 3,
      "question": "Which evaluation is most robust?",
      "options": [
        "Multiple seeds and unseen scenarios with baseline comparisons",
        "One lucky training run",
        "Return from the training episode only",
        "No baseline"
      ],
      "correct": 0,
      "explanation": "RL results vary by seed and environment; held-out scenarios test robustness."
    }
  ],
  "code": [
    {
      "id": "rl-c1",
      "topic": 0,
      "title": "Discounted return",
      "question": "Implement discounted_return(rewards,gamma). For [2,4,6], gamma=.5 return 5.5.",
      "starter": "def discounted_return(rewards,gamma):\n    # TODO\n    pass",
      "solution": "def discounted_return(rewards,gamma):\n    g=0.0\n    for r in reversed(rewards):\n        g=r+gamma*g\n    return g",
      "explanation": "Backward accumulation uses the Bellman-style return recursion in O(n)."
    },
    {
      "id": "rl-c2",
      "topic": 1,
      "title": "Q-learning update",
      "question": "Implement q_update(q,reward,next_values,alpha,gamma,done=False). For a terminal transition ignore next_values.",
      "starter": "def q_update(q,reward,next_values,alpha,gamma,done=False):\n    # TODO\n    pass",
      "solution": "def q_update(q,reward,next_values,alpha,gamma,done=False):\n    target=reward if done else reward+gamma*max(next_values)\n    return q+alpha*(target-q)",
      "explanation": "Use the max next Q only for nonterminal transitions."
    },
    {
      "id": "rl-c3",
      "topic": 1,
      "title": "Epsilon-greedy action selection",
      "question": "Implement epsilon_greedy(values,epsilon,rng) with a supplied random.Random instance. Choose uniformly among all actions when exploring and uniformly among greedy ties otherwise.",
      "starter": "def epsilon_greedy(values,epsilon,rng):\n    # TODO\n    pass",
      "solution": "def epsilon_greedy(values,epsilon,rng):\n    if not values or not 0<=epsilon<=1:\n        raise ValueError('invalid inputs')\n    if rng.random()<epsilon:\n        return rng.randrange(len(values))\n    best=max(values)\n    return rng.choice([i for i,v in enumerate(values) if v==best])",
      "explanation": "Random tie-breaking avoids systematically preferring one equal-valued action."
    }
  ]
};
