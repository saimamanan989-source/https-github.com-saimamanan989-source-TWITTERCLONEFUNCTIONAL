import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from './Button';
import { Sparkles, Image as ImageIcon, Smile, Calendar } from 'lucide-react';
import { polishTweet } from '../services/geminiService';

export const ComposeTweet: React.FC = () => {
  const { currentUser, postTweet } = useApp();
  const [content, setContent] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = () => {
    if (!content.trim()) return;
    postTweet(content);
    setContent('');
  };

  const handleAIPolish = async () => {
    if (!content.trim()) return;
    setIsProcessing(true);
    const polished = await polishTweet(content);
    setContent(polished);
    setIsProcessing(false);
  };

  return (
    <div className="border-b border-gray-800 p-4 flex gap-4">
      <img 
        src={currentUser.avatar} 
        alt={currentUser.name} 
        className="w-10 h-10 rounded-full object-cover"
      />
      <div className="flex-1">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What is happening?!"
          className="w-full bg-transparent text-xl text-white placeholder-gray-500 border-none focus:ring-0 resize-none min-h-[100px] outline-none"
        />
        
        <div className="flex items-center justify-between border-t border-gray-800 pt-3">
          <div className="flex gap-2 text-blue-400">
             <button className="p-2 rounded-full hover:bg-blue-500/10 transition-colors">
                <ImageIcon size={20} />
             </button>
             <button className="p-2 rounded-full hover:bg-blue-500/10 transition-colors">
                <Smile size={20} />
             </button>
             <button className="p-2 rounded-full hover:bg-blue-500/10 transition-colors">
                <Calendar size={20} />
             </button>
             <button 
                onClick={handleAIPolish}
                disabled={isProcessing || !content.trim()}
                className="p-2 rounded-full hover:bg-blue-500/10 transition-colors text-purple-400 hover:text-purple-300 disabled:opacity-50"
                title="AI Polish"
             >
                <Sparkles size={20} />
             </button>
          </div>
          
          <Button 
            onClick={handleSubmit} 
            disabled={!content.trim() || isProcessing}
            size="md"
          >
            Post
          </Button>
        </div>
      </div>
    </div>
  );
};
