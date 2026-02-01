import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import DictionaryManagement from './pages/DictionaryManagement';
import ExtractionConfig from './pages/ExtractionConfig';
import Dashboard from './pages/Dashboard';
import ReviewInterface from './pages/ReviewInterface';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="dictionary" element={<DictionaryManagement />} />
          <Route path="config" element={<ExtractionConfig />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="review" element={<ReviewInterface />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
