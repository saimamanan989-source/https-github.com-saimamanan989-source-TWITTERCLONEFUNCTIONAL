import React, { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { TweetCard } from '../components/TweetCard';
import { ComposeTweet } from '../components/ComposeTweet';

export const Home: React.FC = () => {
  const { tweets, currentUser } = useApp();

  // Show tweets from user and following
  const feedTweets = useMemo(() => {
    return tweets
        .filter(t => t.userId === currentUser.id || currentUser.following.includes(t.userId))
        .sort((a, b) => b.timestamp - a.timestamp);
  }, [tweets, currentUser]);

  return (
    <div>
      <div className="sticky top-0 bg-black/80 backdrop-blur-md z-10 p-4 border-b border-gray-800">
        <h1 className="text-xl font-bold">Home</h1>
      </div>
      
      <ComposeTweet />
      
      <div className="pb-20 md:pb-0">
        {feedTweets.length === 0 ? (
          <div className="text-center p-8 text-gray-500">
            <h3 className="text-xl font-bold mb-2">Welcome to Chirp!</h3>
            <p>Follow some people to see their tweets here.</p>
          </div>
        ) : (
            feedTweets.map(tweet => (
                <TweetCard key={tweet.id} tweet={tweet} />
            ))
        )}
      </div>
    </div>
  );
};
