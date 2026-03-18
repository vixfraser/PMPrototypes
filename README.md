# PMPrototypes

## Open Banking Income Verification Prototype

This repository contains a lightweight 4-screen prototype for testing an open banking
income-verification hypothesis in the ClearScore offers journey.

### Flow included

1. **Income ask screen** (replaces manual income field)
   - Includes two copy variants:
     - Variant A: friction-reduction ("Skip the income form")
     - Variant B: certainty-led ("Only see offers you'll actually get")
   - Primary CTA: **Connect my bank**
   - Secondary CTA: **Enter income manually** (escape visible, path not built)
2. **Verification in progress**
   - Shows income-specific checks
   - Clarifies soft check/no credit score impact
   - Includes visible progress
3. **Verification confirmed**
   - Displays confirmed value: **£2,800/month net**
   - Explains impact on offers
4. **Offers panel**
   - Includes one offer with **Income Verified** badge
   - Includes one standard offer for contrast

### Run locally

Open `index.html` in a browser.

No build tooling or dependencies are required.

Or start a local server with one command:

```bash
npm run prototype
```

Then open `http://localhost:8000`.
