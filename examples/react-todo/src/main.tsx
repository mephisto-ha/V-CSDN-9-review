// main.tsx 入口。在这里决定用哪种存储，再传给界面
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { localApi } from './api/localApi';
import { App } from './App';
 
createRoot(document.getElementById('root')!).render(<StrictMode><App api={localApi} /></StrictMode>);
