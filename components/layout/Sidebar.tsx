
import React, { useEffect, useRef } from 'react';
import type { View } from '../../App';
import { ICONS } from '../../constants';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, isOpen, toggleSidebar }) => {
  const sidebarRef = useRef<HTMLElement>(null);
  const navItems: { id: View; label: string }[] = [
    { id: 'dashboard', label: 'Live Antrian' },
    { id: 'booking', label: 'Booking' },
    { id: 'barbers', label: 'Management Karyawan' },
    { id: 'history', label: 'Riwayat Booking' },
  ];

  const handleItemClick = (view: View) => {
    setCurrentView(view);
    // Close sidebar on mobile after navigation
    if (window.innerWidth < 768) {
        toggleSidebar();
    }
  };

  useEffect(() => {
    const sidebarNode = sidebarRef.current;
    if (!sidebarNode || window.innerWidth >= 768) return;

    if (isOpen) {
      const focusableElements = sidebarNode.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      firstElement?.focus();

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key !== 'Tab') return;

        if (e.shiftKey) { // Shift+Tab
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else { // Tab
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      };
      
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen]);

  return (
    <>
      {/* Backdrop for mobile */}
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={toggleSidebar}
        aria-hidden="true"
      ></div>
      
      <aside ref={sidebarRef} className={`fixed inset-y-0 left-0 z-40 w-64 bg-brand-dark-gray p-4 flex flex-col transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 md:flex-shrink-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="text-brand-accent text-2xl font-bold mb-10 text-center">
          Barber<span className="text-brand-light">Admin</span>
        </div>
        <nav className="flex-1">
          <ul>
            {navItems.map((item) => (
              <li key={item.id} className="mb-2">
                <button
                  onClick={() => handleItemClick(item.id)}
                  className={`w-full flex items-center p-3 rounded-lg transition-colors duration-200 ${
                    currentView === item.id
                      ? 'bg-brand-accent text-brand-bg'
                      : 'text-gray-300 hover:bg-brand-gray hover:text-white'
                  }`}
                >
                  {ICONS[item.id]}
                  <span className="ml-4 font-semibold">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
