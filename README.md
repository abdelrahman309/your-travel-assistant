# 🌍 Your Travel Assistant

A modern, intelligent travel planning application built with React and Vite to help users plan, organize, and manage their travel experiences seamlessly.

## ✨ Features

- **Interactive Travel Planning**: Plan your trips with an intuitive and user-friendly interface
- **Real-time Updates**: Get instant feedback and updates on your travel plans
- **Responsive Design**: Seamlessly works across desktop, tablet, and mobile devices
- **Fast Performance**: Powered by Vite for lightning-fast development and optimal production builds
- **Modern UI/UX**: Clean and modern interface for the best user experience

## 🚀 Tech Stack

- **Frontend Framework**: [React](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: JavaScript (70.2%), CSS (28.8%), HTML (1.0%)

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

- [Node.js](https://nodejs.org/) (version 14.0 or higher)
- [npm](https://www.npmjs.com/) (version 6.0 or higher) or [yarn](https://yarnpkg.com/)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/abdelrahman309/your-travel-assistant.git
   cd your-travel-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

## 🏃‍♂️ Running the Application

### Development Mode

To run the application in development mode with hot module replacement (HMR):

```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:5173` (default Vite port).

### Production Build

To create an optimized production build:

```bash
npm run build
# or
yarn build
```

The built files will be in the `dist` directory.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
# or
yarn preview
```

## 📁 Project Structure

```
your-travel-assistant/
├── public/             # Static assets
├── src/                # Source files
│   ├── components/     # React components
│   ├── assets/         # Images, fonts, etc.
│   ├── styles/         # CSS/SCSS files
│   └── App.jsx         # Main App component
├── data/               # Data files and configurations
├── index.html          # Entry HTML file
├── package.json        # Project dependencies and scripts
├── vite.config.js      # Vite configuration
└── README.md           # Project documentation
```

## ⚙️ Configuration

### Vite Plugins

This project uses one of the following official Vite React plugins:

- **[@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md)**: Uses Babel for Fast Refresh
- **[@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc)**: Uses SWC for Fast Refresh (faster compilation)

You can switch between these plugins in `vite.config.js` based on your preference.

## 🎨 Development

### Code Quality

This project includes ESLint configuration for maintaining code quality. Run linting with:

```bash
npm run lint
# or
yarn lint
```

### Hot Module Replacement (HMR)

Vite provides instant HMR, which means your changes appear in the browser almost immediately without losing application state.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

### Contribution Guidelines

- Follow the existing code style
- Write meaningful commit messages
- Update documentation as needed
- Test your changes thoroughly

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

## 🐛 Troubleshooting

### Common Issues

**Port already in use**
- If port 5173 is already in use, Vite will automatically try the next available port
- You can specify a custom port in `vite.config.js`

**Module not found errors**
- Try deleting `node_modules` and reinstalling: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf node_modules/.vite`

**Build errors**
- Ensure all dependencies are up to date: `npm update`
- Check Node.js version compatibility


## 👤 Author

**Abdelrahman**
- GitHub: [@abdelrahman309](https://github.com/abdelrahman309)

## 🙏 Acknowledgments

- React team for the amazing framework
- Vite team for the blazing-fast build tool
- All contributors who help improve this project

## 📞 Support

If you have any questions or need help, please:
- Open an [issue](https://github.com/abdelrahman309/your-travel-assistant/issues)
- Contact the maintainer
