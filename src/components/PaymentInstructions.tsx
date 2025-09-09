import React, { useState } from 'react';
import { Copy, Check, Upload, ArrowLeft, CreditCard, Shield, Clock } from 'lucide-react';

interface PaymentInstructionsProps {
  userDetails: {
    fullName: string;
    email: string;
    phoneNumber: string;
    username: string;
  };
  selectedPlan: any;
  onBack: () => void;
  onComplete: () => void;
}

const PaymentInstructions: React.FC<PaymentInstructionsProps> = ({ 
  userDetails, 
  selectedPlan, 
  onBack, 
  onComplete 
}) => {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const accountDetails = {
    bank: 'PAGA',
    accountNumber: '3554184837',
    accountName: 'IMOOLUWA IDUNNUOLA'
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setScreenshot(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      onComplete();
    }, 2000);
  };

  const isFormComplete = senderName && screenshot;

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-96 h-96 bg-green-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-red-600/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left side - Payment Instructions */}
          <div className="space-y-8">
            {/* Header */}
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
                Hello{' '}
                <span className="bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
                  {userDetails.fullName}!
                </span>
              </h2>
              <p className="text-lg sm:text-xl text-gray-400 leading-relaxed">
                Here are your payment details and next instructions
              </p>
            </div>

            {/* Payment Instructions Card */}
            <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-gray-800/50 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <CreditCard className="w-8 h-8 text-green-500" />
                  <h3 className="text-2xl font-black text-white">PAY INTO THIS ACCOUNT DETAILS 👇</h3>
                </div>

                <div className="space-y-4">
                  {/* Bank */}
                  <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-2xl">
                    <div>
                      <p className="text-gray-400 text-sm">BANK</p>
                      <p className="text-white font-bold text-lg">{accountDetails.bank}</p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(accountDetails.bank)}
                      className="p-2 bg-gray-700/50 rounded-lg hover:bg-gray-600/50 transition-colors"
                    >
                      {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5 text-gray-400" />}
                    </button>
                  </div>

                  {/* Account Number */}
                  <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-2xl">
                    <div>
                      <p className="text-gray-400 text-sm">ACC NO.</p>
                      <p className="text-white font-bold text-lg">{accountDetails.accountNumber}</p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(accountDetails.accountNumber)}
                      className="p-2 bg-gray-700/50 rounded-lg hover:bg-gray-600/50 transition-colors"
                    >
                      {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5 text-gray-400" />}
                    </button>
                  </div>

                  {/* Account Name */}
                  <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-2xl">
                    <div>
                      <p className="text-gray-400 text-sm">NAME</p>
                      <p className="text-white font-bold text-lg">{accountDetails.accountName}</p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(accountDetails.accountName)}
                      className="p-2 bg-gray-700/50 rounded-lg hover:bg-gray-600/50 transition-colors"
                    >
                      {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5 text-gray-400" />}
                    </button>
                  </div>

                  {/* Amount */}
                  <div className="p-4 bg-gradient-to-r from-red-600/20 to-yellow-500/20 rounded-2xl border border-red-500/30">
                    <p className="text-gray-300 text-sm">AMOUNT TO PAY</p>
                    <p className="text-3xl font-black text-yellow-500">{selectedPlan.price}</p>
                    <p className="text-gray-400 text-sm">{selectedPlan.name} Plan</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-gray-800/50 shadow-2xl">
              <div className="relative z-10">
                <h4 className="text-xl font-bold text-white mb-4">Next Steps:</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5">1</div>
                    <p className="text-gray-300">Make payment to the account details above</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5">2</div>
                    <p className="text-gray-300">Type the sender's name and upload payment screenshot</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5">3</div>
                    <p className="text-gray-300">Get your Magnus VIP access code and VIP GROUP access immediately 📌</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Confirmation Form */}
          <div className="relative">
            <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-gray-800/50 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl"></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl sm:text-3xl font-black text-white mb-8 text-center">
                  Payment Confirmation
                </h3>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Sender Name */}
                  <div className="relative">
                    <label className="block text-white font-bold mb-2">Sender's Name</label>
                    <input
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Enter the name used for payment"
                      className="w-full px-4 py-4 bg-gray-800/50 border border-gray-700/50 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500/50 focus:ring-2 focus:ring-green-500/20 transition-all duration-300"
                      required
                    />
                  </div>

                  {/* Screenshot Upload */}
                  <div className="relative">
                    <label className="block text-white font-bold mb-2">Payment Screenshot</label>
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="screenshot-upload"
                        required
                      />
                      <label
                        htmlFor="screenshot-upload"
                        className="flex items-center justify-center w-full px-4 py-8 bg-gray-800/50 border-2 border-dashed border-gray-700/50 rounded-2xl text-gray-400 hover:border-green-500/50 hover:text-green-400 transition-all duration-300 cursor-pointer"
                      >
                        <div className="text-center">
                          <Upload className="w-8 h-8 mx-auto mb-2" />
                          <p className="font-medium">
                            {screenshot ? screenshot.name : 'Click to upload screenshot'}
                          </p>
                          <p className="text-sm">PNG, JPG up to 10MB</p>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* User Details Summary */}
                  <div className="bg-gray-800/30 rounded-2xl p-4">
                    <h4 className="text-white font-bold mb-3">Your Details:</h4>
                    <div className="space-y-2 text-sm">
                      <p className="text-gray-300"><span className="text-gray-400">Full Name:</span> {userDetails.fullName}</p>
                      <p className="text-gray-300"><span className="text-gray-400">Phone:</span> {userDetails.phoneNumber}</p>
                      <p className="text-gray-300"><span className="text-gray-400">Email:</span> {userDetails.email}</p>
                      <p className="text-gray-300"><span className="text-gray-400">Username:</span> {userDetails.username}</p>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={!isFormComplete || isSubmitting}
                    className={`w-full py-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-black text-xl rounded-2xl transition-all duration-300 relative overflow-hidden ${
                      isFormComplete && !isSubmitting
                        ? 'hover:from-green-700 hover:to-green-800 hover:scale-105 hover:shadow-2xl hover:shadow-green-600/50' 
                        : 'opacity-50 cursor-not-allowed'
                    }`}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center gap-3">
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        PROCESSING...
                      </div>
                    ) : (
                      'SUBMIT FOR VERIFICATION'
                    )}
                  </button>

                  {/* Back Button */}
                  <button 
                    type="button"
                    onClick={onBack}
                    className="w-full py-3 text-gray-400 hover:text-white transition-colors font-medium"
                  >
                    <ArrowLeft className="w-5 h-5 inline mr-2" />
                    Back to Details
                  </button>
                </form>

                {/* Security Notice */}
                <div className="mt-6 flex items-center gap-3 p-4 bg-green-600/10 rounded-2xl border border-green-500/20">
                  <Shield className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <div>
                    <p className="text-green-400 font-bold text-sm">Secure Payment</p>
                    <p className="text-green-300 text-xs">Your information is protected and encrypted</p>
                  </div>
                </div>
              </div>

              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-green-600/20 to-red-600/20 rounded-3xl blur opacity-75"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentInstructions;