import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TweetCard } from '../components/TweetCard';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { Calendar, Link as LinkIcon, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Profile: React.FC = () => {
  const { userId } = useParams<{ userId: string }>();
  const { getUser, currentUser, tweets, followUser, updateProfile } = useApp();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  // Edit Profile State
  const [editName, setEditName] = useState('');
  const [editBio, setEditBio] = useState('');

  const user = userId ? getUser(userId) : undefined;

  useEffect(() => {
    if (user) {
        setEditName(user.name);
        setEditBio(user.bio);
    }
  }, [user]);

  if (!user) {
    return <div className="p-8 text-center text-gray-500">User not found</div>;
  }

  const userTweets = tweets
    .filter(t => t.userId === user.id)
    .sort((a, b) => b.timestamp - a.timestamp);

  const isCurrentUser = user.id === currentUser.id;
  const isFollowing = currentUser.following.includes(user.id);

  const handleSaveProfile = () => {
    updateProfile({ name: editName, bio: editBio });
    setIsEditModalOpen(false);
  };

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="sticky top-0 bg-black/80 backdrop-blur-md z-10 px-4 py-1 flex items-center gap-6 border-b border-gray-800 h-[53px]">
        <Link to="/" className="p-2 hover:bg-white/10 rounded-full transition-colors">
             <ArrowLeft size={20} />
        </Link>
        <div>
            <h1 className="text-lg font-bold leading-5">{user.name}</h1>
            <p className="text-xs text-gray-500">{userTweets.length} posts</p>
        </div>
      </div>

      {/* Hero Image */}
      <div className="h-48 bg-gray-800 relative">
        <img src={user.banner} alt="Banner" className="w-full h-full object-cover" />
      </div>

      {/* Profile Info */}
      <div className="px-4 relative mb-4">
        <div className="flex justify-between items-start">
            <div className="-mt-16 mb-3">
                <img 
                    src={user.avatar} 
                    alt={user.name} 
                    className="w-32 h-32 rounded-full border-4 border-black object-cover"
                />
            </div>
            <div className="mt-3">
                {isCurrentUser ? (
                    <Button variant="outline" onClick={() => setIsEditModalOpen(true)}>
                        Edit profile
                    </Button>
                ) : (
                    <Button 
                        variant={isFollowing ? 'outline' : 'secondary'} 
                        onClick={() => followUser(user.id)}
                        className={isFollowing ? 'hover:border-red-500 hover:text-red-500 hover:bg-red-500/10' : ''}
                    >
                        {isFollowing ? 'Following' : 'Follow'}
                    </Button>
                )}
            </div>
        </div>

        <div>
            <h2 className="text-xl font-bold">{user.name}</h2>
            <p className="text-gray-500 mb-3">@{user.handle}</p>
            <p className="mb-3">{user.bio}</p>
            
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-gray-500 text-sm mb-3">
                <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    <span>Joined {user.joinedDate}</span>
                </div>
            </div>

            <div className="flex gap-4 text-sm">
                <span className="hover:underline cursor-pointer">
                    <span className="font-bold text-white">{user.following.length}</span> <span className="text-gray-500">Following</span>
                </span>
                <span className="hover:underline cursor-pointer">
                    <span className="font-bold text-white">{user.followers.length}</span> <span className="text-gray-500">Followers</span>
                </span>
            </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-800 mt-2">
        <div className="flex-1 hover:bg-white/10 transition-colors cursor-pointer text-center py-4 font-bold relative">
            Posts
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-500 rounded-full w-16 mx-auto"></div>
        </div>
        <div className="flex-1 hover:bg-white/10 transition-colors cursor-pointer text-center py-4 text-gray-500 font-medium">
            Replies
        </div>
        <div className="flex-1 hover:bg-white/10 transition-colors cursor-pointer text-center py-4 text-gray-500 font-medium">
            Likes
        </div>
      </div>

      {/* Tweets */}
      <div>
        {userTweets.map(tweet => (
            <TweetCard key={tweet.id} tweet={tweet} />
        ))}
        {userTweets.length === 0 && (
            <div className="p-8 text-center text-gray-500">
                No tweets yet.
            </div>
        )}
      </div>

      {/* Edit Profile Modal */}
      <Modal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        title="Edit Profile"
      >
        <div className="space-y-4">
            <div>
                <label className="block text-sm text-gray-500 mb-1">Name</label>
                <input 
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full bg-black border border-gray-700 rounded p-2 focus:border-blue-500 focus:outline-none transition-colors"
                />
            </div>
            <div>
                <label className="block text-sm text-gray-500 mb-1">Bio</label>
                <textarea 
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    className="w-full bg-black border border-gray-700 rounded p-2 focus:border-blue-500 focus:outline-none transition-colors h-24 resize-none"
                />
            </div>
            <div className="flex justify-end pt-4">
                <Button onClick={handleSaveProfile}>Save</Button>
            </div>
        </div>
      </Modal>
    </div>
  );
};
