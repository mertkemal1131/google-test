import { useState } from 'react';
import './App.css';
import { Chatbot } from './components/Chatbot';
import User from './components/User';
import { useGemini } from './hooks/useGemini'; // Import your hook

function App() {
  const [userInput, setUserInput] = useState('');
  const { messages, sendMessage, isLoading } = useGemini();

  const handleChat = (event) => {
    event.preventDefault();
    sendMessage(userInput);
    setUserInput('');
  };

  return (
    <div className="flex items-center justify-center h-screen bg-slate-200">
      <div className="bg-white p-6 rounded-lg border border-[#e5e7eb] w-[440px] h-[634px] flex flex-col">
        {/* Heading */}
        <div className="flex flex-col space-y-1.5 pb-6">
          <h2 className="font-semibold text-lg tracking-tight">Chatbot</h2>
          <p className="text-sm text-[#6b7280] leading-3">Powered by Gemini</p>
        </div>

        {/* Chat History Container */}
        <div className="flex-1 overflow-y-auto pr-2 mb-4">
          {messages.map((msg, index) => (
            msg.role === 'user' 
              ? <User key={index} text={msg.text} /> 
              : <Chatbot key={index} text={msg.text} />
          ))}
          {isLoading && <div className="text-xs text-gray-400 animate-pulse italic">Gemini is thinking...</div>}
        </div>

        {/* Input Area */}
        <form className="flex items-center space-x-2" onSubmit={handleChat}>
          <input
            className="flex h-10 w-full rounded-md border border-[#e5e7eb] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#9ca3af]"
            placeholder="Message Gemini"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
          />
          <button 
            type="submit" 
            className="bg-black text-white px-4 py-2 rounded-md text-sm hover:bg-gray-800 disabled:opacity-50"
            disabled={isLoading}
          >
            {isLoading ? "..." : "Send"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;