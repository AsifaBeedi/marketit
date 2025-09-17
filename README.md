# WhatsApp AI Optimize - Agentic A/B Testing Platform

🚀 **Advanced AI-powered A/B testing platform for WhatsApp marketing campaigns with full agentic capabilities**

## 🎯 Overview

This platform combines the power of **Groq's LLaMA-4 Scout** model with sophisticated A/B testing capabilities to create an autonomous system that generates, tests, and optimizes WhatsApp marketing messages. Built with React, TypeScript, and Express.js.

## ✨ Key Features

### 🤖 **Agentic AI Variant Generation**
- **Groq LLM Integration**: Uses `meta-llama/llama-4-scout-17b-16e-instruct` for intelligent variant creation
- **Product-Aware Generation**: AI considers product details (name, description, features, benefits, pricing)
- **Context-Sensitive**: Adapts messaging based on target audience and platform requirements
- **WhatsApp Optimized**: Generates messages under 160 characters with appropriate emojis and CTAs

### 📊 **Comprehensive A/B Testing**
- **Campaign Management**: Create and manage multiple WhatsApp campaigns
- **Variant Comparison**: Side-by-side analysis of AI-generated message variants
- **Performance Tracking**: Monitor delivery, read, and reply rates
- **Real-time Analytics**: Live performance dashboards and insights

### 🎨 **Modern UI/UX**
- **Responsive Design**: Built with Tailwind CSS and shadcn/ui components
- **Intuitive Interface**: Clean, professional dashboard for marketers
- **Real-time Updates**: Live data refresh and seamless user experience
- **Sidebar Navigation**: Easy access to all platform features

## 🛠️ Technical Architecture

### **Frontend Stack**
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **shadcn/ui** component library
- **React Router** for navigation

### **Backend Stack**
- **Express.js** API server
- **Groq API** integration for LLM capabilities
- **CORS** enabled for cross-origin requests
- **Environment-based configuration**

### **AI Integration**
- **Model**: meta-llama/llama-4-scout-17b-16e-instruct
- **Provider**: Groq Cloud API
- **Capabilities**: Text generation, product awareness, context understanding
- **Output**: Structured JSON responses with multiple variants

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Groq API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd whats-ai-optimize
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_key
   ```

4. **Start the backend API**
   ```bash
   node ab-agent-express.js
   ```
   Backend will run on `http://localhost:3001`

5. **Start the frontend development server**
   ```bash
   npm run dev
   ```
   Frontend will run on `http://localhost:3000`

### Usage

1. **Navigate to A/B Testing** section in the sidebar
2. **Select a campaign** from the dropdown
3. **Fill in product details**:
   - Product name and description
   - Pricing information
   - Key features and benefits
   - Special offers/promotions
4. **Set target audience** (e.g., "young adults")
5. **Click "Generate AI Variants"** to create optimized messages
6. **Review and compare** the AI-generated variants
7. **Launch campaigns** and monitor performance

## 📂 Project Structure

```
whats-ai-optimize/
├── src/
│   ├── components/
│   │   ├── ABTesting.tsx         # Main A/B testing component
│   │   ├── Dashboard.tsx         # Analytics dashboard
│   │   ├── CampaignManager.tsx   # Campaign management
│   │   ├── Sidebar.tsx          # Navigation sidebar
│   │   └── ui/                  # shadcn/ui components
│   ├── pages/
│   │   ├── Index.tsx            # Main application layout
│   │   ├── auth.tsx             # Authentication page
│   │   └── NotFound.tsx         # 404 page
│   ├── hooks/                   # Custom React hooks
│   ├── lib/                     # Utility functions
│   └── integrations/            # External API integrations
├── ab-agent-express.js          # Express.js backend API
├── .env                         # Environment variables
└── README.md                    # This file
```

## 🔧 API Endpoints

### Backend API (`http://localhost:3001`)

#### `GET /health`
Health check endpoint

#### `POST /ab-agent`
Generate AI-powered message variants

**Request Body:**
```json
{
  "task": "generate_variants",
  "campaign": {
    "name": "Summer Sale",
    "description": "20% off promotion"
  },
  "product": {
    "name": "Wireless Bluetooth Headphones",
    "description": "Premium wireless headphones with noise cancellation",
    "price": "$99 (20% off)",
    "features": "Noise cancellation, 30hr battery, Bluetooth 5.0",
    "benefits": "Crystal clear calls, All-day comfort, Seamless connectivity",
    "offer": "Limited time 20% off + Free shipping"
  },
  "context": {
    "target_audience": "young adults",
    "platform": "WhatsApp"
  }
}
```

**Response:**
```json
{
  "variants": [
    "🎧 Get premium sound with Wireless Bluetooth Headphones! Enjoy crystal clear calls & all-day comfort. Limited time: 20% off + free shipping! 👉 Reply to buy now!",
    "🔥 Summer Sale! 💸 Get Wireless Bluetooth Headphones for $79 (20% off). Noise cancellation, 30hr battery & seamless connectivity. Order now & get free shipping! 👉 Reply",
    "👂 Upgrade your audio game with Wireless Bluetooth Headphones! 💥 Benefits: noise cancellation, crystal clear calls & all-day comfort. For a limited time: 20% off + free shipping! Buy now! 👉 Reply"
  ]
}
```

## 🎯 Features in Detail

### Agentic AI Capabilities
- **Autonomous Decision Making**: AI analyzes product data and generates contextually appropriate variants
- **Reinforcement Learning Ready**: Framework prepared for performance-based learning
- **Multi-variant Generation**: Creates diverse messaging approaches for comprehensive testing
- **Quality Assurance**: Built-in validation and fallback mechanisms

### Campaign Management
- **Pre-configured Campaigns**: Summer sales, product launches, Black Friday deals
- **Custom Campaign Creation**: Add your own campaigns with specific targeting
- **Performance Tracking**: Monitor success metrics across all campaigns
- **Historical Data**: Track performance trends over time

### Product Integration
- **Detailed Product Profiles**: Comprehensive product information input
- **Feature Highlighting**: AI emphasizes key product benefits
- **Pricing Optimization**: Smart integration of pricing and offers
- **Benefit Communication**: Clear articulation of value propositions

## 🚦 Development Status

✅ **Completed Features:**
- Groq LLM integration with meta-llama/llama-4-scout-17b-16e-instruct
- Product-aware AI variant generation
- React frontend with complete UI
- Express.js backend with CORS support
- Campaign selection and management
- Real-time variant generation

🔄 **In Development:**
- Performance analytics dashboard
- A/B test result tracking
- Campaign performance optimization
- Advanced targeting options

📋 **Planned Features:**
- Reinforcement learning integration
- Multi-platform support (SMS, Email)
- Advanced analytics and reporting
- Team collaboration features

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Open an issue on GitHub
- Contact the development team
- Check the documentation

## 🙏 Acknowledgments

- **Groq** for providing cutting-edge LLM infrastructure
- **Meta** for the LLaMA-4 Scout model
- **Vercel** for shadcn/ui components
- **Tailwind CSS** for styling framework

---

**Built with ❤️ for the future of AI-powered marketing**

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/6dc850e4-bbe5-4c62-aed5-83a3336c7e25) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)
