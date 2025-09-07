import React, { useState, useEffect } from 'react';
import SplashPage from './components/SplashPage';
import MainPage from './components/MainPage';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900">
      {showSplash ? <SplashPage /> : <MainPage />}
    </div>
  );
}

export default App;