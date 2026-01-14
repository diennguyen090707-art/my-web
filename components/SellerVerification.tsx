import React, { useState } from 'react';
import { Camera, Upload, CheckCircle, XCircle, CreditCard, User, ShieldAlert } from 'lucide-react';
import { User as UserType, VerificationStatus } from '../types';

interface SellerVerificationProps {
  user: UserType;
  onSubmit: (bankInfo: any, images: any) => Promise<void>;
}

export const SellerVerification: React.FC<SellerVerificationProps> = ({ user, onSubmit }) => {
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountHolder, setAccountHolder] = useState('');
  
  const [frontId, setFrontId] = useState<string | null>(null);
  const [backId, setBackId] = useState<string | null>(null);
  const [face, setFace] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, setter: (s: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setter(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bankName || !accountNumber || !accountHolder || !frontId || !backId || !face) {
      alert("Please complete all fields and photos.");
      return;
    }
    setIsSubmitting(true);
    await onSubmit(
      { bankName, accountNumber, accountHolder },
      { frontId, backId, face }
    );
    setIsSubmitting(false);
  };

  if (user.verificationStatus === VerificationStatus.VERIFIED) {
    return (
      <div className="bg-nexus-card border border-nexus-success/50 p-6 rounded-xl flex items-center gap-4 text-nexus-success animate-fadeIn">
        <CheckCircle size={48} />
        <div>
          <h3 className="text-xl font-bold">Verified Seller</h3>
          <p className="text-sm text-gray-400">You are approved to list items on NexusMarket.</p>
        </div>
      </div>
    );
  }

  if (user.verificationStatus === VerificationStatus.PENDING) {
    return (
      <div className="bg-nexus-card border border-yellow-500/50 p-6 rounded-xl flex items-center gap-4 text-yellow-400 animate-fadeIn">
        <ShieldAlert size={48} />
        <div>
          <h3 className="text-xl font-bold">Verification Pending</h3>
          <p className="text-sm text-gray-400">Admin is reviewing your documents. Please wait.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-nexus-card border border-gray-700 p-6 rounded-xl animate-fadeIn">
      <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <ShieldAlert className="text-nexus-accent" /> Seller Verification (KYC)
      </h2>
      <p className="text-gray-400 text-sm mb-6">
        To ensure platform safety, sellers must verify their identity and bank account before listing items.
      </p>

      {user.verificationStatus === VerificationStatus.REJECTED && (
         <div className="mb-6 p-4 bg-red-900/30 border border-red-500 rounded text-red-200">
            <strong>Application Rejected.</strong> Please check your details and photos, then try again.
         </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Bank Info */}
        <div className="space-y-4">
          <h3 className="text-white font-bold flex items-center gap-2"><CreditCard size={18} /> Bank Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input 
              type="text" placeholder="Bank Name (e.g. Vietcombank)" 
              className="bg-gray-900 border border-gray-700 rounded p-3 text-white focus:border-nexus-accent outline-none"
              value={bankName} onChange={e => setBankName(e.target.value)} required
            />
             <input 
              type="text" placeholder="Account Number" 
              className="bg-gray-900 border border-gray-700 rounded p-3 text-white focus:border-nexus-accent outline-none"
              value={accountNumber} onChange={e => setAccountNumber(e.target.value)} required
            />
             <input 
              type="text" placeholder="Account Holder Name" 
              className="bg-gray-900 border border-gray-700 rounded p-3 text-white focus:border-nexus-accent outline-none"
              value={accountHolder} onChange={e => setAccountHolder(e.target.value)} required
            />
          </div>
        </div>

        {/* Identity Photos */}
        <div className="space-y-4">
          <h3 className="text-white font-bold flex items-center gap-2"><Camera size={18} /> Identity Verification (CCCD/Face)</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Front ID */}
            <label className={`block border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition ${frontId ? 'border-nexus-success bg-green-900/20' : 'border-gray-600 hover:border-nexus-accent'}`}>
               <span className="text-gray-300 text-sm block mb-2">Front ID (CCCD)</span>
               {frontId ? (
                 <img src={frontId} className="h-32 w-full object-contain mx-auto" />
               ) : (
                 <div className="h-32 flex flex-col items-center justify-center text-gray-500">
                    <Camera size={32} />
                    <span className="text-xs mt-1">Tap to Capture</span>
                 </div>
               )}
               <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => handleImageUpload(e, setFrontId)} />
            </label>

            {/* Back ID */}
            <label className={`block border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition ${backId ? 'border-nexus-success bg-green-900/20' : 'border-gray-600 hover:border-nexus-accent'}`}>
               <span className="text-gray-300 text-sm block mb-2">Back ID (CCCD)</span>
               {backId ? (
                 <img src={backId} className="h-32 w-full object-contain mx-auto" />
               ) : (
                 <div className="h-32 flex flex-col items-center justify-center text-gray-500">
                    <Camera size={32} />
                    <span className="text-xs mt-1">Tap to Capture</span>
                 </div>
               )}
               <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => handleImageUpload(e, setBackId)} />
            </label>

            {/* Selfie */}
            <label className={`block border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition ${face ? 'border-nexus-success bg-green-900/20' : 'border-gray-600 hover:border-nexus-accent'}`}>
               <span className="text-gray-300 text-sm block mb-2">Selfie with ID</span>
               {face ? (
                 <img src={face} className="h-32 w-full object-contain mx-auto" />
               ) : (
                 <div className="h-32 flex flex-col items-center justify-center text-gray-500">
                    <User size={32} />
                    <span className="text-xs mt-1">Tap to Capture</span>
                 </div>
               )}
               <input type="file" accept="image/*" capture="user" className="hidden" onChange={(e) => handleImageUpload(e, setFace)} />
            </label>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full bg-nexus-accent hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition"
        >
          {isSubmitting ? 'Submitting Documents...' : 'Submit for Admin Approval'}
        </button>
      </form>
    </div>
  );
};