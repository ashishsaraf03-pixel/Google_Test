import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Dictionaries from './pages/Dictionaries';
import Review from './pages/Review';
import ExtractionConfig from './pages/ExtractionConfig';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="dictionaries" element={<Dictionaries />} />
        </Route>
        <Route path="review" element={<Review />} />
        <Route path="extraction-config" element={<ExtractionConfig />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
