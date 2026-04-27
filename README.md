# AXIOS // Industrial Design Logic Engine

**AXIOS** is an uncompromising, automated diagnostic tool built for Industrial Designers and Manufacturing Engineers. It is designed to ruthlessly tear down "Sterile Studio Syndrome"—pretty 3D renders that ignore physical reality, human affordances, and manufacturing logic.

Feed it a render and a context, and AXIOS will output a clinical, strictly-formatted evaluation of its production viability. No fluff. No aesthetic compliments. Just engineering reality.

## ⚙️ The Engine

Under the hood, AXIOS leverages the **Gemini 2.0 Flash** vision model, locked into a strict behavioral straightjacket. It is prompted to evaluate designs across three core pillars:

1. **Manufacturing & Tooling:** Parting lines, draft angles, fillets, and assembly logic.
2. **Ergonomics & Affordance:** Physical grip, fatigue, center of mass, and touchpoint signifiers.
3. **Contextual Semantics:** Material honesty and environmental suitability.

## 🛠 Tech Stack

* **Framework:** Next.js (React)
* **AI Vision:** Google Gemini 2.0 Flash API 
* **Styling:** Tailwind CSS + Raw Brute-Force Overrides
* **Typography:** Clean `font-sans` with custom Safety Orange (`#ea580c`) headers and industrial list spacing via React Markdown.
* **Deployment:** Vercel

## 🚀 Running the Diagnostic (Local Setup)

To spin up the AXIOS engine on your local machine:

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/axios-engine.git](https://github.com/your-username/axios-engine.git)
   cd axios-engine
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Fuel the engine:**
   Create a `.env.local` file in the root directory and add a verified Google API key. *(Note: The free tier requires a billing account attached to your Google Cloud project to bypass the `limit: 0` restriction).*
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   ```

4. **Start the factory floor:**
   ```bash
   npm run dev
   ```
   Navigate to `http://localhost:3000` to access the interface.

---
*Built for the factory floor.*
