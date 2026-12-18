---
# yaml-language-server: $schema=schemas\page.schema.json
Object type:
    - Page
Backlinks:
    - ds-assignment.md
Creation date: "2026-12-16T21:12:03Z"
Created by:
    - Atharva
Links:
    - files\eligibility_ds.pdf
    - files\eligibility_ds.ipynb
    - files\graph.png
Emoji: "\U0001F31F"
id: bafyreia66onaj3cyog7dz7lit4f2dlcxbfclrfsz262yxkkozhxemfnzbq
---
# Eligibility Test   
### Knowledge Questions (20 points)   
<details>
<summary>Data Science Impact</summary>

Please check whether the following statements are true or false.   
| Right   <br> | Wrong   <br> |                                                                                                                                                                 |
|:-------------|:-------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------|
|  True   <br> |              |    The Data Science lifecycle can be considered an extension or variation of the Scientific Method, incorporating exploratory analysis as a valid method   <br> |
|              | False   <br> | The GDPR aims to create a single, competitive market for data in Europe by facilitating data access and use while protecting European values and rights.   <br> |
|              | False   <br> |                                                                               In knowledge pyramid, information is defined as a set of abstract elements   <br> |
|              | False   <br> |                                           With recent advancement in field of Data Science and AI, human judgement is not necessary for decision-making.   <br> |

<details>
<summary>Explanation</summary>

1. **The Data Science lifecycle can be considered an extension or variation of the Scientific Method, incorporating exploratory analysis as a valid method** — **Right (True)**   
    - It follows the iterative hypothesis-and-testing structure of the scientific method while explicitly adding exploratory data analysis (EDA) to uncover patterns and generate new hypotheses.   
2. **The GDPR aims to create a single, competitive market for data in Europe by facilitating data access and use while protecting European values and rights.** — **Wrong (False)**   
    - That is the stated goal of the **European Data Strategy** (and related legislation like the Data Act and Data Governance Act).The **GDPR** focuses specifically on protecting individuals' personal data and privacy rights.   
   
3. **In knowledge pyramid, information is defined as a set of abstract elements** — **Wrong (False)**   
  - In the DIKW (Data–Information–Knowledge–Wisdom) pyramid, raw/abstract elements without context are **data** (or symbols). **Information** is data that has been processed, structured, and given context or meaning.   
4. **With recent advancement in field of Data Science and AI, human judgement is not necessary for decision-making.** — **Wrong (False)**   
  - Human judgment remains essential for domain context, ethical oversight, detecting bias, and making final accountability decisions.   

</details>


</details>

<details>
<summary>Big Data</summary>

Please check whether the following statements are true or false.   
| Right   <br> | Wrong   <br> |                                                                                                                                                   |
|:-------------|:-------------|:--------------------------------------------------------------------------------------------------------------------------------------------------|
|  True   <br> |              |            It is estimated that approximately 95% of Big Data consists of unstructured data formats such as text, video, images, and audio   <br> |
|              | False   <br> | Kate Crawford emphasizes that datasets are objective reflections of the social world that naturally remove subjective human interpretation   <br> |
|              | False   <br> |                                                                                          The max number of Vs in Big Data definition is 4.   <br> |
|              | False   <br> |                                      Validity refers to uncertainty in data quality (i.e., accuracy, provenance, relevant,and consistency)   <br> |

<details>
<summary>Explanation</summary>

1. **It is estimated that approximately 95% of Big Data consists of unstructured data formats such as text, video, images, and audio** — **Right (True)**   
    - A widely cited estimate in Big Data literature (e.g., Gandomi & Haider, 2015) places unstructured data—such as text, audio, video, and images—at around 95% of all Big Data.   
2. **Kate Crawford emphasizes that datasets are objective reflections of the social world that naturally remove subjective human interpretation** — **Wrong (False)**   
    - Crawford argues the exact opposite: datasets are *not* objective, but creations of human design that carry hidden biases from both collection and analysis.   
3. **The max number of Vs in Big Data definition is 4.** — **Wrong (False)**   
    - While Laney started with 3 V's and IBM popularized 4, the definition has been expanded to 5, 7, 10, and even more V's (such as Value, Variability, Visualization, and Validity).   
4. **Validity refers to uncertainty in data quality (i.e., accuracy, provenance, relevant, and consistency)** — **Wrong (False)**   
    - That is the definition of **Veracity** (the trustworthiness and uncertainty of data). **Validity** specifically refers to whether the data is correct and appropriate for its intended use.   

</details>


</details>

<details>
<summary>Supporting infrastructure</summary>

Please check whether the following statements are true or false.   
| Right   <br> | Wrong   <br> |                                                                                                                                                                                   |
|:-------------|:-------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
|              | False   <br> | Scale-up refers to spreading data and computation across many standard computers, whereas scale-out refers to increasing the capacity (CPU, RAM, disk) of a single machine   <br> |
|  True   <br> |              |                            A distributed system is a model in which components located on networked computers communicate and coordinate their actions by passing messages   <br> |
|  True   <br> |              |                                                                                         Master Node or Name node could become a bottleneck in the distributed file system.   <br> |
|              | False   <br> |                                                                               GFS (Google File System) operates better with multiple small files than with one big dataset   <br> |

<details>
<summary>Explanation</summary>

1. **Scale-up refers to spreading data and computation across many standard computers, whereas scale-out refers to increasing the capacity (CPU, RAM, disk) of a single machine** — **Wrong (False)**   
    - It is the reverse: **scale-up** (vertical scaling) upgrades a single machine's hardware, while **scale-out** (horizontal scaling) distributes the workload across multiple standard machines.   
2. **A distributed system is a model in which components located on networked computers communicate and coordinate their actions by passing messages** — **Right (True)**   
    - This is the standard textbook definition of a distributed system.   
3. **Master Node or Name node could become a bottleneck in the distributed file system.** — **Right (True)**   
    - Because the Master/NameNode manages all metadata and coordinates client requests, heavy metadata traffic or a huge number of files can overload it and limit overall system throughput.   
4. **GFS (Google File System) operates better with multiple small files than with one big dataset** — **Wrong (False)**   
    - GFS is optimized for a smaller number of very large files (using large chunk sizes like 64 MB). Storing many small files creates heavy metadata overhead on the Master node and wastes resources.   

</details>


</details>

<details>
<summary>CAP theorem</summary>

Please check whether the following statements are true or false.   
| Right   <br> | Wrong   <br> |                                                                                                                                                                      |
|:-------------|:-------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------|
|  True   <br> |              |                                                                                The CAP theorem focuses on consistency, availability, and partition tolerance.   <br> |
|  True   <br> |              |                                                                                    Partition tolerance means that the system is resistant to network failures   <br> |
|              | False   <br> |                                         In the CAP Theorem, **Consistency** is defined as guaranteeing that all clients can always read and write at any time   <br> |
|              | False   <br> | According to Eric Brewer's CAP Theorem, a distributed web system can easily guarantee Consistency, Availability, and Partition Tolerance all at the same time   <br> |

<details>
<summary>Explanation</summary>

1. **The CAP theorem focuses on consistency, availability, and partition tolerance.** — **Right (True)**   
    - CAP is literally an acronym for **C**onsistency, **A**vailability, and **P**artition tolerance.   
2. **Partition tolerance means that the system is resistant to network failures** — **Right (True)**   
    - Partition tolerance means the system continues to operate even when network failures (partitions) drop or delay messages between nodes.   
3. **In the CAP Theorem, Consistency is defined as guaranteeing that all clients can always read and write at any time** — **Wrong (False)**   
    - That is the definition of **Availability**. **Consistency** means that every read receives the most recent write (all nodes see the same data at the same time).   
4. **According to Eric Brewer's CAP Theorem, a distributed web system can easily guarantee Consistency, Availability, and Partition Tolerance all at the same time** — **Wrong (False)**   
    - The theorem states the opposite: a distributed system can guarantee **at most two** of the three properties simultaneously (when a network partition occurs, you must choose between Consistency and Availability).   

</details>


</details>

<details>
<summary>Data Wrangling</summary>

Please check whether the following statements are true or false.   
| Right   <br> | Wrong   <br> |                                                                                                                                                                                 |
|:-------------|:-------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
|              | False   <br> |                          Equi-width binning divides an attribute's range into N intervals such that each interval contains approximately the same number of data samples   <br> |
|              | False   <br> |                       In data pre-processing, "Data Integration" is defined as the task of filling in missing values and removing duplicate entries within a single file   <br> |
|              | False   <br> |                                                                                                                         Data pre-processing is the same as data cleaning   <br> |
|  True   <br> |              | According to the "tidy" data principle, a tabular dataset is tidy if each variable has its own column, each observation has its own row, and each value has its own cell   <br> |

<details>
<summary>Explanation</summary>

1. **Equi-width binning divides an attribute's range into N intervals such that each interval contains approximately the same number of data samples** — **Wrong (False)**   
    - That describes **equi-depth** (or equi-frequency) binning. **Equi-width** binning divides the range into NNN intervals of equal *size/width*, regardless of how many samples fall into each bin.   
2. **In data pre-processing, "Data Integration" is defined as the task of filling in missing values and removing duplicate entries within a single file** — **Wrong (False)**   
    - Filling in missing values and removing duplicates is **Data Cleaning**. **Data Integration** is the process of combining data from multiple different sources into a single, coherent dataset.   
3. **Data pre-processing is the same as data cleaning** — **Wrong (False)**   
    - Data cleaning is only one step within data pre-processing. Pre-processing is a broader stage that also includes data integration, transformation (e.g., normalization, encoding), and reduction.   
4. **According to the "tidy" data principle, a tabular dataset is tidy if each variable has its own column, each observation has its own row, and each value has its own cell** — **Right (True)**   
    - This is the exact definition of Hadley Wickham's three rules for tidy data.   

</details>


</details>

<details>
<summary>Data Mining</summary>

Please check whether the following statements are true or false.   
| Right   <br> | Wrong   <br> |                                                                                                                                                                  |
|:-------------|:-------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------|
|              | False   <br> |           CRISP-DM is a framework that consists of 6 phases: Business understanding, Data Collection, Data Preparation, Modeling, Evaluation, Deployment.   <br> |
|              | False   <br> |                                                                        Normalisation/Standardisation smoothes all values above upper or lower thresholds.   <br> |
|              | False   <br> |       Association rule mining (co-occurrence grouping) is considered a supervised data mining technique because it requires pre-labeled target attributes   <br> |
|              | False   <br> | Principal Components Analysis (PCA) aggregates attributes into principal components, which always improves the direct human interpretability of the model   <br> |

<details>
<summary>Explanation</summary>

1. **CRISP-DM is a framework that consists of 6 phases: Business understanding, Data Collection, Data Preparation, Modeling, Evaluation, Deployment.** — **Wrong (False)**   
    - The second phase of CRISP-DM is **Data Understanding**, not *Data Collection*. (Data collection is just one task within Data Understanding.)   
2. **Normalisation/Standardisation smoothes all values above upper or lower thresholds.** — **Wrong (False)**   
    - Normalization and standardization rescale values to a common range (such as [0,1][0, 1][0,1] or a mean of 0 and standard deviation of 1). Capping values at upper or lower thresholds is **clipping** (or Winsorization), not normalization/standardization.   
3. **Association rule mining (co-occurrence grouping) is considered a supervised data mining technique because it requires pre-labeled target attributes** — **Wrong (False)**   
    - Association rule mining is an **unsupervised** technique—it discovers frequent itemsets and co-occurrence patterns without any pre-labeled target variable.   
4. **Principal Components Analysis (PCA) aggregates attributes into principal components, which always improves the direct human interpretability of the model** — **Wrong (False)**   
    - PCA generally *reduces* direct human interpretability because each principal component is an abstract linear combination of multiple original features rather than a single, intuitive attribute.   

</details>


</details>

<details>
<summary>Text Mining</summary>

Please check whether the following statements are true or false.   
| Right   <br> | Wrong   <br> |                                                                                                                                                                        |
|:-------------|:-------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------|
|              | False   <br> |                                Sentiment Analysis is a field within NLP that builds systems that try to identify and extract factual information from the text.   <br> |
|  True   <br> |              |                                           Entity Disambiguation is the process of identifying the correct, real-world entity that a mention in a text refers to   <br> |
|  True   <br> |              | LDA is a topic extraction model based on the assumptions that each document is a mixture of a small number of topics and each word is drawn from a single topic   <br> |
|              | False   <br> |  Stemming and lemmatisation are identical techniques that both rely strictly on stripping word suffixes without consulting dictionary rules or semantic context   <br> |

<details>
<summary>Explanation</summary>

1. **Sentiment Analysis is a field within NLP that builds systems that try to identify and extract factual information from the text.** — **Wrong (False)**   
    - Sentiment analysis focuses on identifying and extracting *subjective* information (opinions, emotions, attitudes, and polarity), not objective or factual information.   
2. **Entity Disambiguation is the process of identifying the correct, real-world entity that a mention in a text refers to** — **Right (True)**   
    - Entity disambiguation resolves ambiguous mentions (for example, determining whether "Apple" refers to the tech company or the fruit) by mapping them to the specific real-world entity.   
3. **LDA is a topic extraction model based on the assumptions that each document is a mixture of a small number of topics and each word is drawn from a single topic** — **Right (True)**   
    - Latent Dirichlet Allocation (LDA) assumes every document is a probabilistic mixture of topics, and each individual word in that document is generated from one of those topics.   
4. **Stemming and lemmatisation are identical techniques that both rely strictly on stripping word suffixes without consulting dictionary rules or semantic context** — **Wrong (False)**   
    - That only describes **stemming**, which uses heuristic rules to chop off word endings. **Lemmatisation** uses a dictionary and morphological/contextual analysis (such as part of speech) to reduce a word to its valid base form (lemma).   

</details>


</details>

<details>
<summary>NLP</summary>

Please check whether the following statements are true or false.   
| Right   <br> | Wrong   <br> |                                                                                                                                                                |
|:-------------|:-------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------|
|              | False   <br> | Entity management is converting human language (text) into numerical formats (vectors, numbers) that computers understand, capturing semantic/syntactic   <br> |
|  True   <br> |              |                Entity classification sorts entities Into a set of predefined categories of interest, for example:  Person, location, organisation, etc.   <br> |
|              | False   <br> |                                                        Reducing words   "curating", "curated", "curator" to the form "curate" in an example of Stemming   <br> |
|              | False   <br> |                                                   Reducing words   "curating", "curated", "curator" to the form "curat" in an example of  Lemmatization   <br> |

<details>
<summary>Explanation</summary>

1. **Entity management is converting human language (text) into numerical formats (vectors, numbers) that computers understand, capturing semantic/syntactic** — **Wrong (False)**   
    - Converting text into numerical vectors that capture semantic and syntactic meaning is **word embedding** (or text vectorization/representation), not entity management.   
2. **Entity classification sorts entities Into a set of predefined categories of interest, for example: Person, location, organisation, etc.** — **Right (True)**   
    - In Named Entity Recognition (NER), entity classification assigns identified mentions to predefined categories like Person, Location, and Organization.   
3. **Reducing words "curating", "curated", "curator" to the form "curate" in an example of Stemming** — **Wrong (False)**   
    - Reducing words to their valid dictionary base form (*curate*) is **lemmatization**, not stemming.   
4. **Reducing words "curating", "curated", "curator" to the form "curat" in an example of Lemmatization** — **Wrong (False)**   
    - Stripping suffixes down to a truncated root that is not necessarily a valid word (*curat*) is **stemming**, not lemmatization.   

</details>


</details>

<details>
<summary>Data Management</summary>

Please check whether the following statements are true or false.   
| Right   <br> | Wrong   <br> |                                                                                                                                                                                                                 |
|:-------------|:-------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
|              | False   <br> | At "**Conceptualize**" stage of DCC model, researchers should work with information specialists to evaluate and identify which data it is legal, appropriate, and valuable to curate over the long term.   <br> |
|  True   <br> |              |                                         In the DCC lifecycle model, "Conceptualise" is the first sequential stage where researchers define research questions, design experiments, and plan data capture   <br> |
|  True   <br> |              |                                                                                      DAMA stands for the Data Management Association issues Certified Data Management Professional (CDMP) certification.   <br> |
|              | False   <br> |                                                                                                         Plan - Acquire - Prepare - Analyze - Preserve - Discover are stages of Geospatial Data Lifecycle   <br> |

<details>
<summary>Explanation</summary>

1. **At "Conceptualize" stage of DCC model, researchers should work with information specialists to evaluate and identify which data it is legal, appropriate, and valuable to curate over the long term.** — **Wrong (False)**   
    - Evaluating data and selecting what is legal, appropriate, and valuable for long-term curation is the **Appraise and Select** stage of the DCC Curation Lifecycle Model, not *Conceptualise*.   
2. **In the DCC lifecycle model, "Conceptualise" is the first sequential stage where researchers define research questions, design experiments, and plan data capture** — **Right (True)**   
    - *Conceptualise* is the first sequential action in the DCC model, covering the conception and planning of data creation, capture methods, and storage options.   
3. **DAMA stands for the Data Management Association issues Certified Data Management Professional (CDMP) certification.** — **Right (True)**   
    - DAMA (Data Management Association International) is the professional organization that publishes the DMBOK and administers the Certified Data Management Professional (CDMP) certification.   
4. **Plan - Acquire - Prepare - Analyze - Preserve - Discover are stages of Geospatial Data Lifecycle** — **Wrong (False)**   
    - Those stages closely resemble general scientific data lifecycles (such as the USGS Science Data Lifecycle or DataONE).The standard **Geospatial Data Lifecycle** (under OMB Circular A-16) consists of 7 stages: *Define/Inventory, Inventory/Evaluate, Obtain, Access, Maintain, Use/Evaluate,* and *Archive*.   

</details>


</details>

<details>
<summary>Business Context</summary>

Please check whether the following statements are true or false.   
| Right   <br> | Wrong   <br> |                                                                                                                                                                                                                                                        |
|:-------------|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
|              | False   <br> |                                                                                                                  Traditional Business Intelligence (BI) dashboards are primarily forward-looking tools designed to predict future market trends   <br> |
|              | False   <br> |                                                                                                                                                                            In Analytical Maturity Model (DELTA) A stands for  data Availability   <br> |
|  True   <br> |              | Analytics and business intelligence (ABI) is an umbrella term that includes the applications, infrastructure and tools, and best practices that enable access to and analysis of information to improve and optimize decisions and performance.   <br> |
|              | False   <br> |                                                                                                                       Digital transformation refers to the task of using digital technologies to transform individual institutional operations.   <br> |

<details>
<summary>Explanation</summary>

1. **Traditional Business Intelligence (BI) dashboards are primarily forward-looking tools designed to predict future market trends** — **Wrong (False)**   
    - Traditional BI is primarily *backward-looking* (descriptive analytics), focusing on reporting and visualizing historical data to understand what happened. Predicting future trends falls under predictive analytics and data science.   
2. **In Analytical Maturity Model (DELTA) A stands for data Availability** — **Wrong (False)**   
    - In Davenport's DELTA model, the acronym stands for **D**ata, **E**nterprise, **L**eadership, **T**argets, and **A**nalysts—so **A** stands for **Analysts**, not data availability.   
3. **Analytics and business intelligence (ABI) is an umbrella term that includes the applications, infrastructure and tools, and best practices that enable access to and analysis of information to improve and optimize decisions and performance.** — **Right (True)**   
    - This is the standard Gartner definition of Analytics and Business Intelligence (ABI).   
4. **Digital transformation refers to the task of using digital technologies to transform individual institutional operations.** — **Wrong (False)**   
    - Using digital technologies to transform *individual* institutional operations is the definition of **digitalization**.**Digital transformation** goes further, involving deep, coordinated shifts in culture, workforce, and technology to transform an organization's overall strategic direction, business model, and value proposition.   

</details>


</details>

### Data Mining (20 points)   
[Eligibility_DS](files\eligibility_ds.pdf)    
[Eligibility_DS](files\eligibility_ds.ipynb)    
### Text Mining (10 points)   
<details>
<summary>Named Entity Recognition</summary>

You are given a short text. Mark all named entities.   
Marking something that is not a Named Entity will result in losing points for this task. Of course, your total for the tasks **can not** go below 0.   
`Grace Brewster Hopper` was an `american`  `computer scientist`, `mathematician`, and `United States Navy`  rear `Admiral` . `Grace Murray` was born in `New York City`. She was the `eldest`  of three children. Her parents, `Walter Fletcher Murray` and Mary Campbell Van Horne, were of Scottish and Dutch `descent`, and attended `West End Collegiate Church`. Her `great-grandfather`, `Alexander Wilson Russell`  was an `Admiral`  in the `US Navy`.   
- **Grace Brewster Hopper**   
- **United States Navy**   
- **Grace Murray**   
- **New York City**   
- **Walter Fletcher Murray**   
- **West End Collegiate Church**   
- **Alexander Wilson Russell**   
- **US Navy**   
   
<details>
<summary>Explanation</summary>

**Check these (8):**   
- **Grace Brewster Hopper**   
- **United States Navy**   
- **Grace Murray**   
- **New York City**   
- **Walter Fletcher Murray** (already checked)   
- **West End Collegiate Church**   
- **Alexander Wilson Russell**   
- **US Navy**   
   
**Borderline (1):**   
- **american** — In standard NER (like spaCy/OntoNotes), nationalities are named entities ( `NORP`/ `MISC`), so **check it** unless your lecture slides strictly limited NER to only Person, Organization, and Location.   
   
**Leave unchecked (7):**   
- **computer scientist**   
- **mathematician**   
- **Admiral** (both instances)   
- **eldest**   
- **descent**   
- **great-grandfather**   
   
Both of the two dominant NER standards count nationalities like **american** as named entities:   
- **OntoNotes 5.0 (used by spaCy):** Labels nationalities under `**NORP**` (Nationalities or Religious or Political groups).   
- **CoNLL-2003:** Labels nationalities and adjectival affiliations (like *American* or *Italian*) under `**MISC**` (Miscellaneous).   
   
So by standard NER rules, check `**american**`   

</details>

   

</details>

<details>
<summary>Tokenization</summary>

You are given 3 documents.   
- **D1**: coding is fun learning   
- **D2**: learning improves skills   
- **D3**: coding improves learning. learning is fun.   
   
Tokenize these documents. You can ignore the punctuation, skip Steaming and Lemmatization. Do not remove Stop words.   
| Option   <br> |                                            Answer   <br> |
|:--------------|:---------------------------------------------------------|
|      A   <br> |                          coding, learning, skills   <br> |
|      B   <br> | coding, fun, learning, improves, skills, learning   <br> |
|      C   <br> |              code, be, fun, learn, improve, skill   <br> |
|  **D**   <br> |   **coding, is, fun, learning, improves, skills**   <br> |
|      E   <br> |           coding, fun, learning, improves, skills   <br> |

<details>
<summary>Explanation</summary>

**coding, is, fun, learning, improves, skills**   
- **Stop words kept:** `is` stays in.   
- **No stemming/lemmatization:** `coding`, `learning`, `improves`, and `skills` remain in their original forms.   
- **Unique tokens (vocabulary):** duplicates like `learning` are only listed once.   

</details>


</details>

<details>
<summary>Term frequency</summary>

You are given 3 documents.   
- **D1**: coding is fun learning   
- **D2**: learning improves skills   
- **D3**: coding improves learning. learning is fun.   
   
Fill the Document term matrix, Take the TF (from TF-IDF) with in a document as a weight. Consider the tokens as you defined them in previous tasks.   
**Note: the answers can have up to 2 decimal places.  Decimals need to be separated by full stop (.), not by comma (,)**   
| **Document**   <br> | **coding**   <br> | **is**   <br> | **fun**   <br> | **learning**   <br> | **improves**   <br> | **skills**   <br> |
|:--------------------|:------------------|:--------------|:---------------|:--------------------|:--------------------|:------------------|
|       **D1**   <br> |       0.25   <br> |   0.25   <br> |    0.25   <br> |         0.25   <br> |            0   <br> |          0   <br> |
|       **D2**   <br> |          0   <br> |      0   <br> |       0   <br> |         0.33   <br> |         0.33   <br> |       0.33   <br> |
|       **D3**   <br> |       0.17   <br> |   0.17   <br> |    0.17   <br> |         0.33   <br> |         0.17   <br> |          0   <br> |

<details>
<summary>Explanation</summary>

Using the standard normalized Term Frequency formula ($\text{TF} = \frac{\text{term count in document}}{\text{total words in document}}$):   
- **D1** (4 words): `coding`, `is`, `fun`, `learning`   
- **D2** (3 words): `learning`, `improves`, `skills`   
- **D3** (6 words): `coding`, `improves`, `learning`, `learning`, `is`, `fun`   

</details>


</details>

### Prob and Stats (20 points)   
<details>
<summary>Types of Data</summary>

Match given examples with the types of data.   
|                                           Example   <br> | Type of Data   <br> |
|:---------------------------------------------------------|:--------------------|
|                                        Hair color   <br> |      Nominal   <br> |
|                                    Place of birth   <br> |      Nominal   <br> |
| Answers to 5-points scale questions for agreement   <br> |      Ordinal   <br> |
|                           Time on a 12-hour clock   <br> |     Interval   <br> |
|                                  degree in Kelvin   <br> |        Ratio   <br> |
|                              Revenue of a company   <br> |        Ratio   <br> |


</details>

<details>
<summary>CDF</summary>

![graph](files\graph.png)    

</details>

<details>
<summary>Shape of Distribution</summary>

Which of the following are true?   
| Option   <br> |                                                                             Answer   <br> |
|:--------------|:------------------------------------------------------------------------------------------|
|  **A**   <br> |                               **Kurtosis quantifies how peaky a distribution is.**   <br> |
|  **B**   <br> |                                        **A normal distribution has Kurtosis of 0**   <br> |
|  **C**   <br> | **A distribution more peaked than a Normal distribution has a positive kurtosis.**   <br> |
|      D   <br> |                                   Skewness quantifies how peaky a distribution is.   <br> |
|      E   <br> |                    Value -0.8 for the skewness indicates that data is skewed right   <br> |
|  **F**   <br> |                 **Value 0.8 for the skewness indicates that data is skewed right**   <br> |


</details>

<details>
<summary>Confidence Interval</summary>

Six different brands of Greek yogurt were randomly selected. The grams of protein per serving are as follows: **12; 14; 11; 13; 15; 13**.   
The underlying distribution is approximately normal.   
**For calculating the 90% confidence interval, fill the following gaps:**   
**Note: the answers can have up to 3 decimal places**   
**Sample Data:** 12, 14, 11, 13, 15, 13 ($n = 6$, approximately normal)   
- Sample standard deviation ($s$) = $\sqrt{2} \approx 1.414$   
- Standard error ($SE$) = $s / \sqrt{n} = \sqrt{2} / \sqrt{6} \approx 0.577$   
|                                      <br>Question   <br> |                                    Answer   <br> |
|:---------------------------------------------------------|:-------------------------------------------------|
|                                      Type of test   <br> | `t`-test (small sample, $\sigma$ unknown)   <br> |
|                       Alpha ($\alpha$) for 90% CI   <br> |                                     `0.1`   <br> |
|                           Sample mean ($\bar{x}$)   <br> |                                      `13`   <br> |
|                 Degrees of freedom ($df = n - 1$)   <br> |                                       `5`   <br> |
|        Critical value ($t\_{0.05, 5}$ for 90% CI)   <br> |                                   `2.015`   <br> |
| 95% Confidence Interval ($t\_{0.025, 5} = 2.571$)   <br> |                          `[11.52, 14.48]`   <br> |
|        *(90% Confidence Interval, for reference)*   <br> |                        `*[11.84, 14.16]*`   <br> |


</details>

<details>
<summary>Expected value</summary>

A candidate is taking a **25-question** multiple-choice driving test where each question has **five choices**, and is guessing randomly on every question.   
What is the expected value (of correct answers) if all questions are answered randomly?   
Expected Value: **5**   
For a binomial distribution, $E(X) = n \cdot p = 25 \times \frac{1}{5} = 5$.   

</details>

<details>
<summary>Types of Errors</summary>

### Types of Errors   
- **Type I Error (False Positive):** Rejecting a true null hypothesis ($H\_0$).   
- **Type II Error (False Negative):** Failing to reject a false null hypothesis ($H\_0$).   
|                                                                                                                                                                 <br>Scenario   <br> |    Error Type   <br> |
|:------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:---------------------|
|                                                                                Fraud detection team identifies transaction as legit, but the transaction is actually a Fraud   <br> | Type II Error   <br> |
|                                                                                                            A COVID-19 test showing a negative result for an infected person.   <br> | Type II Error   <br> |
| A website testing a new feature concludes that a change has no impact on conversion rates, when in fact it does, but the sample size was too small to detect the difference.   <br> | Type II Error   <br> |
|                                                                                                             An email from a mailing list in university is identified as spam   <br> |  Type I Error   <br> |


</details>

### Hypnosis testing (10 points)   
<details>
<summary>Null and Alternative hypothesis</summary>

During a discussion among medical doctors, one specialist stated that people having heart disease will have on average a resting blood pressure higher than 130 mm Hg. To test this claim, an actual experiment has been conducted, in which they have taken samples of 166 patients that have heart disease and measured 76 attributes including the resting blood pressure so that they can better understand the factors of the disease.   
What would be the correct null and alternative hypothesis in this case?   
| Option   <br> |                                                                                 Answer   <br> |
|:--------------|:----------------------------------------------------------------------------------------------|
|  **A**   <br> |   **H0: mean of blood pressure ≤ 130 mm HG<br>H1: mean of blood pressure > 130 mm HG**   <br> |
|      B   <br> |      H0: mean of blood pressure >= 130 mm HG<br>H1: mean of blood pressure < 130 mm HG   <br> |
|      C   <br> |       H0: mean of blood pressure < 130 mm HG<br>H1: mean of blood pressure = 130 mm HG   <br> |

<details>
<summary>Explanation</summary>

**$H\_0$: mean of blood pressure <= 130 mm HG**   
**$H\_1$: mean of blood pressure > 130 mm HG**   
The specialist's claim ("higher than 130 mm Hg") is a strict inequality, so it goes into the alternative hypothesis ($H\_1$), while the null hypothesis ($H\_0$) takes the complement including the equality ($\le$).   

</details>

   

</details>

<details>
<summary>P-value</summary>

Given a sample size of 1**00 employees**, with working hours mean of **39 hours a week** and a standard deviation of 3 **hours.**   
Consider the following null and alternative hypotheses:   
- h0 = mean\_working\_hours ≥ 38.5 hours   
- h1 = mean\_working\_hours < 38.5 hours   
   
Calculate the following:   
  $Z = \frac{[1] - [2]}{[3]} = [4]$   
  - [1] = **39**   
  - [2] = **38.5**   
  - [3] = **0.3**   
  - [4] = **1.6667**   
   
  What is the p-value for the calculated Z-score?   
  **0.9522**   
  **Note:** the answers can have up to 4 decimal places. Decimals need to be separated by full stop (.), not by comma (,)   
<details>
<summary>Explanation</summary>

### Z-Test & P-Value Calculation   
Given:   
- Sample size ($n$) = 100   
- Sample mean ($\bar{x}$) = 39   
- Standard deviation ($\sigma$) = 3   
- Hypothesized mean ($\mu\_0$) = 38.5   
   
\*\*Hypotheses (Left-Tailed Test):   
- $H\_0: \mu \ge 38.5$   
- $H\_1: \mu < 38.5$   
   
Formula:
$Z = \frac{\bar{x} - \mu\_0}{\sigma / \sqrt{n}}$   
Values:   
- [1] = \`39\` (sample mean)   
- [2] = \`38.5\` (hypothesized mean)   
- [3] = \`0.3\` (standard error: $3 / \sqrt{100}$)   
- [4] = \`1.6667\` (Z-score: $0.5 / 0.3$)   
   
**P-Value:**
0.9522 (or `0.9525` using a 2-decimal Z-table for $Z = 1.67$)   
Since $H\_1$ is $<$, this is a left-tailed test: $p = P(Z < 1.6667)$.   

</details>


</details>

### Data science use cases (20 points)   
<details>
<summary>Matching AI Use Cases at Netflix</summary>

|                                                    Use Case   <br> |                                                                                                     Description   <br> |
|:-------------------------------------------------------------------|:-----------------------------------------------------------------------------------------------------------------------|
|                    Personalization of Movie Recommendations   <br> |                                Recommending content based on the watching history of users with similar tastes.   <br> |
| Auto-Generation and Personalization of Thumbnails / Artwork   <br> | Annotating and ranking video frames to identify thumbnails with the highest likelihood of resulting in a click.   <br> |
|     Location Scouting for Movie Production (Pre-Production)   <br> |                                          Using data to help decide on where and when best to shoot a movie set.   <br> |
|                             Movie Editing (Post-Production)   <br> |                        Using historical data to predict when manual quality control checks are most beneficial.   <br> |
|                                           Streaming Quality   <br> |                    Using past viewing data to predict bandwidth usage for faster load times during peak demand.   <br> |


</details>

<details>
<summary>Impact of Image Preprocessing on CNN Performance in Medical Diagnostics</summary>

Which statements are true or false in context of application of CNNs in medical image analysis and the impact of image preprocessing on their performance?   
| True   <br> | False   <br> |                                                                                                                                     |
|:------------|:-------------|:------------------------------------------------------------------------------------------------------------------------------------|
| True   <br> |              |       Deep learning convolutional neural networks (CNNs) can be used to analyze dermoscopic images for melanoma recognition.   <br> |
| True   <br> |              |              Removing surgical skin markings from dermoscopic images can improve the accuracy of CNNs in melanoma detection.   <br> |
| True   <br> |              |      The study found that CNNs achieved the highest diagnostic performance when images were cropped to remove skin markings.   <br> |
|             | False   <br> | The presence of surgical skin markings in dermoscopic images does not affect the performance of CNNs in diagnosing melanoma.   <br> |


</details>

<details>
<summary>Image Preprocessing</summary>

Base on the paper by Winkler et al. answer the following questions about Enhancing CNN Performance Through Image Preprocessing.   
|                                                                                                          Question   <br> |                                                  Answer   <br> |
|:-------------------------------------------------------------------------------------------------------------------------|:---------------------------------------------------------------|
| What is the effect of including irrelevant features, such as surgical skin markings, in training images for CNNs?   <br> |                It can lead to increased false positives   <br> |
|                    Which of the following is a common technique to improve the performance of CNNs on image data?   <br> |            Removing irrelevant features from the images   <br> |
|                      What is the primary purpose of using convolutional neural networks (CNNs) in image analysis?   <br> | To automatically detect and classify patterns in images   <br> |


</details>

<details>
<summary>Understanding MapReduce Patterns</summary>

Which of the following is a common pattern used in the MapReduce programming model?   
| Option   <br> |             Answer   <br> |
|:--------------|:--------------------------|
|  **A**   <br> | **Data Shuffling**   <br> |
|      B   <br> |    Data Encryption   <br> |
|      C   <br> | Data Visualization   <br> |
|      D   <br> |   Data Compression   <br> |

Shuffling (and sorting) is a core phase/pattern in MapReduce that groups intermediate key-value pairs by key and redistributes them from the Mappers to the appropriate Reducers.   

</details>

<details>
<summary>BIN model</summary>

Based on the paper by Ville A. Satopää et al.,  define what is true or false for the BIN model   
| True   <br> | False   <br> |                                                                                                                       |
|:------------|:-------------|:----------------------------------------------------------------------------------------------------------------------|
| True   <br> |              | The BIN model assumes that forecasters' predictions are independent and identically distributed across events.   <br> |
|             | False   <br> |      The BIN model can be applied to both single and multiple events to separate bias, information, and noise.   <br> |
|             | False   <br> |                    In the BIN model, noise is defined as systematic error that can be predicted and corrected.   <br> |
| True   <br> |              |                   The BIN model can be used to make statistical comparisons between two groups of forecasters.   <br> |


</details>

<details>
<summary>Simpson&#39;s Paradox</summary>

What is Simpson's paradox, as illustrated in the context of COVID-19 case fatality rates in the paper by J. von Kuegelgen et al.?   
| Option   <br> |                                                                                                                                                                    Answer   <br> |
|:--------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
|      A   <br> |                                                                                            A situation where the overall trend is the same as the trend within subgroups.   <br> |
|      B   <br> | A method to improve the accuracy of predictive models by combining multiple datasets. D) A statistical technique used to identify causal relationships between variables.   <br> |
|  **C**   <br> |                                      **A phenomenon where a trend appears in several different groups of data but disappears or reverses when these groups are combined**   <br> |

In the paper, Italy had a higher overall COVID-19 case fatality rate than China, even though China had higher fatality rates in every individual age group—caused by the difference in age distributions (a confounding variable).   

</details>

<details>
<summary>Model evaluation metrics</summary>

Match the following terms with their definitions:   
|        Term   <br> |                                                                               Definition   <br> |
|:-------------------|:------------------------------------------------------------------------------------------------|
| Sensitivity   <br> |                              The ability of a model to correctly identify positive cases   <br> |
|     ROC AUC   <br> | A metric that summarizes the performance of a classification model across all thresholds   <br> |
| Specificity   <br> |                              The ability of a model to correctly identify negative cases   <br> |


</details>

