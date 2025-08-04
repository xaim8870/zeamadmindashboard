import { Routes, Route, Outlet, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Footer from './components/Footer';
import AdminOptions from './pages/AdminOptions';
import ContactUs from './pages/ContactUs';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="w-full p-6">
        <nav className="mb-4">
          <Link to="/" className="mr-4 hover:text-blue-600">Dashboard</Link> |
          <Link to="/admin-options" className="ml-4 hover:text-blue-600">Admin Options</Link>
        </nav>
        <Routes>
          <Route index element={<Home />} />
          <Route path="admin-options" element={<AdminOptions />} />
          <Route path="contact-us" element={<ContactUs />} />
        </Routes>
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

export default App;