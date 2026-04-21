/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Overview from './pages/Overview';
import Organizations from './pages/Organizations';
import Donors from './pages/Donors';
import Lynn from './pages/Lynn';
import Finance from './pages/Finance';
import Trust from './pages/Trust';
import AIPage from './pages/AI';
import SystemOS from './pages/SystemOS';
import Login from './pages/Login';
import { AuthProvider } from './components/AuthProvider';
import { ProtectedRoute } from './components/ProtectedRoute';

function Layout() {
  return (
    <div className="flex min-h-screen bg-[#030308] text-slate-200 font-sans selection:bg-neon-blue/30">
      <div className="hidden lg:flex shrink-0">
        <Sidebar aria-label="Main Navigation" />
      </div>
      <div className="flex-1 flex flex-col min-w-0 min-h-screen relative">
        <Header />
        <main className="flex-1 p-4 md:p-8 space-y-8 custom-scrollbar">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/organisations" element={<Organizations />} />
            <Route path="/donors" element={<Donors />} />
            <Route path="/lynn" element={<Lynn />} />
            <Route path="/finance" element={<Finance />} />
            <Route path="/trust" element={<Trust />} />
            <Route path="/ai" element={<AIPage />} />
            <Route path="/os" element={<SystemOS />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route 
            path="/*" 
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
