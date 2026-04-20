import { useContext } from 'react';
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
