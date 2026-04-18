# EduPulse: Educational Analytics Dashboard

A modern React-based visualization dashboard styled to provide deep geographical and demographic insights into educational participation trends based on real-world ASER dataset metrics.

## 🚀 Features
- **Interactive State Filtering**: Dynamically filter all visualizations across 30 distinct states (or "All India").
- **Dependency Analytics**: Bar charts plotting changes in tuition reliance across primary to secondary school grades. 
- **Growth Projections**: Multi-line trajectory charts recording tuition percentages over recent years.
- **Top Geographic Visualizer**: Automatically aggregate and rank the top 5 states by overall absolute educational enrollment dependency.
- **Micro-Insight Highlights**: AI-calculated callouts bringing attention to "Most improved grades" or "Historical low participation demographics".

## 🛠 Tech Stack
- Frontend: `React` utilizing `Vite`
- UI Styling: Native CSS Modules matching modern corporate aesthetics
- Charting: `Recharts` for reactive canvas visuals
- Icons: `lucide-react`
- Data Processing script: `Python` (Pandas)

## 📦 How to Run Local Environment
1. Ensure Node.js is installed.
2. Run the processing script to rebuild the local cache anytime the master Excel file (`Flexera.xlsx`) changes:
   ```bash
   python process_data.py
   ```
3. Boot the local interactive development server:
   ```bash
   cd edu-dashboard
   npm install
   npm run dev
   ```
4. Click the `localhost:5173` link to view your live dashboard!


## Deployed link : https://starlit-axolotl-c6acc1.netlify.app/