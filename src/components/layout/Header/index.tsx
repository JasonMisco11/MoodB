import { useState } from 'react';
// import { NavLink } from 'react-router-dom';
import 'boxicons/css/boxicons.min.css';
type NavItem = {
  label: string;
  href: string;
};


const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Create Gift', href: '/create-gift' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Contact', href: '/contact' },
];

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <header className="flex justify-between items-center py-4 px-4 lg:px-20 relative z-50">
      
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-light m-0 text-white">
        MoodBux
      </h1>

      <nav className="hidden md:flex items-center gap-12 text-white">
        {NAV_ITEMS.map((item) => (
          <NavLink 
            key={item.label}
            to={item.href}
            className={({ isActive:boolean }) => 
              `text-base tracking-wider transition-colors z-50 ${
                isActive ? 'text-indigo-400 font-bold' : 'hover:text-gray-300'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <button className="hidden md:block bg-white text-black py-2 px-4 rounded-md border-none transition-all duration-500 hover:shadow-[0_0_15px_rgba(255,255,255,1.5)] cursor-pointer z-50">
        Sign Up
      </button>
    
      <button 
        onClick={toggleMenu} 
        className="md:hidden text-3xl p-2 z-50 text-white focus:outline-none"
      >
        <i className={`bx ${isOpen ? 'bx-x' : 'bx-menu'}`}></i>
      </button>
    
      {isOpen && (
        <div className="fixed top-16 bottom-0 left-0 right-0 p-5 md:hidden z-40 bg-black bg-opacity-90 backdrop-blur-md">
           <nav className="flex flex-col gap-6 items-center text-white">
             {NAV_ITEMS.map((item) => (
               <NavLink 
                 key={item.label}
                 to={item.href}
                 onClick={() => setIsOpen(false)}
                 className={({ isActive }) => 
                   `text-base tracking-wider transition-colors z-50 ${
                     isActive ? 'text-indigo-400' : 'hover:text-gray-500'
                   }`
                 }
               >
                 {item.label}
               </NavLink>
             ))}
           </nav>
        </div>
      )}
    </header>
  );
};