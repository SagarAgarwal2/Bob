# Battle of Bytes Auction Website

A modern, interactive React application for the Battle of Bytes Auction Event featuring live bidding, team polling, and comprehensive event information.

## 🚀 Features

### Core Functionality
- **Live Auction System**: Real-time bidding with countdown timers and bid history
- **Team Polling**: Vote for favorite teams and predict winners with daily resets
- **Event Information**: Comprehensive details about the auction event and format
- **Participants Showcase**: Filterable display of auctioneers, bidders, and players
- **Image Gallery**: Full-featured gallery with lightbox and category filtering
- **Contact System**: Form validation and coordinator information

### Technical Features
- **React 18**: Modern React with hooks and concurrent features
- **Framer Motion**: Smooth animations and micro-interactions
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
- **Real-time Updates**: Live data synchronization and state management
- **Toast Notifications**: User-friendly feedback system

## 🛠️ Technology Stack

- **Frontend**: React 18, JavaScript (ES6+)
- **Animations**: Framer Motion
- **Styling**: CSS3 with Custom Properties
- **State Management**: React Hooks (useState, useEffect, useCallback)
- **Notifications**: React Hot Toast
- **Scroll Effects**: React Intersection Observer
- **Routing**: React Router DOM

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd battle-of-bytes-auction-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Header/
│   │   ├── Header.js
│   │   └── Header.css
│   ├── HeroSection/
│   │   ├── HeroSection.js
│   │   └── HeroSection.css
│   ├── AboutSection/
│   │   ├── AboutSection.js
│   │   └── AboutSection.css
│   ├── ParticipantsSection/
│   │   ├── ParticipantsSection.js
│   │   └── ParticipantsSection.css
│   ├── ImageGallery/
│   │   ├── ImageGallery.js
│   │   └── ImageGallery.css
│   ├── AuctionSection/
│   │   ├── AuctionSection.js
│   │   └── AuctionSection.css
│   ├── PollsSection/
│   │   ├── PollsSection.js
│   │   └── PollsSection.css
│   ├── ContactSection/
│   │   ├── ContactSection.js
│   │   └── ContactSection.css
│   └── Footer/
│       ├── Footer.js
│       └── Footer.css
├── App.js
├── App.css
├── index.js
└── index.css
```

## 🎨 Design System

### Color Palette
- **Primary**: `#1a1a2e` (Dark Navy)
- **Secondary**: `#16213e` (Deep Blue)
- **Accent**: `#0f3460` (Royal Blue)
- **Highlight**: `#e94560` (Coral Red)
- **Success**: `#27ae60` (Green)

### Typography
- **Primary Font**: Inter (System fonts fallback)
- **Heading Font**: Poppins
- **Monospace**: Fira Code, Consolas

### Responsive Breakpoints
- **Small**: 640px
- **Medium**: 768px
- **Large**: 1024px
- **Extra Large**: 1280px

## 🔧 Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run test suite
- `npm eject` - Eject from Create React App

## 🌟 Key Components

### AuctionSection
- Real-time bidding interface
- Countdown timers (72-hour simulation)
- Bid validation and history
- Modal-based bid placement

### PollsSection
- Team voting system
- Daily reset functionality
- Real-time results with percentages
- LocalStorage persistence

### ParticipantsSection
- Advanced filtering and search
- Modal detail views
- Responsive card layouts
- Category-based organization

### ImageGallery
- Lightbox with keyboard navigation
- Category filtering
- Touch/swipe support for mobile
- Lazy loading optimization

## 🎯 Performance Features

- **Optimized Animations**: Hardware-accelerated CSS transforms
- **Lazy Loading**: Images load as they enter viewport
- **Debounced Search**: Optimized search performance
- **Memoized Calculations**: Efficient filtering and data processing
- **Code Splitting Ready**: Prepared for React.lazy implementation

## ♿ Accessibility Features

- **ARIA Labels**: Comprehensive screen reader support
- **Keyboard Navigation**: Full keyboard accessibility
- **Focus Management**: Proper focus indicators and management
- **High Contrast**: Support for high contrast mode
- **Reduced Motion**: Respects user motion preferences

## 📱 Mobile Features

- **Touch Gestures**: Swipe navigation in lightbox
- **Responsive Design**: Optimized for all screen sizes
- **Mobile Menu**: Animated hamburger navigation
- **Touch Targets**: Properly sized interactive elements

## 🔮 Future Enhancements

- **WebSocket Integration**: True real-time communication
- **Backend API**: Database integration for persistence
- **User Authentication**: Login and user profiles
- **Push Notifications**: Real-time auction alerts
- **TypeScript Migration**: Enhanced type safety
- **Testing Suite**: Comprehensive test coverage

## 📄 License

This project is created for the Battle of Bytes Auction Event. All rights reserved.

## 🤝 Contributing

This project was developed for a specific event. For questions or suggestions, please contact the Battle of Bytes team.

---

**Made with ❤️ by the Battle of Bytes Team**