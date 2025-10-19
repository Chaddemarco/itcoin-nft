/**
 * AI Chatbot Component for IT KiDs NFT
 * Provides conversational AI interface for users
 */

class NFTChatbot {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.initializeBot();
    }

    initializeBot() {
        // Add welcome message
        this.messages.push({
            role: 'assistant',
            content: 'Hey there! 👋 Welcome to IT KiDs NFT. I\'m here to help you learn about our collection, minting process, and more. What would you like to know?',
            timestamp: new Date()
        });
    }

    /**
     * Send a message to the AI
     * @param {string} message - User's message
     * @returns {Promise<string>} - AI response
     */
    async sendMessage(message) {
        // Add user message to history
        this.messages.push({
            role: 'user',
            content: message,
            timestamp: new Date()
        });

        try {
            // Check for common questions and provide instant answers
            const response = this.getInstantResponse(message);
            
            if (response) {
                this.messages.push({
                    role: 'assistant',
                    content: response,
                    timestamp: new Date()
                });
                return response;
            }

            // For production: Replace with actual OpenAI API call
            // const aiResponse = await this.callOpenAI(message);
            
            // Demo fallback response
            const fallbackResponse = this.getFallbackResponse(message);
            this.messages.push({
                role: 'assistant',
                content: fallbackResponse,
                timestamp: new Date()
            });
            
            return fallbackResponse;
        } catch (error) {
            console.error('Chatbot error:', error);
            const errorMsg = 'Sorry, I\'m having trouble responding right now. Please try again or check our social media links for more information.';
            this.messages.push({
                role: 'assistant',
                content: errorMsg,
                timestamp: new Date()
            });
            return errorMsg;
        }
    }

    /**
     * Get instant response for common questions
     */
    getInstantResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('mint') && (lowerMessage.includes('when') || lowerMessage.includes('date'))) {
            return 'The IT KiDs NFT pre-sale is LIVE NOW! You can mint your NFT by clicking the "MINT NOW" button on our homepage. The full collection drops in October 2025.';
        }
        
        if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('how much')) {
            return 'The mint price is approximately $60 USD (dynamic SOL price based on market). $IT Coin holders with 100,000+ tokens receive special minting discounts!';
        }
        
        if (lowerMessage.includes('discount') || lowerMessage.includes('holder')) {
            return 'Yes! $IT Coin holders receive exclusive benefits:\n• 100,000+ tokens: Minting discounts\n• 1 Million+ tokens: Special surprise benefits\n\nThe more $IT you hold, the better your perks!';
        }
        
        if (lowerMessage.includes('solana') || lowerMessage.includes('blockchain') || lowerMessage.includes('sol')) {
            return 'IT KiDs NFT is built on the Solana blockchain, offering fast transactions and low fees. Each NFT is a verified on-chain asset with full ownership rights.';
        }
        
        if (lowerMessage.includes('roadmap') || lowerMessage.includes('future') || lowerMessage.includes('plan')) {
            return 'Our roadmap includes:\n• Phase 1: Minting event with holder discounts & SOL airdrops\n• Phase 2: Token buybacks, referral rewards, and strategic partnerships\n• Phase 3: Royalty buyback engine and perpetual deflation\n\nCheck our Roadmap section for full details!';
        }
        
        if (lowerMessage.includes('benefit') || lowerMessage.includes('utility') || lowerMessage.includes('feature')) {
            return 'IT KiDs NFT holders enjoy:\n✅ Full IP rights to your NFT\n✅ High-quality PNG downloads\n✅ SOL giveaways (AI-selected winners)\n✅ Referral rewards\n✅ Token buyback benefits\n✅ Exclusive community access';
        }
        
        if (lowerMessage.includes('discord') || lowerMessage.includes('twitter') || lowerMessage.includes('social')) {
            return 'Join our community:\n🐦 Twitter/X: @it_kids_kol\n💬 Discord: discord.com/invite/4gGRAfGD68\n📺 YouTube: Check our promo video\n\nStay updated on all announcements!';
        }
        
        if (lowerMessage.includes('art') || lowerMessage.includes('artist') || lowerMessage.includes('design')) {
            return 'Each IT KiDs NFT is hand-crafted by our collective of street artists, then permanently forged on the blockchain. Our art blends urban culture with digital innovation - it\'s 100% original, no AI-generated art here!';
        }
        
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
            return 'Hey! 👋 Welcome to IT KiDs NFT! I can help you with:\n• Minting information\n• Pricing and discounts\n• Roadmap details\n• Community links\n• And more!\n\nWhat would you like to know?';
        }

        if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
            return 'You\'re welcome! Feel free to ask anything else. We\'re here to help! 🚀';
        }
        
        return null;
    }

    /**
     * Get fallback response when no instant answer is available
     */
    getFallbackResponse(message) {
        const responses = [
            'That\'s a great question! For detailed information, please check our website sections or join our Discord community where our team can help you directly.',
            'I\'m still learning! For the most accurate answer to that question, I recommend checking our Roadmap and Features sections, or reaching out to our community on Discord.',
            'Interesting question! While I don\'t have a specific answer for that right now, our team on Discord would be happy to help you out!',
        ];
        
        return responses[Math.floor(Math.random() * responses.length)];
    }

    /**
     * Call OpenAI API (Template for production use)
     * Uncomment and configure when ready to integrate with OpenAI
     */
    /*
    async callOpenAI(message) {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${YOUR_OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [
                    {
                        role: 'system',
                        content: 'You are a helpful assistant for IT KiDs NFT, a Solana-based NFT collection. Help users understand the project, minting process, benefits, and roadmap. Be friendly, enthusiastic, and informative.'
                    },
                    ...this.messages.map(msg => ({
                        role: msg.role,
                        content: msg.content
                    }))
                ],
                max_tokens: 150,
                temperature: 0.7
            })
        });

        const data = await response.json();
        return data.choices[0].message.content;
    }
    */

    /**
     * Get chat history
     */
    getMessages() {
        return this.messages;
    }

    /**
     * Clear chat history
     */
    clearHistory() {
        this.messages = [];
        this.initializeBot();
    }

    /**
     * Toggle chatbot window
     */
    toggleChat() {
        this.isOpen = !this.isOpen;
        return this.isOpen;
    }
}

// Initialize chatbot when DOM is ready
let chatbot;
document.addEventListener('DOMContentLoaded', function() {
    chatbot = new NFTChatbot();
    initializeChatUI();
});

/**
 * Initialize chat UI and event listeners
 */
function initializeChatUI() {
    const chatToggle = document.getElementById('chatbot-toggle');
    const chatWindow = document.getElementById('chatbot-window');
    const chatClose = document.getElementById('chatbot-close');
    const chatForm = document.getElementById('chatbot-form');
    const chatInput = document.getElementById('chatbot-input');
    const chatMessages = document.getElementById('chatbot-messages');
    const chatClear = document.getElementById('chatbot-clear');

    // Display initial message
    displayMessage('assistant', chatbot.messages[0].content);

    // Toggle chat window
    if (chatToggle) {
        chatToggle.addEventListener('click', () => {
            const isOpen = chatbot.toggleChat();
            chatWindow.classList.toggle('hidden', !isOpen);
            if (isOpen) {
                chatInput.focus();
            }
        });
    }

    // Close chat window
    if (chatClose) {
        chatClose.addEventListener('click', () => {
            chatbot.toggleChat();
            chatWindow.classList.add('hidden');
        });
    }

    // Clear chat history
    if (chatClear) {
        chatClear.addEventListener('click', () => {
            if (confirm('Are you sure you want to clear the chat history?')) {
                chatbot.clearHistory();
                chatMessages.innerHTML = '';
                displayMessage('assistant', chatbot.messages[0].content);
            }
        });
    }

    // Handle form submission
    if (chatForm) {
        chatForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const message = chatInput.value.trim();
            if (!message) return;

            // Display user message
            displayMessage('user', message);
            chatInput.value = '';

            // Show typing indicator
            const typingIndicator = showTypingIndicator();

            // Get bot response
            try {
                const response = await chatbot.sendMessage(message);
                
                // Remove typing indicator
                typingIndicator.remove();
                
                // Display bot response
                displayMessage('assistant', response);
            } catch (error) {
                typingIndicator.remove();
                displayMessage('assistant', 'Sorry, something went wrong. Please try again.');
            }
        });
    }

    // Auto-resize textarea
    if (chatInput) {
        chatInput.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = (this.scrollHeight) + 'px';
        });
    }
}

/**
 * Display a message in the chat
 */
function displayMessage(role, content) {
    const chatMessages = document.getElementById('chatbot-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `flex ${role === 'user' ? 'justify-end' : 'justify-start'} mb-4`;
    
    const messageContent = document.createElement('div');
    messageContent.className = `max-w-[80%] rounded-lg px-4 py-2 ${
        role === 'user' 
            ? 'bg-accent-teal text-black' 
            : 'bg-gray-800 text-white border border-accent-purple'
    }`;
    
    // Format content (preserve line breaks)
    messageContent.innerHTML = content.replace(/\n/g, '<br>');
    
    messageDiv.appendChild(messageContent);
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

/**
 * Show typing indicator
 */
function showTypingIndicator() {
    const chatMessages = document.getElementById('chatbot-messages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'flex justify-start mb-4 typing-indicator';
    typingDiv.innerHTML = `
        <div class="bg-gray-800 rounded-lg px-4 py-2 border border-accent-purple">
            <div class="flex space-x-2">
                <div class="w-2 h-2 bg-accent-teal rounded-full animate-bounce"></div>
                <div class="w-2 h-2 bg-accent-purple rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
                <div class="w-2 h-2 bg-accent-orange rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
            </div>
        </div>
    `;
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return typingDiv;
}
