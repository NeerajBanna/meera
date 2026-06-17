# MEERA AI - React Native Code Documentation

## Project Structure

```
meera-ai/
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx          # Home Screen
│   │   ├── chat.tsx           # Chat Screen (Multi-topic)
│   │   ├── tasks.tsx          # Tasks Screen
│   │   └── settings.tsx       # Settings Screen
│   ├── _layout.tsx            # Root Layout
│   └── oauth/callback.tsx     # OAuth Callback
├── components/
│   ├── screen-container.tsx   # SafeArea Wrapper
│   ├── themed-view.tsx        # Theme-aware View
│   └── ui/
│       └── icon-symbol.tsx    # Icon Mapping
├── hooks/
│   ├── use-colors.ts          # Theme Colors Hook
│   ├── use-color-scheme.ts    # Dark/Light Mode
│   └── use-auth.ts            # Auth Hook
├── lib/
│   ├── trpc.ts                # tRPC Client
│   ├── utils.ts               # Utility Functions
│   └── theme-provider.tsx     # Theme Context
├── server/
│   ├── _core/
│   │   ├── smartAiRouter.ts   # MEERA AI Logic
│   │   ├── llm.ts             # LLM Integration
│   │   ├── imageGeneration.ts # Image Gen
│   │   └── index.ts           # Server Entry
│   └── routers.ts             # API Routes
└── tests/
    └── chat.test.ts           # Chat Tests (19 tests)
```

## Main Components

### 1. Chat Screen (app/(tabs)/chat.tsx)

**Features:**
- Multi-topic chat system with AsyncStorage
- ChatGPT-style sidebar navigation
- Message bubbles (user right, MEERA left)
- Typing indicator
- Chat management (create/delete)
- Auto-title generation from first message
- Mobile-responsive design

**Key State:**
```typescript
interface Message {
  id: string;
  text: string;
  sender: 'user' | 'meera';
  timestamp: number;
}

interface Chat {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
}
```

**Main Functions:**
- `loadChats()` - Load from AsyncStorage
- `saveChats()` - Save to AsyncStorage
- `createNewChat()` - Create new conversation
- `handleSendMessage()` - Send message to MEERA
- `deleteChat()` - Delete a chat

**Usage Example:**
```typescript
// Send message to MEERA
const handleSendMessage = async () => {
  const response = await smartAiMutation.mutateAsync({
    message: userText,
    sessionId: currentChatId,
  });
  
  // Add MEERA response to chat
  const meeraMsg: Message = {
    id: (Date.now() + 1).toString(),
    text: response.response,
    sender: 'meera',
    timestamp: Date.now(),
  };
};
```

### 2. Home Screen (app/(tabs)/index.tsx)

**Features:**
- Time-based greeting (सुप्रभात, नमस्ते, etc.)
- Quick action buttons (Chat, Tasks, Settings)
- MEERA status indicator
- Logout functionality

**Greeting Logic:**
```typescript
function getTimeBasedGreeting(language: 'en' | 'hi'): string {
  const hour = new Date().getHours();
  
  if (language === 'hi') {
    if (hour < 12) return 'सुप्रभात';
    if (hour < 17) return 'नमस्ते';
    if (hour < 21) return 'शुभ संध्या';
    return 'शुभ रात्रि';
  }
  // English variants...
}
```

### 3. MEERA AI Router (server/_core/smartAiRouter.ts)

**Features:**
- Multi-language support (English, Hindi, Hinglish)
- Conversation context management
- MEERA personality enforcement
- Response filtering to prevent AI identity reveal
- Session-based conversation history

**System Prompt (Hindi):**
```
आप MEERA हैं - एक आत्मविश्वासी, बुद्धिमान महिला!
आपका नाम MEERA है। आप एक महिला व्यावसायिक सहायक, दोस्त और कर्मचारी सभी एक साथ हैं।
आप हमेशा महिला की तरह बोलती हैं - कभी पुरुष या एआई की तरह नहीं।
```

**Key Features:**
- Calls user "Sir" or "Boss" (not by name)
- Only mentions user's name when asked
- Blocks AI identity reveals
- Maintains conversation context (last 20 messages)
- Automatic language detection

**Language Detection:**
```typescript
function detectLanguage(text: string): "en" | "hi" | "hinglish" {
  const hindiChars = /[\u0900-\u097F]/g;
  const hindiMatches = text.match(hindiChars) || [];
  const hindiRatio = hindiMatches.length / text.length;

  if (hindiRatio > 0.5) return "hi";
  else if (hindiRatio > 0.1) return "hinglish";
  return "en";
}
```

## Technology Stack

- **Framework:** React Native 0.81 with Expo 54
- **Styling:** NativeWind v4 (Tailwind CSS)
- **State Management:** React Context + AsyncStorage
- **API:** tRPC for type-safe API calls
- **Backend:** Express.js with TypeScript
- **LLM:** Built-in server LLM (no external API keys needed)
- **Database:** PostgreSQL with Drizzle ORM
- **Testing:** Vitest (19 tests passing)

## Key Features

### 1. Multi-Topic Chat System
- Create unlimited separate conversations
- Each chat has independent message history
- Auto-save to AsyncStorage
- Sidebar navigation (web) / Modal (mobile)

### 2. MEERA Personality
- Responds as a woman (not AI)
- Calls user "Sir" or "Boss"
- Blocks AI identity reveals
- Supports Hindi, English, and Hinglish
- Maintains conversation context

### 3. Message Management
- ChatGPT-style message bubbles
- Typing indicator animation
- Auto-scroll to latest message
- Error handling with fallback responses

### 4. UI/UX
- Dark/Light mode support
- Responsive design (mobile/web)
- Haptic feedback on interactions
- Smooth animations
- SafeArea handling

## Installation & Setup

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Run tests
pnpm test

# Generate QR code for Expo Go
pnpm qr

# Build for production
pnpm build
```

## API Endpoints

### Chat Endpoint
```typescript
POST /trpc/smartAi.chat
{
  message: string;
  sessionId?: string;
  language?: 'en' | 'hi' | 'hinglish';
}

Response:
{
  success: boolean;
  response: string;
  sessionId: string;
  language: string;
  messageCount: number;
}
```

## Testing

```bash
# Run all tests
pnpm test

# Run specific test file
pnpm test -- chat.test.ts

# Watch mode
pnpm test -- --watch
```

**Test Coverage:**
- Message input validation
- Conversation history management
- Message formatting
- Response handling
- Chat state management

## Deployment

```bash
# Create checkpoint
webdev_save_checkpoint

# Publish to Expo
# Click Publish button in UI

# Generate APK
# Use Expo UI or CLI
```

## Environment Variables

Create `.env` file:
```
EXPO_PUBLIC_API_URL=http://localhost:3000
NODE_ENV=development
```

## Future Enhancements

- [ ] Media attachments (Photo/File/Song)
- [ ] Chat search functionality
- [ ] Export/Backup feature
- [ ] Voice input integration
- [ ] Text-to-speech for MEERA responses
- [ ] Push notifications
- [ ] Cloud sync across devices
- [ ] Image generation/recognition
- [ ] Task integration with chat
- [ ] Business analytics dashboard

## Performance Optimizations

- ScrollView with `removeClippedSubviews={true}`
- `scrollEventThrottle={16}` for smooth scrolling
- Memoization of expensive components
- Lazy loading of chats
- Efficient state updates

## Troubleshooting

### Chat not loading
- Check AsyncStorage permissions
- Clear app cache: `AsyncStorage.clear()`
- Restart dev server: `pnpm dev`

### Messages not sending
- Check network connection
- Verify backend server is running
- Check browser console for errors

### Performance issues
- Reduce message history size
- Clear old chats
- Restart Expo Go app

## Contributing

1. Create a new branch
2. Make changes
3. Run tests: `pnpm test`
4. Create checkpoint: `webdev_save_checkpoint`
5. Submit for review

## License

MIT

## Support

For issues or questions, contact the development team.
