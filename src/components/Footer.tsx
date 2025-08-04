import { useState } from 'react';

const Footer: React.FC = () => {
  const [] = useState(0);
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you for subscribing with email: ${email}`);
    setEmail('');
  };

  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-8">
      <div className="w-full px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          {/* Zeam Health Heading */}
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200 mb-4">
              Zeam Health
            </h2>
            <p className="text-gray-300">Empowering healthcare providers with innovative solutions.</p>
          </div>

          {/* Address */}
          <div>
            <h3 className="text-lg font-semibold text-blue-300 mb-2">Address</h3>
            <p className="text-gray-400">123 Health Lane, Suite 100</p>
            <p className="text-gray-400">Zeam City, ZC 12345</p>
          </div>

          {/* Location & Contact */}
          <div>
            <h3 className="text-lg font-semibold text-blue-300 mb-2">Location & Contact</h3>
            <p className="text-gray-400">Latitude: 34.0522° N, Longitude: 118.2437° W</p>
            <p className="text-gray-400">Phone: (555) 123-4567</p>
            <p className="text-gray-400">Email: support@zeamhealth.com</p>
          </div>
        </div>

        {/* Email Form */}
        <div className="mt-8 text-center">
          <h3 className="text-lg font-semibold text-blue-300 mb-4">Stay Updated</h3>
          <form onSubmit={handleSubmit} className="flex justify-center items-center space-x-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="p-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
            >
              Subscribe
            </button>
          </form>
          <p className="mt-2 text-gray-400 text-sm">Get the latest updates and news from Zeam Health.</p>
        </div>

       
        
        {/* Copyright */}
        <p className="mt-6 text-center text-gray-500 text-sm">&copy; 2025 Zeam Health. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;