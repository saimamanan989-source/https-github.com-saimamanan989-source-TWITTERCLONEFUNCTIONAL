import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, User, Bell, Mail, Search, PenTool, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from './Button';

export const Sidebar: React.FC = () => {
  const { currentUser } = useApp();

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Search, label: 'Explore', path: '/explore' },
    { icon: Bell, label: 'Notifications', path: '/notifications' },
    { icon: Mail, label: 'Messages', path: '/messages' },
    { icon: User, label: 'Profile', path: `/profile/${currentUser.id}` },
  ];

  return (
    <div className="flex flex-col h-full justify-between pb-4">
      <div>
        <div className="p-3 mb-2">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black font-bold text-xl">
                C
            </div>
        </div>
        
        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 p-3 rounded-full transition-colors text-xl ${
                  isActive ? 'font-bold bg-white/10' : 'hover:bg-white/10 font-normal'
                }`
              }
            >
              <item.icon size={26} />
              <span className="hidden xl:block">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <Button fullWidth size="lg" className="mt-8 hidden xl:flex shadow-lg">
          Post
        </Button>
        <div className="xl:hidden mt-8 flex justify-center">
            <Button size="md" className="p-3 rounded-full h-12 w-12 flex items-center justify-center">
                <PenTool size={20}/>
            </Button>
        </div>
      </div>

      <div className="hover:bg-white/10 p-3 rounded-full cursor-pointer flex items-center gap-3 transition-colors">
        <img 
          src={currentUser.avatar} 
          alt={currentUser.name} 
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="hidden xl:block flex-1">
          <p className="font-bold text-sm truncate">{currentUser.name}</p>
          <p className="text-gray-500 text-sm truncate">@{currentUser.handle}</p>
        </div>
        <LogOut size={18} className="hidden xl:block text-gray-500" />
      </div>
    </div>
  );
};
