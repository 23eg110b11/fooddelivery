import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Menu from './pages/Menu';

function App() {
  const token = localStorage.getItem('foodapp_token');

  // Protected Route component
  const ProtectedRoute = ({ children }) => {
    return token ? children : <Navigate to="/login" />;
  };

  return (
    <Router>
      <Routes>
        {/* Auth routes */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Protected route */}
        <Route path="/menu" element={<ProtectedRoute><Menu /></ProtectedRoute>} />

        {/* Default redirect */}
        <Route path="/" element={<Navigate to={token ? '/menu' : '/login'} />} />
        <Route path="*" element={<Navigate to={token ? '/menu' : '/login'} />} />
      </Routes>
    </Router>
  );
}

export default App;
