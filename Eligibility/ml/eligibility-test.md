---
# yaml-language-server: $schema=schemas\page.schema.json
Object type:
    - Page
Backlinks:
    - ml-assignments.md
Creation date: "2026-12-16T17:44:42Z"
Created by:
    - Atharva
Links:
    - files\graph.png
Emoji: "\U0001F31F"
id: bafyreihcl4lxdcaddhwr2ebt5mymhiwywg7rkgiqz5ra4omj5calqvtvm4
---
# Eligibility Test   
### True/false (25 points)   
<details>
<summary>True/False</summary>

|        <br> |                                                                                                                                                                                                                                                                                                                                                                                                                                         Question   <br> | Right   <br> | Wrong   <br> |
|:------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:-------------|:-------------|
|    1   <br> |                                                                                                                                                                                                                                                                                                                                           In supervised learning, the training data contain both input features X and a known target variable Y.   <br> | Right   <br> |              |
|    2   <br> |                                                                                                                                                                                                                                                                                                                                 Regression problems predict categorical outcomes, whereas classification problems predict quantitative outcomes.   <br> |              | Wrong   <br> |
|    3   <br> |                                                                                                                                                                                                                                                                                                                        Predicting the majority class for every observation in a classification problem is an example of a simple baseline model.   <br> | Right   <br> |              |
|    4   <br> |                                                                                                                                                                                                                                                                                                 A feature can be strongly correlated with the target variable and still be considered invalid if it was not available at the time of prediction.   <br> | Right   <br> |         <br> |
|    5   <br> |                                                                                                                                                                                               A university develops a model to predict students' risk of failing the final examination at the end of week 5. Exercise results from week 8 can be used as input features because they are strongly correlated with the final examination outcome.   <br> |              | Wrong   <br> |
|    6   <br> |                                                                                                                                        A researcher trains two models using the same dataset. Model A is relatively simple, while Model B is highly flexible. Model B achieves lower training error but higher validation error than Model A. The researcher concludes that Model B is better because it fits the training data more accurately.   <br> |              | Wrong   <br> |
|    7   <br> |                                                                                                                                                                                                                                                                                                          Compared with MAE, RMSE penalizes large prediction errors more strongly because it squares the individual errors before averaging them.   <br> | Right   <br> |              |
|    8   <br> |                                                                                                                                                                                                                                                                                                  Empirical risk is the average loss calculated on the training sample, whereas risk refers to the expected loss over the population of interest.   <br> | Right   <br> |              |
|    9   <br> |                                                                                                                                                                                                                                                                                                                                 In machine learning optimization, model parameters such as slope w and intercept b are learned by the optimizer.   <br> | Right   <br> |              |
|   10   <br> |                                                                                                                                                                                                                                                                                                                              In stochastic gradient descent (SGD), each parameter update uses the exact gradient of the full training objective.   <br> |              | Wrong   <br> |
|   11   <br> |                                                                                                                                                                                                                                               In mini-batch gradient descent, a batch size of 1 corresponds to stochastic gradient descent (SGD), while a batch size equal to the entire training dataset corresponds to batch gradient descent.   <br> | Right   <br> |              |
|   12   <br> | A researcher develops a gradient descent model to predict housing prices using floor area (measured in square meters), number of rooms, and distance to the city center (measured in meters). The researcher observes that training is slow and sometimes unstable because the features have very different numerical scales. Applying feature scaling could help improve the optimization process by reducing the problem of poor conditioning.   <br> | Right   <br> |              |
|   13   <br> |                                                                                                                                                                                                                                                     When the training loss continues to decrease while the validation loss starts to increase, this pattern may indicate overfitting rather than a problem with the optimization process itself.   <br> | Right   <br> |              |
|   14   <br> |                                                                                                                                                                                                                                                                                                                                                   For a non-convex objective function, every local minimum is guaranteed to be a global minimum.   <br> |              | Wrong   <br> |
|   15   <br> |                                                                                                                                                                                                                                                                                            In linear regression fitted by OLS with an intercept, adding another predictor can never increase the training MSE on the same training observations.   <br> | Right   <br> |              |
|   16   <br> |                                                                                                                                                                                                                                                                                 In Ordinary Least Squares (OLS), the optimal regression line is obtained by minimizing the sum of absolute prediction errors between observed and fitted values.   <br> |              | Wrong   <br> |
|   17   <br> |                                                                                                                                                                                                                                                In multiple linear regression, the coefficient βj represents the expected change in the response variable Y for a one-unit increase in predictor Xj, while holding all other predictors constant.   <br> | Right   <br> |         <br> |
|   18   <br> |                                                                        A researcher is developing a house price prediction model with several predictors and wants to perform automatic variable selection by eliminating less useful predictors. The researcher chooses ridge regression because it can shrink some regression coefficients exactly to zero, whereas lasso regression only reduces coefficient values without eliminating them.   <br> |         <br> | Wrong   <br> |
|   19   <br> |                                                                                                                                                                                                                                                               In ridge and lasso regression, the tuning parameter λ controls the strength of regularization, and a suitable value should be selected using validation or cross-validation error.   <br> | Right   <br> |         <br> |
|   20   <br> |                                                                                                                                                                                                                                                                                                                                                  In 5-fold cross-validation, the same fold is used as the validation set in all five iterations.   <br> |         <br> | Wrong   <br> |
|   21   <br> |                                                                                                                                                                                                                                                                                        For squared-error prediction, the expected test MSE can be expressed as the sum of bias, variance, and irreducible error, without squaring the bias term.   <br> |         <br> | Wrong   <br> |
|   22   <br> |                                                                                                                                                                                                                                                                                                                           The sigmoid function used in logistic regression converts a linear score into a predicted probability between 0 and 1.   <br> | Right   <br> |         <br> |
|   23   <br> |                                                                                                                                                                                                                                                     In a credit default model where default is the positive class, a false positive occurs when the model predicts that a customer will not default, even though the customer actually defaults.   <br> |         <br> | Wrong   <br> |
|   24   <br> |                                                                                                                                                                                                            For the same model scores and the same evaluation data, lowering the classification threshold increases or maintains recall because more observations can be classified as positive, while precision may either increase or decrease.   <br> | Right   <br> |         <br> |
|   25   <br> |                                                                                                                                                                                                                                                                                                                An ROC-AUC value of 0.80 indicates that the model achieves 80 percent classification accuracy at the selected decision threshold.   <br> |         <br> | Wrong   <br> |
|   26   <br> |                                                                                                                             A bank develops a default prediction model for 10,000 customers, of whom 100 actually default and 9,900 do not. At a particular threshold, the model achieves 80 percent recall and a 2 percent false positive rate. A researcher concludes that approximately 29 percent of the flagged customers actually default.   <br> | Right   <br> |         <br> |
|   27   <br> |                                                                                                                                                                                                                                                                                    The validation dataset is used during model development to compare different models and tune hyperparameters before the final evaluation on the test dataset.   <br> | Right   <br> |         <br> |
|   28   <br> |                                                                                                                                                                                                                                                                                                                                            A precision-recall (PR) curve plots recall on the vertical axis and precision on the horizontal axis.   <br> |         <br> | Wrong   <br> |
|   29   <br> |                                                                                                                                                                                                                                                                                                     Feature engineering involves creating or transforming columns from raw data to provide useful numerical inputs for a machine learning model.   <br> | Right   <br> |         <br> |
|   30   <br> |                                                                                                                                                                                                                                                                                              Full one-hot encoding represents categorical variables using numerical indicators, where each category is represented by a separate binary feature.   <br> | Right   <br> |         <br> |
|   31   <br> |                                                                                                                                                                                                                                                                                       Principal Component Analysis (PCA) is primarily used to increase the number of input features by creating additional dimensions from the original dataset.   <br> |         <br> | Wrong   <br> |
|   32   <br> |                                                                                                                                                                                                                                                                                                     When standardizing features, the mean and standard deviation should be calculated separately for the training, validation and test datasets.   <br> |         <br> | Wrong   <br> |
|   33   <br> |                                                                                                                              A researcher applies PCA to a dataset containing many numerical features and retains the first two principal components because they explain 95 percent of the total variance. The researcher concludes that these two components will necessarily provide the best predictive performance for the target variable.   <br> |         <br> | Wrong   <br> |
|   34   <br> |                                                                                                                                                                                                                                       Adding polynomial features such as x² and x³ to a linear regression model allows it to capture curved relationships between predictors and the target variable while remaining linear in its coefficients.   <br> | Right   <br> |         <br> |
|   35   <br> |                                                                                                                                                                                                                                                                                               An interaction term in a regression model allows the effect of one predictor on the response variable to depend on the value of another predictor.   <br> | Right   <br> |         <br> |
|   36   <br> |                                                                                                                                                                                                                                                                                         In bootstrap sampling, training observations are randomly selected without replacement, ensuring that each observation appears at most once in a sample.   <br> |         <br> | Wrong   <br> |
|   37   <br> |                                                                                                                                                                                                                                                                                                                       Random forests use randomly selected subsets of candidate features at each split to make individual trees less correlated.   <br> | Right   <br> |         <br> |
|   38   <br> |                                                                                                                                                                               In permutation importance, the selected feature is shuffled across evaluation observations, and the fitted model is evaluated again without being retrained. A larger increase in prediction error indicates greater reliance of the fitted model on that feature.   <br> | Right   <br> |         <br> |
|   39   <br> |                                                   A researcher develops an ensemble of regression trees. Each new tree is trained independently using a bootstrap sample of the original training dataset, and the final prediction is obtained by averaging the predictions of all trees.<br> <br>The researcher claims that this procedure represents boosting because multiple decision trees are combined to improve prediction performance.   <br> |         <br> | Wrong   <br> |
| 4041   <br> |                                                                                                                                                                                                                                                                                                                Two candidate splits in a classification tree can have the same training classification error but different Gini impurity values.   <br> | Right   <br> |         <br> |
|   41   <br> |                                                                                                                                                                                                                                                                               Increasing the number of trees in a random forest always eliminates the correlation between individual trees and reduces the ensemble prediction variance to zero.   <br> |         <br> | Wrong   <br> |
|   42   <br> |                                                                                                                                                                                                                                                                                            In a decision tree, a feature receives higher impurity-based importance (MDI) when it contributes more to reducing impurity across the tree's splits.   <br> | Right   <br> |         <br> |
|   43   <br> |                                                                                                                                                                                                                                                                                                                                 Principal Component Analysis (PCA) requires the target variable to determine the principal component directions.   <br> |         <br> | Wrong   <br> |
|   44   <br> |                                                                                                                                                                                                                                                                                                                                          One epoch of mini-batch gradient descent corresponds to one complete pass through the training dataset.   <br> | Right   <br> |         <br> |
|   45   <br> |                                                                                                                                                                                                                                                                                                                                           Specificity measures the proportion of actual positive cases that are correctly predicted as positive.   <br> |         <br> | Wrong   <br> |
|   46   <br> |                                                                                                                                                                                                                                                                                                       A missingness indicator replaces the missing value with an estimated value, such as the median, and does not create an additional feature.   <br> |         <br> | Wrong   <br> |
|   47   <br> |                                                                                                                                                                                                                                                                                                                                                                          Pruning reduces the complexity of a decision tree by removing branches.   <br> | Right   <br> |         <br> |
|   48   <br> |                                                                                                                                                                                                                                                                                                                                           The number of boosting rounds should be selected by choosing the model with the lowest training error.   <br> |         <br> | Wrong   <br> |
|   49   <br> |                                                                                                                                                                                                                                                                                                                                                        In single-label multiclass classification, micro-averaged recall equals overall accuracy.   <br> | Right   <br> |         <br> |
|   50   <br> |                                                                                                                                                                                                                                                                                                                        A reliability diagram can be used to evaluate whether a model's predicted probabilities behave like actual probabilities.   <br> | Right   <br> |         <br> |

<details>
<summary>Explanation</summary>

1. Supervised learning data (`X` and **`Y`)** — **Right**
Supervised learning pairs input features `X` with a known target variable `Y`.   
2. **Regression vs. classification outcomes** — **Wrong**
It is the opposite: regression predicts quantitative outcomes, and classification predicts categorical outcomes.   
3. **Majority-class prediction as a baseline** — **Right**
Predicting the majority class for every observation is a standard simple baseline model for classification.   
4. **Feature unavailable at prediction time** — **Right**
A strongly correlated feature is still invalid if it is not available at prediction time (data leakage).   
5. **Using week 8 results to predict risk at week 5** — **Wrong**
Week 8 results occur *after* week 5, so using them is temporal data leakage.   
6. **Lower training error + higher validation error (Model B)** — **Wrong**
This is overfitting; Model A generalizes better because it has lower validation error.   
7. **RMSE vs. MAE on large errors** — **Right**
RMSE squares individual errors before averaging, penalizing large errors more heavily than MAE.   
8. **Empirical risk vs. true risk** — **Right**
Empirical risk is the average loss on the training sample; true risk is the expected loss over the population.   
9. **Model parameters learned by optimizer** — **Right**
Parameters such as slope `w` and intercept `b` are learned by the optimizer (unlike hyperparameters).   
10. **SGD uses full-dataset gradient** — **Wrong**
SGD estimates the gradient using a single randomly chosen observation (or mini-batch), not the full training set.   
11. **Mini-batch size extremes (1 vs. full dataset)** — **Right**
Batch size `1` corresponds to SGD, and batch size equal to the entire dataset corresponds to batch gradient descent.   
12. **Feature scaling for gradient descent** — **Right**
Features on very different scales cause poor conditioning (elongated loss contours); scaling improves speed and stability.   
13. **Decreasing training loss + increasing validation loss** — **Right**
This indicates overfitting rather than an optimization failure.   
14. **Non-convex local minima are global minima** — **Wrong**
That guarantee only holds for *convex* objectives; non-convex functions can have suboptimal local minima.   
15. **Adding a predictor in OLS with intercept** — **Right**
OLS minimizes training MSE, so adding a predictor can never increase training MSE on the same observations.   
16. **OLS minimizes sum of absolute errors** — **Wrong**
OLS minimizes the sum of *squared* prediction errors, not absolute errors.   
17. Multiple linear regression coefficient `**βj**` — **Right**
`βj` is the expected change in `Y` for a 1-unit increase in `Xj`, holding all other predictors constant.   
18. **Ridge vs. Lasso for variable selection** — **Wrong**
It is reversed: Lasso (L1) shrinks coefficients exactly to zero for variable selection, whereas Ridge (L2) shrinks them toward zero without eliminating them.   
19. Selecting regularization parameter `**λ**` — **Right**
`λ` controls regularization strength and should be tuned using validation or cross-validation error.   
20. **5-fold cross-validation validation fold** — **Wrong**
Each of the 5 folds is used as the validation set once across the five iterations, not the same fold every time.   
21. **Bias-variance decomposition without squaring bias** — **Wrong**
Expected test MSE = `Bias² + Variance + Irreducible Error` — the bias term must be squared.   
22. **Sigmoid function in logistic regression** — **Right**
The sigmoid function maps any real-valued linear score into a probability between `0` and `1`.   
23. **False positive in credit default model** — **Wrong**
Predicting *no default* when the customer *actually defaults* is a **false negative**, not a false positive.   
24. **Lowering the classification threshold** — **Right**
Lowering the threshold increases or maintains recall (more positives predicted), while precision can increase or decrease.   
25. **ROC-AUC of 0.80 means 80% accuracy** — **Wrong**
ROC-AUC is threshold-independent and measures ranking quality, not classification accuracy at a specific threshold.   
26. **Bank default model precision (~29%)** — **Right**
`TP = 0.80 × 100 = 80`, `FP = 0.02 × 9,900 = 198`, so precision = `80 / (80 + 198) ≈ 28.8% ≈ 29%`.   
27. **Role of the validation dataset** — **Right**
The validation set is used to compare models and tune hyperparameters before final evaluation on the test set.   
28. **PR curve axes** — **Wrong**
A precision-recall curve plots **precision** on the vertical axis and **recall** on the horizontal axis.   
29. **Feature engineering definition** — **Right**
Feature engineering creates or transforms raw columns into useful numerical inputs for a model.   
30. **Full one-hot encoding** — **Right**
Each category is represented by its own separate binary (0/1) feature.   
31. **PCA purpose** — **Wrong**
PCA is used for *dimensionality reduction* (fewer dimensions), not to increase the number of features.   
32. **Standardizing train, validation, and test sets separately** — **Wrong**
Mean and standard deviation must be fit *only* on the training set and then applied to validation and test sets to avoid leakage.   
33. **Top PCA components guarantee best predictive performance** — **Wrong**
PCA maximizes *feature variance* without using the target variable, so high-variance components are not guaranteed to be the most predictive.   
34. **Polynomial features in linear regression** — **Right**
Adding `x²`, `x³`, etc. captures nonlinear curves while keeping the model linear in its coefficients.   
35. **Interaction terms in regression** — **Right**
An interaction term allows the effect of one predictor on `Y` to depend on the value of another predictor.   
36. **Bootstrap sampling without replacement** — **Wrong**
Bootstrap sampling draws observations *with* replacement, so observations can appear multiple times.   
37. **Random forest feature subsampling** — **Right**
Selecting a random subset of candidate features at each split decorrelates individual trees.   
38. **Permutation importance** — **Right**
Shuffling a feature on evaluation data without retraining measures model reliance via the resulting increase in prediction error.   
39. **Independent bootstrap trees averaged = boosting** — **Wrong**
Training trees independently on bootstrap samples and averaging them is **bagging**, not boosting.   
40. **Same classification error, different Gini impurity** — **Right**
Classification error only reflects the majority class proportion, while Gini impurity is sensitive to the full class distribution.   
41. **More trees in a random forest reduces variance to zero** — **Wrong**
Adding trees does not eliminate tree correlation and cannot reduce variance below the floor set by pairwise tree correlation.   
42. **Impurity-based importance (MDI)** — **Right**
Features that contribute larger total impurity reductions across splits receive higher MDI.   
43. **PCA requires the target variable** — **Wrong**
PCA is unsupervised and uses only the input features `X`.   
44. **One epoch in mini-batch gradient descent** — **Right**
One epoch is one complete pass through the entire training dataset.   
45. **Specificity definition** — **Wrong**
The proportion of actual positives predicted positive is **recall/sensitivity**; specificity is the true negative rate (`TN / (TN + FP)`).   
46. **Missingness indicator** — **Wrong**
A missingness indicator *adds* an extra binary feature flagging missingness (used alongside imputation, not replacing it without adding a feature).   
47. **Decision tree pruning** — **Right**
Pruning removes branches to reduce tree complexity and prevent overfitting.   
48. **Selecting boosting rounds via training error** — **Wrong**
Training error keeps dropping and leads to overfitting; boosting rounds should be chosen via validation/CV error.   
49. **Micro-averaged recall in single-label multiclass** — **Right**
Every error is one FP and one FN across classes, so micro-averaged recall equals overall accuracy.   
50. **Reliability diagram** — **Right**
A reliability diagram (calibration curve) checks whether predicted probabilities match observed event frequencies.   

</details>


</details>

### Practical Tasks (35 points)   
<details>
<summary>Confusion Matrix (10 points)</summary>

A machine learning model is developed to predict whether a student will fail an examination.   
The following confusion matrix shows the model's predictions for 200 students. **Fail is considered the positive class, and Pass is considered the negative class.**   
|    Actual Class   <br> | Predicted Fail   <br> | Predicted Pass   <br> |
|:-----------------------|:----------------------|:----------------------|
| **Actual Fail**   <br> |             40   <br> |             10   <br> |
| **Actual Pass**   <br> |             20   <br> |            130   <br> |

### Questions Begin Here   
<details>
<summary>What is the recall of the model? Single choice (1.5 points)</summary>

| Option   <br> |    Answer   <br> |
|:--------------|:-----------------|
|      A   <br> |     60.0%   <br> |
|      B   <br> |    66.67%   <br> |
|      C   <br> |    75.71%   <br> |
|      D   <br> | **80.0%**   <br> |

<details>
<summary>Explanation</summary>

Recall (sensitivity) measures the proportion of actual positive cases (**Actual Fail**) that the model correctly predicts as positive (**Predicted Fail**):   
$\text{Recall} = \frac{\text{TP}}{\text{TP} + \text{FN}} = \frac{40}{40 + 10} = \frac{40}{50} = 0.80 = 80.0\%$   
- **True Positives (TP):** 40   
- **False Negatives (FN):** 10   

</details>


</details>

<details>
<summary>What is the precision of the model? Single choice (1.5 points)</summary>

| Option   <br> |     Answer   <br> |
|:--------------|:------------------|
|      A   <br> |     75.71%   <br> |
|      B   <br> | **66.67%**   <br> |
|      C   <br> |      60.0%   <br> |
|      D   <br> |     90.01%   <br> |

<details>
<summary>Explanation</summary>

Precision measures the proportion of predicted positive cases (**Predicted Fail**) that are actually positive (**Actual Fail**):   
$\text{Precision} = \frac{\text{TP}}{\text{TP} + \text{FP}} = \frac{40}{40 + 20} = \frac{40}{60} \approx 0.6667 = 66.67\%$   
- **True Positives (TP):** 40   
- **False Positives (FP):** 20   

</details>


</details>

<details>
<summary>What is the false positive rate (FPR)? Single choice (1.5 points)</summary>

| Option   <br> |     Answer   <br> |
|:--------------|:------------------|
|      A   <br> | **13.33%**   <br> |
|      B   <br> |      10.0%   <br> |
|      C   <br> |     20.99%   <br> |
|      D   <br> |     25.71%   <br> |

<details>
<summary>Explanation</summary>

The false positive rate (FPR) measures the proportion of actual negative cases (**Actual Pass**) that are incorrectly predicted as positive (**Predicted Fail**):   
$\text{FPR} = \frac{\text{FP}}{\text{FP} + \text{TN}} = \frac{20}{20 + 130} = \frac{20}{150} \approx 0.1333 = 13.33\%$   
- **False Positives (FP):** 20   
- **True Negatives (TN):** 130   

</details>


</details>

<details>
<summary>How many students were incorrectly predicted as passing even though they actually failed? Gap text (1 point)</summary>

**Answer:** **10**   
<details>
<summary>Explanation</summary>

Students who actually failed (**Actual Fail**) but were incorrectly predicted as passing (**Predicted Pass**) are the **False Negatives (FN)** in the confusion matrix:   
- **Actual Fail, Predicted Pass (FN):** 10   
   
   

</details>


</details>

<details>
<summary>What is the accuracy of the model? Enter the value as a percentage, without the % sign. Gap text (1.5 points) </summary>

**Answer:** **85**   
<details>
<summary>Explanation</summary>

Accuracy measures the proportion of all predictions that the model classified correctly (**True Positives** and **True Negatives** out of all 200 students):   
$\text{Accuracy} = \frac{\text{TP} + \text{TN}}{\text{TP} + \text{TN} + \text{FP} + \text{FN}} = \frac{40 + 130}{40 + 130 + 20 + 10} = \frac{170}{200} = 0.85 = 85\%$   
- **True Positives (TP):** 40   
- **True Negatives (TN):** 130   
- **Total observations:** 200   

</details>


</details>

<details>
<summary>What is the F1-score of the model? Single choice (1.5 points)</summary>

| Option   <br> |     Answer   <br> |
|:--------------|:------------------|
|      A   <br> |     75.71%   <br> |
|      B   <br> | **72.73%**   <br> |
|      C   <br> |     80.91%   <br> |
|      D   <br> |     77.89%   <br> |

<details>
<summary>Explanation</summary>

The F1-score is the harmonic mean of precision and recall:   
$\text{F1} = \frac{2 \cdot \text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}} = \frac{2 \cdot \text{TP}}{2 \cdot \text{TP} + \text{FP} + \text{FN}} = \frac{2(40)}{2(40) + 20 + 10} = \frac{80}{110} \approx 0.7273 = 72.73\%$   
- **True Positives (TP):** 40   
- **False Positives (FP):** 20   
- **False Negatives (FN):** 10   

</details>


</details>

<details>
<summary>What is the specificity of the model? Single choice (1.5 points)</summary>

| Option   <br> |     Answer   <br> |
|:--------------|:------------------|
|      A   <br> |      60.0%   <br> |
|      B   <br> | **86.67%**   <br> |
|      C   <br> |      80.0%   <br> |
|      D   <br> |       75.7   <br> |

<details>
<summary>Explanation</summary>

Specificity (true negative rate) measures the proportion of actual negative cases (**Actual Pass**) that are correctly predicted as negative (**Predicted Pass**):   
$\text{Specificity} = \frac{\text{TN}}{\text{TN} + \text{FP}} = \frac{130}{130 + 20} = \frac{130}{150} \approx 0.8667 = 86.67\%$   
- **True Negatives (TN):** 130   
- **False Positives (FP):** 20   

</details>


</details>


</details>

<details>
<summary>Gini Impurity (10 points)</summary>

A decision tree is being developed to predict whether a customer will purchase a product. The target variable has two possible classes:   
- **Yes:** Customer purchases the product.   
- **No:** Customer does not purchase the product.   
   
The parent node contains 20 customers:   
- 12 customers belong to class Yes.   
- 8 customers belong to class No.   
   
The decision tree considers two possible splits, Candidate A and Candidate B.   
### Candidate A   
|      Child node   <br> | Yes   <br> | No   <br> | Total   <br> |
|:-----------------------|:-----------|:----------|:-------------|
|  **Left child**   <br> |   9   <br> |  1   <br> |    10   <br> |
| **Right child**   <br> |   3   <br> |  7   <br> |    10   <br> |

### Candidate B   
|      Child node   <br> | Yes   <br> | No   <br> | Total   <br> |
|:-----------------------|:-----------|:----------|:-------------|
|  **Left child**   <br> |   4   <br> |  1   <br> |     5   <br> |
| **Right child**   <br> |   8   <br> |  7   <br> |    15   <br> |

### Given formulas   
- **Gini impurity:** $G(t) = 1 - \sum\_{k=1}^{K} p\_{k\|t}^2$   
- **Weighted Gini impurity (after a split):** $G\_{\text{split}} = \frac{n\_L}{n} G(t\_L) + \frac{n\_R}{n} G(t\_R)$   
   
### Questions Begin Here   
<details>
<summary>Calculate the Gini impurity of the parent node. Single choice (1.5 points)</summary>

| Option   <br> |     Answer   <br> |
|:--------------|:------------------|
|      A   <br> |     0.3200   <br> |
|      B   <br> |     0.4000   <br> |
|      C   <br> | **0.4800**   <br> |
|      D   <br> |     0.5000   <br> |

<details>
<summary>Explanation</summary>

The parent node has 20 customers in total (12 Yes, 8 No), giving class proportions $p\_{\text{Yes}} = \frac{12}{20} = 0.6$ and $p\_{\text{No}} = \frac{8}{20} = 0.4$:   
$G(\text{parent}) = 1 - (0.6^2 + 0.4^2) = 1 - (0.36 + 0.16) = 1 - 0.52 = 0.4800$   
   

</details>


</details>

<details>
<summary>Calculate the Gini impurities of the left and right child nodes for Candidate A. Single choice (2 points)</summary>

| Option   <br> |                            Answer   <br> |
|:--------------|:-----------------------------------------|
|      A   <br> |     Left = 0.4200, Right = 0.1800   <br> |
|      B   <br> | **Left = 0.1800, Right = 0.4200**   <br> |
|      C   <br> |     Left = 0.3000, Right = 0.3000   <br> |
|      D   <br> |     Left = 0.2000, Right = 0.4000   <br> |

<details>
<summary>Explanation</summary>

Using $G(t) = 1 - \sum\_{k=1}^{K} p\_{k\|t}^2$ for each child node of Candidate A:   
- **Left child** (9 Yes, 1 No; Total = 10):
$G(t\_L) = 1 - (0.9^2 + 0.1^2) = 1 - (0.81 + 0.01) = 1 - 0.82 = 0.1800$   
- **Right child** (3 Yes, 7 No; Total = 10):
$G(t\_R) = 1 - (0.3^2 + 0.7^2) = 1 - (0.09 + 0.49) = 1 - 0.58 = 0.4200$   

</details>


</details>

<details>
<summary>Calculate the weighted Gini impurity for Candidate A. Single choice (1.5 points)</summary>

| Option   <br> |     Answer   <br> |
|:--------------|:------------------|
|      A   <br> |     0.4800   <br> |
|      B   <br> |     0.5000   <br> |
|      C   <br> | **0.3000**   <br> |
|      D   <br> |     0.1800   <br> |

<details>
<summary>Explanation</summary>

Using $G\_{\text{split}} = \frac{n\_L}{n} G(t\_L) + \frac{n\_R}{n} G(t\_R)$ with $n\_L = 10$, $n\_R = 10$, $n = 20$, $G(t\_L) = 0.1800$, and $G(t\_R) = 0.4200$:   
$G\_{\text{split}, A} = \frac{10}{20}(0.1800) + \frac{10}{20}(0.4200) = 0.5(0.1800) + 0.5(0.4200) = 0.0900 + 0.2100 = 0.3000$   

</details>


</details>

<details>
<summary>Calculate the Gini impurities of the left and right child nodes for Candidate B. Single choice (2 points)</summary>

| Option   <br> |                            Answer   <br> |
|:--------------|:-----------------------------------------|
|      A   <br> |     Left = 0.2000, Right = 0.5000   <br> |
|      B   <br> |     Left = 0.4000, Right = 0.4800   <br> |
|      C   <br> | **Left = 0.3200, Right = 0.4978**   <br> |
|      D   <br> |     Left = 0.4978, Right = 0.3200   <br> |

<details>
<summary>Explanation</summary>

Using $G(t) = 1 - \sum\_{k=1}^{K} p\_{k\|t}^2$ for each child node of Candidate B:   
- **Left child** (4 Yes, 1 No; Total = 5):
$G(t\_L) = 1 - \left(\left(\frac{4}{5}\right)^2 + \left(\frac{1}{5}\right)^2\right) = 1 - (0.8^2 + 0.2^2) = 1 - (0.64 + 0.04) = 1 - 0.68 = 0.3200$   
- **Right child** (8 Yes, 7 No; Total = 15):
$G(t\_R) = 1 - \left(\left(\frac{8}{15}\right)^2 + \left(\frac{7}{15}\right)^2\right) = 1 - \left(\frac{64}{225} + \frac{49}{225}\right) = 1 - \frac{113}{225} = \frac{112}{225} \approx 0.4978$   

</details>


</details>

<details>
<summary>Calculate the weighted Gini impurity for Candidate B. Single choice (1.5 points)</summary>

| Option   <br> |     Answer   <br> |
|:--------------|:------------------|
|      A   <br> | **0.4533**   <br> |
|      B   <br> |     0.5000   <br> |
|      C   <br> |     0.3200   <br> |
|      D   <br> |     0.4800   <br> |

<details>
<summary>Explanation</summary>

Using $G\_{\text{split}} = \frac{n\_L}{n} G(t\_L) + \frac{n\_R}{n} G(t\_R)$ with $n\_L = 5$, $n\_R = 15$, $n = 20$, $G(t\_L) = 0.3200$, and $G(t\_R) = \frac{112}{225} \approx 0.4978$:   
$G\_{\text{split}, B} = \frac{5}{20}(0.3200) + \frac{15}{20}(0.4978) = 0.25(0.3200) + 0.75(0.4978) = 0.0800 + 0.3733 = 0.4533$   

</details>


</details>

<details>
<summary>Which candidate should the decision tree select, and what is the reduction in Gini impurity compared with the parent node? Single choice (1.5 points)</summary>

| Option   <br> |                              Answer   <br> |
|:--------------|:-------------------------------------------|
|      A   <br> |     Candidate B, reduction = 0.0267   <br> |
|      B   <br> |     Candidate B, reduction = 0.1800   <br> |
|      C   <br> |     Candidate A, reduction = 0.0267   <br> |
|      D   <br> | **Candidate A, reduction = 0.1800**   <br> |

<details>
<summary>Explanation</summary>

A decision tree selects the split that achieves the **lowest weighted Gini impurity** (equivalently, the **largest reduction in Gini impurity** $\Delta G = G(\text{parent}) - G\_{\text{split}}$):   
- **Candidate A:** $\Delta G\_A = 0.4800 - 0.3000 = 0.1800$   
- **Candidate B:** $\Delta G\_B = 0.4800 - 0.4533 = 0.0267$   
   
Since $0.1800 > 0.0267$ (and $0.3000 < 0.4533$), the decision tree selects **Candidate A** with a reduction of **0.1800**.   

</details>


</details>


</details>

<details>
<summary>Multiclass Classification (10 points)</summary>

A model classifies customer support tickets into three categories:   
- **Class A:** Billing   
- **Class B:** Technical Support   
- **Class C:** Account Access   
   
For one ticket, the model produces the following logits:   
$o = (1, 2, 0)$   
The actual category is **Class C (Account Access)**.   
   
### Questions Begin Here   
<details>
<summary>Which class (A,B or C) is predicted by the model? Gap text (1.5 points)</summary>

**Answer:** **B**   
<details>
<summary>Explanation</summary>

The predicted class is the one with the highest logit (which also corresponds to the highest softmax probability, since the exponential function is strictly increasing):   
- **Class A:** $o\_A = 1$   
- **Class B:** $o\_B = 2$ (highest)   
- **Class C:** $o\_C = 0$   
   
$\hat{y} = \arg\max(o\_A, o\_B, o\_C) = \text{Class B}$   

</details>


</details>

<details>
<summary>Calculate the softmax probability for Class B. Single choice (2.5 points)</summary>

| Option   <br> |    Answer   <br> |
|:--------------|:-----------------|
|      A   <br> |     0.500   <br> |
|      B   <br> | **0.665**   <br> |
|      C   <br> |     0.900   <br> |
|      D   <br> |     0.245   <br> |

<details>
<summary>Explanation</summary>

Using the softmax function $P(y = k) = \frac{e^{o\_k}}{\sum\_j e^{o\_j}}$ with logits $o = (1, 2, 0)$:   
- $e^1 \approx 2.7183$   
- $e^2 \approx 7.3891$   
- $e^0 = 1.0000$   
- $\sum e^{o\_j} = e^1 + e^2 + e^0 \approx 2.7183 + 7.3891 + 1.0000 = 11.1073$   
   
$P(\text{Class B}) = \frac{e^2}{e^1 + e^2 + e^0} \approx \frac{7.3891}{11.1073} \approx 0.6652 \approx 0.665$   

</details>


</details>

<details>
<summary>What is the sum of the three softmax probabilities? Gap text (1 point)</summary>

**Answer:** **1**   
<details>
<summary>Explanation</summary>

The softmax function normalizes the logits into a valid probability distribution across all classes, so the probabilities always sum to **1**:   
$\sum\_{k} P(y = k) = \frac{e^{o\_A} + e^{o\_B} + e^{o\_C}}{e^{o\_A} + e^{o\_B} + e^{o\_C}} = 1$   
- $P(\text{Class A}) \approx 0.2447$   
- $P(\text{Class B}) \approx 0.6652$   
- $P(\text{Class C}) \approx 0.0900$   
- **Sum:** $0.2447 + 0.6652 + 0.0900 = 1$   

</details>


</details>

<details>
<summary>Calculate the average cross-entropy loss across both tickets using the natural logarithm. Round your answer to three decimal places. Single choice (2.5 points)</summary>

| Ticket   <br> | Actual class   <br> | Predicted probability of actual class   <br> |
|:--------------|:--------------------|:---------------------------------------------|
|      1   <br> |      Class B   <br> |                                 0.600   <br> |
|      2   <br> |      Class C   <br> |                                 0.400   <br> |

| Option   <br> |    Answer   <br> |
|:--------------|:-----------------|
|      A   <br> |     0.916   <br> |
|      B   <br> |     0.511   <br> |
|      C   <br> |     1.427   <br> |
|  **D**   <br> | **0.714**   <br> |

<details>
<summary>Explanation</summary>

The cross-entropy loss for a single observation with predicted probability $p\_i$ for the true class is $L\_i = -\ln(p\_i)$:   
- **Ticket 1:** $L\_1 = -\ln(0.600) \approx 0.5108$   
- **Ticket 2:** $L\_2 = -\ln(0.400) \approx 0.9163$   
   
Taking the average across both tickets:   
$L\_{\text{avg}} = \frac{L\_1 + L\_2}{2} = \frac{0.5108 + 0.9163}{2} = \frac{1.4271}{2} \approx 0.7136 \approx 0.714$   

</details>


</details>

<details>
<summary>Based on the initial scenario, Class C (Account Access) is the actual category. Which of the following probability distributions would produce the lowest cross-entropy loss? Each distribution is listed in the order (Class A, Class B, Class C). Single choice (2.5 points)</summary>

| Option   <br> |                 Answer   <br> |
|:--------------|:------------------------------|
|      A   <br> |     (0.40, 0.40, 0.20)   <br> |
|      B   <br> |     (0.70, 0.20, 0.10)   <br> |
|      C   <br> |     (0.20, 0.70, 0.10)   <br> |
|  **D**   <br> | **(0.10, 0.10, 0.80)**   <br> |

<details>
<summary>Explanation</summary>

For a single observation where **Class C** is the true class, the cross-entropy loss depends only on the predicted probability assigned to Class C:   
$L = -\ln(p\_C)$   
Because $-\ln(p\_C)$ decreases as $p\_C$ increases, the distribution that assigns the **highest probability to Class C** produces the lowest loss:   
- **(0.40, 0.40, 0.20):** $L = -\ln(0.20) \approx 1.609$   
- **(0.70, 0.20, 0.10):** $L = -\ln(0.10) \approx 2.303$   
- **(0.20, 0.70, 0.10):** $L = -\ln(0.10) \approx 2.303$   
- **(0.10, 0.10, 0.80):** $L = -\ln(0.80) \approx 0.223$ (lowest)   

</details>


</details>


</details>

<details>
<summary>Gradient Descent (5 points)</summary>

A machine learning model currently has two parameters:   
$w = 2.0, \quad b = 1.0$   
At the current iteration, the gradients of the objective function are:   
- $\frac{\partial J}{\partial w} = 4.0$   
- $\frac{\partial J}{\partial b} = -2.0$   
   
The learning rate is $\eta = 0.1$.   
   
### Questions Begin Here   
<details>
<summary>Calculate the updated value of $w$. Gap text (2 points)</summary>

**Answer:** **1.6**   
<details>
<summary>Explanation</summary>

Using the gradient descent update rule $w\_{\text{new}} = w - \eta \frac{\partial J}{\partial w}$ with $w = 2.0$, $\eta = 0.1$, and $\frac{\partial J}{\partial w} = 4.0$:   
$w\_{\text{new}} = 2.0 - 0.1(4.0) = 2.0 - 0.4 = 1.6$   

</details>


</details>

<details>
<summary>Calculate the updated value of $b$. Gap text (2 points)</summary>

**Answer:** **1.2**   
<details>
<summary>Explanation</summary>

Using the gradient descent update rule $b\_{\text{new}} = b - \eta \frac{\partial J}{\partial b}$ with $b = 1.0$, $\eta = 0.1$, and $\frac{\partial J}{\partial b} = -2.0$:   
$b\_{\text{new}} = 1.0 - 0.1(-2.0) = 1.0 + 0.2 = 1.2$   

</details>


</details>

<details>
<summary>Does the parameter $b$ increase or decrease after the update? Single choice (1 point)</summary>

| Option   <br> |       Answer   <br> |
|:--------------|:--------------------|
|      A   <br> |     Decrease   <br> |
|  **B**   <br> | **Increase**   <br> |

<details>
<summary>Explanation</summary>

Because the gradient $\frac{\partial J}{\partial b} = -2.0$ is negative, subtracting $\eta \frac{\partial J}{\partial b}$ adds a positive step to $b$:   
$b\_{\text{new}} = 1.0 - 0.1(-2.0) = 1.2 > 1.0$   
Therefore, $b$ **increases** from $1.0$ to $1.2$.   

</details>


</details>


</details>

### Programming Tasks (40 points)   
<details>
<summary>Random Forest (10 points)</summary>

<details>
<summary>The following Python program trains a Random Forest Regression model, evaluates its predictions using Mean Absolute Error (MAE), and calculates permutation feature importance. (Gap with dropdown (8 points))</summary>

Fill in the 8 missing parts by selecting the correct option for each gap. Each correct answer carries 1 point.   
### Completed Code   
```
from sklearn.datasets import load_diabetes

from sklearn.model_selection import train_test_split, cross_val_score, GridSearchCV

from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LinearRegression, Ridge
from sklearn.tree import DecisionTreeClassifier

from sklearn.metrics import accuracy_score, mean_squared_error, mean_absolute_error, precision_score, confusion_matrix

from sklearn.inspection import permutation_importance

# Load dataset
X, y = load_diabetes(return_X_y=True)

# Split data into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Create the Random Forest model
model = RandomForestRegressor(
    n_estimators=100,
    max_features="sqrt",
    random_state=42
)

# Train the model
model.fit(X_train, y_train)

# Make predictions
predictions = model.predict(X_test)

# Evaluate the model
mae = mean_absolute_error(y_test, predictions)
print("Test MAE:", mae)

# Calculate permutation feature importance
result = permutation_importance(
    model,
    X_test,
    y_test,
    scoring="neg_mean_absolute_error",
    n_repeats=10,
    random_state=42
)

# Display feature importance
print("Feature importance:", result.importances_mean)

# Display the number of predictions
print("Number of predictions:", len(predictions))

```
### Answers   
|     Gap   <br> |                          Answer   <br> |
|:---------------|:---------------------------------------|
| **(1)**   <br> |     `**RandomForestRegressor**`   <br> |
| **(2)**   <br> |                       `**fit**`   <br> |
| **(3)**   <br> |                   `**predict**`   <br> |
| **(4)**   <br> |       `**mean_absolute_error**`   <br> |
| **(5)**   <br> |    `**permutation_importance**`   <br> |
| **(6)**   <br> | `**"neg_mean_absolute_error"**`   <br> |
| **(7)**   <br> |          `**importances_mean**`   <br> |
| **(8)**   <br> |               `**predictions**`   <br> |

<details>
<summary>Explanation</summary>

- (1) `**RandomForestRegressor**`**:** `load_diabetes` is a regression dataset, and `RandomForestRegressor` is the only Random Forest model imported.   
- (2) **`fit`:** Trains the model on `X_train` and `y_train`.   
- (3) **`predict`:** Generates predictions on the test features `X_test`.   
- (4) **`mean_absolute_error`:** Computes the Mean Absolute Error (`mae`) between `y_test` and `predictions`.   
- (5) **`permutation_importance`:** Imported from `sklearn.inspection` to compute permutation feature importance.   
- (6) **`"neg_mean_absolute_error"`:** Scikit-learn's built-in scoring string for MAE (negated so higher values are better).   
- (7) **`importances_mean`:** Stores the mean importance of each feature across the `n_repeats=10` permutations.   
- (8) `**predictions**`**:** `len(predictions)` returns the total number of predicted values.   

</details>


</details>

<details>
<summary>When a Random Forest is used for a regression task, how are the predictions from its individual decision trees combined to produce the final prediction? Single choice (1 point)</summary>

| Option   <br> |                                                                                         Answer   <br> |
|:--------------|:------------------------------------------------------------------------------------------------------|
|      A   <br> | The trees are trained sequentially, with each tree correcting the errors of the previous tree.   <br> |
|      B   <br> |                                     The most frequently predicted numerical value is selected.   <br> |
|      C   <br> |                       The prediction from the tree with the lowest training error is selected.   <br> |
|  **D**   <br> |               **The predictions from all trees are averaged to produce the final prediction.**   <br> |

<details>
<summary>Explanation</summary>

In a **Random Forest Regressor**, each decision tree is trained independently on a bootstrap sample of the data, and the final prediction is the **mean (average)** of all individual tree predictions:   
$\hat{y} = \frac{1}{T} \sum\_{t=1}^{T} \hat{y}\_t$   
- **Option A** describes **boosting** (e.g., Gradient Boosting), not Random Forest (bagging).   
- **Option B** describes **majority voting**, which is used for classification tasks.   
- **Option C** ignores the ensemble benefit of combining all trees.   

</details>


</details>

<details>
<summary>In a Random Forest regression model, what does the n_estimators parameter control? Single choice (1 point)</summary>

| Option   <br> |                                                      Answer   <br> |
|:--------------|:-------------------------------------------------------------------|
|  **A**   <br> |      **The number of decision trees in the Random Forest.**   <br> |
|      B   <br> |                    The maximum depth of each decision tree.   <br> |
|      C   <br> | The minimum number of observations required in a leaf node.   <br> |
|      D   <br> |     The number of features randomly selected at each split.   <br> |

<details>
<summary>Explanation</summary>

`n_estimators` specifies the **number of decision trees** built in the ensemble (e.g., `n_estimators=100` trains 100 trees).   
- **Option B** is controlled by `max_depth`.   
- **Option C** is controlled by `min_samples_leaf`.   
- **Option D** is controlled by `max_features`.   

</details>


</details>


</details>

<details>
<summary>Gradient Descent (10 points)</summary>

<details>
<summary>Gap with dropdown (8 points)</summary>

<details>
<summary>Complete the Python program below by selecting the correct code for each of the 8 gaps. The program uses Batch Gradient Descent to learn the slope $w$ and intercept $b$ of a linear regression model.</summary>

The training objective is half the mean squared error:   
$J(w, b) = \frac{1}{2n} \sum\_{i=1}^{n} (w \cdot x\_i + b - y\_i)^2$   
### Completed Code   
```
import numpy as np

# Training data
X = np.array([1.0, 2.0, 3.0])
y = np.array([2.0, 3.0, 5.0])

# Initial parameters
w = 0.5
b = 1.5

learning_rate = 0.1
epochs = 10

# Gradient Descent algorithm
for epoch in range(epochs):

    # Calculate predictions
    y_pred = w * X + b

    # Calculate prediction errors
    error = y_pred - y

    # Calculate gradients
    dw = np.mean(error * X)
    db = np.mean(error)

    # Update parameters
    w = w - learning_rate * dw
    b = b - learning_rate * db

# Calculate final training loss
loss = 0.5 * np.mean((w * X + b - y) ** 2)

print("Final weight:", w)
print("Final bias:", b)
print("Final loss:", loss)

```
### Answers   
|     Gap   <br> |                                    Answer   <br> |
|:---------------|:-------------------------------------------------|
| **(1)**   <br> |          `**for epoch in range(epochs)**`   <br> |
| **(2)**   <br> |                           `**w * X + b**`   <br> |
| **(3)**   <br> |                          `**y_pred - y**`   <br> |
| **(4)**   <br> |                  `**np.mean(error * X)**`   <br> |
| **(5)**   <br> |                      `**np.mean(error)**`   <br> |
| **(6)**   <br> |              `**w - learning_rate * dw**`   <br> |
| **(7)**   <br> |              `**b - learning_rate * db**`   <br> |
| **(8)**   <br> | `**0.5 * np.mean((w * X + b - y) ** 2)**`   <br> |

<details>
<summary>Explanation</summary>

- (1) **`for epoch in range(epochs)`:** Loops through the gradient descent updates for `epochs = 10` iterations.   
- (2) **`w * X + b`:** Computes the linear model predictions $\hat{y} = wX + b$.   
- (3) **`y_pred - y`:** Computes the residual error $(\hat{y}\_i - y\_i)$ matching the objective function $J(w, b)$.   
- (4) **`np.mean(error * X)`:** Derivative with respect to $w$: $\frac{\partial J}{\partial w} = \frac{1}{n} \sum (\hat{y}\_i - y\_i) x\_i$.   
- (5) **`np.mean(error)`:** Derivative with respect to $b$: $\frac{\partial J}{\partial b} = \frac{1}{n} \sum (\hat{y}\_i - y\_i)$.   
- (6) **`w - learning_rate * dw`:** Updates $w$ in the opposite direction of its gradient.   
- (7) **`b - learning_rate * db`:** Updates $b$ in the opposite direction of its gradient.   
- (8) `0.5 * np.mean((w * X + b - y) ** 2)`**:** Evaluates the final objective $J(w, b) = \frac{1}{2n}\sum(w x\_i + b - y\_i)^2$ using the updated `w` and `b`. (If the dropdown uses `np.mean((w * X + b - y) ** 2) / 2` or `0.5 * np.mean(error ** 2)`*, pick the equivalent expression.)*   

</details>


</details>


</details>

<details>
<summary>What is the primary purpose of the learning rate ($\eta$) in Gradient Descent? Single choice (1 point)</summary>

| Option   <br> |                                                               Answer   <br> |
|:--------------|:----------------------------------------------------------------------------|
|      A   <br> |                                  It calculates the prediction error.   <br> |
|  **B**   <br> |                   **It controls the size of each parameter update.**   <br> |
|      C   <br> |                 It determines the number of parameters in the model.   <br> |
|      D   <br> | It determines the number of training samples used in each iteration.   <br> |

<details>
<summary>Explanation</summary>

In the gradient descent update rule $\theta\_{\text{new}} = \theta - \eta \frac{\partial J}{\partial \theta}$, the learning rate $\eta$ scales the gradient to control the **step size** of each parameter update.   
- **Too large:** Updates may overshoot the minimum and cause divergence.   
- **Too small:** Convergence will be very slow.   
- **Option D** describes the **batch size**, not the learning rate.   

</details>


</details>

<details>
<summary>In Gradient Descent, what does the negative gradient indicate? Single choice (1 point)</summary>

| Option   <br> |                                                                      Answer   <br> |
|:--------------|:-----------------------------------------------------------------------------------|
|  **A**   <br> | **The direction of the steepest local decrease in the objective function.**   <br> |
|      B   <br> |             The direction in which the training dataset should be shuffled.   <br> |
|      C   <br> |                              The direction of the highest prediction error.   <br> |
|      D   <br> |     The direction of the steepest local increase in the objective function.   <br> |

<details>
<summary>Explanation</summary>

The gradient $\nabla J(\theta)$ points in the direction of the **steepest local increase** of the objective function $J(\theta)$. Taking its negative, $-\nabla J(\theta)$, therefore points in the direction of the **steepest local decrease**, which is why Gradient Descent subtracts $\eta \nabla J(\theta)$ to minimize the loss.   

</details>


</details>


</details>

<details>
<summary>One hot encoding with Regression (10 points)</summary>

A real estate company wants to predict house prices using a dataset containing the following columns:   
- **area:** House area in square metres.   
- **age:** Age of the house in years.   
- **district:** Location of the house (Center, Suburb or Rural).   
- **price:** Actual house price.   
   
The following Python program performs data preparation, manual one-hot encoding, linear regression training and model evaluation. However, the program contains **10 errors**.   
The dataset should be divided into approximately **80% training data** and **20% test data**. The variable `split_point` must represent the number of training observations. The variable `train_idx` must contain the indices of the training observations, and `test_idx` must contain the indices of the test observations.   
Evaluate each numbered statement independently according to its intended role in the complete, corrected program. Do not classify a statement as incorrect solely because an earlier statement contains an error. Assume that `area`, `age` and `price` contain valid numerical values, that `district` contains only `Center`, `Suburb`, `Rural` or missing values, and that the training set contains at least one non-missing `district` value. `Center` is the reference category, represented by `0` in both indicator columns, so no separate `Center` column is needed.   
**Your task:** Carefully examine the complete Python program below. Identify exactly **10 incorrect numbered code statements** from the 20 statements provided. Select the corresponding statement numbers.   
### Original Code (with 10 errors)   
```
import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression

# Load dataset
df = pd.read_csv("houses.csv")

# Select features and target
# 01
X = df[["area", "age", "price"]]

# 02
y = df["price"]

# Split the dataset into training and testing sets
# 03
indices = np.random.permutation(len(df)

# 04
split_point = int(0.5 * len(df))

# 05
train_idx = indices[:split_point]

# 06
test_idx = indices[split_point:]

# 07
X_train = X.iloc[test_idx].copy()

# 08
X_test = X.iloc[train_idx].copy()

# 09
y_train = y.iloc[test_idx].copy()

# 10
y_test = y.iloc[train_idx].copy()

# Handle missing categorical values
# 11
district_mode = X_train["district"].mode()[0]

# 12
X_train["district"] = X_train["district"].fillna(district_mode)

# 13
X_test["district"] = X_test["district"].fillna(
    X_test["district"].mode()[0]
)

# Manually perform One-Hot Encoding
# 14
suburb_train = (X_train["district"] == "Suburb").astype(int)

# 15
rural_train = (X_train["district"] == "Rural").astype(int)

# 16
suburb_test = (X_test["district"] == "Suburb").astype(int)

# 17
rural_test = (X_test["district"] == "Rural").astype(int

# Combine numerical and encoded features
# 18
X_train_final = np.column_stack([
    X_train["area"],
    X_train["age"],
    suburb_train,
    rural_train
])

# 19
X_test_final = np.column_stack([
    X_test["area"],
    X_test["age"],
    suburb_test,
    rural_test
])

# Create and train the model
model = LinearRegression()

# 20
model.fit(X_test_final, y_test)

# Generate predictions
predictions = model.predict(X_test_final)

# Evaluate model
mae = np.mean(np.abs(y_test - predictions))

print("Test MAE:", mae)

```
### Incorrect Statements (Select these 10)   
| Statement   <br> |                                                                                                                                  Issue & Fix   <br> |
|:-----------------|:----------------------------------------------------------------------------------------------------------------------------------------------------|
|  **# 01**   <br> |                                                     Includes target `price` and omits `district`. Fix: `X = df[["area", "age", "district"]]`   <br> |
|  **# 03**   <br> |                                                  Syntax error (missing closing parenthesis). Fix: `indices = np.random.permutation(len(df))`   <br> |
|  **# 04**   <br> |                                                                       Uses 50% split instead of 80%. Fix: `split_point = int(0.8 * len(df))`   <br> |
|  **# 07**   <br> |                                                            Uses `test_idx` instead of `train_idx`. Fix: `X_train = X.iloc[train_idx].copy()`   <br> |
|  **# 08**   <br> |                                                              Uses `train_idx` instead of `test_idx`. Fix: `X_test = X.iloc[test_idx].copy()`   <br> |
|  **# 09**   <br> |                                                            Uses `test_idx` instead of `train_idx`. Fix: `y_train = y.iloc[train_idx].copy()`   <br> |
|  **# 10**   <br> |                                                              Uses `train_idx` instead of `test_idx`. Fix: `y_test = y.iloc[test_idx].copy()`   <br> |
|  **# 13**   <br> | Data leakage: imputes test set with test mode instead of training mode. Fix: `X_test["district"] = X_test["district"].fillna(district_mode)`   <br> |
|  **# 17**   <br> |                                  Syntax error (missing closing parenthesis). Fix: `rural_test = (X_test["district"] == "Rural").astype(int)`   <br> |
|  **# 20**   <br> |                                               Fits the model on test data instead of training data. Fix: `model.fit(X_train_final, y_train)`   <br> |

**Answers to select:** `01, 03, 04, 07, 08, 09, 10, 13, 17, 20`   

</details>

### PCA Scree Plot and Explained Variance (10 points)   
<details>
<summary>PCA Scree Plot and Explained Variance (10 points)</summary>

Complete the Python program by selecting the correct code statement for each of the six gaps.   
```
import numpy as np
import matplotlib.pyplot as plt

pve = np.array([0.35, 0.24, 0.18, 0.12, 0.07, 0.04])

```
The array contains the proportion of variance explained by six principal components. Complete the following program to generate a Scree Plot showing individual and cumulative explained variance.   
   
### Questions Begin Here   
<details>
<summary>PCA Scree Plot. Gap with dropdown (6 points)</summary>

|     Gap   <br> |                                      Answer   <br> |
|:---------------|:---------------------------------------------------|
| **(1)**   <br> |            `**np.arange(1, len(pve) + 1)**`   <br> |
| **(2)**   <br> |                        `**np.cumsum(pve)**`   <br> |
| **(3)**   <br> |                                   `**bar**`   <br> |
| **(4)**   <br> |                                  `**plot**`   <br> |
| **(5)**   <br> |                               `**axhline**`   <br> |
| **(6)**   <br> | `**np.argmax(cumulative_pve >= 0.90) + 1**`   <br> |

### Completed Code   
```
# 1. Create principal component numbers from 1 to 6
components = np.arange(1, len(pve) + 1)

# 2. Calculate cumulative explained variance
cumulative_pve = np.cumsum(pve)

# 3. Plot individual explained variance as vertical bars
plt.bar(components, pve, label="Individual PVE")

# 4. Plot cumulative explained variance
plt.plot(
    components,
    cumulative_pve,
    marker="o",
    label="Cumulative PVE"
)

# 5. Add the 90% reference line
plt.axhline(
    y=0.90,
    color="red",
    linestyle="--",
    label="90% threshold"
)

# Add chart labels
plt.xlabel("Principal Component")
plt.ylabel("Proportion of Variance Explained")
plt.title("PCA Scree Plot")
plt.legend()
plt.grid(True)

# 6. Find the minimum number of components required
# to explain at least 90% of the total variance
n_components = np.argmax(cumulative_pve >= 0.90) + 1

plt.show()

print("Required components:", n_components)

```
<details>
<summary>Explanation</summary>

- (1) **`np.arange(1, len(pve) + 1)`:** Creates component labels `[1, 2, 3, 4, 5, 6]`.   
- (2) **`np.cumsum(pve)`:** Computes cumulative variance `[0.35, 0.59, 0.77, 0.89, 0.96, 1.00]`.   
- (3) **`bar`:** Plots individual PVE as vertical bars.   
- (4) **`plot`:** Plots cumulative PVE as a line with markers.   
- (5) **`axhline`:** Draws the horizontal 90% reference line at `y=0.90`.   
- (6) **`np.argmax(cumulative_pve >= 0.90) + 1`:** Finds the first index meeting the 90% threshold (index `4` → `0.96`) and adds `1` for 1-based component count (`5`).   

</details>


</details>

<details>
<summary>The following graph shows the individual and cumulative proportion of variance explained by six principal components. Use the graph to answer the question. Single choice (2 points)</summary>

A researcher wants to retain the minimum number of principal components required to explain at least 90 percent of the total variance. Which option is correct?   
![graph](files\graph.png)    
| Option   <br> |                      Answer   <br> |
|:--------------|:-----------------------------------|
|  **A**   <br> | **5 principal components.**   <br> |
|      B   <br> |     3 principal components.   <br> |
|      C   <br> |     4 principal components.   <br> |
|      D   <br> |     6 principal components.   <br> |

<details>
<summary>Explanation</summary>

Looking at the cumulative PVE (green line) relative to the 90% threshold (red dashed line):   
- **4 principal components** explain **89%** ($0.35 + 0.24 + 0.18 + 0.12 = 0.89$), which is just below the 90% threshold.   
- **5 principal components** explain **96%** ($0.89 + 0.07 = 0.96$), which is the first point at or above 90%.   
   
Therefore, the minimum number of principal components required is **5**.   

</details>


</details>

<details>
<summary>If only the first three principal components are retained, what percentage of the total variance is not captured? Single choice (2 points)</summary>

![graph](files\graph.png)    
| Option   <br> |         Answer   <br> |
|:--------------|:----------------------|
|      A   <br> |     77 percent   <br> |
|      B   <br> |     11 percent   <br> |
|  **C**   <br> | **23 percent**   <br> |
|      D   <br> |     18 percent   <br> |

<details>
<summary>Explanation</summary>

The first three principal components capture a cumulative variance of:   
$0.35 + 0.24 + 0.18 = 0.77 \text{ (or } 77\%)$   
The percentage of total variance **not** captured is:   
$100\% - 77\% = 23\%$   

</details>


</details>


</details>

