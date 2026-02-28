# The 6 Cognitive Agents: Technical Working Guide

This document breaks down the underlying logic, data inputs, algorithms, and expected outputs of all six autonomous agents orchestrated by the Sequelstring AI platform.

---

## 1. The Intake Agent (Semantic Triage)
**Purpose:** Replaces the manual AP mailroom. It ingests raw unstructured data, classifies the invoice type, and extracts core entities to prepare the payload for the rest of the swarm.

**How It Works:**
1. **Multimodal Ingestion:** It receives data via Email, EDI, or Vendor Portal uploads.
2. **Text Vectorization:** It uses a Large Language Model (LLM) parser to read the text. It doesn't look for X/Y coordinates; rather, it looks for semantic relationships (e.g., recognizing that "Uber" and "Flight" both mean "Travel").
3. **Entity Extraction:** It extracts the Vendor Name, Amount, PO Number (if present), and line-item descriptions.
4. **Initial Context & Trust Scoring:** It immediately queries the PostgreSQL Master Data table to check if the vendor is known. If the vendor is known, it pulls their baseline "Trust Score." If the vendor is unknown, it flags the transaction as high-risk.

**Key Technology:** LLM Context Parser, SQL Querying.

---

## 2. The Duplicate Agent (Anomaly Detection)
**Purpose:** Replaces simple duplicate-checking rules (e.g., matching invoice numbers) with mathematical fraud detection to protect enterprise capital.

**How It Works:**
1. **Latent Space Projection:** The agent takes all features of the new invoice (Vendor, Amount, Date, Category) and converts them into an array of numbers. It mathematically plots this invoice as a single point in a multi-dimensional graph (latent space).
2. **Kernel Density Estimation (KDE):** It looks at the "density" surrounding that point based on the last 10,000 invoices from that specific vendor.
3. **Thresholding anomaly scores:**
   - If the point lands in a high-density cluster (normal behavior), the anomaly score is low (e.g., 0.1).
   - if the point lands far outside any known clusters (e.g., a massive spike in amount or an unusual category for that vendor), the anomaly score spikes (e.g., 0.9).
4. **Duplicate Scoring:** Independent of KDE, it runs a fuzzy string-matching algorithm against historical invoice IDs to catch sophisticated typo-squatting (e.g., "INV-100" vs "INV-1OO").

**Key Technology:** Kernel Density Estimation (KDE), Fuzzy String Matching, Unsupervised Machine Learning.

---

## 3. The PO Match Agent (3-Way Fuzzy Sync)
**Purpose:** Automates the verification that what was billed perfectly matches what was ordered (Purchase Order) and what was actually received (Goods Receipt/SES).

**How It Works:**
1. **ERP Synchronization:** The agent queries the live ERP system database for the specific PO Number extracted by the Intake Agent.
2. **3-Way Fuzzy Matching:** It does not require exact character matching. It uses algorithmic string similarity (like Levenshtein distance) to compare the invoice description ("Steel pipes 10mm") against the ERP's PO description ("Pipe, Stl, 10 millimeter").
3. **Financial Math Check:** It verifies if the Invoice Amount is less than or equal to the remaining open balance on the PO (`po_amount - utilized_amount`).
4. **Output:** It generates a boolean `True/False` for `po_match` and `ses_check`. If the string doesn't match or the amount exceeds the PO limit, it returns `False`, dropping the overall system confidence.

**Key Technology:** Levenshtein Distance (Fuzzy Matching), SQL Joint Queries.

---

## 4. The GL Auto-Coder Agent (Predictive Nominal Ledger)
**Purpose:** Eliminates manual data entry by predicting the exact accounting code (General Ledger) an expense should be booked against.

**How It Works:**
1. **Feature Engineering:** The agent takes the raw invoice description (e.g., "Monthly cloud compute instance") and runs it through a **TF-IDF Vectorizer**. This determines the statistical importance of words like "cloud" and "compute."
2. **Data Amalgamation:** It combines those text vectors with categorical data (Vendor Name, Invoice Amount).
3. **Random Forest Prediction:** It feeds this matrix into a trained Random Forest Classifier. The AI has learned from thousands of historically cleared invoices that when AWS bills for "compute," it belongs to GL `6041-001 (Software)`.
4. **Confidence Bounding:** The Random Forest outputs an array of probabilities. If the highest probability is `0.92` (92%), the agent confidently assigns the GL code. If the highest probability is only `0.45` (45%), the agent refuses to assign the code (preventing a hallucination) and flags it for human review.

**Key Technology:** TF-IDF Vectorization, Random Forest Classifier, Supervised Machine Learning.

---

## 5. The Surcharge Agent (Variance Logic)
**Purpose:** Automatically audits complex freight, fuel, and miscellaneous surcharges that are notoriously difficult for humans to verify.

**How It Works:**
1. **Line-Item Extraction:** The agent specifically scans the parsed line items for keywords matching known surcharge types ("Fuel Surcharge", "FSC", "Handling Fee").
2. **Contract Rate Checking:** It pings the Master Data vectors to retrieve the specific active contract rate for that vendor.
3. **Tolerance Math:** It calculates whether the billed surcharge falls within the mathematically acceptable tolerance band (e.g., ±2%). 
4. **Variance Output:** If a fuel surcharge is billed at 18%, but the contract stipulates a maximum of 14%, the agent flags a high `variance_detected` boolean and halts Straight-Through Processing.

**Key Technology:** Rule-based heuristics tightly coupled with Vector Database retrieval.

---

## 6. The ITC Agent (Tax Reconciliation)
**Purpose:** Ensures enterprise compliance with Input Tax Credit (ITC), VAT, or GST regulations before the invoice is finalized.

**How It Works:**
1. **Tax Extraction:** The agent identifies the distinct tax lines on the invoice.
2. **Geographical Tax Logic:** Based on the Vendor's registered ID, the agent determines the appropriate regional tax laws.
3. **Bayesian Trust Scoring:** It uses Bayesian mathematical inference to review the vendor's historical tax compliance. "Given that this vendor had 3 tax errors last year, what is the probability this current tax calculation is correct?"
4. **Final Check:** It verifies if the vendor’s tax ID is currently active and not blacklisted in the national registry (via API/DB lookup).

**Key Technology:** Bayesian Inference, API/Database Verification.
