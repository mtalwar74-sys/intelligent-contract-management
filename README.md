# LexIntel Contract Manager

A modern, enterprise-grade React application for intelligent contract management, featuring AI-powered data extraction, approval workflows, and comprehensive contract repository management.

## 🎯 Features

- **Contract Repository** - Centralized storage and search for all contracts
- **Smart Data Extraction** - AI-powered extraction of key contract parameters
- **Approval Workflow** - Track and manage contract approvals
- **Review Management** - Coordinate contract reviews across teams
- **Archive System** - Organize and maintain historical contracts
- **Administration Panel** - System configuration and user management
- **Executive Dashboard** - Real-time insights and analytics

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install Dependencies**

```bash
npm install
```

2. **Start Development Server**

```bash
npm run dev
```

The application will open at `http://localhost:5173`

3. **Login Credentials**

Use any username/password to log in during development:
- Username: `j.doe@firm.com` (or any email)
- Password: Any password
- Role: Select from Admin, Operation User, or Operation Head

## 📁 Project Structure

```
src/
├── components/          # Shared React components
│   ├── Icon.tsx        # Material Symbols wrapper
│   ├── TopNavBar.tsx    # Top navigation bar
│   ├── Sidebar.tsx      # Side navigation
│   └── MainLayout.tsx   # Layout wrapper
├── pages/              # Page components
│   ├── Login.tsx        # Authentication page
│   ├── Dashboard.tsx    # Executive dashboard
│   ├── Repository.tsx   # Contract repository
│   ├── Extraction.tsx   # Data extraction interface
│   ├── ApprovalQueue.tsx # Approval workflow
│   ├── Review.tsx       # Review management
│   ├── Admin.tsx        # Administration panel
│   └── Archive.tsx      # Contract archive
├── types.ts            # TypeScript interfaces
├── store.ts            # Zustand state management
├── App.tsx             # Main app component with routing
├── main.tsx            # React entry point
└── index.css           # Global styles

Configuration Files:
├── package.json        # Dependencies and scripts
├── tsconfig.json       # TypeScript configuration
├── vite.config.ts      # Vite bundler config
├── tailwind.config.ts  # Tailwind CSS customization
└── postcss.config.js   # PostCSS plugins
```

## 🎨 Design System

The application follows the **Lexis Precision** Material Design 3 system with:

- **Primary Color**: Deep Navy (#041627) - for actions and headers
- **Secondary Colors**: Slate Gray (#505f76) - for metadata and secondary elements
- **Surfaces**: Clean white backgrounds with subtle off-white accents
- **Typography**: Inter for UI, JetBrains Mono for technical content
- **Spacing**: 4px base unit for consistent rhythm
- **Radius**: 4px for soft modern aesthetics

## 🔑 Key Components

### MainLayout
Wraps page content with top navigation and sidebar. Use for all authenticated pages:

```tsx
<MainLayout>
  <div className="p-lg">
    {/* Page content */}
  </div>
</MainLayout>
```

### Icon Component
Wrapper around Material Symbols for easy icon usage:

```tsx
<Icon name="description" className="text-primary text-[24px]" fill={false} />
```

### Sidebar Navigation
Auto-highlights active routes. Add new routes to `navItems` array in `Sidebar.tsx`

## 🛠️ Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### Adding New Pages

1. Create a new file in `src/pages/` (e.g., `NewPage.tsx`)
2. Export it from `src/pages/index.ts`
3. Add route in `src/App.tsx`
4. Update sidebar navigation if needed in `src/components/Sidebar.tsx`

### Styling

- Use Tailwind CSS utility classes for styling
- Custom colors are available via config (e.g., `bg-primary`, `text-on-surface-variant`)
- Spacing utilities: `p-xs`, `p-sm`, `p-md`, `p-lg`, `p-xl`

### State Management

Zustand store is located in `src/store.ts`:

```tsx
import { useAppStore } from './store'

function MyComponent() {
  const currentUser = useAppStore((state) => state.currentUser)
  const login = useAppStore((state) => state.login)
}
```

## 🔐 Authentication

Currently using mock authentication. The login page stores user information in the Zustand store. To implement real authentication:

1. Replace mock login logic in `src/pages/Login.tsx`
2. Update the store to handle API responses
3. Add token management in the store

## 📦 Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder, ready for deployment.

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Ensure code follows the existing style
4. Test thoroughly before submitting

## 📝 License

This project is proprietary and confidential.

## 📞 Support

For issues or questions, please contact the development team.

---

**Built with** ❤️ using React, TypeScript, Tailwind CSS, and Vite
