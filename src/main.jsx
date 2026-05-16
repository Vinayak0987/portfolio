import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from './context/ThemeContext';

// Global styles
import './styles/style.css';
import './styles/placeholders.css';
import './styles/effects.css';
import './styles/hero.css';
import './styles/about.css';
import './styles/projects.css';
import './styles/skills.css';
import './styles/experience.css';
import './styles/contact.css';
import './styles/footer.css';
import './styles/visuals.css';

import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>
);
