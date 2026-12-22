window.ML = {
  "title": "Machine Learning — Core models & practical workflow",
  "short": "Machine Learning",
  "topics": [
    "1. Learning fundamentals & workflow",
    "2. Regression, classification & distance models",
    "3. Trees, bagging & boosting",
    "4. Evaluation, validation & feature engineering",
    "5. Unsupervised learning & practical ML"
  ],
  "primer": [
    {
      "topic": 0,
      "title": "Learning from data",
      "paragraphs": [
        "Supervised learning estimates a mapping from features X to targets y; regression predicts a continuous value, classification a label or probability. Unsupervised learning finds structure without target labels. Semi-supervised uses labeled and unlabeled data; self-supervised creates targets from data itself.",
        "A typical workflow is problem definition → split data → fit preprocessing on training data → fit model → tune using validation → evaluate once on held-out test data. Generalization matters more than training accuracy.",
        "Bias is systematic error from restrictive assumptions; variance is sensitivity to the training sample. Underfitting has high bias; overfitting typically has high variance. Regularization, more data and model complexity affect this trade-off."
      ],
      "sections": [
        {
          "heading": "Learning paradigms",
          "text": "Supervised learning estimates a mapping from features X to targets y; regression predicts a continuous value, classification a label or probability. Unsupervised learning finds structure without target labels. Semi-supervised uses labeled and unlabeled data; self-supervised creates targets from data itself."
        },
        {
          "heading": "End-to-end ML workflow",
          "text": "A typical workflow is problem definition → split data → fit preprocessing on training data → fit model → tune using validation → evaluate once on held-out test data. Generalization matters more than training accuracy."
        },
        {
          "heading": "Generalization and bias–variance",
          "text": "Bias is systematic error from restrictive assumptions; variance is sensitivity to the training sample. Underfitting has high bias; overfitting typically has high variance. Regularization, more data and model complexity affect this trade-off."
        }
      ],
      "worked": "Example: predicting next-hour network congestion is supervised regression if the target is throughput, classification if it is a congestion flag; clustering cells with similar KPI profiles is unsupervised.",
      "takeaway": "Split before fitting preprocessing. Diagnose training and validation error together; a large gap is a warning, not a proof of overfitting in every situation.",
      "comparison": {
        "title": "Learning paradigms",
        "headers": [
          "Paradigm",
          "Learning signal",
          "Example"
        ],
        "rows": [
          [
            "Supervised",
            "Labeled target",
            "Outage classification"
          ],
          [
            "Unsupervised",
            "Unlabeled features",
            "KPI clustering"
          ],
          [
            "Self-supervised",
            "Targets derived from data",
            "Masked signal prediction"
          ],
          [
            "Semi-supervised",
            "Labels + unlabeled data",
            "Limited labeled incidents"
          ]
        ]
      }
    },
    {
      "topic": 1,
      "title": "Linear and nonlinear baselines",
      "paragraphs": [
        "Linear regression predicts ŷ = wᵀx + b and commonly minimizes MSE = mean((y−ŷ)²). Logistic regression computes p = σ(wᵀx+b), where σ(z)=1/(1+exp(−z)), and minimizes binary cross-entropy. Logistic regression is a classifier despite its name.",
        "KNN predicts using nearby observations; scale features because distances depend on units. SVM maximizes a margin; kernels allow nonlinear boundaries. Naive Bayes uses Bayes' rule with conditional feature-independence assumptions. These models differ in assumptions, speed and interpretability.",
        "L1 adds λ∑|w| and may yield sparse weights; L2 adds λ∑w² and shrinks weights. Standardization is important for distance-based and regularized linear models; ordinary tree splits usually do not require it."
      ],
      "sections": [
        {
          "heading": "Regression and classification",
          "text": "Linear regression predicts ŷ = wᵀx + b and commonly minimizes MSE = mean((y−ŷ)²). Logistic regression computes p = σ(wᵀx+b), where σ(z)=1/(1+exp(−z)), and minimizes binary cross-entropy. Logistic regression is a classifier despite its name."
        },
        {
          "heading": "Distance, margin and probability models",
          "text": "KNN predicts using nearby observations; scale features because distances depend on units. SVM maximizes a margin; kernels allow nonlinear boundaries. Naive Bayes uses Bayes' rule with conditional feature-independence assumptions. These models differ in assumptions, speed and interpretability."
        },
        {
          "heading": "Regularization and scaling",
          "text": "L1 adds λ∑|w| and may yield sparse weights; L2 adds λ∑w² and shrinks weights. Standardization is important for distance-based and regularized linear models; ordinary tree splits usually do not require it."
        }
      ],
      "worked": "For a logistic score z=1, p=1/(1+e⁻¹)≈0.731; a 0.5 threshold predicts positive. The threshold is a deployment choice, not a learned coefficient by default.",
      "takeaway": "Standardize using z=(x−μ_train)/σ_train. Linear regression can predict outside the target range; logistic regression probabilities are bounded. L1 and L2 penalties change the optimization objective.",
      "comparison": {
        "title": "Model selection",
        "headers": [
          "Model",
          "Mechanism",
          "When useful"
        ],
        "rows": [
          [
            "Linear regression",
            "Least-squares linear fit",
            "Continuous, interpretable baseline"
          ],
          [
            "Logistic regression",
            "Linear log-odds",
            "Probability classification"
          ],
          [
            "KNN",
            "Neighbor distance",
            "Small, scaled datasets"
          ],
          [
            "SVM",
            "Maximum margin",
            "Moderate high-dimensional data"
          ],
          [
            "Naive Bayes",
            "Conditional likelihood",
            "Sparse text baseline"
          ]
        ]
      }
    },
    {
      "topic": 2,
      "title": "Decision trees and ensembles",
      "paragraphs": [
        "A decision tree greedily partitions the feature space using splits that reduce impurity or prediction error. Gini = 1−∑pᵢ²; entropy = −∑pᵢ log₂ pᵢ. Deep trees often overfit; depth, minimum leaf size and pruning control complexity.",
        "Random Forest: train many trees on bootstrap samples with random feature subsets at splits; average regression predictions or aggregate class probabilities/votes. Bagging primarily reduces variance and can train trees independently.",
        "Gradient boosting: add weak trees sequentially to improve a loss, often fitting negative gradients. XGBoost uses gradient and Hessian information for common objectives, regularized tree complexity, shrinkage and efficient split finding; LightGBM uses histogram-based split search and typically leaf-wise growth; CatBoost handles categorical features with ordered techniques. Boosting can reduce bias but may overfit; tune depth, learning rate and number of trees."
      ],
      "sections": [
        {
          "heading": "Decision trees and split criteria",
          "text": "A decision tree greedily partitions the feature space using splits that reduce impurity or prediction error. Gini = 1−∑pᵢ²; entropy = −∑pᵢ log₂ pᵢ. Deep trees often overfit; depth, minimum leaf size and pruning control complexity."
        },
        {
          "heading": "Bagging and Random Forest",
          "text": "Random Forest: train many trees on bootstrap samples with random feature subsets at splits; average regression predictions or aggregate class probabilities/votes. Bagging primarily reduces variance and can train trees independently."
        },
        {
          "heading": "Gradient boosting and variants",
          "text": "Gradient boosting: add weak trees sequentially to improve a loss, often fitting negative gradients. XGBoost uses gradient and Hessian information for common objectives, regularized tree complexity, shrinkage and efficient split finding; LightGBM uses histogram-based split search and typically leaf-wise growth; CatBoost handles categorical features with ordered techniques. Boosting can reduce bias but may overfit; tune depth, learning rate and number of trees."
        }
      ],
      "worked": "Worked Gini split: parent has 5 positive and 5 negative samples (Gini 0.5). A split produces two equal-size children with 4/1 and 1/4 class counts, each Gini 0.32. Gain = 0.5−0.32 = 0.18. Choose the best gain among valid candidate splits.",
      "takeaway": "A forest decorrelates trees with row and feature sampling; boosting builds each tree to improve the ensemble objective. Compare using the same splits and metric, with early stopping for boosting.",
      "comparison": {
        "title": "Tree-model comparison",
        "headers": [
          "Model",
          "Training mechanism",
          "Strength / trade-off"
        ],
        "rows": [
          [
            "Decision tree",
            "Greedy recursive splits",
            "Interpretable; unstable if deep"
          ],
          [
            "Random Forest",
            "Independent randomized trees",
            "Robust baseline; larger ensemble"
          ],
          [
            "XGBoost",
            "Regularized sequential boosting",
            "Strong tabular fit; tuning"
          ],
          [
            "LightGBM",
            "Histogram/leaf-wise boosting",
            "Efficient; control leaf complexity"
          ],
          [
            "CatBoost",
            "Ordered categorical techniques",
            "Categorical features; compute trade-offs"
          ]
        ]
      }
    },
    {
      "topic": 3,
      "title": "Evaluate the right thing",
      "paragraphs": [
        "Confusion matrix: TP, TN, FP, FN. Precision=TP/(TP+FP), recall=TP/(TP+FN), F1=2PR/(P+R), specificity=TN/(TN+FP). ROC-AUC measures ranking across thresholds; PR-AUC is often more informative for rare positives. Calibration assesses whether predicted probabilities match observed frequencies.",
        "Regression: MAE penalizes absolute deviations; RMSE emphasizes large errors; R²=1−SSE/SST compares to predicting the target mean. Choose metric based on business cost, not popularity.",
        "Stratified CV preserves class proportions where appropriate. Group or time-based splits prevent leakage across related examples or future time. Fit scaling, imputation, encoding, feature selection and resampling inside the training folds. Use a held-out test set after tuning. Class weights or training-only resampling help imbalance; thresholds should be chosen on validation data."
      ],
      "sections": [
        {
          "heading": "Classification metrics",
          "text": "Confusion matrix: TP, TN, FP, FN. Precision=TP/(TP+FP), recall=TP/(TP+FN), F1=2PR/(P+R), specificity=TN/(TN+FP). ROC-AUC measures ranking across thresholds; PR-AUC is often more informative for rare positives. Calibration assesses whether predicted probabilities match observed frequencies."
        },
        {
          "heading": "Regression metrics",
          "text": "Regression: MAE penalizes absolute deviations; RMSE emphasizes large errors; R²=1−SSE/SST compares to predicting the target mean. Choose metric based on business cost, not popularity."
        },
        {
          "heading": "Validation and imbalance",
          "text": "Stratified CV preserves class proportions where appropriate. Group or time-based splits prevent leakage across related examples or future time. Fit scaling, imputation, encoding, feature selection and resampling inside the training folds. Use a held-out test set after tuning. Class weights or training-only resampling help imbalance; thresholds should be chosen on validation data."
        }
      ],
      "worked": "With TP=30, FP=10, FN=20, TN=940: precision=.75, recall=.60, F1≈.667 and accuracy=.97. A high accuracy conceals that 40% of positives are missed.",
      "takeaway": "A useful validation flow is training-fold preprocessing → model fit → validation predictions → choose hyperparameters/threshold → refit → final holdout. For time series, respect chronology.",
      "comparison": {
        "title": "Metrics at a glance",
        "headers": [
          "Metric",
          "Formula / meaning",
          "Use"
        ],
        "rows": [
          [
            "Precision",
            "TP/(TP+FP)",
            "False alarms costly"
          ],
          [
            "Recall",
            "TP/(TP+FN)",
            "Missed positives costly"
          ],
          [
            "F1",
            "2PR/(P+R)",
            "Precision–recall balance"
          ],
          [
            "MAE",
            "mean(|y−ŷ|)",
            "Typical absolute error"
          ],
          [
            "RMSE",
            "√mean((y−ŷ)²)",
            "Large errors matter"
          ],
          [
            "R²",
            "1−SSE/SST",
            "Relative to mean baseline"
          ]
        ]
      }
    },
    {
      "topic": 4,
      "title": "Unsupervised and production practice",
      "paragraphs": [
        "K-means minimizes within-cluster squared distances; choose K and scale data. DBSCAN finds density-connected clusters and labels some points as noise; it struggles with varying densities. PCA finds orthogonal directions of maximum variance; standardize if units differ. PCA is linear dimensionality reduction, not feature selection.",
        "For tabular business data, start with a simple baseline and compare to tree ensembles. Feature importance is not causality; permutation importance can be distorted by correlated features; SHAP attributes model predictions under its assumptions.",
        "In production, monitor feature distributions, performance, calibration, latency and drift. Data drift changes input distribution; concept drift changes the input-target relationship. Use reliable labels and retraining criteria. For network outage prediction, split by time or cell groups rather than leaking correlated samples."
      ],
      "sections": [
        {
          "heading": "Clustering and dimensionality reduction",
          "text": "K-means minimizes within-cluster squared distances; choose K and scale data. DBSCAN finds density-connected clusters and labels some points as noise; it struggles with varying densities. PCA finds orthogonal directions of maximum variance; standardize if units differ. PCA is linear dimensionality reduction, not feature selection."
        },
        {
          "heading": "Model interpretation and baselines",
          "text": "For tabular business data, start with a simple baseline and compare to tree ensembles. Feature importance is not causality; permutation importance can be distorted by correlated features; SHAP attributes model predictions under its assumptions."
        },
        {
          "heading": "Monitoring and deployment",
          "text": "In production, monitor feature distributions, performance, calibration, latency and drift. Data drift changes input distribution; concept drift changes the input-target relationship. Use reliable labels and retraining criteria. For network outage prediction, split by time or cell groups rather than leaking correlated samples."
        }
      ],
      "worked": "For K-means, assign each point to the nearest centroid and recompute centroids until convergence. For PCA, fit eigenvectors of the centered covariance matrix (or use SVD), then project; high variance need not imply predictive usefulness.",
      "takeaway": "In network operations, monitor input KPI distributions and labeled fault outcomes separately. A change in traffic volume may shift inputs without changing the conditional fault relationship.",
      "comparison": {
        "title": "Method comparison",
        "headers": [
          "Method",
          "Core idea",
          "Main limitation"
        ],
        "rows": [
          [
            "K-means",
            "Centroid assignment",
            "Choose K; compact clusters"
          ],
          [
            "DBSCAN",
            "Density connectivity",
            "Density parameter sensitivity"
          ],
          [
            "Hierarchical",
            "Nested cluster merges",
            "Scaling cost"
          ],
          [
            "PCA",
            "Linear variance projection",
            "Interpretability; nonlinear structure"
          ]
        ]
      }
    }
  ],
  "practice": "practice_ml.py",
  "oral": [
    {
      "id": "ml-o1",
      "topic": 0,
      "question": "Compare supervised, unsupervised, semi-supervised and self-supervised learning.",
      "answer": "Supervised uses labeled targets; unsupervised discovers structure without target labels. Semi-supervised combines labeled and unlabeled data, while self-supervised constructs targets from the data (e.g., masked tokens). Regression and classification are supervised tasks; clustering is unsupervised.",
      "rubric": "Targets, examples, distinctions.",
      "detail": "An example distinction: supervised fault detection uses labeled outages; unsupervised learning groups cells by behavior; self-supervised learning could predict masked KPI readings; semi-supervised learning combines a few labeled incidents with many unlabeled examples. The choice depends on available labels and intended output."
    },
    {
      "id": "ml-o2",
      "topic": 0,
      "question": "Explain bias versus variance, underfitting and overfitting.",
      "answer": "Bias is systematic error due to model assumptions; variance measures sensitivity to training data. Underfit models perform poorly on training and validation; overfit models fit training much better than validation. Use suitable complexity, regularization, representative data and validation.",
      "rubric": "Training/validation gap; trade-off.",
      "detail": "For squared error, expected error can be decomposed into bias², variance and irreducible noise under standard assumptions. A shallow tree may miss a nonlinear pattern; a very deep tree may fit sample noise. Use learning curves and validation, not training performance alone."
    },
    {
      "id": "ml-o3",
      "topic": 0,
      "question": "How do you prevent data leakage?",
      "answer": "Separate train/validation/test before learning preprocessing; fit transformations and resampling only on training folds. Exclude features unavailable at prediction time, such as future outcomes. Use group or time splits where observations are dependent.",
      "rubric": "Leakage examples; pipeline; time/group splits.",
      "detail": "A common leak is computing a feature using measurements taken after the prediction timestamp. Even scaling or oversampling before a split can leak validation information. Use a pipeline fitted inside each fold and isolate related observations through time- or group-aware splits."
    },
    {
      "id": "ml-o4",
      "topic": 0,
      "question": "What is the difference between model parameters and hyperparameters?",
      "answer": "Parameters are learned from data, e.g. linear weights. Hyperparameters configure learning, e.g. tree depth, learning rate or regularization strength. Tune hyperparameters with validation or cross-validation, not on the held-out test set.",
      "rubric": "Learned vs configured; validation.",
      "detail": "A logistic coefficient is a parameter; regularization strength C and a tree's maximum depth are hyperparameters. Grid/random search or Bayesian optimization can select hyperparameters using validation. Refit with the chosen configuration, then evaluate on untouched data."
    },
    {
      "id": "ml-o5",
      "topic": 1,
      "question": "Compare linear regression and logistic regression.",
      "answer": "Linear regression predicts a continuous value with a linear function and often minimizes squared error. Logistic regression models class probability using a sigmoid of a linear logit and minimizes log loss. The probability is converted to a label with a threshold.",
      "rubric": "Output, loss, sigmoid, threshold.",
      "detail": "Linear regression often assumes a linear conditional mean and uses squared error; logistic regression models linear log-odds, log(p/(1−p))=wᵀx+b. The sigmoid produces a probability, which can be converted to a class using a threshold. Both can use transformed features."
    },
    {
      "id": "ml-o6",
      "topic": 1,
      "question": "What are L1 and L2 regularization?",
      "answer": "L1 adds an absolute-weight penalty and can produce exact zero coefficients. L2 adds a squared-weight penalty and generally shrinks weights. Both discourage excessive complexity; tune regularization strength using validation. Features should often be scaled.",
      "rubric": "Sparse vs shrinkage; regularization.",
      "detail": "The objectives are L+λ∑|w| for L1 and L+λ∑w² for L2. L1 is useful when sparsity or feature reduction matters; L2 is helpful when correlated predictors should remain but large coefficients are undesirable. Neither automatically removes all overfitting."
    },
    {
      "id": "ml-o7",
      "topic": 1,
      "question": "Compare KNN, SVM and Naive Bayes.",
      "answer": "KNN uses local examples, needs appropriate distance scaling and can be slow at inference. SVM learns a maximum-margin boundary and can use kernels; it may be costly at scale. Naive Bayes is a fast probabilistic classifier assuming conditional independence; it works well on some sparse text problems.",
      "rubric": "Learning mechanisms; scaling; trade-offs.",
      "detail": "KNN stores training examples and does distance calculations at prediction; SVM optimizes a separating margin, with kernel choices influencing boundaries; Naive Bayes combines likelihoods and priors. Compare scaling, inference latency, data size, and probability calibration for your application."
    },
    {
      "id": "ml-o8",
      "topic": 1,
      "question": "Why do we standardize features? Which models need it?",
      "answer": "Standardization subtracts training mean and divides by training standard deviation. It prevents large-unit features from dominating distances or penalties, helping KNN, SVM and many gradient-based models. Trees use feature order for splits and generally do not require scaling.",
      "rubric": "Fit on training; distance/optimization; tree contrast.",
      "detail": "For example, distance between a feature measured in bytes and another measured in seconds may be dominated by the byte scale. Standardization gives comparable scale but does not make features Gaussian. Fit mean and standard deviation on training data only."
    },
    {
      "id": "ml-o9",
      "topic": 2,
      "question": "How does a decision tree choose a split?",
      "answer": "For candidate features and thresholds it compares parent impurity with the sample-weighted child impurities, selecting the largest reduction. Gini/entropy are common for classification, squared error for regression. Stop or prune to avoid excessively deep trees.",
      "rubric": "Weighted impurity reduction; stopping.",
      "detail": "A candidate split's gain is I(parent)−(nL/n)I(left)−(nR/n)I(right). For a balanced binary parent, Gini=.5. If both children are pure, gain=.5. The greedy search does not guarantee the globally optimal tree."
    },
    {
      "id": "ml-o10",
      "topic": 2,
      "question": "Compare Random Forest and a single decision tree.",
      "answer": "A single tree is interpretable but unstable. Random Forest builds diverse trees with bootstrap samples and random features, aggregates predictions and reduces variance. It is typically more robust but less directly interpretable and uses more memory.",
      "rubric": "Bootstrap, feature randomness, variance.",
      "detail": "With bootstrap samples and random feature subsets, trees make partially different errors, so averaging can reduce variance. A forest may cost more memory and inference time than a single tree, and its feature importances require care when features are correlated."
    },
    {
      "id": "ml-o11",
      "topic": 2,
      "question": "Compare bagging and boosting.",
      "answer": "Bagging fits diverse learners independently and aggregates them, mainly reducing variance. Boosting adds learners sequentially to improve an objective, often reducing bias. Random Forest is a bagging-style ensemble; gradient boosting and XGBoost are boosting methods.",
      "rubric": "Independent vs sequential; bias/variance.",
      "detail": "Bagging is typically parallel and averages base learners; boosting is sequential and emphasizes improving the current loss. A noisy target may favor a robust bagged baseline; boosting can capture complex residual structure but needs regularization. Evaluate both empirically."
    },
    {
      "id": "ml-o12",
      "topic": 2,
      "question": "Compare Random Forest and XGBoost. When would you choose each?",
      "answer": "Random Forest averages independent randomized trees and is a robust low-tuning baseline. XGBoost sequentially adds regularized trees to optimize a differentiable objective, using first and typically second derivatives. It often excels on tabular data but requires careful learning rate, depth, early stopping and validation. Compare both on representative data; neither always wins.",
      "rubric": "Mechanism, tuning, performance trade-offs.",
      "detail": "For XGBoost, an additive prediction Fₜ(x)=Fₜ₋₁(x)+ηfₜ(x) uses a new tree fₜ to improve the objective. Random Forest trees are not trained to correct previous trees. I would start with a forest and compare tuned boosting using identical validation, latency and interpretability requirements."
    },
    {
      "id": "ml-o13",
      "topic": 2,
      "question": "How do XGBoost, LightGBM and CatBoost differ?",
      "answer": "All are gradient-boosted tree libraries. XGBoost emphasizes regularized objectives and efficient split search. LightGBM typically grows leaf-wise using histograms, which can be fast but overfit small data. CatBoost uses ordered methods for categorical features and reducing prediction shift. Choose using data size, categories, resource constraints and validation.",
      "rubric": "Shared boosting; practical differences; no universal winner.",
      "detail": "LightGBM's leaf-wise growth can produce deep branches unless constrained. CatBoost's ordered categorical processing helps avoid target leakage during encoding. XGBoost is a strong general-purpose option. These are implementation/design differences, not proof that one is universally best."
    },
    {
      "id": "ml-o14",
      "topic": 2,
      "question": "How do you tune a gradient-boosted tree model?",
      "answer": "Tune learning rate jointly with number of trees, depth/leaves, minimum child size, row and feature subsampling and regularization. Use early stopping on validation data, avoid test leakage and select the metric appropriate for imbalance or costs.",
      "rubric": "Learning rate, capacity, regularization, early stopping.",
      "detail": "A lower learning rate usually needs more trees; deeper trees model interactions but raise overfitting risk. Early stopping should monitor a validation set, not the test set. Start with a reasonable baseline and tune a small set of impactful hyperparameters."
    },
    {
      "id": "ml-o15",
      "topic": 3,
      "question": "Explain precision, recall, specificity and F1. When does accuracy mislead?",
      "answer": "Precision measures fraction of predicted positives that are correct, recall fraction of actual positives detected, specificity fraction of actual negatives correctly rejected. F1 is the harmonic mean of precision and recall. Accuracy can be high when a rare positive class is ignored.",
      "rubric": "Confusion matrix; imbalance; trade-off.",
      "detail": "For outage detection, precision answers how many alarms were real, recall how many real outages were caught, and specificity how many non-outages were correctly ignored. F1 balances precision and recall; if the positive rate is tiny, even always predicting negative yields high accuracy."
    },
    {
      "id": "ml-o16",
      "topic": 3,
      "question": "Math: TP=30, FP=10, FN=20, TN=940. Compute precision, recall, F1 and accuracy.",
      "answer": "Precision=30/40=0.75; recall=30/50=0.60; F1=2×30/(60+10+20)=0.667; accuracy=(30+940)/1000=0.97. High accuracy hides missed positives.",
      "rubric": "Compute from counts; interpret.",
      "detail": "There are 1,000 total samples and 50 actual positives. The detector misses 20/50=40% of positives even though only 3% of all predictions are wrong. This is why a business-relevant recall or PR metric is necessary for rare faults."
    },
    {
      "id": "ml-o17",
      "topic": 3,
      "question": "Compare ROC-AUC and PR-AUC.",
      "answer": "ROC-AUC measures ranking across false-positive and true-positive rates. PR-AUC summarizes precision-recall trade-offs and is often more informative when positives are rare; its baseline depends on prevalence. Neither selects the decision threshold or guarantees calibration.",
      "rubric": "Ranking; rare positives; threshold.",
      "detail": "ROC curves plot TPR against FPR, while PR curves plot precision against recall. ROC-AUC can be interpreted as the probability a random positive ranks above a random negative, with tie handling. PR-AUC depends on prevalence; compare models on the same evaluation distribution."
    },
    {
      "id": "ml-o18",
      "topic": 3,
      "question": "How would you handle imbalanced data?",
      "answer": "Choose suitable metrics (recall, precision, PR-AUC, balanced accuracy), use stratified or group/time-aware splits, try class-weighted loss or training-only resampling, and tune thresholds on validation data. Assess per-class outcomes and error costs.",
      "rubric": "Metrics; weights; resample within folds; thresholds.",
      "detail": "Resampling changes the training distribution; if using SMOTE or undersampling, apply it only inside training folds. Class weighting changes the loss. Tune the threshold to operational costs and consider probability calibration after training; never rebalance the final test set just to improve metrics."
    },
    {
      "id": "ml-o19",
      "topic": 3,
      "question": "Compare MAE, MSE, RMSE and R².",
      "answer": "MAE is the mean absolute error; MSE averages squared errors and emphasizes large errors; RMSE takes the square root, returning original units. R² compares squared error against a mean baseline and can be negative on test data.",
      "rubric": "Definitions, units, outlier sensitivity.",
      "detail": "MAE and RMSE share target units; MSE has squared units. For errors [1,3], MAE=2 and RMSE=√5≈2.236. R² may be negative when predictions are worse than the evaluation-set mean baseline. Select metrics according to error costs."
    },
    {
      "id": "ml-o20",
      "topic": 3,
      "question": "What is cross-validation? How is it different from a test split?",
      "answer": "K-fold CV rotates validation folds to estimate generalization and tune choices; fit all learned preprocessing per fold. Keep a final test set separate for unbiased evaluation after tuning. Time and group-aware folds are needed when observations are dependent.",
      "rubric": "Fold rotation; preprocessing; final test.",
      "detail": "With five folds, train five models on four folds each and score the remaining fold. A nested CV setup can reduce optimism when hyperparameter search is extensive. For temporal data, replace random folds with forward-chaining splits."
    },
    {
      "id": "ml-o21",
      "topic": 4,
      "question": "Compare K-means, DBSCAN and hierarchical clustering.",
      "answer": "K-means assigns points to K centroids minimizing squared distances; favors compact clusters. DBSCAN connects dense regions, can detect noise and arbitrary shapes but depends on density parameters. Hierarchical methods build a dendrogram and can reveal nested structure, often at higher cost.",
      "rubric": "Assumptions, hyperparameters, use cases.",
      "detail": "K-means works well when Euclidean distance and compact clusters make sense, but it is sensitive to initialization and scaling. DBSCAN uses eps and min_samples; hierarchical clustering uses linkage and distance. Validate with domain interpretability and metrics such as silhouette when appropriate."
    },
    {
      "id": "ml-o22",
      "topic": 4,
      "question": "What is PCA? Is it the same as feature selection?",
      "answer": "PCA projects centered data onto orthogonal directions of maximum variance. It reduces dimensions and can decorrelate components, but each component combines original features; feature selection retains a subset of original features. Fit PCA on training data.",
      "rubric": "Variance, projection, leakage.",
      "detail": "PCA uses principal directions from covariance eigendecomposition or SVD; retaining components can reduce collinearity and compute. It may discard low-variance features that are highly predictive. Unlike feature selection, transformed components are combinations of original variables."
    },
    {
      "id": "ml-o23",
      "topic": 4,
      "question": "What is the difference between data drift and concept drift?",
      "answer": "Data drift is a change in the distribution of inputs; concept drift is a change in the relationship between inputs and targets. Monitor distributions and labeled outcomes, distinguish seasonal shifts from degradation, and retrain or recalibrate when warranted.",
      "rubric": "P(X) versus P(y|X); monitoring.",
      "detail": "Traffic growth could change feature distributions while fault mechanisms stay the same; a new network configuration could change which KPIs indicate a fault. Monitor both input statistics and labeled performance, then decide whether recalibration, retraining or investigation is justified."
    },
    {
      "id": "ml-o24",
      "topic": 4,
      "question": "How would you build an ML model for 5G cell outage detection?",
      "answer": "Define the prediction target and time horizon, use historical KPIs available at inference, split chronologically and by cell if appropriate, compare a simple baseline to Random Forest/XGBoost, assess precision-recall and false alarms, tune threshold on validation, monitor drift and operational outcomes.",
      "rubric": "Target, leakage, model comparison, metrics, production.",
      "detail": "Define a prediction timestamp and avoid post-outage KPIs. Compare a rule-based baseline, logistic regression, Random Forest and boosting with chronological validation. Set the alarm threshold based on missed-outage vs false-alarm cost; monitor recall, precision, latency and performance across cells."
    }
  ],
  "mcq": [
    {
      "id": "ml-m1",
      "topic": 0,
      "question": "High training accuracy but poor validation accuracy most likely indicates:",
      "options": [
        "Underfitting",
        "Overfitting",
        "Perfect generalization",
        "A balanced dataset"
      ],
      "correct": 1,
      "explanation": "The training-validation gap indicates poor generalization; check leakage and distribution differences too."
    },
    {
      "id": "ml-m2",
      "topic": 0,
      "question": "When should a scaler be fit during cross-validation?",
      "options": [
        "On each training fold only",
        "On the complete dataset",
        "On the test set only",
        "After predicting labels"
      ],
      "correct": 0,
      "explanation": "Validation and test data must not inform preprocessing."
    },
    {
      "id": "ml-m3",
      "topic": 1,
      "question": "Which model is most directly affected by different feature units?",
      "options": [
        "A standard decision tree",
        "Random Forest",
        "K-nearest neighbors",
        "A depth-limited tree"
      ],
      "correct": 2,
      "explanation": "KNN distances depend on feature scale."
    },
    {
      "id": "ml-m4",
      "topic": 1,
      "question": "What does L1 regularization encourage?",
      "options": [
        "Larger coefficients",
        "More classes",
        "A larger test set",
        "Sparse coefficients"
      ],
      "correct": 3,
      "explanation": "The absolute-weight penalty can drive coefficients exactly to zero."
    },
    {
      "id": "ml-m5",
      "topic": 2,
      "question": "Which technique trains trees sequentially?",
      "options": [
        "Random Forest",
        "Gradient boosting",
        "Bootstrap aggregation",
        "A single decision tree"
      ],
      "correct": 1,
      "explanation": "Boosting adds trees to improve the current model objective."
    },
    {
      "id": "ml-m6",
      "topic": 2,
      "question": "A node contains 50% positive and 50% negative examples. What is its Gini impurity?",
      "options": [
        "0.5",
        "0",
        "1",
        "0.25"
      ],
      "correct": 0,
      "explanation": "1−(0.5²+0.5²)=0.5."
    },
    {
      "id": "ml-m7",
      "topic": 2,
      "question": "Random Forest's feature subsampling helps primarily by:",
      "options": [
        "Guaranteeing zero bias",
        "Removing all irrelevant features",
        "Decorrelating trees",
        "Increasing the training labels"
      ],
      "correct": 2,
      "explanation": "Diverse trees make aggregation more effective at reducing variance."
    },
    {
      "id": "ml-m8",
      "topic": 2,
      "question": "A very low boosting learning rate typically requires:",
      "options": [
        "No trees",
        "No validation",
        "A larger test set",
        "More boosting rounds"
      ],
      "correct": 3,
      "explanation": "Smaller contributions per tree usually require more rounds to reach comparable fit."
    },
    {
      "id": "ml-m9",
      "topic": 3,
      "question": "For 10 TP, 5 FP, and 10 FN, recall is:",
      "options": [
        "0.667",
        "0.5",
        "0.25",
        "1"
      ],
      "correct": 1,
      "explanation": "Recall=10/(10+10)=0.5."
    },
    {
      "id": "ml-m10",
      "topic": 3,
      "question": "Which metric is especially useful for rare-positive ranking?",
      "options": [
        "PR-AUC",
        "Training accuracy only",
        "MAE of class IDs",
        "Number of features"
      ],
      "correct": 0,
      "explanation": "Precision-recall emphasizes positive-class retrieval performance."
    },
    {
      "id": "ml-m11",
      "topic": 3,
      "question": "For forecasting, which split best respects deployment chronology?",
      "options": [
        "Randomly mix future and past rows",
        "Train on future data",
        "Train on earlier data and test later",
        "Test on training records"
      ],
      "correct": 2,
      "explanation": "Chronological validation avoids using future information."
    },
    {
      "id": "ml-m12",
      "topic": 4,
      "question": "What does PCA optimize for its first component?",
      "options": [
        "Class separation directly",
        "Minimum number of labels",
        "Maximum correlation with the target",
        "Maximum variance among unit directions"
      ],
      "correct": 3,
      "explanation": "PCA is unsupervised and maximizes projected variance."
    },
    {
      "id": "ml-m13",
      "topic": 4,
      "question": "Which clustering method explicitly permits noise points?",
      "options": [
        "Ordinary K-means",
        "DBSCAN",
        "Linear regression",
        "Logistic regression"
      ],
      "correct": 1,
      "explanation": "DBSCAN marks points not connected to dense clusters as noise."
    }
  ],
  "code": [
    {
      "id": "ml-c1",
      "topic": 1,
      "title": "Mean squared error",
      "question": "Implement mse(y, pred) for equal-length nonempty lists.",
      "starter": "def mse(y, pred):\n    # TODO\n    pass",
      "solution": "def mse(y, pred):\n    if not y or len(y) != len(pred):\n        raise ValueError('invalid inputs')\n    return sum((a-b)**2 for a,b in zip(y,pred))/len(y)",
      "explanation": "Example: [1,3], [2,1] gives (1+4)/2=2.5."
    },
    {
      "id": "ml-c2",
      "topic": 2,
      "title": "Gini impurity",
      "question": "Implement gini(labels) for a nonempty list of class labels.",
      "starter": "def gini(labels):\n    # TODO\n    pass",
      "solution": "def gini(labels):\n    from collections import Counter\n    if not labels:\n        raise ValueError('empty node')\n    n=len(labels)\n    return 1-sum((c/n)**2 for c in Counter(labels).values())",
      "explanation": "A pure node gives 0; a balanced binary node gives 0.5."
    },
    {
      "id": "ml-c3",
      "topic": 3,
      "title": "Classification metrics",
      "question": "Implement binary_metrics(tp,fp,fn,tn) returning (precision, recall, f1, accuracy). Return 0 for any undefined ratio.",
      "starter": "def binary_metrics(tp, fp, fn, tn):\n    # TODO\n    pass",
      "solution": "def binary_metrics(tp, fp, fn, tn):\n    def div(a,b): return a/b if b else 0.0\n    p=div(tp,tp+fp)\n    r=div(tp,tp+fn)\n    return p,r,div(2*p*r,p+r),div(tp+tn,tp+fp+fn+tn)",
      "explanation": "Calculate metrics from counts; choose a documented zero-division convention."
    },
    {
      "id": "ml-c4",
      "topic": 3,
      "title": "Leakage-safe scikit-learn pipeline",
      "question": "Sketch a classification pipeline for numerical data: median imputation, scaling, logistic regression; use stratified 5-fold CV and F1 scoring. Assume X and y are available.",
      "starter": "# X, y are provided\n# TODO: build pipeline and cross-validate",
      "solution": "from sklearn.pipeline import make_pipeline\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import StratifiedKFold, cross_val_score\npipe=make_pipeline(SimpleImputer(strategy='median'), StandardScaler(), LogisticRegression(max_iter=1000))\ncv=StratifiedKFold(n_splits=5,shuffle=True,random_state=42)\nscores=cross_val_score(pipe,X,y,cv=cv,scoring='f1')\nprint(scores.mean())",
      "explanation": "Assumes binary labels with positive class 1 and enough samples per class. The pipeline learns preprocessing only on each training fold. Requires scikit-learn."
    }
  ]
};
