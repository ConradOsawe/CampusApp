import React, { useState, useMemo, useCallback } from 'react';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { ListingCard } from './components/ListingCard';
import { CreateListingModal } from './components/CreateListingModal';
import { ChatWidget } from './components/ChatWidget';
import { MOCK_LISTINGS, CATEGORIES } from './constants';
import type { ListingItem, Category, Seller, ChatMessage } from './types';
import { generateDescriptionForTitle, generateChatReply } from './services/geminiService';

interface ActiveChat {
  seller: Seller;
  itemTitle: string;
}

export default function App() {
  const [listings, setListings] = useState<ListingItem[]>(MOCK_LISTINGS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [priceRange, setPriceRange] = useState<number>(10000);
  const [sortBy, setSortBy] = useState<'recent' | 'price_asc' | 'price_desc'>('recent');

  // Chat state
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [activeChat, setActiveChat] = useState<ActiveChat | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isBotReplying, setIsBotReplying] = useState(false);


  const handleAddListing = (newListing: Omit<ListingItem, 'id' | 'seller' | 'postedDate'>) => {
    const listingToAdd: ListingItem = {
      ...newListing,
      id: Date.now(),
      seller: {
        name: 'You',
        avatarUrl: 'https://picsum.photos/seed/you/100/100',
      },
      postedDate: new Date().toISOString(),
    };
    setListings(prev => [listingToAdd, ...prev]);
    setIsModalOpen(false);
  };

  const filteredListings = useMemo(() => {
    let filtered = listings.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesPrice = item.price <= priceRange;
      return matchesSearch && matchesCategory && matchesPrice;
    });

    switch (sortBy) {
      case 'price_asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'recent':
      default:
        filtered.sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime());
        break;
    }
    
    return filtered;
  }, [listings, searchTerm, selectedCategory, priceRange, sortBy]);

  const handleGenerateDescription = useCallback(async (title: string): Promise<string> => {
    if (!title.trim()) {
      alert("Please enter an item title first.");
      return "";
    }
    try {
      const description = await generateDescriptionForTitle(title);
      return description;
    } catch (error) {
      console.error("Failed to generate description:", error);
      alert("Sorry, we couldn't generate a description at this time.");
      return "";
    }
  }, []);

  const handleOpenChat = useCallback((seller: Seller, itemTitle: string) => {
    setActiveChat({ seller, itemTitle });
    setMessages([
      { id: 1, text: `Hi! I'm interested in the ${itemTitle}. Is it still available?`, sender: 'user' }
    ]);
    setIsChatOpen(true);
    
    // Initial bot reply
    setTimeout(async () => {
      setIsBotReplying(true);
      try {
        const reply = await generateChatReply(itemTitle, `Hi! I'm interested in the ${itemTitle}. Is it still available?`);
         setMessages(prev => [...prev, { id: Date.now(), text: reply, sender: 'seller' }]);
      } catch (error) {
        setMessages(prev => [...prev, { id: Date.now(), text: "Sorry, I can't chat right now.", sender: 'seller' }]);
      } finally {
        setIsBotReplying(false);
      }
    }, 1000);

  }, []);

  const handleSendMessage = useCallback(async (newMessage: string) => {
    if (!activeChat) return;

    setMessages(prev => [...prev, { id: Date.now(), text: newMessage, sender: 'user' }]);
    setIsBotReplying(true);

    try {
      const reply = await generateChatReply(activeChat.itemTitle, newMessage);
      setMessages(prev => [...prev, { id: Date.now(), text: reply, sender: 'seller' }]);
    } catch (error) {
      console.error("Failed to generate chat reply:", error);
      setMessages(prev => [...prev, { id: Date.now(), text: "I'm having trouble connecting right now. Let's talk later.", sender: 'seller' }]);
    } finally {
      setIsBotReplying(false);
    }
  }, [activeChat]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header onSellClick={() => setIsModalOpen(true)} />
      <main className="container mx-auto p-4 md:p-6">
        <FilterBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          sortBy={sortBy}
          setSortBy={setSortBy}
          categories={['all', ...CATEGORIES]}
        />
        
        {filteredListings.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mt-6">
            {filteredListings.map(item => (
              <ListingCard key={item.id} item={item} onChatClick={() => handleOpenChat(item.seller, item.title)} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold text-gray-700">No items found</h2>
            <p className="text-gray-500 mt-2">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </main>
      
      <CreateListingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddListing={handleAddListing}
        onGenerateDescription={handleGenerateDescription}
      />
      
      {isChatOpen && activeChat && (
        <ChatWidget
          seller={activeChat.seller}
          itemTitle={activeChat.itemTitle}
          messages={messages}
          isBotReplying={isBotReplying}
          onSendMessage={handleSendMessage}
          onClose={() => setIsChatOpen(false)}
        />
      )}
    </div>
  );
}