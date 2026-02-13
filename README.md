# EcoBin - Smart Waste Management System

An AI-powered Smart Waste Monitoring & Segregation System frontend. This application provides a modern, responsive interface for monitoring waste bins in smart cities.

![Project Banner](https://via.placeholder.com/1200x400/10B981/FFFFFF?text=EcoBin+Smart+Waste+System)

## 🚀 Features

- **Landing Page**: Modern, responsive design with "Home", "Features", "How It Works", and "About" sections.
- **Authentication**: Beautiful Login and Registration forms.
- **Admin Dashboard**:
  - Real-time overview with key metrics.
  - Live status of waste bins with visual fill-level indicators.
  - Interactive "Refresh" functionality to simulate real-time data.
- **Bin Details**: Deep-dive view for individual bins with animated liquid gauges.
- **Responsive Design**: Works seamlessly on Mobile, Tablet, and Desktop.
- **Pure Technologies**: Built with HTML5, CSS3, and Vanilla JavaScript (No heavy frameworks).

## 📂 Project Structure

```
smart-waste-management-system/
├── index.html      # Main HTML file (SPA structure)
├── style.css       # All styling and responsive rules
├── script.js       # Logic for routing, mock data, and interactions
└── README.md       # Project documentation
```

## 🛠️ How to Run Locally

1. **Download** or **Clone** this repository.
2. Navigate to the project folder.
3. Open `index.html` in any modern web browser (Chrome, Edge, Firefox).
4. That's it! The application will load instantly.

## 🌐 How to Deploy

Since this is a static website (HTML/CSS/JS), it is very easy to deploy for free.

### Option 1: Netlify Drop (Easiest)
1. Go to [Netlify Drop](https://app.netlify.com/drop).
2. Drag and drop the `smart waste management system` folder onto the page.
3. Netlify will instantly deploy it and give you a live URL.

### Option 2: GitHub Pages
1. Upload these files to a GitHub repository.
2. Go to repository **Settings** > **Pages**.
3. Select `main` branch and `/root` folder.
4. Click **Save**. Your site will be live at `https://<your-username>.github.io/<repo-name>`.

### Option 3: Vercel
1. Install Vercel CLI or go to [Vercel.com](https://vercel.com).
2. Import your GitHub repository.
3. Vercel will automatically detect it as a static site.
4. Click **Deploy**.

## 🔮 Future Enhancements (Backend Integration)

The `script.js` file contains mock data (`MOCK_BINS`, `MOCK_STATS`). To connect to a real backend:
1. Replace the `MOCK_BINS` array with a `fetch()` call to your API.
2. Update `renderDashboard()` to use the data returned from the API.
3. Implement actual JWT handling in `handleLogin()`.

## 👨‍💻 Credits

Developed for the Smart City Waste Management Project.
