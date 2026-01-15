# Tech-Bridge AI ChatBot

A React-based AI chatbot component powered by Google Gemini API, designed for the Tech-Bridge learning platform.

![ChatBot Demo](/C:/Users/kidss/.gemini/antigravity/brain/074bd800-5b52-45d6-a91c-db3e4447d319/chatbot_success_response_1768519438064.png)

## Features

- 🤖 **AI-Powered Conversations** - Powered by Google Gemini API
- 💬 **Floating Chat Interface** - Minimalist teal button with modal
- 🎨 **Customizable Design** - Clean white design with teal accents
- 📱 **Mobile-Friendly** - Responsive design for all screen sizes
- ⚡ **Real-time Responses** - Instant feedback with typing indicator
- 🧠 **Context-Aware** - Understands Tech-Bridge platform features

## Installation

```bash
npm install lucide-react @google/generative-ai
```

## Setup

1. **Get a Google Gemini API Key:**
   - Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
   - Create a new API key

2. **Add to your `.env` file:**
   ```bash
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

3. **Copy the Component:**
   - Copy `src/components/ChatBot.jsx` to your project

4. **Add to Your App:**
   ```jsx
   import ChatBot from './components/ChatBot';
   
   function App() {
     return (
       <>
         {/* Your app content */}
         <ChatBot />
       </>
     );
   }
   ```

## Usage

The chatbot will appear as a floating teal button in the bottom-right corner of your application. Click it to open the chat interface.

### Customizing Context

Edit the `context` variable in `ChatBot.jsx` to customize what the AI knows about your platform:

```javascript
const context = `Your custom context here...`;
```

## Component API

### Props
Currently, the ChatBot component doesn't accept props but can be easily extended.

### Styling
The component uses Tailwind CSS. Main colors:
- Primary: `teal-600` (buttons, accents)
- Background: `white`
- Text: `gray-800`

## Example Queries

Try asking:
- "What modules are available?"
- "How do I earn XP?"
- "Tell me about the learning path"
- "What jobs can I unlock?"

## Tech Stack

- **React** - UI framework
- **Lucide React** - Icons
- **Google Gemini API** - AI responses
- **Tailwind CSS** - Styling

## File Structure

```
src/
  components/
    ChatBot.jsx          # Main chatbot component
```

## Configuration

### API Model
Currently uses `gemini-2.0-flash-exp`. You can change this in `ChatBot.jsx`:

```javascript
const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });
```

### Rate Limits
- **Free Tier:** 20 requests per minute
- **Paid Tier:** Higher limits available

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use in your own projects!

## Demo

See it in action at the Tech-Bridge platform!

## Contributing

Pull requests are welcome. For major changes, please open an issue first.

## Support

For issues or questions, please open a GitHub issue.

---

Built with ❤️ for Tech-Bridge Learning Platform
