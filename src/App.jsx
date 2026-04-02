import React from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AppRoutes from './routes/AppRoutes';

import { useTheme } from './utils/ThemeContext';

function App() {
  const { theme } = useTheme();
  const location = useLocation();
  const isAuthPage = location.pathname === "/signin" || location.pathname === "/signup";

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${theme === 'dark' ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"}`}>
      {!isAuthPage && <Navbar />}
      <main className="flex-grow">
        <AppRoutes />
      </main>
      {!isAuthPage && <Footer />}
    </div>
  );
}

export default App;
