import React from 'react';

import { AppRoutes } from './routes/AppRoutes';


const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {

  return <>{children}</>;
};


function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;