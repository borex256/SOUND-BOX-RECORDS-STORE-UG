
import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ArrowRight, ZoomIn, ExternalLink, Share2, Link, Mail, Twitter, Facebook, ShoppingBag } from 'lucide-react';
import { CartItem, Product } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
  onViewProduct: (product: Product) => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onRemove, 
  onCheckout,
  onViewProduct
}) => {
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [sharingId, setSharingId] = useState<string | null>(null);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!isOpen) return null;

  const handleShare = async (item: CartItem, platform: string) => {
    const url = window.location.origin + '/?product=' + item.id;
    const text = `Check out ${item.name} by Kim*C at Sound Box Records Vault!`;
    
    switch(platform) {
      case 'copy':
        await navigator.clipboard.writeText(url);
        alert('Link copied to clipboard!');
        break;
      case 'email':
        window.location.href = `mailto:?subject=${encodeURIComponent(item.name)}&body=${encodeURIComponent(text + '\n' + url)}`;
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
    }
    setSharingId(null);
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] transition-opacity" onClick={onClose} />
      
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col transform transition-transform duration-500">
        <div className="p-8 border-b border-gray-100 flex items-center justify-between">
          <h2 className="oswald text-3xl font-black uppercase tracking-tight">Your Cart</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-8 space-y-8">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <ShoppingBag size={48} className="text-gray-200" />
              <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Your cart is empty</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="relative flex gap-6 group/item">
                <div className="relative w-24 h-24 bg-gray-50 flex-shrink-0 overflow-hidden">
                  <button onClick={() => onViewProduct(item)} className="w-full h-full cursor-pointer">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-700" />
                  </button>
                  <button 
                    onClick={() => setPreviewImage(item.image)}
                    className="absolute top-1 right-1 p-1.5 bg-white/90 shadow-sm opacity-0 group-hover/item:opacity-100 transition-opacity hover:bg-red-600 hover:text-white"
                  >
                    <ZoomIn size={12} />
                  </button>
                </div>

                <div className="flex-grow space-y-2 relative">
                  <div className="flex justify-between items-start">
                    <button onClick={() => onViewProduct(item)} className="oswald text-xl font-black uppercase leading-none hover:text-red-600 transition-colors text-left flex items-center gap-2">
                      {item.name}
                    </button>
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <button 
                          onClick={() => setSharingId(sharingId === item.id ? null : item.id)}
                          className={`p-1 transition-colors ${sharingId === item.id ? 'text-red-600' : 'text-gray-300 hover:text-black'}`}
                        >
                          <Share2 size={16} />
                        </button>
                        {sharingId === item.id && (
                          <div className="absolute top-full right-0 mt-2 bg-black text-white p-3 shadow-2xl z-[80] flex gap-2 border border-white/10 animate-in fade-in slide-in-from-top-1">
                            <button onClick={() => handleShare(item, 'copy')} className="p-2 hover:bg-red-600 transition-colors" title="Copy"><Link size={14}/></button>
                            <button onClick={() => handleShare(item, 'email')} className="p-2 hover:bg-red-600 transition-colors" title="Email"><Mail size={14}/></button>
                            <button onClick={() => handleShare(item, 'twitter')} className="p-2 hover:bg-red-600 transition-colors" title="Twitter"><Twitter size={14}/></button>
                            <button onClick={() => handleShare(item, 'facebook')} className="p-2 hover:bg-red-600 transition-colors" title="Facebook"><Facebook size={14}/></button>
                          </div>
                        )}
                      </div>
                      <button onClick={() => onRemove(item.id)} className="text-gray-300 hover:text-red-600 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <p className="text-red-600 font-bold text-xs">{item.price.toLocaleString()} UGX</p>
                  <div className="flex items-center space-x-4 pt-2">
                    <button onClick={() => onUpdateQuantity(item.id, -1)} className="p-1 border border-gray-200 hover:border-black transition-colors"><Minus size={12} /></button>
                    <span className="text-xs font-black">{item.quantity}</span>
                    <button onClick={() => onUpdateQuantity(item.id, 1)} className="p-1 border border-gray-200 hover:border-black transition-colors"><Plus size={12} /></button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-8 border-t border-gray-100 bg-gray-50 space-y-6">
            <div className="flex justify-between items-end">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Subtotal</p>
              <p className="oswald text-3xl font-black">{total.toLocaleString()} UGX</p>
            </div>
            <button onClick={onCheckout} className="w-full bg-black text-white py-6 font-black uppercase tracking-[0.2em] text-xs hover:bg-red-600 transition-all flex items-center justify-center space-x-4">
              <span>Secure Checkout</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>

      {previewImage && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out" onClick={() => setPreviewImage(null)}>
          <button className="absolute top-8 right-8 text-white hover:text-red-600 transition-colors"><X size={32} /></button>
          <img src={previewImage} className="max-w-full max-h-full object-contain shadow-2xl rounded-sm border border-white/10" alt="Preview" />
        </div>
      )}
    </>
  );
};

export default CartDrawer;
