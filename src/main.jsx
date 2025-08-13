import React from 'react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import ContextProvider from './context/context';

const root = createRoot(document.getElementById('root'));

root.render(
  
    <ContextProvider>
      <App />
    </ContextProvider>
  
);
