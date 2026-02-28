# Demo Transcript: Slide 2

## Slide 2: System Architecture - Multi-Agent Decision Protocol
**Slide Visuals:** The horizontal flow diagram showing Spatial AI Extraction, Root Orchestrator, and the branching Agent Pathways (Intake, Duplicate, PO Match, GL Coder, Surcharge, ITC).

**What to Say (Detailed Script):**

"Now, let's look at the actual brain of the platform. This is our Multi-Agent Decision Protocol.

When a raw invoice PDF arrives, we don't put it through a generic, linear OCR pipeline. Instead, our **Spatial AI Extraction** layer pulls the data while preserving the absolute geometric layout and structural context of the document. This context is handed directly to the **Root Orchestrator**. 

Think of the Root Orchestrator as a highly intelligent manager. It doesn't do the work itself; instead, it delegates specific cognitive tasks to specialized sub-agents. 

First, the **Intake Agent** receives the raw data. It runs a semantic triage, instantly classifying the document type and extracting the core entities without any human mapping. 

It then passes the baton to our **Duplicate Agent**. This is where things get incredibly advanced. The Duplicate Agent doesn't just look for matching invoice numbers—it performs deep **Anomaly Scoring** using Kernel Density Estimation. It mathematically projects the invoice against your entire historical database to flag subtle, sophisticated frauds or double-billings that a human eye would easily miss.

If it passes the anomaly check, it moves to the **PO Match Agent**. Again, we leave deterministic logic behind. Our agent uses **3-Way Fuzzy Sync** to semantically match line items against your active Purchase Orders in the ERP, even if the vendor used different abbreviations or part numbers.

Next, the **GL Auto-Coder Agent** uses predictive AI and Random Forest modeling to assign the precise nominal ledger code based on historical patterns. The **Surcharge** and **ITC Agents** handle the final variance logic and tax reconciliation.

Here is the most critical part of this diagram: **The Confidence Threshold**. 
If every single agent returns a mathematical confidence score above 85%, the Orchestrator executes a Straight-Through Process and posts the approved invoice directly to your ERP. Green path, zero human touch.

But, if there is high anomaly density, or low confidence in a GL code, the Orchestrator instantly routes *only that specific exception* to a Human Review Queue. It highlights exactly why it was flagged, empowering your finance team to manage exceptions rather than doing data entry. 

This is how we guarantee compliance while maximizing automation."
