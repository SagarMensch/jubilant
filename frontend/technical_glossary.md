# Sequelstring AI: Technical Glossary for Presenters
*A cheat sheet defining every technical, AI, and financial term used in the presentation.*

---

## 1. Core Artificial Intelligence Terms

**AI (Artificial Intelligence)**
The broad concept of machines being able to carry out tasks in a way that we would consider "smart." In this platform, AI replaces rigid rules with flexible, adaptive decision-making.

**ML (Machine Learning)**
A subset of AI where the system learns and improves from experience without being explicitly explicitly programmed. The platform uses ML to read past invoices and get better at predicting future accounting codes.

**Vector (or Vector Embedding)**
A way to convert words, sentences, or entire documents into a list of numbers (coordinates). This allows the AI to perform math on language. If two words are similar in meaning (e.g., "Uber" and "Taxi"), their number vectors will be mathematically close to each other.

**Semantic Understanding (or Semantic Context)**
Understanding the *meaning* and *intent* behind raw text, rather than just matching exact keywords. For example, knowing that an invoice for "AWS EC2" implies a "Software/Cloud" expense, even if the word "software" is never written on the document.

**Heuristics**
Rules of thumb or mental shortcuts. In our system, the AI combines complex math with practical business rules (heuristics) like "If amount < $50, it is likely petty cash."

**Hallucination**
When an AI confidently makes up false information because it doesn't know the answer. Our system prevents this by purposely degrading its confidence when there isn't enough historical data, routing to a human instead.

---

## 2. Machine Learning Models & Algorithms

**Random Forest**
A Machine Learning algorithm that operates by building multiple "decision trees" (like flowcharts) during training and merging their results together to get a highly accurate and stable prediction. We use this to predict GL (General Ledger) Codes.

**TF-IDF (Term Frequency - Inverse Document Frequency)**
A statistical algorithm used to evaluate how important a word is to a document in a collection or corpus. If "Valve" appears on one invoice but rarely across your millions of other invoices, TF-IDF flags "Valve" as a highly distinctive keyword for that specific transaction.

**Unsupervised Learning**
A type of machine learning where the AI looks for hidden patterns in unclassified data without any prior human labeling. It learns what "normal" looks like entirely on its own.

**KDE (Kernel Density Estimation)**
A complex statistical method to estimate the probability density function of a variable. In simple terms: It draws a heat map of your historical data. If a new invoice lands in a "cold" spot on the map, it is flagged as a highly unusual anomaly.

**Latent Mathematical Space**
An invisible, multi-dimensional mapping where the AI groups similar data points together. If you visualize a 3D graph, normal invoices cluster tightly together. An invoice that sits far outside that cluster in "latent space" is flagged as an anomaly or risk.

**Bayesian (Bayesian Inference)**
A mathematical approach to probability where you update your beliefs as you get more evidence. Our ITC Agent uses Bayesian logic: "Based on this vendor's prior history, how likely is it that their tax calculation is accurate today?"

---

## 3. Data & Orchestration Terms

**Data Drift**
When the data a model sees in production changes over time compared to the data it was trained on. For example, if a company that only sold laptops starts selling consultancy services, the AI detects "drift" in their behavior.

**3-Way Fuzzy Sync (Fuzzy Matching)**
Comparing the Purchase Order, the Goods Receipt, and the Invoice. "Fuzzy" means it doesn't look for absolute, identical character matches. It knows that "Honda Corp Ltd" is the same as "Honda Corporation" despite missing letters.

**MAS (Multi-Agent System)**
A network of interacting, intelligent agents. Instead of one giant, slow AI trying to do everything, MAS deploys smaller, ultra-specialized mini-bots that each handle one specific task (like Tax, matching, or duplicate checking) and report back to a master coordinator.

**RPA (Robotic Process Automation)**
The old way of automating. "Dumb" bots that follow strict click-paths or look for data at exact X/Y coordinates on a screen or PDF. If a pixel moves, RPA breaks.

---

## 4. Financial & Business Metrics

**STP (Straight Through Processing)**
The holy grail of Accounts Payable. It measures the percentage of invoices that hit the enterprise inbox and parse, route, and post directly to the ERP system with absolute zero human intervention.

**ITC (Input Tax Credit)**
A tax mechanism allowing businesses to reduce the tax they owe on their outward sales by claiming credit for the taxes they paid on their inward purchases (e.g., GST or VAT matching).

**GL Code (General Ledger Code)**
The specific alphanumeric accounting string assigned to an expense so it hits the correct budget bucket (e.g., 6041-001 "Software Licensing").

**Cycle Time (End-to-End)**
The total time elapsed from the exact second an invoice is received by the company to the second it is approved and ready for payment in the ERP.
