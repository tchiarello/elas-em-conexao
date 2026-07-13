import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PreviousEditions from './pages/PreviousEditions';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/previous-editions" element={<PreviousEditions />} />
      </Routes>
    </Router>
  );
}

export default App;
