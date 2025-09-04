import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { DeepChat } from 'deep-chat-react';

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleChatbot = () => setIsOpen(!isOpen);

  // Handler to capture leads
  const handleLeadCapture = (event: any) => {
    const message = event.detail;
    const emailMatch = message.text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    const nameMatch = message.text.match(/name is ([A-Za-z ]+)/i);
    if (emailMatch || nameMatch) {
      fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: nameMatch ? nameMatch[1] : '',
          email: emailMatch ? emailMatch[0] : '',
          message: message.text
        })
      });
    }
  };

  return (
    <>
      {/* Chatbot Toggle Button */}
      <button
        onClick={toggleChatbot}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full bg-accent hover:bg-accent/90 text-white shadow-lg transition-all duration-300 hover:scale-110 animate-pulse-glow ${isOpen ? 'rotate-180' : ''}`}
        aria-label="Toggle AI Assistant"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Deep Chat Component */}
      <div 
        className={`fixed bottom-24 right-6 z-[1000] w-96 max-w-full h-[500px] bg-card rounded-2xl shadow-2xl border border-primary flex flex-col transition-all duration-300 ${isOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'}`}
        style={{ pointerEvents: isOpen ? 'auto' : 'none', zIndex: 1000 }}
      >
        {isOpen && (
          <>
            <div className="p-4 text-base text-white bg-primary rounded-t-2xl font-semibold text-center">
              👋 Welcome to zzenzzei! I'm your B2B lead generation assistant.<br />I can answer any questions about zzenzzei and help you get started.<br />To get in touch, please share your name and email.
            </div>
            <DeepChat
              directConnection={{
                openAI: {
                  key: process.env.REACT_APP_OPENAI_API_KEY || "YOUR_OPENAI_API_KEY_HERE"
                }
              }}
              style={{
                height: 'calc(100% - 64px)',
                borderRadius: '0 0 1rem 1rem',
                boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
                background: '#18181b',
                color: '#e5e7eb',
                fontFamily: 'Inter, sans-serif',
                fontSize: '1rem',
                border: 'none'
              }}
              avatars={{ user: { src: '' }, ai: { src: '' } }}
              onMessageSubmit={handleLeadCapture}
            />
          </>
        )}
      </div>
    </>
  );
};