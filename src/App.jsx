import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import HomePage from './pages/HomePage';
import { CartDrawer, CheckoutModal } from './components/CartDrawer';

const ProductRoutePage = lazy(() => import('./pages/ProductRoutePage'));
const SpecificationsPage = lazy(() => import('./pages/SpecificationsPage'));

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center bg-[#171918] text-xs uppercase tracking-[0.28em] text-[#B9DCCD]">
              Loading MayankK Studio...
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/product" element={<ProductRoutePage />} />
            <Route path="/specifications" element={<SpecificationsPage />} />
            <Route path="/experience/*" element={<HomePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
        <CartDrawer />
        <CheckoutModal />
      </BrowserRouter>
    </StoreProvider>
  );
}
