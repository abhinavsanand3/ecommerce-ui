# 🛍️ E-Commerce UI

A modern, responsive e-commerce user interface built with React and Vite. Features a beautiful dark theme, smooth animations, and an intuitive user experience.

## ✨ Features

### 🎨 Design & UI
- **Modern Dark Theme** - Sleek dark color scheme with gradient accents
- **Smooth Animations** - Beautiful transitions and hover effects throughout
- **Responsive Design** - Fully responsive across all device sizes
- **Glassmorphism Effects** - Modern UI elements with backdrop blur
- **Interactive Components** - Engaging user interactions with visual feedback

### 🔐 Authentication
- **User Authentication** - Secure login and registration system
- **Token Management** - JWT token storage with browser persistence
- **Protected Routes** - Automatic redirect based on authentication status
- **User Profile Management** - Dynamic user data loading and display

### 📱 Core Features

#### Homepage
- **Hero Section** - Eye-catching welcome section with animated background
- **Product Carousel** - Interactive product showcase with smooth transitions
- **Feature Cards** - Highlighted key features with icons
- **About Section** - Informative content section

#### Navigation
- **Smart Navbar** - Context-aware navigation with user greetings
- **Dropdown Menu** - Beautiful account dropdown with quick access to:
  - User Details
  - Orders
  - Payment Details
  - Logout

#### Account Management
- **User Details** - Edit and manage personal information
- **Order History** - View past orders with detailed information
- **Payment Details** - Manage payment methods
- **Address Management** - Add, edit, and delete shipping addresses

#### Live Support
- **Chat Bar** - Collapsible customer support chat interface
- **Real-time Messaging** - Interactive chat with bot responses
- **Minimize/Expand** - Flexible chat window controls

## 🚀 Getting Started

### Prerequisites

- Node.js (v20.19+ or v22.12+)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecomm-ui
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

### Build for Production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## 📁 Project Structure

```
ecomm-ui/
├── src/
│   ├── components/
│   │   ├── Accounts/
│   │   │   ├── AccountPage.jsx        # Main account container
│   │   │   ├── AccountOverview/       # User details & addresses
│   │   │   ├── Addresses/             # Address management
│   │   │   ├── Orders/                # Order history
│   │   │   └── UserDetails/           # Profile editing
│   │   ├── ChatBar/                   # Support chat component
│   │   ├── Form/                      # Login/Register form
│   │   ├── HomePage/                  # Landing page
│   │   └── Navbar/                    # Navigation bar
│   ├── context/
│   │   └── AuthContext.jsx            # Authentication state management
│   ├── utils/
│   │   └── soundUtils.js              # Sound effects utilities
│   ├── App.jsx                        # Main app component
│   ├── App.css                        # Global app styles
│   ├── index.css                      # Base styles & CSS variables
│   └── main.jsx                       # Application entry point
├── public/                            # Static assets
├── package.json                       # Project dependencies
└── vite.config.js                     # Vite configuration
```

## 🎨 Color Scheme

The application uses a carefully designed color palette:

```css
--peach-glow: #f7c59fff     /* Accent color for highlights */
--space-indigo: #2a324bff   /* Primary dark color */
--slate-grey: #767b91ff     /* Secondary text color */
--pale-slate: #c7ccdbff     /* Light text color */
--alice-blue: #e1e5eeff     /* Background/light accents */
```

## 🛠️ Technologies Used

- **React 19** - Modern React with latest features
- **Vite** - Fast build tool and dev server
- **React Icons** - Beautiful icon library
- **CSS3** - Advanced styling with animations
- **Context API** - State management for authentication

## 📱 API Integration

The application integrates with a backend API:

- **Authentication**
  - `POST /api/v1/auth/login` - User login
  - `POST /api/v1/auth/register` - User registration

- **User Management**
  - `GET /api/v1/users/me` - Get current user profile
  - `PUT /api/v1/users/me` - Update user profile

- **Addresses**
  - `GET /api/v1/addresses` - Get user addresses
  - `POST /api/v1/addresses` - Create address
  - `PUT /api/v1/addresses/:id` - Update address
  - `DELETE /api/v1/addresses/:id` - Delete address

## 🎯 Key Features Explained

### Authentication Flow
1. User logs in or registers
2. JWT token is stored in localStorage
3. Token persists across page refreshes
4. User profile is automatically fetched
5. Navigation adapts based on auth status

### Account Management
- Tabbed interface for different account sections
- Seamless navigation between User Details, Orders, and Payment Details
- Address management with add/edit/delete functionality
- Real-time form validation

### Animations
- **Hero Section**: Floating particles, gradient shifts
- **Carousel**: Smooth transitions, 3D transforms
- **Navbar**: Slide animations, hover effects
- **Dropdowns**: Scale and fade animations
- **Cards**: Lift and glow effects on hover

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3000/api
```

### Build Configuration

The project uses Vite for building. Configuration can be customized in `vite.config.js`.

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎭 Component Highlights

### HomePage
- Animated hero section with stats
- Product carousel with lazy susan effect
- Feature showcase cards
- Smooth scroll-triggered animations

### Navbar
- Context-aware welcome message
- Dynamic user name display
- Interactive dropdown menu
- Smooth hover animations

### AccountPage
- Tab-based navigation
- Minimalistic dark theme
- Form validation
- Real-time updates

### ChatBar
- Collapsible interface
- Message history
- Auto-scroll to latest
- Minimize/expand functionality

## 🐛 Troubleshooting

### Port Already in Use
If port 5173 is already in use, Vite will automatically use the next available port.

### Build Errors
Clear node_modules and reinstall:
```bash
rm -rf node_modules
npm install
```

### Token Issues
Clear localStorage if authentication issues occur:
```javascript
localStorage.clear()
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary.

## 👨‍💻 Developer Notes

### Adding New Components
1. Create component folder in `src/components/`
2. Add component JSX and CSS files
3. Export component and import where needed
4. Follow existing component structure

### Styling Guidelines
- Use CSS variables for colors
- Maintain dark theme consistency
- Add smooth transitions (0.3s - 0.6s)
- Use cubic-bezier easing for animations
- Ensure responsive design with media queries

### State Management
- Use Context API for global state (auth, user)
- Use useState for component-level state
- Keep state as close to where it's used as possible

## 🎉 Acknowledgments

- React team for the amazing framework
- Vite for the blazing-fast build tool
- React Icons for beautiful icons
- All contributors and testers

---

**Built with ❤️ using React and Vite**

For questions or support, please contact the development team.
