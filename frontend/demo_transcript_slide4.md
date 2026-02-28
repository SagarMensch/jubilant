# Demo Transcript: Slide 4

## Slide 4: State Persistence - Why Confidence Drops: The Role of the Database
**Slide Visuals:** The two-column layout explaining "Sparse History" & "Data Drift", alongside the "What's inside the DB?" text box.

**What to Say (Detailed Script):**

"Now, we have talked a lot about the AI agents, but I want to take a moment to discuss the backbone of the entire system: The State Persistence layer. AI is only as smart as the Ground Truth data it has access to.

When evaluating an invoice, our agents are constantly pinging the **Historical Database**. This database is actively storing your Master Data—including verified Vendor IDs and Trust Scores—alongside your complete Transactional History, which acts as the live training corpus for the Machine Learning models.

Crucially, the database also stores the **Semantic Vectors**. We pre-compute the embeddings of your standard enterprise expense policies. Our system knows, mathematically, what a 'Software' expense looks like versus a 'Travel' expense.

But what happens when the orchestrator encounters something entirely new? This is where the platform shines. 

Our Confidence Score is directly tied to the robustness of the database. If there is **Sparse History**—meaning the vendor is totally new or has less than 5 historical records in the system—the predictive models realize they lack the statistical power to confidently assign a ledger code. 

Similarly, if the system detects **Data Drift**—for example, if a vendor that historically bills purely for server hardware suddenly submits an invoice for marketing consulting services—the mathematical semantic distance instantly flags the transaction.

In both of these scenarios, the system takes deliberate action: **It purposefully degrades its own confidence.** 

Our AI absolutely refuses to hallucinate data. Instead, it safely defaults, routing these specific edge-cases straight to the Human Review Queue for mandatory, deterministic auditing. This is how we guarantee a zero-defect rate on financial compliance."
