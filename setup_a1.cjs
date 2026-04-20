const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const componentsDir = path.join(srcDir, 'components');
const pagesDir = path.join(srcDir, 'pages');

// Create directories
[componentsDir, pagesDir].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

const files = {
  'src/main.tsx': `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
`,
  'src/App.tsx': `import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
`,
  'src/index.css': `body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #ffffff;
  color: #333333;
}

.active-nav {
  font-weight: bold;
  color: #007bff !important;
  text-decoration: underline;
}

nav {
  padding: 1rem;
  background: #f8f9fa;
  display: flex;
  gap: 1.5rem;
  border-bottom: 1px solid #e7e7e7;
}

nav a {
  text-decoration: none;
  color: #555;
  font-size: 1.1rem;
}

main {
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 2rem;
  border-bottom: 2px solid #eee;
  padding-bottom: 1rem;
}

.card {
  border: 1px solid #ddd;
  padding: 1.5rem;
  margin: 1rem 0;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

button {
  background-color: #007bff;
  color: white;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
}

button:hover {
  background-color: #0056b3;
}
`,
  'src/components/Layout.tsx': `import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

function Layout() {
  return (
    <div>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
`,
  'src/components/Navbar.tsx': `import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <NavLink to="/" className={({ isActive }) => isActive ? 'active-nav' : ''}>Home</NavLink>
      <NavLink to="/about" className={({ isActive }) => isActive ? 'active-nav' : ''}>About</NavLink>
      <NavLink to="/contact" className={({ isActive }) => isActive ? 'active-nav' : ''}>Contact</NavLink>
    </nav>
  );
}

export default Navbar;
`,
  'src/components/SharedComponents.tsx': `import React from 'react';

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="page-header">
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

export function ContentBlock({ children }: { children: React.ReactNode }) {
  return <div className="card">{children}</div>;
}

export function ActionButton({ label, onClick }: { label: string; onClick?: () => void }) {
  return (
    <button onClick={onClick}>
      {label}
    </button>
  );
}
`,
  'src/pages/Home.tsx': `import { PageHeader, ContentBlock, ActionButton } from '../components/SharedComponents';

export default function Home() {
  return (
    <div>
      <PageHeader title="Welcome to Home" subtitle="This is the home page of our A1 Assignment." />
      <ContentBlock>
        <h2>Featured Content</h2>
        <p>This assignment uses Vite, React, TypeScript, and React Router to build a solid foundation.</p>
      </ContentBlock>
      <ContentBlock>
        <h2>Get Started</h2>
        <p>Click the button below to see interactivity in action.</p>
        <ActionButton label="Explore Features" onClick={() => alert("Ready to explore!")} />
      </ContentBlock>
    </div>
  );
}
`,
  'src/pages/About.tsx': `import { PageHeader, ContentBlock, ActionButton } from '../components/SharedComponents';

export default function About() {
  return (
    <div>
      <PageHeader title="About Us" subtitle="Learn more about our project." />
      <ContentBlock>
        <h2>Our Mission</h2>
        <p>To successfully build dynamic web applications with clean and beginner-friendly code.</p>
      </ContentBlock>
      <ContentBlock>
        <h2>Our Team</h2>
        <ul>
          <li>Student - Lead Developer</li>
        </ul>
        <ActionButton label="Contact Team" onClick={() => alert("Please go to the contact page.")} />
      </ContentBlock>
    </div>
  );
}
`,
  'src/pages/Contact.tsx': `import { PageHeader, ContentBlock, ActionButton } from '../components/SharedComponents';

export default function Contact() {
  return (
    <div>
      <PageHeader title="Contact Us" subtitle="We would love to hear from you." />
      <ContentBlock>
        <h2>Contact Details</h2>
        <p><strong>Email:</strong> assignment@react.local</p>
        <p><strong>Location:</strong> University Campus</p>
      </ContentBlock>
      <ContentBlock>
        <h2>Send a Message</h2>
        <p><em>(A functional form will be implemented here in Assignment A3)</em></p>
        <ActionButton label="Submit Dummy Form" onClick={() => alert("Form submission will be added in A3")} />
      </ContentBlock>
    </div>
  );
}
`,
  'src/pages/NotFound.tsx': `import { PageHeader, ContentBlock, ActionButton } from '../components/SharedComponents';
import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div>
      <PageHeader title="404 - Page Not Found" subtitle="The page you are looking for does not exist." />
      <ContentBlock>
        <p>Please check the URL or return to the safety of the homepage.</p>
      </ContentBlock>
      <div style={{ marginTop: '1rem' }}>
        <ActionButton label="Go Back Home" onClick={() => navigate('/')} />
      </div>
    </div>
  );
}
`
};

for (const [filePath, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(__dirname, filePath), content);
  console.log('Created:', filePath);
}
