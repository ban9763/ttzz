import { createRoot } from 'react-dom/client';
import App from './app';
import './main.css';

// 在开发环境下引入 mock
if (import.meta.env.DEV && import.meta.env.VITE_USE_MOCK === 'true') {
  import('./mock');
}

createRoot(document.getElementById('root')!).render(<App />);
