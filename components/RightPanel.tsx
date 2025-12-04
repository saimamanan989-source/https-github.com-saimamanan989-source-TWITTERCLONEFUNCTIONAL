import React from 'react';
import { useApp } from '../context/AppContext';
import { Button } from './Button';
import { Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export const RightPanel: React.FC = () => {
  const { users, currentUser, followUser } = useApp();

  const whoToFollow = users
    .filter(u => u.id !== currentUser.id && !currentUser.following.includes(u.id))
    .slice(0, 3);

  return (
    <div className="space-y-6 pt-2">
      <div className="sticky top-0 bg-black pt-2 pb-2 z-10">
        <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
            <Search size={18} />
            </div>
            <input
            type="text"
            placeholder="Search Chirp"
            className="w-full bg-[#202327] border-transparent text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-full py-2.5 pl-10 pr-4 outline-none transition-all"
            />
        </div>
      </div>

      <div className="bg-[#16181c] rounded-xl overflow-hidden">
        <h2 className="font-extrabold text-xl p-4">Who to follow</h2>
        <div className="flex flex-col">
          {whoToFollow.length === 0 ? (
             <div className="p-4 text-gray-500">No new users to follow</div>
          ) : (
              whoToFollow.map(user => (
                <div key={user.id} className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3 min-w-0">
                    <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
                    <div className="truncate">
                      <Link to={`/profile/${user.id}`} className="font-bold hover:underline block truncate">{user.name}</Link>
                      <p className="text-gray-500 text-sm truncate">@{user.handle}</p>
                    </div>
                  </div>
                  <Button 
                    size="sm" 
                    variant="secondary"
                    onClick={() => followUser(user.id)}
                  >
                    Follow
                  </Button>
                </div>
              ))
          )}
        </div>
        <div className="p-4 text-blue-500 text-sm cursor-pointer hover:bg-white/5">
          Show more
        </div>
      </div>

      <div className="text-gray-500 text-xs px-4 leading-5">
        <p>Terms of Service Privacy Policy Cookie Policy Accessibility Ads info More © 2024 Chirp, Inc.</p>
      </div>
    </div>
  );
};
