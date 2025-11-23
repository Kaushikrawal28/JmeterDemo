import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Masters from './pages/Masters';
import Entry from './pages/Entry';
import Security from './pages/Security';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Entry />} />
        <Route path="/masters" element={<Masters />} />
        <Route path="/security" element={<Security />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
