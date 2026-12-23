import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router";
import './index.css'
import App from './App.jsx'
import { MystoreProvider } from './context/Mystore.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <MystoreProvider>
    <App />
  </MystoreProvider>
  </BrowserRouter>
)
