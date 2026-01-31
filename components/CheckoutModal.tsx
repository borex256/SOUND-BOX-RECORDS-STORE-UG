
import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, CreditCard, Smartphone, Bitcoin, Globe } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  onSuccess: () => void;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, total, onSuccess }) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [method, setMethod] = useState<'momo' | 'card' | 'crypto' | 'paypal'>('momo');

  if (!isOpen) return null;

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
    setTimeout(() => {
      onSuccess();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={onClose} />
      <div className="relative bg-white w-full max-w-xl p-8 md:p-12 shadow-2xl rounded-sm max-h-[90vh] overflow-y-auto">
        {step === 'form' ? (
          <form onSubmit={handlePay} className="space-y-8">
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <h2 className="oswald text-4xl font-black uppercase tracking-tight">Purchase</h2>
                <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Secure Vault Access</p>
              </div>
              <button type="button" onClick={onClose} className="p-2 hover:bg-gray-100 transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-red-600">Select Payment Method</label>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { id: 'momo', label: 'Mobile Money', icon: <Smartphone size={18}/> },
                    { id: 'card', label: 'Bank Card', icon: <CreditCard size={18}/> },
                    { id: 'paypal', label: 'PayPal', icon: <Globe size={18}/> },
                    { id: 'crypto', label: 'Bitcoin/Crypto', icon: <Bitcoin size={18}/> },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMethod(m.id as any)}
                      className={`flex items-center gap-3 p-4 border transition-all ${
                        method === m.id ? 'border-red-600 bg-red-50 text-red-600' : 'border-gray-100 hover:border-black'
                      }`}
                    >
                      {m.icon}
                      <span className="text-[10px] font-black uppercase">{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest">Email for delivery</label>
                  <input required type="email" className="w-full border-b-2 border-gray-100 focus:border-red-600 outline-none py-3 text-lg font-medium transition-colors" placeholder="your@email.com" />
                </div>
                {method === 'momo' && (
                  <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                    <label className="text-[10px] font-black uppercase tracking-widest">Phone Number (MTN/Airtel)</label>
                    <input required type="tel" className="w-full border-b-2 border-gray-100 focus:border-red-600 outline-none py-3 text-lg font-medium transition-colors" placeholder="07XX XXX XXX" />
                  </div>
                )}
              </div>
              
              <div className="flex items-center justify-between border-t border-gray-100 pt-6">
                <div className="space-y-1">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Total Price</p>
                  <p className="oswald text-3xl font-black">{total.toLocaleString()} UGX</p>
                </div>
                <div className="flex items-center space-x-2 text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
                  <ShieldCheck size={14} />
                  <span className="text-[9px] font-black uppercase tracking-widest">SECURE</span>
                </div>
              </div>
            </div>

            <button type="submit" className="w-full bg-black text-white py-6 font-black uppercase tracking-[0.2em] text-xs hover:bg-red-600 transition-all flex items-center justify-center space-x-4">
              <span>Pay with {method.toUpperCase()}</span>
            </button>
          </form>
        ) : (
          <div className="text-center space-y-8 py-10">
             <div className="flex justify-center">
                <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center animate-bounce">
                   <CheckCircle2 size={48} />
                </div>
             </div>
             <div className="space-y-4">
                <h3 className="oswald text-5xl font-black uppercase italic tracking-tighter">SUCCESS!</h3>
                <p className="text-gray-500 max-w-xs mx-auto text-sm leading-relaxed">Payment processed. Your digital masters have been sent to your email.</p>
             </div>
             <button onClick={onClose} className="bg-black text-white px-12 py-5 font-black uppercase tracking-widest text-xs hover:bg-red-600">
                Back to Store
             </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutModal;
