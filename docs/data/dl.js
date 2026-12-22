window.DL = {
  "title": "Deep Learning — DNN, CNN, RNN, LSTM & GRU",
  "short": "Deep Learning",
  "topics": [
    "1. Neural networks & optimization",
    "2. Convolutional neural networks (CNNs)",
    "3. Sequence models: RNN, LSTM & GRU",
    "4. Training, regularization & evaluation"
  ],
  "primer": [
    {
      "topic": 0,
      "title": "Neural network essentials",
      "paragraphs": [
        "A neuron computes z=wᵀx+b, then activation a=f(z). Stacking layers creates nonlinear representations. A DNN is a neural network with multiple learned layers; an MLP uses fully connected layers. Without nonlinear activations, stacked linear layers collapse to one linear transformation.",
        "Forward pass produces predictions and loss; backpropagation uses the chain rule to compute gradients; an optimizer updates weights. Gradient descent: w←w−η∇L. SGD uses minibatches; Adam adapts step sizes using moving averages of first and second gradient moments.",
        "ReLU=max(0,z); sigmoid outputs (0,1); softmax normalizes multiclass logits. BCE is common for binary or multilabel classification, categorical cross-entropy for mutually exclusive classes and MSE for regression. Many libraries combine logits and loss for numerical stability."
      ]
    },
    {
      "topic": 1,
      "title": "CNN mechanics",
      "paragraphs": [
        "A convolutional layer slides learned filters across local input regions, shares weights across locations and produces feature maps. CNN libraries usually implement cross-correlation rather than kernel-flipped convolution. Locality and weight sharing reduce parameter count versus dense layers; useful for images and 1D sensor/time-series patterns.",
        "For input size N, kernel K, stride S, padding P, dilation D: output size=floor((N+2P−D(K−1)−1)/S)+1. A 2D convolution with C_in input channels, C_out filters and K_h×K_w kernels has C_out×(C_in×K_h×K_w+1) parameters including one bias per filter.",
        "Pooling downsamples spatial dimensions; max pooling preserves strong local activations, average pooling averages. Stacking convolutions increases receptive field. Residual connections ease deep-network optimization; CNNs are translation-equivariant under suitable conditions, not perfectly translation-invariant."
      ]
    },
    {
      "topic": 2,
      "title": "RNNs and temporal dependencies",
      "paragraphs": [
        "An RNN processes sequence inputs with recurrent state h_t=f(W_x x_t+W_h h_{t−1}+b). Parameters are shared across time. Backpropagation through time unfolds the recurrence; repeated Jacobian multiplication can cause vanishing or exploding gradients.",
        "LSTM uses input, forget and output gates plus a cell state to regulate information and support longer dependencies. GRU uses update/reset gates and a single hidden state, typically fewer parameters. Bidirectional models use past and future observations, unsuitable for strict streaming without future access.",
        "CNNs capture local temporal features; RNNs integrate ordered context. Temporal CNNs can parallelize training; Transformers use attention and can relate distant positions directly, at a sequence-length cost. A CNN+LSTM can extract local IMU features then model gesture sequences."
      ]
    },
    {
      "topic": 3,
      "title": "Training deep models",
      "paragraphs": [
        "Track train/validation loss, use early stopping, data augmentation, weight decay or dropout as appropriate. Dropout randomly masks activations during training; inference usually disables dropout. Batch normalization uses batch statistics in training and stored statistics at inference in typical implementations; layer norm normalizes within an example.",
        "Transfer learning starts from pretrained weights; freeze or fine-tune layers depending on dataset and domain shift. Learning rates, initialization, batch size and normalization affect stability. Gradient clipping mitigates exploding gradients; residuals, gating and initialization help gradient flow.",
        "Evaluate with realistic splits (subject-independent for wearable sensors, time-based for forecasting), appropriate metrics, error analysis and deployment latency. Compare simple baselines and ablations before claiming benefit from architecture complexity."
      ]
    }
  ],
  "practice": "practice_dl.py",
  "oral": [
    {
      "id": "dl-o1",
      "topic": 0,
      "question": "What is a perceptron, an MLP and a deep neural network?",
      "answer": "A perceptron maps inputs through a weighted sum and activation; an MLP stacks fully connected layers with nonlinear activations; a DNN has multiple learned layers and may include convolution or recurrence. Nonlinearity enables complex mappings.",
      "rubric": "Weighted sum; layers; activation."
    },
    {
      "id": "dl-o2",
      "topic": 0,
      "question": "Explain forward propagation, backpropagation and gradient descent.",
      "answer": "Forward propagation computes activations, predictions and loss. Backpropagation applies the chain rule to calculate gradients of the loss with respect to parameters. An optimizer updates parameters, e.g. w←w−η∇L.",
      "rubric": "Forward, gradient, update."
    },
    {
      "id": "dl-o3",
      "topic": 0,
      "question": "Compare ReLU, sigmoid, tanh and softmax.",
      "answer": "ReLU is simple and helps gradient flow for positive inputs; sigmoid maps to (0,1) and can saturate; tanh maps to (−1,1); softmax maps logits to a probability distribution over mutually exclusive classes. Use appropriate activation and loss.",
      "rubric": "Ranges, saturation, application."
    },
    {
      "id": "dl-o4",
      "topic": 0,
      "question": "Compare SGD, momentum and Adam.",
      "answer": "Minibatch SGD updates with noisy gradient estimates; momentum accumulates a velocity to smooth updates; Adam uses moving estimates of first and second moments to adapt per-parameter steps. Adam often converges quickly, but tune learning rate and validate generalization.",
      "rubric": "Gradient, velocity, moments."
    },
    {
      "id": "dl-o5",
      "topic": 0,
      "question": "Math: One weight w=2, loss L=(w−5)², learning rate 0.1. Compute one gradient-descent step.",
      "answer": "dL/dw=2(w−5)=−6 at w=2. New w=2−0.1(−6)=2.6. The loss falls from 9 to 5.76.",
      "rubric": "Derivative, sign, update."
    },
    {
      "id": "dl-o6",
      "topic": 1,
      "question": "What is a CNN and why use convolution instead of a fully connected layer?",
      "answer": "CNNs exploit local structure with receptive fields and shared filter weights, extracting feature maps efficiently. Dense layers connect each input to every output; they do not directly exploit spatial locality and often require more parameters. CNNs are useful for images and 1D signals.",
      "rubric": "Locality, shared weights, examples."
    },
    {
      "id": "dl-o7",
      "topic": 1,
      "question": "Explain filters, stride, padding, dilation and receptive field.",
      "answer": "A filter learns a local pattern; stride controls how far it moves; padding extends input boundaries; dilation spaces kernel taps; receptive field is the input region affecting a feature. These control output size and context.",
      "rubric": "Definitions; effect on size and context."
    },
    {
      "id": "dl-o8",
      "topic": 1,
      "question": "Math: Input 32×32×3, 16 filters of 3×3, stride 1, padding 1. Find output shape and parameter count.",
      "answer": "Output 32×32×16; spatial size=(32+2−3)/1+1=32. Parameters=16×(3×3×3+1)=448 with one bias per filter.",
      "rubric": "Shape, channel count, shared weights."
    },
    {
      "id": "dl-o9",
      "topic": 1,
      "question": "Compare max pooling, average pooling and strided convolution.",
      "answer": "Max pooling keeps local maxima; average pooling aggregates local means. Both usually have no learned parameters. Strided convolution learns filters while downsampling. Downsampling reduces compute but may lose fine details.",
      "rubric": "Learning, downsampling, information trade-off."
    },
    {
      "id": "dl-o10",
      "topic": 1,
      "question": "What is a residual connection? Why does ResNet use it?",
      "answer": "A residual block typically computes y=x+F(x), with projection if shapes differ. The shortcut facilitates gradient flow and learning residual functions, making deeper networks easier to optimize.",
      "rubric": "Identity path, gradient flow, dimensions."
    },
    {
      "id": "dl-o11",
      "topic": 2,
      "question": "How does an RNN work and why is it useful?",
      "answer": "An RNN updates a hidden state using current input and previous state with shared weights across time. This provides ordered context for sequences such as speech, text or sensor data. Long dependencies can be difficult due to recurrent gradient dynamics.",
      "rubric": "Hidden state, sharing, sequence."
    },
    {
      "id": "dl-o12",
      "topic": 2,
      "question": "What causes vanishing and exploding gradients in RNNs?",
      "answer": "Backpropagation through time multiplies many Jacobians. Repeated factors with norms less or greater than one can shrink or amplify gradients. LSTM/GRU and suitable initialization help; gradient clipping addresses exploding gradients.",
      "rubric": "Chain rule, long sequences, mitigation."
    },
    {
      "id": "dl-o13",
      "topic": 2,
      "question": "Compare vanilla RNN, LSTM and GRU.",
      "answer": "Vanilla RNN has a simple recurrent state. LSTM uses gates and a separate cell state to manage memory. GRU uses update/reset gates with a combined state, often fewer parameters. Compare performance, latency and data needs rather than assuming one wins.",
      "rubric": "Gates, memory, complexity."
    },
    {
      "id": "dl-o14",
      "topic": 2,
      "question": "Compare CNN, RNN/LSTM and Transformer for time-series data.",
      "answer": "CNNs efficiently extract local temporal patterns; recurrent networks maintain ordered hidden state; Transformers use attention for direct long-range interactions and parallel training. Choose based on signal locality, horizon, data, compute and streaming constraints.",
      "rubric": "Local versus recurrent versus attention."
    },
    {
      "id": "dl-o15",
      "topic": 2,
      "question": "Why combine CNN and LSTM for wearable activity recognition?",
      "answer": "A CNN can learn short local motion patterns from multichannel IMU windows, and an LSTM can integrate features across ordered windows or timesteps to model activity phases. Validate against CNN-only and recurrent-only baselines; prevent subject leakage.",
      "rubric": "Local feature extraction; temporal model; evaluation."
    },
    {
      "id": "dl-o16",
      "topic": 3,
      "question": "Compare dropout, weight decay, early stopping and data augmentation.",
      "answer": "Dropout masks activations during training, weight decay discourages large weights, early stopping halts before validation degradation, and augmentation creates plausible input variations. All can improve generalization but need task-specific validation.",
      "rubric": "Mechanisms, train vs inference."
    },
    {
      "id": "dl-o17",
      "topic": 3,
      "question": "Compare batch normalization and layer normalization.",
      "answer": "Batch norm typically normalizes features using batch statistics and running statistics at inference. Layer norm normalizes across selected features within each example, independent of other batch samples. Layer norm is common in Transformers; batch norm often in CNNs.",
      "rubric": "Normalization axes, train/inference."
    },
    {
      "id": "dl-o18",
      "topic": 3,
      "question": "How do transfer learning and fine-tuning differ?",
      "answer": "Transfer learning reuses knowledge from a pretrained model; fine-tuning is one form where some or all weights are adapted to the new task. Frozen feature extraction trains only a new head. Use smaller learning rates for pretrained layers as appropriate.",
      "rubric": "Reuse, freeze, update."
    },
    {
      "id": "dl-o19",
      "topic": 3,
      "question": "Why use cross-entropy rather than MSE for classification?",
      "answer": "Cross-entropy corresponds to negative log-likelihood for categorical or Bernoulli outcomes and directly penalizes low probability assigned to the true class. MSE can be used on probabilities but has different gradients. Use logits-aware stable losses when possible.",
      "rubric": "Likelihood, probabilities, stability."
    },
    {
      "id": "dl-o20",
      "topic": 3,
      "question": "How would you debug a deep network whose loss does not decrease?",
      "answer": "Check labels, data scaling, tensor shapes, output/loss pairing, learning rate, gradients and train/eval mode. Try overfitting a tiny batch as a sanity check, compare a simple baseline, inspect NaNs and validate data pipeline.",
      "rubric": "Systematic diagnosis; tiny-batch test."
    }
  ],
  "mcq": [
    {
      "id": "dl-m1",
      "topic": 0,
      "question": "Without nonlinear activations, stacked affine layers are equivalent to:",
      "options": [
        "A recurrent network",
        "A single affine transformation",
        "An arbitrary nonlinear function",
        "A decision tree"
      ],
      "correct": 1,
      "explanation": "Composition of affine functions is affine."
    },
    {
      "id": "dl-m2",
      "topic": 0,
      "question": "Which loss commonly pairs with mutually exclusive multiclass logits?",
      "options": [
        "MAE",
        "K-means inertia",
        "Cross-entropy",
        "Cosine distance only"
      ],
      "correct": 2,
      "explanation": "Cross-entropy penalizes the negative log probability of the true class."
    },
    {
      "id": "dl-m3",
      "topic": 0,
      "question": "Which operation computes gradients?",
      "options": [
        "Backpropagation",
        "Pooling",
        "Train-test splitting",
        "Dropout inference"
      ],
      "correct": 0,
      "explanation": "Backpropagation uses the chain rule."
    },
    {
      "id": "dl-m4",
      "topic": 1,
      "question": "A 1D input length 10, kernel 3, stride 2, no padding, dilation 1 produces length:",
      "options": [
        "5",
        "8",
        "10",
        "4"
      ],
      "correct": 3,
      "explanation": "floor((10−3)/2)+1=4."
    },
    {
      "id": "dl-m5",
      "topic": 1,
      "question": "Why do CNNs share weights?",
      "options": [
        "To enforce every feature map identical",
        "To detect local patterns across positions with fewer parameters",
        "To eliminate all nonlinearities",
        "To remove channels"
      ],
      "correct": 1,
      "explanation": "The same filter applies at multiple locations."
    },
    {
      "id": "dl-m6",
      "topic": 1,
      "question": "A 3×3 convolution with 4 input and 8 output channels, bias included, has:",
      "options": [
        "288",
        "72",
        "296",
        "32"
      ],
      "correct": 2,
      "explanation": "8×(3×3×4+1)=296."
    },
    {
      "id": "dl-m7",
      "topic": 2,
      "question": "Which architecture has a distinct cell state with forget/input/output gates?",
      "options": [
        "LSTM",
        "Vanilla RNN",
        "K-means",
        "GRU"
      ],
      "correct": 0,
      "explanation": "The LSTM regulates its cell state through gates."
    },
    {
      "id": "dl-m8",
      "topic": 2,
      "question": "Which technique directly limits exploding gradient norms?",
      "options": [
        "One-hot encoding",
        "Increasing sequence length",
        "Removing validation",
        "Gradient clipping"
      ],
      "correct": 3,
      "explanation": "Clipping restricts the magnitude of updates."
    },
    {
      "id": "dl-m9",
      "topic": 3,
      "question": "During ordinary inference, dropout is usually:",
      "options": [
        "Applied with a larger rate",
        "Disabled",
        "Used to retrain weights",
        "Equivalent to max pooling"
      ],
      "correct": 1,
      "explanation": "Standard deterministic inference disables dropout."
    },
    {
      "id": "dl-m10",
      "topic": 3,
      "question": "Which split is most appropriate for participant-independent wearable evaluation?",
      "options": [
        "Random overlapping windows",
        "Random samples from all subjects in all splits",
        "Hold out complete participants",
        "Train and test on the same recording"
      ],
      "correct": 2,
      "explanation": "Holding out subjects tests generalization to unseen people."
    }
  ],
  "code": [
    {
      "id": "dl-c1",
      "topic": 0,
      "title": "One gradient-descent step",
      "question": "Implement gd_step(w,target,lr) for L=(w−target)².",
      "starter": "def gd_step(w, target, lr):\n    # TODO\n    pass",
      "solution": "def gd_step(w, target, lr):\n    return w-lr*2*(w-target)",
      "explanation": "For (2,5,0.1), output 2.6."
    },
    {
      "id": "dl-c2",
      "topic": 1,
      "title": "Convolution output size",
      "question": "Implement conv_size(n,k,stride=1,padding=0,dilation=1) for valid output dimensions. Reject nonpositive n,k,stride,dilation, negative padding, or nonpositive output.",
      "starter": "def conv_size(n,k,stride=1,padding=0,dilation=1):\n    # TODO\n    pass",
      "solution": "def conv_size(n,k,stride=1,padding=0,dilation=1):\n    if min(n,k,stride,dilation)<=0 or padding<0:\n        raise ValueError('invalid dimensions')\n    out=(n+2*padding-dilation*(k-1)-1)//stride+1\n    if out<=0: raise ValueError('empty output')\n    return out",
      "explanation": "The formula handles stride, padding and dilation."
    },
    {
      "id": "dl-c3",
      "topic": 1,
      "title": "Implement 1D cross-correlation",
      "question": "Implement conv1d_valid(x,k) with stride 1, no padding, and no bias. Assume nonempty k and len(x)≥len(k).",
      "starter": "def conv1d_valid(x,k):\n    # TODO\n    pass",
      "solution": "def conv1d_valid(x,k):\n    return [sum(x[i+j]*v for j,v in enumerate(k)) for i in range(len(x)-len(k)+1)]",
      "explanation": "For x=[1,2,3,4], k=[1,-1], output [-1,-1,-1]. CNN libraries commonly use cross-correlation."
    },
    {
      "id": "dl-c4",
      "topic": 2,
      "title": "Simple scalar RNN forward pass",
      "question": "Implement rnn_forward(xs, wx, wh, b, h=0) returning a list of states using tanh(wx*x+wh*h+b).",
      "starter": "def rnn_forward(xs, wx, wh, b, h=0):\n    # TODO\n    pass",
      "solution": "def rnn_forward(xs, wx, wh, b, h=0):\n    from math import tanh\n    states=[]\n    for x in xs:\n        h=tanh(wx*x+wh*h+b)\n        states.append(h)\n    return states",
      "explanation": "The same weights are used for each timestep."
    }
  ]
};
