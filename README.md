# Rifat Future - Frontend Development Services

A modern, professional website for offering frontend development services with an admin dashboard for complete management.

![Design](https://img.shields.io/badge/Design-Antigravity%20Google-black)
![Tech Stack](https://img.shields.io/badge/Tech-React%20%2B%20TypeScript%20%2B%20Tailwind-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

### Landing Page
- **Hero Section** - Stunning animated hero with particle effects
- **Services** - Showcase all services with pricing
- **Portfolio** - Horizontal scroll gallery of completed projects
- **Process** - Step-by-step workflow visualization
- **Pricing** - 3-tier pricing plans
- **Testimonials** - Client reviews with floating animation
- **FAQ** - Accordion-style frequently asked questions
- **Contact Form** - Order submission with email notification

### Admin Dashboard
- **Authentication** - Secure login system
- **Dashboard Overview** - Statistics and recent orders
- **Services Management** - CRUD operations for services
- **Portfolio Management** - Add, edit, delete portfolio items
- **Orders Management** - View and manage customer orders
- **Chat System** - Real-time chat with customers
- **Settings** - Customize website branding, contact info, SEO

## Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS + shadcn/ui
- **Animations**: GSAP + ScrollTrigger
- **State Management**: React Context API
- **Storage**: LocalStorage (persistent data)
- **Routing**: React Router DOM

## Design

Inspired by [Google Antigravity](https://antigravity.google/) with:
- Clean white background with colorful confetti particles
- Bold typography with smooth animations
- 3D card effects and hover interactions
- Scroll-triggered animations
- Professional black and white color scheme

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/rifatfuture.git
cd rifatfuture
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Admin Access
- Navigate to `/admin`
- Default password: `admin123`

## Deployment

### GitHub Pages
1. Push to GitHub repository
2. Go to Settings > Pages
3. Enable GitHub Actions as source
4. The workflow will automatically deploy on push to main

### Vercel
1. Connect repository to Vercel
2. Build settings are pre-configured in `vercel.json`
3. Deploy automatically on push

## Project Structure

```
src/
├── components/       # Reusable components
│   ├── Navigation.tsx
│   └── Particles.tsx
├── sections/         # Page sections
│   ├── Hero.tsx
│   ├── Services.tsx
│   ├── Portfolio.tsx
│   ├── Process.tsx
│   ├── Pricing.tsx
│   ├── Testimonials.tsx
│   ├── FAQ.tsx
│   ├── CTA.tsx
│   └── Footer.tsx
├── pages/           # Route pages
│   ├── Home.tsx
│   └── Admin.tsx
├── context/         # State management
│   └── AppContext.tsx
├── data/           # Static data
│   └── siteData.ts
├── types/          # TypeScript types
│   └── index.ts
└── hooks/          # Custom hooks
```

## Customization

### Change Branding
1. Go to Admin Dashboard > Settings
2. Update site name, logo, contact info
3. Changes are saved automatically

### Add Services
1. Go to Admin Dashboard > Services
2. Click "Add Service"
3. Fill in details and save

### Manage Portfolio
1. Go to Admin Dashboard > Portfolio
2. Add, edit, or delete projects
3. Upload images via URL

## Pricing

Default service pricing:
- **Landing Page**: $150 - $350
- **Multi-Page Website**: $300 - $800
- **E-commerce Frontend**: $500 - $1500
- **Web Application**: $800 - $2500
- **UI/UX Design**: $200 - $600
- **Website Redesign**: $250 - $700

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use for personal or commercial projects.

## Support

For support, email hello@rifatfuture.com or open an issue on GitHub.

---

Built with ❤️ by Rifat Future
