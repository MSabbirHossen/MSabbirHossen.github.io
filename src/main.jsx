import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { speedUpLoader } from './lib/pageLoader';

speedUpLoader();

// Each page renders its own tags through Helmet, so drop the static ones to avoid duplicates.
document.head.querySelectorAll('[data-static-meta]').forEach((tag) => tag.remove());

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
