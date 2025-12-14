import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import DiseaseDetails from './pages/DiseaseDetails';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/disease/:id" element={<DiseaseDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
