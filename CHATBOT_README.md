# IT KiDs NFT AI Chatbot

## Overview
This repository now includes an AI-powered chatbot component that provides instant, intelligent responses to user questions about the IT KiDs NFT collection, minting process, pricing, and community features.

## Features

### Smart Response System
The chatbot includes instant responses for common questions about:
- Minting dates and availability
- Pricing and discounts for $IT Coin holders
- Solana blockchain integration
- Roadmap and future plans
- Benefits and utilities
- Community social media links
- Art and design philosophy

### User Interface
- **Floating Chat Button**: Positioned in the bottom-right corner with a pulsing animation effect
- **Chat Window**: Clean, modern design with gradient header matching site theme (teal, purple, orange)
- **Responsive Design**: Fully mobile-responsive with optimized layout for all screen sizes
- **Interactive Features**:
  - Clear chat history button
  - Close/minimize functionality
  - Auto-scrolling message area
  - Typing indicator animation
  - Auto-resizing text input

### Technical Implementation

#### Files Added:
1. **chatbot.js** - Core chatbot functionality with:
   - NFTChatbot class for managing conversations
   - Instant response system for common questions
   - Fallback responses for unknown queries
   - OpenAI API integration template (ready for production)
   - Message history management
   - UI interaction handlers

2. **Chatbot HTML** - Integrated into index.html:
   - Chat toggle button
   - Chat window with header, messages area, and input form
   - Styled to match site branding

3. **Chatbot CSS** - Custom styles in index.html:
   - Gradient backgrounds
   - Animations (pulse, bounce)
   - Responsive breakpoints
   - Hover effects
   - Scrollbar customization

## Usage

### For Users
1. Click the chat button (💬) in the bottom-right corner
2. Type your question in the input field
3. Press Enter or click Send
4. Receive instant responses about IT KiDs NFT

### For Developers

#### Adding New Responses
To add new instant responses, edit the `getInstantResponse()` method in `chatbot.js`:

```javascript
if (lowerMessage.includes('your-keyword')) {
    return 'Your custom response here';
}
```

#### Integrating OpenAI API (Production)
Uncomment and configure the `callOpenAI()` method in `chatbot.js`:

```javascript
async callOpenAI(message) {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${YOUR_OPENAI_API_KEY}`
        },
        body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [...],
            max_tokens: 150,
            temperature: 0.7
        })
    });
    // Handle response
}
```

#### Customizing Appearance
Modify the CSS variables in index.html:
- `accent-teal`: #14b8a6
- `accent-purple`: #a78bfa
- `accent-orange`: #f59e42

## Sample Questions
The chatbot can intelligently respond to questions like:
- "When is the mint?"
- "What's the price?"
- "Do I get a discount as a holder?"
- "What blockchain is this on?"
- "What are the benefits?"
- "How do I join the community?"

## Future Enhancements
- Integration with live OpenAI API for advanced conversational AI
- Multi-language support
- Voice input/output capabilities
- Integration with wallet for personalized holder information
- Analytics tracking for popular questions
- Admin dashboard for monitoring conversations

## Browser Compatibility
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance
- Lightweight implementation (~12KB chatbot.js)
- No external dependencies required
- Instant responses for cached questions
- Lazy loading of chat assets

## Support
For questions or issues with the chatbot, please contact the development team or open an issue on GitHub.
