import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { fetchHealth } from '@elas-em-conexao/api-client';
import Home from './pages/Home';
import PreviousEditions from './pages/PreviousEditions';
import AboutUs from './pages/AboutUs';
import './index.css';

function App() {
  // TODO: remove after api is implemented correctly
  const [apiStatus, setApiStatus] = useState<string>('checking...');

  useEffect(() => {
    fetchHealth()
      .then((response) =>
        setApiStatus(`API ${response.status} · ${response.service}`),
      )
      .catch(() => setApiStatus('API unavailable'));
  }, []);

  return (
    <Router>
      <div
        style={{
          position: 'fixed',
          top: 12,
          right: 12,
          zIndex: 999,
          background: 'rgba(255,255,255,0.9)',
          padding: '8px 12px',
          borderRadius: 999,
          fontSize: 12,
        }}>
        {apiStatus}
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/previous-editions" element={<PreviousEditions />} />
        <Route path="/about-us" element={<AboutUs />} />
      </Routes>
    </Router>
  );
}

export default App;
