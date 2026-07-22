import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './index.css';
import App from './App';
import "./styles/layout.css";
import "./styles/header.css";
import "./styles/sidebar.css";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
   
      <App />
   
  </StrictMode>,
)
