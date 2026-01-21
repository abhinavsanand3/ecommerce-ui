import React, { useState, useRef, useEffect } from 'react'
import './ChatBar.css'
import { FiMessageCircle, FiX, FiSend, FiMinimize2 } from 'react-icons/fi'

const ChatBar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! How can we help you today?",
      sender: "bot",
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    if (isOpen && !isMinimized) {
      scrollToBottom()
    }
  }, [messages, isOpen, isMinimized])

  useEffect(() => {
    if (isOpen && !isMinimized) {
      inputRef.current?.focus()
    }
  }, [isOpen, isMinimized])

  const handleSend = (e) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: "user",
      timestamp: new Date()
    }
    setMessages([...messages, userMessage])
    setInputValue('')

    // Simulate bot response
    setTimeout(() => {
      const botMessage = {
        id: messages.length + 2,
        text: "Thank you for your message! Our support team will get back to you shortly.",
        sender: "bot",
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMessage])
    }, 1000)
  }

  const toggleChat = () => {
    if (isOpen && !isMinimized) {
      setIsMinimized(true)
    } else if (isOpen && isMinimized) {
      setIsMinimized(false)
      setIsOpen(true)
    } else {
      setIsOpen(true)
      setIsMinimized(false)
    }
  }

  const closeChat = () => {
    setIsOpen(false)
    setIsMinimized(false)
  }

  return (
    <>
      {/* Chat Toggle Button */}
      {!isOpen && (
        <button 
          className="chat-toggle-button"
          onClick={toggleChat}
          aria-label="Open chat"
        >
          <FiMessageCircle />
          <span className="chat-badge">1</span>
        </button>
      )}

      {/* Chat Bar */}
      {isOpen && (
        <div className={`chatbar ${isMinimized ? 'minimized' : ''}`}>
          {/* Chat Header */}
          <div className="chat-header">
            <div className="chat-header-content">
              <div className="chat-status">
                <span className="status-dot"></span>
                <span>Support Team</span>
              </div>
              <div className="chat-header-actions">
                <button 
                  className="chat-action-button"
                  onClick={toggleChat}
                  aria-label={isMinimized ? "Expand chat" : "Minimize chat"}
                >
                  <FiMinimize2 />
                </button>
                <button 
                  className="chat-action-button"
                  onClick={closeChat}
                  aria-label="Close chat"
                >
                  <FiX />
                </button>
              </div>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages Area */}
              <div className="chat-messages">
                {messages.map((message) => (
                  <div 
                    key={message.id} 
                    className={`chat-message ${message.sender === 'user' ? 'user-message' : 'bot-message'}`}
                  >
                    <div className="message-bubble">
                      <p>{message.text}</p>
                      <span className="message-time">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Chat Input */}
              <div className="chat-input-container">
                <form onSubmit={handleSend} className="chat-input-form">
                  <input
                    ref={inputRef}
                    type="text"
                    className="chat-input"
                    placeholder="Type your message..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                  />
                  <button 
                    type="submit" 
                    className="chat-send-button"
                    aria-label="Send message"
                  >
                    <FiSend />
                  </button>
                </form>
              </div>
            </>
          )}
        </div>
      )}
    </>
  )
}

export default ChatBar
