import React from 'react';
import AppRoutes from './routes';
import { AppProvider } from './context/AppContext';

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-content-bg">
        <AppRoutes />
      </div>
    </AppProvider>
  );
}

export default App;
