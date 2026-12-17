import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from './context/ThemeContext';
import { LiveTablesProvider } from './context/LiveTablesContext';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <LiveTablesProvider>
        <App />
      </LiveTablesProvider>
    </ThemeProvider>
  </StrictMode>
);
