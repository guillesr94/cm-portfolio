import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import emailjs from '@emailjs/browser';
import App from './App.jsx';
import './styles/main.css';

emailjs.init('TU_PUBLIC_KEY_AQUI');

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);