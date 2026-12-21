import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
// Phông tiêu đề nhúng vào bản build (chạy được cả khi mở file trực tiếp, không cần mạng).
import '@fontsource/be-vietnam-pro/vietnamese-700.css';
import '@fontsource/be-vietnam-pro/latin-700.css';
import '@fontsource/be-vietnam-pro/vietnamese-800.css';
import '@fontsource/be-vietnam-pro/latin-800.css';
import './styles/global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
