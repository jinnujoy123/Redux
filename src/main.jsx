import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import counterStorage from './redux/counterstorage.js'
import { Provider } from 'react-redux'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={counterStorage}>
      <App />
    </Provider>
  </StrictMode>,
)
