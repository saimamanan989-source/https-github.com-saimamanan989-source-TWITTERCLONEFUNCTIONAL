import React from 'react';

export interface User {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  bio: string;
  banner: string;
  joinedDate: string;
  followers: string[]; // User IDs
  following: string[]; // User IDs
}

export interface Tweet {
  id: string;
  userId: string;
  content: string;
  timestamp: number;
  likes: string[]; // User IDs who liked
  retweets: string[]; // User IDs who retweeted
  replies: number;
  isEdited?: boolean;
}

export interface NavItem {
  label: string;
  icon: React.ElementType;
  path: string;
}