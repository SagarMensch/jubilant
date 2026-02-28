# Demo Transcript: Slide 3

## Slide 3: Intelligence Layer - How the Agents Work & The Value They Drive
**Slide Visuals:** Explaining the "How" and "Value" of Predictive Auto-Coding and Unsupervised Anomaly Scoring.

**What to Say (Detailed Script):**

"Now, the term 'AI' gets thrown around a lot. I want to double-click into specifically *how* two of these advanced agents actually think, and the tangible business value they drive for your finance team.

First, let's talk about **Predictive Auto-Coding**. Traditionally, if an invoice doesn't explicitly state what GL code it belongs to, a human auditor has to read the description, check the vendor history, and manually key in the correct nominal ledger code. This is slow, error-prone data entry. 

Our **GL Agent** changes this completely. It doesn't rely on simple keyword mapping. It actually converts the unstructured, natural language description of an invoice line item into a complex matrix of mathematical features using TF-IDF text vectorization. It then combines those text vectors with heuristics from your Master Data—such as vendor category and historical spending habits. 

It feeds all of this into a trained Random Forest machine learning model. **The Value?** The model instantly and accurately predicts the correct accounting code with bounded confidence logic, entirely eliminating manual ledger entry.

Second, let's look at **Unsupervised Anomaly Scoring**. Most AP systems try to prevent duplicates by looking for an exact match on Invoice Number or Invoice Date. That's easy to bypass. 

Our **Duplicate Detection Agent** active protects your enterprise capital through applied mathematics. It projects every single attribute of a new invoice into a multi-dimensional latent vector space. It then applies Kernel Density Estimation—scoring the new invoice against the historical density patterns of all your past, cleared invoices. 

If an invoice falls into a low-density region in that mathematical space, the agent instantly flags it. **The Value?** This proactively catches not just simple double-billing, but sophisticated typo-squatting, vendor fraud, and previously unrecorded anomaly patterns *before* the payment is ever issued."
