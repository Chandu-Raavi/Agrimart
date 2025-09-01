import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { Auth } from './components/Auth';
import { Products } from './components/Products';
import { Cart } from './components/Cart';
import { UserDashboard } from './components/UserDashboard';
import { AdminDashboard } from './components/AdminDashboard';

function AppContent() {
  const [currentView, setCurrentView] = useState<string>('home');
  const { user } = useAuth();

  const handleAuthSuccess = () => {
    setCurrentView('home');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'auth':
        return <Auth onSuccess={handleAuthSuccess} />;
      case 'products':
        return user ? <Products /> : <Auth onSuccess={handleAuthSuccess} />;
      case 'cart':
        return user?.role === 'user' ? <Cart onViewChange={setCurrentView} /> : <Auth onSuccess={handleAuthSuccess} />;
      case 'dashboard':
        return user?.role === 'user' ? <UserDashboard /> : <Auth onSuccess={handleAuthSuccess} />;
      case 'admin':
        return user?.role === 'admin' ? <AdminDashboard /> : <Auth onSuccess={handleAuthSuccess} />;
      default:
        return <Home onViewChange={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {currentView !== 'auth' && (
        <Header currentView={currentView} onViewChange={setCurrentView} />
      )}
      {renderCurrentView()}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;