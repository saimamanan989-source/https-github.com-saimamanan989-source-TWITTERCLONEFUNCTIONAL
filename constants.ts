import { User, Tweet } from './types';

export const CURRENT_USER_ID = 'u1';

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Alex Developer',
    handle: 'alexdev',
    avatar: 'https://picsum.photos/id/64/200/200',
    bio: 'Frontend enthusiast | React & TypeScript | Building cool things 🚀',
    banner: 'https://picsum.photos/id/20/800/300',
    joinedDate: 'September 2021',
    followers: ['u2', 'u3'],
    following: ['u2']
  },
  {
    id: 'u2',
    name: 'Sarah Design',
    handle: 'sarah_ux',
    avatar: 'https://picsum.photos/id/65/200/200',
    bio: 'UI/UX Designer. Pixels and logic.',
    banner: 'https://picsum.photos/id/12/800/300',
    joinedDate: 'March 2022',
    followers: ['u1'],
    following: ['u1', 'u3']
  },
  {
    id: 'u3',
    name: 'Tech Daily',
    handle: 'techdaily',
    avatar: 'https://picsum.photos/id/96/200/200',
    bio: 'Daily dose of technology news and memes.',
    banner: 'https://picsum.photos/id/3/800/300',
    joinedDate: 'January 2020',
    followers: ['u2'],
    following: []
  },
  {
    id: 'u4',
    name: 'Nature Lover',
    handle: 'nature_pix',
    avatar: 'https://picsum.photos/id/103/200/200',
    bio: 'Sharing the beauty of the world. 🌲',
    banner: 'https://picsum.photos/id/16/800/300',
    joinedDate: 'June 2023',
    followers: [],
    following: []
  }
];

export const MOCK_TWEETS: Tweet[] = [
  {
    id: 't1',
    userId: 'u2',
    content: 'Just finished a new design system proposal. It is looking clean! ✨ #design #uiux',
    timestamp: Date.now() - 3600000, // 1 hour ago
    likes: ['u1'],
    retweets: [],
    replies: 2
  },
  {
    id: 't2',
    userId: 'u3',
    content: 'Why did the developer go broke? Because he used up all his cache. 😅',
    timestamp: Date.now() - 7200000, // 2 hours ago
    likes: ['u1', 'u2'],
    retweets: ['u2'],
    replies: 12
  },
  {
    id: 't3',
    userId: 'u1',
    content: 'Building a Twitter clone with React and Gemini API. The speed of development is insane.',
    timestamp: Date.now() - 1800000, // 30 mins ago
    likes: ['u2', 'u3'],
    retweets: [],
    replies: 0
  }
];
