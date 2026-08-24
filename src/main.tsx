import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './api/queryClient';

import './index.css';
import App from './App';
import "./styles/layout.css";
import "./styles/header.css";
import "./styles/sidebar.css";
import "./styles/dashboard.css";
import "./styles/upload.css"


createRoot(document.getElementById('root')!).render(
  <StrictMode>
   <QueryClientProvider client={queryClient}>
   <App />
   </QueryClientProvider>
     
   
  </StrictMode>,
)
