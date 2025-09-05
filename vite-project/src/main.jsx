import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {Route, Routes, BrowserRouter} from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Product from './Pages/product.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
      <Routes>
        <Route path='/' element={<App />} />
        <Route path='/product' element={<Product />} />
      </Routes>
</BrowserRouter>
)
