import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { RightPanel } from './components/RightPanel';
import { Home } from './pages/Home';
import { Profile } from './pages/Profile';
import { useApp } from './context/AppContext';
import { Home as HomeIcon, Search, Bell, Mail } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const MobileNav: React.FC = () => {
  const { currentUser } = useApp();
  
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-800 flex justify-between items-center px-6 py-3 md:hidden z-50">
        <NavLink to="/" className={({isActive}) => isActive ? "text-white" : "text-gray-500"}>
            <HomeIcon size={26} fill={window.location.hash === '#/' ? "currentColor" : "none"} />
        </NavLink>
        <NavLink to="/explore" className={({isActive}) => isActive ? "text-white" : "text-gray-500"}>
            <Search size={26} />
        </NavLink>
        <NavLink to="/notifications" className={({isActive}) => isActive ? "text-white" : "text-gray-500"}>
            <Bell size={26} />
        </NavLink>
         <NavLink to={`/profile/${currentUser.id}`} className={({isActive}) => isActive ? "text-white" : "text-gray-500"}>
            <img src={currentUser.avatar} className="w-8 h-8 rounded-full border border-gray-600" alt="me"/>
        </NavLink>
    </div>
  )
}

const Layout: React.FC = () => {
    return (
        <div className="min-h-screen bg-black text-white flex justify-center">
            {/* Sidebar (Desktop/Tablet) */}
            <header className="hidden md:flex flex-col w-[80px] xl:w-[275px] h-screen fixed left-0 top-0 border-r border-gray-800 z-20 px-2">
                <div className="h-full xl:ml-auto xl:mr-8 w-full xl:w-auto">
                   <Sidebar />
                </div>
            </header>

            {/* Main Content */}
            <main className="w-full max-w-[600px] border-r border-gray-800 min-h-screen md:ml-[80px] xl:ml-[275px]">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/profile/:userId" element={<Profile />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>

            {/* Right Panel (Desktop) */}
            <aside className="hidden lg:block w-[350px] pl-8 min-h-screen sticky top-0 h-screen">
                <RightPanel />
            </aside>

             {/* Mobile Navigation */}
             <MobileNav />
        </div>
    );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
         <Layout />
      </Router>
    </AppProvider>
  );
};

export default App;
