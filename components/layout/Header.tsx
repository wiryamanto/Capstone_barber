
import React from 'react';
import Button from '../common/Button';

interface HeaderProps {
  onLogout: () => void;
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogout, toggleSidebar }) => {
  return (
    <header className="bg-brand-dark-gray shadow-md p-4 flex justify-between items-center">
      <div className="flex items-center">
        <button 
          onClick={toggleSidebar} 
          className="text-gray-300 hover:text-white md:hidden mr-4" 
          aria-label="Open sidebar"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <h1 className="text-lg md:text-xl font-semibold text-brand-accent">Admin Dashboard</h1>
      </div>
      <div className="flex items-center space-x-2 md:space-x-4">
        <span className="text-sm hidden sm:inline">Welcome, Admin</span>
        <Button onClick={onLogout} variant="danger" className="py-1 px-3 text-sm">
          Logout
        </Button>
      </div>
    </header>
  );
};

export default Header;
