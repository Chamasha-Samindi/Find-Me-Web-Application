import { useState, useEffect } from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ReportLost from './pages/ReportLost';
import ReportFound from './pages/ReportFound';
import ValidateOwnership from './pages/ValidateOwnership';
import LostItems from './pages/LostItems';
import LostItemDetails from './pages/LostItemDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import FoundItems from './pages/FoundItems';
import FoundItemDetails from './pages/FoundItemDetails';
import Profile from './pages/Profile';

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/api')
      .then((res) => res.text())
      .then((data) => setData(data))
      .catch((err) => console.error("Error fetching API:", err));
  }, []);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lost-items" element={<LostItems />} />
        <Route path="/lost-item/:id" element={<LostItemDetails />} />
        <Route path="/found-items" element={<FoundItems />} />
        <Route path="/found-item/:id" element={<FoundItemDetails />} />
        <Route path="/report-lost" element={<ReportLost />} />
        <Route path="/report-found" element={<ReportFound />} />
        <Route path="/validate-ownership" element={<ValidateOwnership />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      {/* Test API connection: {data} */}
    </Router>
  )
}

export default App

