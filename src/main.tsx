import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// @ts-ignore
import App from "./App.tsx"
import CounterProvider from "./context/counterContext";
// localStorage.setItem("NASAclicker", "0");

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <CounterProvider>
            <App />
        </CounterProvider>
    </StrictMode>,
)
