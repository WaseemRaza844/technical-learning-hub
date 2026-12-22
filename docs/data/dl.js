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
      ],
      "sections": [
        {
          "heading": "Neurons and network structure",
          "text": "A neuron computes z=wᵀx+b, then activation a=f(z). Stacking layers creates nonlinear representations. A DNN is a neural network with multiple learned layers; an MLP uses fully connected layers. Without nonlinear activations, stacked linear layers collapse to one linear transformation."
        },
        {
          "heading": "Optimization and backpropagation",
          "text": "Forward pass produces predictions and loss; backpropagation uses the chain rule to compute gradients; an optimizer updates weights. Gradient descent: w←w−η∇L. SGD uses minibatches; Adam adapts step sizes using moving averages of first and second gradient moments."
        },
        {
          "heading": "Activations and losses",
          "text": "ReLU=max(0,z); sigmoid outputs (0,1); softmax normalizes multiclass logits. BCE is common for binary or multilabel classification, categorical cross-entropy for mutually exclusive classes and MSE for regression. Many libraries combine logits and loss for numerical stability."
        }
      ],
      "worked": "For L=(w−5)², w=2 and η=.1, gradient=−6 and updated w=2.6. A gradient is the local slope; learning rate controls step size.",
      "takeaway": "Dense layer parameters = (input dimension+1)×output dimension when bias is used. Match output activation and loss: sigmoid/BCE for binary, softmax/cross-entropy for exclusive classes.",
      "comparison": {
        "title": "Activation comparison",
        "headers": [
          "Activation",
          "Behavior",
          "Typical use"
        ],
        "rows": [
          [
            "ReLU",
            "max(0,z)",
            "Hidden layers"
          ],
          [
            "Sigmoid",
            "0 to 1",
            "Binary probability"
          ],
          [
            "Tanh",
            "−1 to 1",
            "Recurrent candidate state"
          ],
          [
            "Softmax",
            "Probabilities sum to 1",
            "Exclusive classes"
          ]
        ]
      }
    },
    {
      "topic": 1,
      "title": "CNN mechanics",
      "paragraphs": [
        "A convolutional layer slides learned filters across local input regions, shares weights across locations and produces feature maps. CNN libraries usually implement cross-correlation rather than kernel-flipped convolution. Locality and weight sharing reduce parameter count versus dense layers; useful for images and 1D sensor/time-series patterns.",
        "For input size N, kernel K, stride S, padding P, dilation D: output size=floor((N+2P−D(K−1)−1)/S)+1. A 2D convolution with C_in input channels, C_out filters and K_h×K_w kernels has C_out×(C_in×K_h×K_w+1) parameters including one bias per filter.",
        "Pooling downsamples spatial dimensions; max pooling preserves strong local activations, average pooling averages. Stacking convolutions increases receptive field. Residual connections ease deep-network optimization; CNNs are translation-equivariant under suitable conditions, not perfectly translation-invariant."
      ],
      "sections": [
        {
          "heading": "Locality and weight sharing",
          "text": "A convolutional layer slides learned filters across local input regions, shares weights across locations and produces feature maps. CNN libraries usually implement cross-correlation rather than kernel-flipped convolution. Locality and weight sharing reduce parameter count versus dense layers; useful for images and 1D sensor/time-series patterns."
        },
        {
          "heading": "Shapes and parameter calculations",
          "text": "For input size N, kernel K, stride S, padding P, dilation D: output size=floor((N+2P−D(K−1)−1)/S)+1. A 2D convolution with C_in input channels, C_out filters and K_h×K_w kernels has C_out×(C_in×K_h×K_w+1) parameters including one bias per filter."
        },
        {
          "heading": "Pooling and receptive fields",
          "text": "Pooling downsamples spatial dimensions; max pooling preserves strong local activations, average pooling averages. Stacking convolutions increases receptive field. Residual connections ease deep-network optimization; CNNs are translation-equivariant under suitable conditions, not perfectly translation-invariant."
        }
      ],
      "worked": "For 32×32×3 input and 16 kernels of 3×3 with stride 1, padding 1: output 32×32×16 and 16×(27+1)=448 parameters. A 1D CNN applies the same idea along time.",
      "takeaway": "For two stride-1 3×3 convolutions, the effective receptive field is 5×5 (assuming no dilation). Spatial downsampling can reduce compute but lose fine detail.",
      "comparison": {
        "title": "CNN components",
        "headers": [
          "Component",
          "Effect",
          "Notes"
        ],
        "rows": [
          [
            "Kernel",
            "Local pattern detector",
            "Weights learned"
          ],
          [
            "Stride",
            "Step size",
            "Larger stride downsamples"
          ],
          [
            "Padding",
            "Extend boundary",
            "Control output shape"
          ],
          [
            "Pooling",
            "Local aggregation",
            "Usually no parameters"
          ],
          [
            "Residual",
            "Identity shortcut",
            "Helps gradient flow"
          ]
        ]
      }
    },
    {
      "topic": 2,
      "title": "RNNs and temporal dependencies",
      "paragraphs": [
        "An RNN processes sequence inputs with recurrent state h_t=f(W_x x_t+W_h h_{t−1}+b). Parameters are shared across time. Backpropagation through time unfolds the recurrence; repeated Jacobian multiplication can cause vanishing or exploding gradients.",
        "LSTM uses input, forget and output gates plus a cell state to regulate information and support longer dependencies. GRU uses update/reset gates and a single hidden state, typically fewer parameters. Bidirectional models use past and future observations, unsuitable for strict streaming without future access.",
        "CNNs capture local temporal features; RNNs integrate ordered context. Temporal CNNs can parallelize training; Transformers use attention and can relate distant positions directly, at a sequence-length cost. A CNN+LSTM can extract local IMU features then model gesture sequences."
      ],
      "sections": [
        {
          "heading": "Recurrent states",
          "text": "An RNN processes sequence inputs with recurrent state h_t=f(W_x x_t+W_h h_{t−1}+b). Parameters are shared across time. Backpropagation through time unfolds the recurrence; repeated Jacobian multiplication can cause vanishing or exploding gradients."
        },
        {
          "heading": "LSTM and GRU gates",
          "text": "LSTM uses input, forget and output gates plus a cell state to regulate information and support longer dependencies. GRU uses update/reset gates and a single hidden state, typically fewer parameters. Bidirectional models use past and future observations, unsuitable for strict streaming without future access."
        },
        {
          "heading": "Temporal model selection",
          "text": "CNNs capture local temporal features; RNNs integrate ordered context. Temporal CNNs can parallelize training; Transformers use attention and can relate distant positions directly, at a sequence-length cost. A CNN+LSTM can extract local IMU features then model gesture sequences."
        }
      ],
      "worked": "RNN example: hₜ=tanh(wₓxₜ+wₕhₜ₋₁+b). For x=1, previous h=0, wₓ=1 and b=0, h≈0.762. This state influences the next step.",
      "takeaway": "LSTM: cₜ=fₜ⊙cₜ₋₁+iₜ⊙gₜ, hₜ=oₜ⊙tanh(cₜ). Gates control retention, writing and output. GRU combines memory and hidden state. Gating helps, but does not guarantee indefinite memory.",
      "comparison": {
        "title": "Sequence architectures",
        "headers": [
          "Model",
          "Temporal mechanism",
          "Consideration"
        ],
        "rows": [
          [
            "1D CNN",
            "Local filters",
            "Parallel, receptive field"
          ],
          [
            "RNN",
            "Recursive hidden state",
            "Sequential, gradient issues"
          ],
          [
            "LSTM",
            "Gated cell state",
            "More parameters"
          ],
          [
            "GRU",
            "Reset/update gates",
            "Compact gated recurrence"
          ],
          [
            "Transformer",
            "Self-attention",
            "Context and compute trade-off"
          ]
        ]
      }
    },
    {
      "topic": 3,
      "title": "Training deep models",
      "paragraphs": [
        "Track train/validation loss, use early stopping, data augmentation, weight decay or dropout as appropriate. Dropout randomly masks activations during training; inference usually disables dropout. Batch normalization uses batch statistics in training and stored statistics at inference in typical implementations; layer norm normalizes within an example.",
        "Transfer learning starts from pretrained weights; freeze or fine-tune layers depending on dataset and domain shift. Learning rates, initialization, batch size and normalization affect stability. Gradient clipping mitigates exploding gradients; residuals, gating and initialization help gradient flow.",
        "Evaluate with realistic splits (subject-independent for wearable sensors, time-based for forecasting), appropriate metrics, error analysis and deployment latency. Compare simple baselines and ablations before claiming benefit from architecture complexity."
      ],
      "sections": [
        {
          "heading": "Regularization and normalization",
          "text": "Track train/validation loss, use early stopping, data augmentation, weight decay or dropout as appropriate. Dropout randomly masks activations during training; inference usually disables dropout. Batch normalization uses batch statistics in training and stored statistics at inference in typical implementations; layer norm normalizes within an example."
        },
        {
          "heading": "Transfer learning and debugging",
          "text": "Transfer learning starts from pretrained weights; freeze or fine-tune layers depending on dataset and domain shift. Learning rates, initialization, batch size and normalization affect stability. Gradient clipping mitigates exploding gradients; residuals, gating and initialization help gradient flow."
        },
        {
          "heading": "Evaluation and deployment",
          "text": "Evaluate with realistic splits (subject-independent for wearable sensors, time-based for forecasting), appropriate metrics, error analysis and deployment latency. Compare simple baselines and ablations before claiming benefit from architecture complexity."
        }
      ],
      "worked": "Debug a model by checking inputs, label distribution, output shape, logits/loss pairing, gradients and learning rate. Try fitting a tiny batch before running large experiments.",
      "takeaway": "For a wearable recognition system, hold out complete subjects; overlapping windows from the same recording must not leak across splits. Run ablations to isolate model contributions.",
      "comparison": {
        "title": "Training tools",
        "headers": [
          "Technique",
          "Purpose",
          "Important detail"
        ],
        "rows": [
          [
            "Dropout",
            "Regularize activations",
            "Usually off at inference"
          ],
          [
            "Weight decay",
            "Control weights",
            "Tune strength"
          ],
          [
            "Batch norm",
            "Normalize batch features",
            "Train/eval behavior differs"
          ],
          [
            "Layer norm",
            "Normalize within sample",
            "No batch dependence"
          ],
          [
            "Early stopping",
            "Limit overfitting",
            "Use validation metric"
          ]
        ]
      }
    }
  ],
  "practice": "practice_dl.py",
  "oral": [
    {
      "id": "dl-o1",
      "topic": 0,
      "question": "What is a perceptron, an MLP and a deep neural network?",
      "answer": "A perceptron maps inputs through a weighted sum and activation; an MLP stacks fully connected layers with nonlinear activations; a DNN has multiple learned layers and may include convolution or recurrence. Nonlinearity enables complex mappings.",
      "rubric": "Weighted sum; layers; activation.",
      "detail": "A neuron computes a weighted sum plus bias; an MLP stacks dense layers and nonlinearities. Deep learning includes CNNs and recurrent models, not just dense networks. A classic binary perceptron uses a threshold and learns linear separation."
    },
    {
      "id": "dl-o2",
      "topic": 0,
      "question": "Explain forward propagation, backpropagation and gradient descent.",
      "answer": "Forward propagation computes activations, predictions and loss. Backpropagation applies the chain rule to calculate gradients of the loss with respect to parameters. An optimizer updates parameters, e.g. w←w−η∇L.",
      "rubric": "Forward, gradient, update.",
      "detail": "For L=(ŷ−y)², backpropagation computes ∂L/∂w through each layer using local derivatives. Gradient descent then moves weights opposite the gradient. Backpropagation computes the gradient; it is not itself the optimizer."
    },
    {
      "id": "dl-o3",
      "topic": 0,
      "question": "Compare ReLU, sigmoid, tanh and softmax.",
      "answer": "ReLU is simple and helps gradient flow for positive inputs; sigmoid maps to (0,1) and can saturate; tanh maps to (−1,1); softmax maps logits to a probability distribution over mutually exclusive classes. Use appropriate activation and loss.",
      "rubric": "Ranges, saturation, application.",
      "detail": "ReLU has derivative 1 for positive inputs and 0 for negative inputs, helping avoid saturation on the positive side. Sigmoid/tanh can saturate; softmax couples logits and is suitable for exclusive classes. Multilabel classification instead uses independent sigmoid outputs."
    },
    {
      "id": "dl-o4",
      "topic": 0,
      "question": "Compare SGD, momentum and Adam.",
      "answer": "Minibatch SGD updates with noisy gradient estimates; momentum accumulates a velocity to smooth updates; Adam uses moving estimates of first and second moments to adapt per-parameter steps. Adam often converges quickly, but tune learning rate and validate generalization.",
      "rubric": "Gradient, velocity, moments.",
      "detail": "Momentum smooths noisy gradients by accumulating a running velocity. Adam estimates first and second moments and adapts steps per parameter. Learning-rate scheduling and weight decay can matter as much as optimizer choice; compare on validation data."
    },
    {
      "id": "dl-o5",
      "topic": 0,
      "question": "Math: One weight w=2, loss L=(w−5)², learning rate 0.1. Compute one gradient-descent step.",
      "answer": "dL/dw=2(w−5)=−6 at w=2. New w=2−0.1(−6)=2.6. The loss falls from 9 to 5.76.",
      "rubric": "Derivative, sign, update.",
      "detail": "The negative slope means the minimum is to the right of the current weight, so subtracting a negative gradient increases w. If the learning rate is too large, the update can overshoot. Repeated steps converge for an appropriate learning rate in this simple quadratic."
    },
    {
      "id": "dl-o6",
      "topic": 1,
      "question": "What is a CNN and why use convolution instead of a fully connected layer?",
      "answer": "CNNs exploit local structure with receptive fields and shared filter weights, extracting feature maps efficiently. Dense layers connect each input to every output; they do not directly exploit spatial locality and often require more parameters. CNNs are useful for images and 1D signals.",
      "rubric": "Locality, shared weights, examples.",
      "detail": "A dense mapping from a 32×32×3 input to many spatial outputs could require millions of connections; a CNN shares a small kernel across locations. A 3×3 filter with three input channels has 27 weights plus bias. The benefit assumes meaningful local structure."
    },
    {
      "id": "dl-o7",
      "topic": 1,
      "question": "Explain filters, stride, padding, dilation and receptive field.",
      "answer": "A filter learns a local pattern; stride controls how far it moves; padding extends input boundaries; dilation spaces kernel taps; receptive field is the input region affecting a feature. These control output size and context.",
      "rubric": "Definitions; effect on size and context.",
      "detail": "The output-size formula is floor((N+2P−D(K−1)−1)/S)+1. Larger stride lowers resolution; dilation enlarges receptive field without increasing kernel taps. Padding controls boundary coverage and output size."
    },
    {
      "id": "dl-o8",
      "topic": 1,
      "question": "Math: Input 32×32×3, 16 filters of 3×3, stride 1, padding 1. Find output shape and parameter count.",
      "answer": "Output 32×32×16; spatial size=(32+2−3)/1+1=32. Parameters=16×(3×3×3+1)=448 with one bias per filter.",
      "rubric": "Shape, channel count, shared weights.",
      "detail": "Each filter spans all three channels, so it has 27 weights plus one bias. Sixteen filters give 448 parameters. These weights are reused across spatial positions; multiplying by the number of output pixels would incorrectly count repeated uses as parameters."
    },
    {
      "id": "dl-o9",
      "topic": 1,
      "question": "Compare max pooling, average pooling and strided convolution.",
      "answer": "Max pooling keeps local maxima; average pooling aggregates local means. Both usually have no learned parameters. Strided convolution learns filters while downsampling. Downsampling reduces compute but may lose fine details.",
      "rubric": "Learning, downsampling, information trade-off.",
      "detail": "Max pooling highlights strong activations but can discard weaker patterns; average pooling retains a summary. A strided convolution learns what to retain during downsampling. Global average pooling can reduce the need for a large dense classifier head."
    },
    {
      "id": "dl-o10",
      "topic": 1,
      "question": "What is a residual connection? Why does ResNet use it?",
      "answer": "A residual block typically computes y=x+F(x), with projection if shapes differ. The shortcut facilitates gradient flow and learning residual functions, making deeper networks easier to optimize.",
      "rubric": "Identity path, gradient flow, dimensions.",
      "detail": "The shortcut gives a direct derivative path through the identity, while F learns a residual correction. If channels or spatial dimensions change, a projection can match shapes. Residuals facilitate optimization rather than guaranteeing immunity to all gradient problems."
    },
    {
      "id": "dl-o11",
      "topic": 2,
      "question": "How does an RNN work and why is it useful?",
      "answer": "An RNN updates a hidden state using current input and previous state with shared weights across time. This provides ordered context for sequences such as speech, text or sensor data. Long dependencies can be difficult due to recurrent gradient dynamics.",
      "rubric": "Hidden state, sharing, sequence.",
      "detail": "An RNN computes hₜ=f(Wₓxₜ+Wₕhₜ₋₁+b). Hidden state captures some past context, and the same matrices apply at every timestep. The sequential dependency limits parallelization and long-horizon learning."
    },
    {
      "id": "dl-o12",
      "topic": 2,
      "question": "What causes vanishing and exploding gradients in RNNs?",
      "answer": "Backpropagation through time multiplies many Jacobians. Repeated factors with norms less or greater than one can shrink or amplify gradients. LSTM/GRU and suitable initialization help; gradient clipping addresses exploding gradients.",
      "rubric": "Chain rule, long sequences, mitigation.",
      "detail": "Repeated multiplication by recurrent Jacobians can shrink gradients toward zero or amplify them. Gradient clipping directly caps exploding norms; gates, initialization and residual-like paths can improve long-range gradient flow. Diagnose with gradient statistics."
    },
    {
      "id": "dl-o13",
      "topic": 2,
      "question": "Compare vanilla RNN, LSTM and GRU.",
      "answer": "Vanilla RNN has a simple recurrent state. LSTM uses gates and a separate cell state to manage memory. GRU uses update/reset gates with a combined state, often fewer parameters. Compare performance, latency and data needs rather than assuming one wins.",
      "rubric": "Gates, memory, complexity.",
      "detail": "LSTM has input, forget and output gates plus cell state; GRU has update and reset gates and no separate cell state. Both help regulate information flow. GRU often has fewer parameters for comparable hidden dimensions, but task performance must be measured."
    },
    {
      "id": "dl-o14",
      "topic": 2,
      "question": "Compare CNN, RNN/LSTM and Transformer for time-series data.",
      "answer": "CNNs efficiently extract local temporal patterns; recurrent networks maintain ordered hidden state; Transformers use attention for direct long-range interactions and parallel training. Choose based on signal locality, horizon, data, compute and streaming constraints.",
      "rubric": "Local versus recurrent versus attention.",
      "detail": "For IMU streams, a 1D CNN may excel at short movement patterns, an LSTM may capture event ordering, and attention may connect distant events. For strict real-time use, ensure the model is causal and account for buffering, compute and latency."
    },
    {
      "id": "dl-o15",
      "topic": 2,
      "question": "Why combine CNN and LSTM for wearable activity recognition?",
      "answer": "A CNN can learn short local motion patterns from multichannel IMU windows, and an LSTM can integrate features across ordered windows or timesteps to model activity phases. Validate against CNN-only and recurrent-only baselines; prevent subject leakage.",
      "rubric": "Local feature extraction; temporal model; evaluation.",
      "detail": "For instance, convolution extracts motion features from accelerometer and gyroscope channels; recurrent layers combine them into a sequence representation. Preserve temporal ordering, choose appropriate window lengths, and compare ablations using participant-independent splits."
    },
    {
      "id": "dl-o16",
      "topic": 3,
      "question": "Compare dropout, weight decay, early stopping and data augmentation.",
      "answer": "Dropout masks activations during training, weight decay discourages large weights, early stopping halts before validation degradation, and augmentation creates plausible input variations. All can improve generalization but need task-specific validation.",
      "rubric": "Mechanisms, train vs inference.",
      "detail": "Dropout injects training-time stochasticity; weight decay modifies updates or objective depending on implementation; augmentation changes training inputs while preserving label meaning; early stopping selects an epoch by validation. Combining too much regularization can underfit."
    },
    {
      "id": "dl-o17",
      "topic": 3,
      "question": "Compare batch normalization and layer normalization.",
      "answer": "Batch norm typically normalizes features using batch statistics and running statistics at inference. Layer norm normalizes across selected features within each example, independent of other batch samples. Layer norm is common in Transformers; batch norm often in CNNs.",
      "rubric": "Normalization axes, train/inference.",
      "detail": "Batch norm commonly aggregates across batch/spatial axes per channel and uses running estimates at inference. Layer norm aggregates across a sample's feature dimensions and does not require batch statistics. Small batch sizes can make batch statistics noisy."
    },
    {
      "id": "dl-o18",
      "topic": 3,
      "question": "How do transfer learning and fine-tuning differ?",
      "answer": "Transfer learning reuses knowledge from a pretrained model; fine-tuning is one form where some or all weights are adapted to the new task. Frozen feature extraction trains only a new head. Use smaller learning rates for pretrained layers as appropriate.",
      "rubric": "Reuse, freeze, update.",
      "detail": "If a pretrained CNN already extracts useful sensor or image patterns, freeze the backbone and fit a new head as a baseline. Fine-tune deeper layers when domain mismatch or sufficient data warrants it. Use careful learning rates to avoid destroying useful representations."
    },
    {
      "id": "dl-o19",
      "topic": 3,
      "question": "Why use cross-entropy rather than MSE for classification?",
      "answer": "Cross-entropy corresponds to negative log-likelihood for categorical or Bernoulli outcomes and directly penalizes low probability assigned to the true class. MSE can be used on probabilities but has different gradients. Use logits-aware stable losses when possible.",
      "rubric": "Likelihood, probabilities, stability.",
      "detail": "Binary cross-entropy is −[y log p+(1−y)log(1−p)]. For y=1 and p=.1, loss≈2.303, strongly penalizing low true-class probability. Use stable logits-based loss APIs rather than taking logs of rounded probabilities."
    },
    {
      "id": "dl-o20",
      "topic": 3,
      "question": "How would you debug a deep network whose loss does not decrease?",
      "answer": "Check labels, data scaling, tensor shapes, output/loss pairing, learning rate, gradients and train/eval mode. Try overfitting a tiny batch as a sanity check, compare a simple baseline, inspect NaNs and validate data pipeline.",
      "rubric": "Systematic diagnosis; tiny-batch test.",
      "detail": "Try a tiny batch and verify it can be overfit; if not, inspect target encoding, model output dimensions, loss reduction, gradient norms and optimizer updates. If training works but validation does not, investigate overfitting or split/distribution issues."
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
