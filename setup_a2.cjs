const fs = require('fs');
const path = require('path');

const tsxContent = {
  'src/ThemeContext.tsx': `import React, { createContext, useState, useEffect, ReactNode } from 'react';

type Theme = 'light' | 'dark' | 'ocean';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    document.documentElement.className = \`theme-\${theme}\`;
  }, [theme]);

  // Provide the context
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
`,
  'src/main.tsx': `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { ThemeProvider } from './ThemeContext.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>,
)
`,
  'src/components/ThemeSwitcher.tsx': `import { useContext } from 'react';
import { ThemeContext } from '../ThemeContext';

export default function ThemeSwitcher() {
  const themeContext = useContext(ThemeContext);

  if (!themeContext) return null;

  const { theme, setTheme } = themeContext;

  return (
    <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <label htmlFor="theme-select" style={{ color: 'var(--text-color)', fontWeight: 'bold' }}>Theme:</label>
      <select 
        id="theme-select"
        value={theme} 
        onChange={(e) => setTheme(e.target.value as 'light' | 'dark' | 'ocean')}
        style={{ 
          padding: '0.4rem', 
          borderRadius: '4px', 
          border: '1px solid var(--nav-border)',
          backgroundColor: 'var(--card-bg)',
          color: 'var(--text-color)',
          cursor: 'pointer'
        }}
      >
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="ocean">Ocean</option>
      </select>
    </div>
  );
}
`,
  'src/components/Navbar.tsx': `import { NavLink } from 'react-router-dom';
import ThemeSwitcher from './ThemeSwitcher';

function Navbar() {
  return (
    <nav>
      <NavLink to="/" className={({ isActive }) => isActive ? 'active-nav' : ''}>Home</NavLink>
      <NavLink to="/about" className={({ isActive }) => isActive ? 'active-nav' : ''}>About</NavLink>
      <NavLink to="/contact" className={({ isActive }) => isActive ? 'active-nav' : ''}>Contact</NavLink>
      <ThemeSwitcher />
    </nav>
  );
}

export default Navbar;
`,
  'src/index.css': `:root, :root.theme-light {
  --bg-color: #ffffff;
  --text-color: #333333;
  --nav-bg: #f8f9fa;
  --nav-border: #e7e7e7;
  --primary-color: #007bff;
  --primary-hover: #0056b3;
  --card-bg: #ffffff;
  --card-border: #ddd;
}

:root.theme-dark {
  --bg-color: #121212;
  --text-color: #e0e0e0;
  --nav-bg: #1f1f1f;
  --nav-border: #333333;
  --primary-color: #bb86fc;
  --primary-hover: #9c64e8;
  --card-bg: #1e1e1e;
  --card-border: #333333;
}

:root.theme-ocean {
  --bg-color: #e3f2fd;
  --text-color: #01579b;
  --nav-bg: #bbdefb;
  --nav-border: #90caf9;
  --primary-color: #0288d1;
  --primary-hover: #0277bd;
  --card-bg: #ffffff;
  --card-border: #b3e5fc;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: var(--bg-color);
  color: var(--text-color);
  transition: background-color 0.3s, color 0.3s;
}

.active-nav {
  font-weight: bold;
  color: var(--primary-color) !important;
  text-decoration: underline;
}

nav {
  padding: 1rem;
  background: var(--nav-bg);
  display: flex;
  gap: 1.5rem;
  align-items: center;
  border-bottom: 1px solid var(--nav-border);
  transition: background-color 0.3s;
}

nav a {
  text-decoration: none;
  color: var(--text-color);
  font-size: 1.1rem;
}

main {
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 2rem;
  border-bottom: 2px solid var(--nav-border);
  padding-bottom: 1rem;
}

.card {
  border: 1px solid var(--card-border);
  background-color: var(--card-bg);
  padding: 1.5rem;
  margin: 1rem 0;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  transition: background-color 0.3s, border-color 0.3s;
}

button {
  background-color: var(--primary-color);
  color: white;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s;
}

button:hover {
  background-color: var(--primary-hover);
}
`
};

for (const [filePath, content] of Object.entries(tsxContent)) {
  fs.writeFileSync(path.join(__dirname, filePath), content);
  console.log('Created/Updated:', filePath);
}
