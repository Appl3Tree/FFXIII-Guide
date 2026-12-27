import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { GuideProgressProvider } from './hooks/useGuideProgress';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GuideProgressProvider>
      <App />
    </GuideProgressProvider>
  </StrictMode>,
);
