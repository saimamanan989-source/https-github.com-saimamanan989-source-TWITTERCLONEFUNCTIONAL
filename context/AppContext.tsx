import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Tweet } from '../types';
import { MOCK_USERS, MOCK_TWEETS, CURRENT_USER_ID } from '../constants';

interface AppContextType {
  currentUser: User;
  users: User[];
  tweets: Tweet[];
  postTweet: (content: string) => void;
  deleteTweet: (tweetId: string) => void;
  toggleLike: (tweetId: string) => void;
  followUser: (targetUserId: string) => void;
  updateProfile: (updatedData: Partial<User>) => void;
  getUser: (userId: string) => User | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [tweets, setTweets] = useState<Tweet[]>(MOCK_TWEETS);
  const [currentUserId] = useState<string>(CURRENT_USER_ID);

  const currentUser = users.find(u => u.id === currentUserId) || users[0];

  const postTweet = (content: string) => {
    const newTweet: Tweet = {
      id: `t${Date.now()}`,
      userId: currentUser.id,
      content,
      timestamp: Date.now(),
      likes: [],
      retweets: [],
      replies: 0
    };
    setTweets(prev => [newTweet, ...prev]);
  };

  const deleteTweet = (tweetId: string) => {
    setTweets(prev => prev.filter(t => t.id !== tweetId));
  };

  const toggleLike = (tweetId: string) => {
    setTweets(prev => prev.map(tweet => {
      if (tweet.id === tweetId) {
        const hasLiked = tweet.likes.includes(currentUser.id);
        return {
          ...tweet,
          likes: hasLiked 
            ? tweet.likes.filter(id => id !== currentUser.id)
            : [...tweet.likes, currentUser.id]
        };
      }
      return tweet;
    }));
  };

  const followUser = (targetUserId: string) => {
    if (targetUserId === currentUser.id) return;

    setUsers(prev => prev.map(user => {
      if (user.id === currentUser.id) {
        // Update current user's following list
        const isFollowing = user.following.includes(targetUserId);
        return {
          ...user,
          following: isFollowing
            ? user.following.filter(id => id !== targetUserId)
            : [...user.following, targetUserId]
        };
      }
      if (user.id === targetUserId) {
        // Update target user's followers list
        const isFollowedByCurrent = user.followers.includes(currentUser.id);
        return {
          ...user,
          followers: isFollowedByCurrent
            ? user.followers.filter(id => id !== currentUser.id)
            : [...user.followers, currentUser.id]
        };
      }
      return user;
    }));
  };

  const updateProfile = (updatedData: Partial<User>) => {
    setUsers(prev => prev.map(u => 
      u.id === currentUser.id ? { ...u, ...updatedData } : u
    ));
  };

  const getUser = (userId: string) => users.find(u => u.id === userId);

  return (
    <AppContext.Provider value={{
      currentUser,
      users,
      tweets,
      postTweet,
      deleteTweet,
      toggleLike,
      followUser,
      updateProfile,
      getUser
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
