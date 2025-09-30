import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Database, FileText, GitBranch, Loader, BarChart3, AlertTriangle, Minimize2, Maximize2 } from 'lucide-react';
import { ChatMessage } from '../types';

interface ChatPopupProps {
  onSendMessage: (message: string) => void;
  messages: ChatMessage[];
  isProcessing: boolean;
}

const ChatPopup: React.FC<ChatPopupProps> = ({ onSendMessage, messages, isProcessing }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputMessage.trim() && !isProcessing) {
      onSendMessage(inputMessage.trim());
      setInputMessage('');
    }
  };

  const getAgentIcon = (agent?: string) => {
    switch (agent) {
      case 'genie':
        return <Database className="w-4 h-4 text-blue-600" />;
      case 'knowledge_assistant':
        return <FileText className="w-4 h-4 text-teal-600" />;
      case 'supervisor':
        return <GitBranch className="w-4 h-4 text-purple-600" />;
      default:
        return <Bot className="w-4 h-4 text-gray-600" />;
    }
  };

  const renderAttachment = (attachment: any) => {
    switch (attachment.type) {
      case 'chart':
        return (
          <div className="mt-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center space-x-2 mb-2">
              <BarChart3 className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-800">Data Visualization</span>
            </div>
            <div className="text-sm text-blue-700">{attachment.data.description}</div>
          </div>
        );
      case 'table':
        return (
          <div className="mt-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="text-sm font-medium text-gray-800 mb-2">Query Results</div>
            <div className="text-xs text-gray-600">{attachment.data.rowCount} rows returned</div>
          </div>
        );
      case 'report':
        return (
          <div className="mt-3 p-4 bg-red-50 rounded-lg border border-red-200">
            <div className="flex items-center space-x-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-red-600" />
              <span className="text-sm font-medium text-red-800">Safety Signal Report</span>
            </div>
            <div className="text-sm text-red-700">{attachment.data.summary}</div>
          </div>
        );
      default:
        return null;
    }
  };

  const suggestedQuestions = [
    "Show me critical safety signals from the last 30 days",
    "What are the trending failure modes for cardiac devices?",
    "Which manufacturers have the highest reporting rates?",
    "Analyze adverse events for insulin pumps this quarter",
    "Find patterns in surgical instrument malfunctions"
  ];

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-colors z-50"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div className={`fixed bottom-6 right-6 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 transition-all duration-300 ${
      isMinimized ? 'w-80 h-16' : 'w-96 h-[600px]'
    }`}>
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Bot className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-800">MAUDE Intelligence</h2>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 h-[480px]">
            {messages.length === 0 && (
              <div className="text-center py-8">
                <Bot className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-600 mb-2">Welcome to MAUDE Intelligence</h3>
                <p className="text-gray-500 mb-6 text-sm">Ask questions about post-market surveillance and safety signals.</p>
                
                <div className="text-left">
                  <h4 className="text-sm font-medium text-gray-700 mb-3">Try asking:</h4>
                  <div className="space-y-2">
                    {suggestedQuestions.slice(0, 3).map((question, index) => (
                      <button
                        key={index}
                        onClick={() => setInputMessage(question)}
                        className="block w-full text-left text-xs text-blue-600 hover:text-blue-800 hover:bg-blue-50 p-2 rounded transition-colors"
                      >
                        "{question}"
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] ${
                  message.type === 'user' 
                    ? 'bg-blue-600 text-white rounded-lg rounded-br-sm' 
                    : 'bg-gray-100 text-gray-800 rounded-lg rounded-bl-sm'
                } p-3`}>
                  <div className="flex items-start space-x-2">
                    {message.type === 'assistant' && (
                      <div className="flex-shrink-0 mt-0.5">
                        {getAgentIcon(message.agentUsed)}
                      </div>
                    )}
                    {message.type === 'user' && (
                      <div className="flex-shrink-0 mt-0.5">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                    <div className="flex-1">
                      <div className="text-sm whitespace-pre-wrap">{message.content}</div>
                      {message.attachments?.map((attachment, index) => (
                        <div key={index}>
                          {renderAttachment(attachment)}
                        </div>
                      ))}
                      <div className={`text-xs mt-2 ${
                        message.type === 'user' ? 'text-blue-200' : 'text-gray-500'
                      }`}>
                        {message.timestamp}
                        {message.agentUsed && (
                          <span className="ml-2">• via {message.agentUsed.replace('_', ' ')}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {isProcessing && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-800 rounded-lg rounded-bl-sm p-3 max-w-[80%]">
                  <div className="flex items-center space-x-2">
                    <Loader className="w-4 h-4 animate-spin text-blue-600" />
                    <span className="text-sm">Analyzing MAUDE data...</span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <form onSubmit={handleSubmit} className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask about safety signals..."
                className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={isProcessing}
              />
              <button
                type="submit"
                disabled={!inputMessage.trim() || isProcessing}
                className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isProcessing ? (
                  <Loader className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
};

export default ChatPopup;