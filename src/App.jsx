import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import DictionaryManagement from './pages/DictionaryManagement';
import ExtractionConfig from './pages/ExtractionConfig';
import Dashboard from './pages/Dashboard';
import ReviewInterface from './pages/ReviewInterface';

function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="dictionary" element={<DictionaryManagement />} />
            <Route path="config" element={<ExtractionConfig />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="review/:id" element={<ReviewInterface />} />
            <Route path="review" element={<ReviewInterface />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DataProvider>
  );
}

export default App;
