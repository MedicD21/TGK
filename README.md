# The Good Kitchen Project Website

A modern, mission-driven website for The Good Kitchen Project nonprofit organization. Built with Next.js, TypeScript, and Tailwind CSS.

## 🌟 Features

- **Mission-Forward Design**: Clean, professional design that reflects the organization's values of dignity, community, and food access
- **Responsive & Accessible**: Mobile-first design with WCAG accessibility standards
- **Live Impact Metrics**: Animated counters showing real-time impact (donations, meals served, families supported, chef partners)
- **Interactive Chatbot**: Built-in AI-ready chatbot to help visitors navigate the site and answer common questions
- **Donation Integration**: Stripe-ready donation flow with one-time and recurring options
- **Chef Application System**: Complete application form for chef partners to join the network
- **Circular Design System**: UI components that echo the segmented circular logo (growth, community, care)

## 📁 Project Structure

```
good-kitchen-project/
├── app/                      # Next.js 14 App Router pages
│   ├── page.tsx             # Homepage
│   ├── about/               # About page
│   ├── how-it-works/        # How It Works page
│   ├── chef-partners/       # Chef Partners page with application
│   ├── donate/              # Donation page with Stripe integration
│   ├── impact/              # Impact stories and metrics
│   ├── contact/             # Contact page with inquiry form
│   ├── layout.tsx           # Root layout with navigation and footer
│   └── globals.css          # Global styles and Tailwind directives
├── components/              # Reusable React components
│   ├── Navigation.tsx       # Main navigation with mobile menu
│   ├── Footer.tsx           # Site footer
│   ├── Button.tsx           # Reusable button component
│   ├── Section.tsx          # Page section wrapper
│   ├── CircularCard.tsx     # Card component with circular design motifs
│   ├── ImpactMetric.tsx     # Animated impact counter
│   ├── Chatbot.tsx          # Interactive chatbot
│   ├── DonationForm.tsx     # Stripe donation form
│   ├── ChefApplicationForm.tsx  # Chef partner application
│   └── ContactForm.tsx      # Contact inquiry form
├── lib/                     # Utilities and configuration
│   ├── constants.ts         # Brand colors, metrics, navigation links
│   ├── utils.ts             # Helper functions (formatting, animations)
│   └── hooks.ts             # Custom React hooks
└── public/                  # Static assets

```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd TGK
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env.local
```

4. Add your Stripe keys to `.env.local`:
```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_key
STRIPE_SECRET_KEY=sk_test_your_key
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎨 Design System

### Brand Colors

- **Charcoal Steel** (#2A2A2A): Primary text, navigation, footer
- **Sage Green** (#7E8F6A): Primary accent, growth theme
- **Muted Blue** (#5B8FA3): Secondary accent, community theme
- **Warm Orange** (#E89044): CTAs, care theme
- **White** (#FFFFFF): Background, contrast

### Typography

- Bold sans-serif for headlines
- Clean sans-serif for body text
- Strong hierarchy with intentional spacing

### Components

All components follow the circular design philosophy from the logo:
- Rounded corners (border-radius: 1rem - 3rem)
- Circular badges and icons
- Connected, segmented visual system

## 🔧 Configuration

### Impact Metrics

Update metrics in `lib/constants.ts`:

```typescript
export const INITIAL_METRICS = {
  donations: 127500,
  meals: 8420,
  families: 1240,
  chefs: 32,
}
```

For production, connect these to your backend/CMS to display live data.

### Chatbot Responses

Customize FAQ responses in `lib/constants.ts`:

```typescript
export const CHATBOT_FAQS = [
  {
    question: 'What does The Good Kitchen Project do?',
    answer: '...',
  },
  // Add more FAQs
]
```

## 📦 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import repository in Vercel
3. Add environment variables
4. Deploy

```bash
npm run build
```

### Other Platforms

The site can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Digital Ocean App Platform
- Self-hosted with Docker

## 🔐 Stripe Integration

To enable live donations:

1. Get your Stripe keys from [https://dashboard.stripe.com](https://dashboard.stripe.com)
2. Add keys to environment variables
3. Create webhook endpoint for subscription handling (optional)
4. Test in Stripe test mode before going live

For full Stripe Checkout integration, you'll need to:
- Create API route: `app/api/create-checkout-session/route.ts`
- Handle webhooks: `app/api/webhooks/stripe/route.ts`
- Add success/cancel pages

## 🤝 Contributing

This is a nonprofit project. Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is built for The Good Kitchen Project nonprofit organization.

## 🆘 Support

For questions or issues:
- Email: hello@goodkitchenproject.org
- Create an issue in this repository

## 🙏 Acknowledgments

Built with care for a mission that matters: creating dignity, nourishment, and community through food.

---

**"Good meals. Good hearts. Good community."**
