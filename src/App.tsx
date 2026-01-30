import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './components/Toast';
import { SignUp } from './pages/SignUp';
import { SignIn } from './pages/SignIn';
import { Dashboard } from './pages/Dashboard';
import { PublicPreview } from './pages/PublicPreview';
import './styles/globals.css';

export default function App() {
  return (
    <Router>
      <ToastProvider>
        <Routes>
          {/* Default redirect to public preview */}
          <Route path="/" element={<Navigate to="/preview" replace />} />
          
          {/* Public Preview */}
          <Route path="/preview" element={<PublicPreview />} />
          
          {/* Auth Routes */}
          <Route path="/auth/sign-up" element={<SignUp />} />
          <Route path="/auth/sign-in" element={<SignIn />} />
          
          {/* Protected Routes */}
          <Route path="/dashboard" element={<Dashboard />} />
          
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/preview" replace />} />
        </Routes>
      </ToastProvider>
    </Router>
  );
}
