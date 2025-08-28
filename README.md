# AI Chatbot - Powered by Gemini

A modern, beautiful chatbot interface built with React and powered by Google's Gemini AI. Features a sophisticated UI with conversation history, typing indicators, and a professional design.

## ✨ Features

- **Modern Chat Interface**: Beautiful message bubbles with timestamps
- **Real-time Typing Indicators**: Animated dots while AI is responding
- **Conversation History**: Persistent chat history during session
- **Quick Actions**: Pre-defined suggestion buttons for common queries
- **Responsive Design**: Works perfectly on desktop and mobile
- **Glassmorphism UI**: Modern glass-like design with backdrop blur effects
- **Smooth Animations**: Elegant transitions and hover effects
- **Error Handling**: Graceful error handling with user-friendly messages

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- Google Gemini API key

### Setup

1. **Clone and navigate to the project:**
   ```bash
   cd genai-demo
   ```

2. **Install dependencies for both frontend and backend:**
   ```bash
   # Install backend dependencies
   cd Backend
   npm install
   
   # Install frontend dependencies
   cd ../Frontend
   npm install
   ```

3. **Set up your environment variables:**
   Create a `.env` file in the `Backend` directory:
   ```env
   GOOGLE_API_KEY=your_gemini_api_key_here
   PORT=5000
   ```

4. **Start the backend server:**
   ```bash
   cd Backend
   npm start
   ```
   The backend will run on `http://localhost:5000`

5. **Start the frontend development server:**
   ```bash
   cd Frontend
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`

## 🎨 UI/UX Features

### Design Highlights

- **Dark Theme**: Elegant dark gradient background with purple and pink accents
- **Glassmorphism**: Modern glass-like effects with backdrop blur
- **Message Bubbles**: Distinct styling for user and bot messages
- **Avatar System**: Emoji avatars for both user and bot
- **Online Status**: Real-time online indicator
- **Quick Actions**: Suggestion buttons for common queries
- **Smooth Scrolling**: Auto-scroll to latest messages
- **Loading States**: Beautiful loading animations

### User Experience

- **Intuitive Interface**: Clean, modern design that's easy to use
- **Responsive Layout**: Adapts to different screen sizes
- **Accessibility**: Proper contrast ratios and keyboard navigation
- **Performance**: Optimized animations and smooth interactions
- **Error Recovery**: Clear error messages and retry options

## 🛠️ Technology Stack

### Frontend
- **React**: Modern JavaScript library for building user interfaces
- **Tailwind CSS**: Utility-first CSS framework
- **Vite**: Fast build tool and dev server
- **PostCSS**: CSS processing

### Backend
- **Node.js**: JavaScript runtime
- **Express**: Web framework
- **Google Generative AI**: Gemini API integration
- **CORS**: Cross-origin resource sharing

## 📱 Usage

1. Open the application in your browser
2. Type your message in the input field
3. Press Enter or click the send button
4. Wait for the AI response with typing indicators
5. Use quick action buttons for common queries
6. View conversation history with timestamps

## 🔧 Configuration

### Environment Variables

- `GOOGLE_API_KEY`: Your Google Gemini API key
- `PORT`: Backend server port (default: 5000)

### Customization

You can customize the UI by modifying:
- `Frontend/src/index.css`: Main styles and animations
- `Frontend/src/app.jsx`: Component structure and logic
- `Frontend/tailwind.config.js`: Tailwind configuration

## 🚀 Deployment

### Frontend Deployment
```bash
cd Frontend
npm run build
```
The built files will be in the `dist` directory.

### Backend Deployment
The backend can be deployed to any Node.js hosting service like:
- Heroku
- Vercel
- Railway
- DigitalOcean

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

If you encounter any issues:
1. Check that your API key is valid
2. Ensure both frontend and backend are running
3. Check the browser console for errors
4. Verify your network connection

---

**Enjoy chatting with your AI assistant! 🤖✨**
