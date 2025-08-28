import { useState, useRef, useEffect } from 'react';

function App() {
  const logoUrl = "/logo.png"; // Place your company logo at Frontend/public/logo.png
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: "Hello! I'm your AI assistant powered by Gemini. How can I help you today?",
      timestamp: new Date(),
      avatar: "🤖"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastUserMessage, setLastUserMessage] = useState("");
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteForm, setQuoteForm] = useState({
    name: "",
    email: "",
    phone: "",
    product: "",
    quantity: "",
    paper: "",
    size: "",
    finish: "",
    notes: ""
  });
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addMessage = (content, type = 'user') => {
    const newMessage = {
      id: Date.now(),
      type,
      content,
      timestamp: new Date(),
      avatar: type === 'bot' ? "🤖" : "👤"
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || loading) return;

    const userMessage = inputValue.trim();
    setInputValue("");
    addMessage(userMessage, 'user');
    setLastUserMessage(userMessage);
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: userMessage }),
      });
      
      const data = await res.json();
      
      if (data.error) {
        setError(data.error);
        addMessage("I'm sorry, I encountered an error. Please try again.", 'bot');
      } else if (data.text) {
        addMessage(data.text, 'bot');
      } else {
        addMessage("I'm sorry, I couldn't generate a response. Please try again.", 'bot');
      }
    } catch (err) {
      setError("Failed to connect to the server.");
      addMessage("I'm sorry, I'm having trouble connecting right now. Please check your connection and try again.", 'bot');
    }
    
    setLoading(false);
  };

  const handleRegenerate = async () => {
    if (!lastUserMessage || loading) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("http://localhost:5000/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: lastUserMessage }),
      });
      const data = await res.json();
      addMessage(data?.text || "I'm sorry, I couldn't generate a response.", 'bot');
    } catch (_) {
      setError("Failed to connect to the server.");
      addMessage("I'm sorry, I'm having trouble connecting right now.", 'bot');
    }
    setLoading(false);
  };

  const handleCopy = async (text) => {
    try { await navigator.clipboard.writeText(text); } catch (_) {}
  };

  const handleClearChat = () => {
    setMessages([{
      id: Date.now(), type: 'bot', content: "Hello! I'm your AI assistant powered by Gemini. How can I help you today?", timestamp: new Date(), avatar: "🤖"
    }]);
  };

  const handleDownloadTranscript = () => {
    const lines = messages.map(m => `${m.type === 'user' ? 'You' : 'Assistant'}: ${m.content}`);
    const blob = new Blob([lines.join("\n\n")], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `chat-${new Date().toISOString()}.txt`; a.click();
    URL.revokeObjectURL(url);
  };

  const openQuote = () => setIsQuoteOpen(true);
  const closeQuote = () => setIsQuoteOpen(false);
  const updateQuote = (field, value) => setQuoteForm(prev => ({ ...prev, [field]: value }));
  const submitQuote = (e) => {
    e.preventDefault();
    if (!quoteForm.name || !quoteForm.email || !quoteForm.phone || !quoteForm.product || !quoteForm.quantity || !quoteForm.paper || !quoteForm.size || !quoteForm.finish) {
      addMessage("Please complete all required fields for an accurate quotation.", 'bot');
      return;
    }
    const summary = `Quotation request received:\n- Name: ${quoteForm.name}\n- Email: ${quoteForm.email}\n- Phone: ${quoteForm.phone}\n- Product: ${quoteForm.product}\n- Quantity: ${quoteForm.quantity}\n- Paper: ${quoteForm.paper}\n- Size: ${quoteForm.size}\n- Finish: ${quoteForm.finish}\n- Notes: ${quoteForm.notes}`;
    addMessage(summary, 'user');
    addMessage("Thank you for the details. Our sales team will reach out to you soon.", 'bot');
    setIsQuoteOpen(false);
    setQuoteForm({ name: "", email: "", phone: "", product: "", quantity: "", paper: "", size: "", finish: "", notes: "" });
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const MessageBubble = ({ message, isTyping = false }) => (
    <div className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`flex ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'} items-end gap-2 max-w-[80%]`}>
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-sm font-bold shadow-lg">
          {message.avatar}
        </div>
        <div className={`relative ${message.type === 'user' ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' : 'bg-white text-gray-800'} rounded-2xl px-4 py-3 shadow-lg border border-purple-200/20`}>
          {isTyping ? (
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          ) : (
            <div className="whitespace-pre-wrap">{message.content}</div>
          )}
          <div className={`text-xs mt-1 ${message.type === 'user' ? 'text-purple-100' : 'text-gray-500'}`}>
            {formatTime(message.timestamp)}
          </div>
          {!isTyping && (
            <div className={`mt-2 flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} gap-2`}>
              <button onClick={() => handleCopy(message.content)} className={`text-xs ${message.type === 'user' ? 'text-purple-100 hover:text-white' : 'text-gray-500 hover:text-gray-700'}`}>Copy</button>
              {message.type === 'bot' && (
                <button onClick={handleRegenerate} disabled={loading} className={`text-xs ${message.type === 'user' ? 'text-purple-100' : 'text-gray-500'} hover:text-indigo-600 disabled:opacity-50`}>Regenerate</button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-fuchsia-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl h-[80vh] bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-700/30 to-pink-600/30 backdrop-blur-md border-b border-white/10 px-10 py-14">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6 min-w-0">
              <div className="w-14 h-14 rounded-full bg-white/10 ring-2 ring-white/30 overflow-hidden flex items-center justify-center shrink-0">
                <img src={logoUrl} alt="Bhumika UV Global" className="w-full h-full object-cover" onError={(e)=>{e.currentTarget.style.display='none'}} />
                <span className="text-2xl hidden">🤖</span>
              </div>
              <div className="flex flex-col justify-center leading-tight min-w-0">
                <h1 className="text-2xl md:text-3xl font-bold text-white leading-tight whitespace-nowrap overflow-hidden text-ellipsis">Bhumika Assistant</h1>
                <p className="text-purple-200 text-sm md:text-base mt-1 whitespace-nowrap overflow-hidden text-ellipsis">Official chatbot • Bhumika UV Global</p>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button onClick={openQuote} className="bg-white/10 hover:bg-white/20 text-white text-xs px-3 py-1 rounded-full border border-white/20 transition">Request a Quote</button>
              <button onClick={handleClearChat} className="bg-white/10 hover:bg-white/20 text-white text-xs px-3 py-1 rounded-full border border-white/20 transition">Clear</button>
              <button onClick={handleDownloadTranscript} className="bg-white/10 hover:bg-white/20 text-white text-xs px-3 py-1 rounded-full border border-white/20 transition">Download</button>
              <span className="px-2 py-0.5 rounded-full bg-green-400/20 text-green-300 text-xs border border-green-300/30">Online</span>
            </div>
          </div>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          {loading && (
            <MessageBubble 
              message={{ 
                id: 'typing', 
                type: 'bot', 
                content: '', 
                timestamp: new Date(),
                avatar: "🤖"
              }} 
              isTyping={true} 
            />
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="bg-gradient-to-r from-purple-600/10 to-pink-600/10 backdrop-blur-sm border-t border-white/10 p-6">
          <form onSubmit={handleSubmit} className="flex gap-3">
            <div className="flex-1 relative">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message here..."
                className="w-full bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl px-4 py-3 text-white placeholder-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-200"
                disabled={loading}
              />
              {error && (
                <div className="absolute -top-8 left-0 text-red-300 text-sm bg-red-900/50 px-2 py-1 rounded">
                  {error}
                </div>
              )}
            </div>
            <button
              type="submit"
              disabled={loading || !inputValue.trim()}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 active:scale-95"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              )}
            </button>
          </form>
          
          {/* Quick Actions */}
          <div className="flex gap-2 mt-3 flex-wrap">
            {["Brochure printing details", "Business cards pricing guidance", "UV printing benefits", "Heidelberg press technology", "Packaging design and print options", "Request a quote"].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => setInputValue(suggestion)}
                className="bg-white/10 hover:bg-white/20 text-purple-200 text-xs px-3 py-1 rounded-full border border-white/20 transition-all duration-200 hover:scale-105"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        {/* Quote Modal */}
        {isQuoteOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="px-6 py-4 border-b flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-800">Request a Quote</h2>
                <button onClick={closeQuote} className="text-gray-500 hover:text-gray-700">✕</button>
              </div>
              <form onSubmit={submitQuote} className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input className="border rounded-lg px-3 py-2" placeholder="Name*" value={quoteForm.name} onChange={e=>updateQuote('name', e.target.value)} />
                <input className="border rounded-lg px-3 py-2" placeholder="Email*" value={quoteForm.email} onChange={e=>updateQuote('email', e.target.value)} />
                <input className="border rounded-lg px-3 py-2" placeholder="Phone*" value={quoteForm.phone} onChange={e=>updateQuote('phone', e.target.value)} />
                <input className="border rounded-lg px-3 py-2" placeholder="Product* (e.g., Brochure)" value={quoteForm.product} onChange={e=>updateQuote('product', e.target.value)} />
                <input className="border rounded-lg px-3 py-2" placeholder="Quantity*" value={quoteForm.quantity} onChange={e=>updateQuote('quantity', e.target.value)} />
                <input className="border rounded-lg px-3 py-2" placeholder="Paper Type*" value={quoteForm.paper} onChange={e=>updateQuote('paper', e.target.value)} />
                <input className="border rounded-lg px-3 py-2" placeholder="Size*" value={quoteForm.size} onChange={e=>updateQuote('size', e.target.value)} />
                <input className="border rounded-lg px-3 py-2" placeholder="Finish* (e.g., Matte/Gloss/UV)" value={quoteForm.finish} onChange={e=>updateQuote('finish', e.target.value)} />
                <textarea className="border rounded-lg px-3 py-2 sm:col-span-2" rows="3" placeholder="Notes" value={quoteForm.notes} onChange={e=>updateQuote('notes', e.target.value)} />
                <div className="sm:col-span-2 flex justify-end gap-2 mt-2">
                  <button type="button" onClick={closeQuote} className="px-4 py-2 rounded-lg border">Cancel</button>
                  <button type="submit" className="px-4 py-2 rounded-lg text-white bg-gradient-to-r from-purple-500 to-pink-500">Submit</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
