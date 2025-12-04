import React from 'react';
import { Tweet } from '../types';
import { useApp } from '../context/AppContext';
import { Heart, MessageCircle, Repeat, Share, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

interface TweetCardProps {
  tweet: Tweet;
}

export const TweetCard: React.FC<TweetCardProps> = ({ tweet }) => {
  const { getUser, toggleLike, currentUser, deleteTweet } = useApp();
  const author = getUser(tweet.userId);

  if (!author) return null;

  const isLiked = tweet.likes.includes(currentUser.id);
  const isOwner = tweet.userId === currentUser.id;

  const formatTime = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h`;
    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <div className="border-b border-gray-800 p-4 hover:bg-white/5 transition-colors cursor-pointer">
      <div className="flex gap-3">
        <Link to={`/profile/${author.id}`} className="flex-shrink-0">
          <img 
            src={author.avatar} 
            alt={author.name} 
            className="w-10 h-10 rounded-full object-cover"
          />
        </Link>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-gray-500 text-sm truncate">
              <Link to={`/profile/${author.id}`} className="font-bold text-white hover:underline truncate">
                {author.name}
              </Link>
              <span className="truncate">@{author.handle}</span>
              <span>·</span>
              <span>{formatTime(tweet.timestamp)}</span>
            </div>
            
            {isOwner && (
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  deleteTweet(tweet.id);
                }}
                className="text-gray-500 hover:text-red-500 transition-colors p-1"
                aria-label="Delete tweet"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>

          <p className="mt-1 text-white text-base whitespace-pre-wrap break-words">
            {tweet.content}
          </p>

          <div className="flex justify-between mt-3 text-gray-500 max-w-md">
            <button className="flex items-center gap-2 group hover:text-blue-500 transition-colors">
              <div className="p-2 rounded-full group-hover:bg-blue-500/10">
                <MessageCircle size={18} />
              </div>
              <span className="text-sm">{tweet.replies > 0 ? tweet.replies : ''}</span>
            </button>

            <button className="flex items-center gap-2 group hover:text-green-500 transition-colors">
              <div className="p-2 rounded-full group-hover:bg-green-500/10">
                <Repeat size={18} />
              </div>
              <span className="text-sm">{tweet.retweets.length > 0 ? tweet.retweets.length : ''}</span>
            </button>

            <button 
              onClick={(e) => {
                e.stopPropagation();
                toggleLike(tweet.id);
              }}
              className={`flex items-center gap-2 group transition-colors ${isLiked ? 'text-pink-600' : 'hover:text-pink-600'}`}
            >
              <div className="p-2 rounded-full group-hover:bg-pink-600/10">
                <Heart size={18} fill={isLiked ? "currentColor" : "none"} />
              </div>
              <span className="text-sm">{tweet.likes.length > 0 ? tweet.likes.length : ''}</span>
            </button>

            <button className="flex items-center gap-2 group hover:text-blue-500 transition-colors">
              <div className="p-2 rounded-full group-hover:bg-blue-500/10">
                <Share size={18} />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
