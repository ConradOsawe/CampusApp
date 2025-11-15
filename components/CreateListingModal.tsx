
import React, { useState, useEffect } from 'react';
import type { ListingItem } from '../types';
import { CATEGORIES, CONDITIONS } from '../constants';
import { MagicWandIcon } from './IconComponents';

interface CreateListingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddListing: (listing: Omit<ListingItem, 'id' | 'seller' | 'postedDate'>) => void;
  onGenerateDescription: (title: string) => Promise<string>;
}

export const CreateListingModal: React.FC<CreateListingModalProps> = ({ isOpen, onClose, onAddListing, onGenerateDescription }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [price, setPrice] = useState('');
  const [condition, setCondition] = useState(CONDITIONS[0]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      // Reset form on close
      setTitle('');
      setDescription('');
      setCategory(CATEGORIES[0]);
      setPrice('');
      setCondition(CONDITIONS[0]);
      setImagePreview(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };
  
  const handleGenerateClick = async () => {
    setIsGenerating(true);
    const generatedDesc = await onGenerateDescription(title);
    if(generatedDesc) {
      setDescription(generatedDesc);
    }
    setIsGenerating(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price || !imagePreview) {
      alert("Please fill in title, price, and upload an image.");
      return;
    }
    onAddListing({
      title,
      description,
      category,
      price: Number(price),
      condition,
      imageUrl: imagePreview,
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Create a New Listing</h2>
            
            <div className="space-y-4">
              <input type="text" placeholder="Item Title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full p-2 border rounded" required />
              
              <div className="relative">
                <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full p-2 border rounded h-28" />
                <button
                  type="button"
                  onClick={handleGenerateClick}
                  disabled={isGenerating || !title}
                  className="absolute bottom-2 right-2 flex items-center space-x-1 bg-blue-100 text-blue-700 px-2 py-1 rounded-md text-xs hover:bg-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <MagicWandIcon className={`h-4 w-4 ${isGenerating ? 'animate-spin' : ''}`} />
                  <span>{isGenerating ? 'Generating...' : 'AI Describe'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <select value={category} onChange={(e) => setCategory(e.target.value as any)} className="w-full p-2 border rounded">
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <select value={condition} onChange={(e) => setCondition(e.target.value as any)} className="w-full p-2 border rounded">
                  {CONDITIONS.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <input type="number" placeholder="Price (₹)" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full p-2 border rounded" required min="0" />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Upload Image</label>
                <input type="file" onChange={handleImageChange} accept="image/*" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" required />
                {imagePreview && <img src={imagePreview} alt="Preview" className="mt-4 rounded-lg h-32 w-32 object-cover" />}
              </div>
            </div>
          </div>

          <div className="bg-gray-100 px-6 py-4 flex justify-end space-x-3">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Create Listing</button>
          </div>
        </form>
      </div>
    </div>
  );
};
