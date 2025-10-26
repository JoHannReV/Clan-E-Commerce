import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import App from './App.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import Layout from './components/Layout.jsx';
import CartPage from './pages/CartPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import OrderConfirmationPage from './pages/OrderConfirmationPage.jsx';
import HomePage from './pages/HomePage.jsx';
import AuthPage from './pages/AuthPage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import MyAccountPage from './pages/MyAccountPage.jsx';
import VerificationPage from './pages/VerificationPage.jsx';

import { AuthProvider } from './context/AuthContext.jsx';
import { CartProvider } from './context/CartContext.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="productos" element={<App />} />
              <Route path="producto/:id" element={<ProductDetailPage />} />
              <Route path="carrito" element={<CartPage />} />
              
              {/* RUTA DE CHECKOUT PROTEGIDA */}
              <Route 
                path="checkout" 
                element={
                  <ProtectedRoute>
                    <CheckoutPage />
                  </ProtectedRoute>
                } 
              />
              
              {/* ¡AQUÍ ESTÁ LA CORRECCIÓN! */}
              {/* RUTA DE MI CUENTA (AHORA PROTEGIDA) */}
              <Route 
                path="mi-cuenta" 
                element={
                  <ProtectedRoute>
                    <MyAccountPage />
                  </ProtectedRoute>
                } 
              />

              <Route path="confirmacion" element={<OrderConfirmationPage />} />
              <Route path="login" element={<AuthPage />} />
              <Route path="verify" element={<VerificationPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  </React.StrictMode>
);