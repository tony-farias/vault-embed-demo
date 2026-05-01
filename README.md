# Databricks · Vault CRM Embed Demo

A presentation prototype showing what an embedded Databricks App + AI/BI Genie surface looks like inside Veeva Vault CRM, with role-based views for **Sales Reps** and **MSLs**.

## What's in here

- **One app, two governed views** — toggle Rep / MSL in the header, the same iPad surface rebinds to a different Unity Catalog view
- **Genie ask-box** with canned questions and pre-baked answers (no real LLM yet)
- **Hardcoded HCP**: Sarah Chen, MD · Mid-Atlantic Cardiology Associates
- **Compliance envelope** visible: rep view is HCP-aggregate, k-anonymity ≥ 11, audit footer

## Run

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Demo flow

1. Land on the Rep view — show the suspect-patient hero, competitor coverage, pre-call brief
2. Click a Genie chip — *"How many suspect HFpEF patients are in this practice?"* — show the answer + sources
3. Toggle to **MSL** — same iPad chrome, different content (Since-Last-Touch, Scientific Footprint, KOL Trajectory)
4. Click an MSL Genie chip — *"Summarize this KOL's pubs in the last 24 months."*
5. Land the punchline: same lakehouse, two compliantly governed views

## File map

```
src/
  App.tsx                   role toggle + page chrome
  components/
    IpadFrame.tsx           outer iPad device frame
    VaultShell.tsx          Vault CRM header + tab nav + action bar
    GenieAskBox.tsx         Genie input + chips + canned response renderer
    Panel.tsx               reusable panel / hero panel
    RepView.tsx             rep panels assembled
    MSLView.tsx             MSL panels assembled
  data/
    account.ts              hardcoded HCP + role-specific data
    genie.ts                canned Genie Q&A
```
