import React from 'react';
import type { ListingItem } from '../types';
import { MessageIcon } from './IconComponents';

interface ListingCardProps {
  item: ListingItem;
  onChatClick: () => void;
}

const timeAgo = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + " years ago";
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + " months ago";
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + " days ago";
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + " hours ago";
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + " minutes ago";
  return "Just now";
};

export const ListingCard: React.FC<ListingCardProps> = ({ item, onChatClick }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="relative">
        <img src={item.imageUrl} alt={item.title} className="w-full h-48 object-cover" />
        <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm text-green-700 text-xs font-semibold px-2 py-1 rounded-full">
          {item.condition}
        </div>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <p className="text-xs text-gray-500 uppercase tracking-wider">{item.category}</p>
        <h3 className="text-lg font-semibold text-gray-800 mt-1 mb-2 flex-grow group-hover:text-blue-600 transition-colors">
          {item.title}
        </h3>
        <p className="text-2xl font-bold text-gray-900 mb-4">
          ₹{item.price.toLocaleString('en-IN')}
        </p>
         <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
           <div className="flex items-center">
             <img src={item.seller.avatarUrl} alt={item.seller.name} className="w-6 h-6 rounded-full mr-2" />
             <span className="truncate">{item.seller.name}</span>
           </div>
           <span>{timeAgo(item.postedDate)}</span>
        </div>
        <div className="mt-auto border-t pt-3">
          <button
            onClick={onChatClick}
            className="w-full flex items-center justify-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-lg font-semibold hover:bg-blue-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <MessageIcon className="h-5 w-5" />
            <span>Message Seller</span>
          </button>
        </div>
      </div>
    </div>
  );
};