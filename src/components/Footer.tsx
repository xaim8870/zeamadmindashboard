import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';

const Footer: React.FC = () => {
  const [fromName, setFromName] = useState('');
  const [message, setMessage] = useState('');
  const [displayedMessage, setDisplayedMessage] = useState('');

  // Load stored message on mount
  useEffect(() => {
    const savedMessage = localStorage.getItem('latestMessage');
    if (savedMessage) setDisplayedMessage(savedMessage);
  }, []);

  const handleMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fromName.trim() && message.trim()) {
      const currentDate = new Date().toLocaleString('en-US', { timeZone: 'Asia/Karachi', dateStyle: 'full', timeStyle: 'short' });
      const fullMessage = `${fromName}: ${message}`;
      setDisplayedMessage(fullMessage);
      localStorage.setItem('latestMessage', fullMessage);
      sendEmail(fromName, message, currentDate);
      setFromName('');
      setMessage('');
    }
  };

  const sendEmail = (fromName: string, message: string, date: string) => {
    emailjs.send(
      'service_380sdlc', // Replace with your EmailJS Service ID
      'template_7g2lxd8', // Replace with your EmailJS Template ID
      {
        to_name: 'Usama Jabbar',
        from_name: fromName,
        message: `${fromName}: ${message}`, // Include name in the message
        date: date,
      },
      'YOUR_PUBLIC_KEY' // Replace with your EmailJS Public Key
    ).then(
      () => console.log('Message sent successfully'),
      (error) => console.error('Failed to send message:', error.text)
    );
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

        {/* Message Box */}
        <div className="mt-8 text-center">
          <h3 className="text-lg font-semibold text-blue-300 mb-4">Leave a Message</h3>
          <form onSubmit={handleMessageSubmit} className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-4">
            <input
              type="text"
              value={fromName}
              onChange={(e) => setFromName(e.target.value)}
              placeholder="Your name *"
              className="p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 w-80 md:w-48"
              required
            />
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message here..."
              className="p-4 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 w-96 h-32 resize-none shadow-md"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition duration-200 shadow-lg transform hover:scale-105"
              disabled={!fromName.trim() || !message.trim()}
            >
              Send
            </button>
          </form>
          {displayedMessage && (
            <p className="mt-4 text-gray-300">Latest Message: {displayedMessage}</p>
          )}
        </div>

        {/* Copyright */}
        <p className="mt-6 text-center text-gray-500 text-sm">&copy; 2025 Zeam Health. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;