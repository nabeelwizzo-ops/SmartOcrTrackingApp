import React, { useState } from 'react';
import LoginPage from './Pages/LoginPage';
import DashBoard from './Pages/DashBoard';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="app-root">
      {isLoggedIn ? (
        <DashBoard onLogout={() => setIsLoggedIn(false)} />
      ) : (
        <LoginPage onLoginSuccess={() => setIsLoggedIn(true)} />
      )}
    </div>
  );
}

export default App;
