# Global Chatroom

A real-time global chatroom application where you can chat with people from around the world. Features include HTML-styled messaging, moderation tools, and spam protection.

## Features

- **Real-time Chat**: Instant messaging with users worldwide
- **HTML-styled Messages**: Support for rich text formatting with HTML tags
- **Moderation System**: Built-in moderation with spam detection and reporting
- **Profanity Filter**: Automatic filtering of inappropriate content
- **User Management**: Track online users and join/leave notifications
- **Slow Mode**: Rate limiting to prevent spam

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Chatroom
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

The application will be available at `http://localhost:8000`

## Usage

1. Open your browser and navigate to `http://localhost:8000`
2. Enter your nickname to join the chat
3. Start chatting with users around the world
4. Use HTML tags to style your messages (e.g., `<b>bold</b>`, `<i>italic</i>`)

## Moderation

The application includes moderation features:
- Automatic spam detection and reporting
- Profanity filtering
- Moderator controls for message deletion
- User reporting system

## API Endpoints

- `POST /chat` - Send a message
- `POST /joined` - User joined notification
- `POST /left` - User left notification
- `POST /blacklistWord` - Add word to blacklist (moderator only)
- `POST /delMsg` - Delete message (moderator only)

## Technologies Used

- **Node.js** - Server runtime
- **Express.js** - Web framework
- **bad-words** - Profanity filter
- **HTML/CSS/JavaScript** - Frontend

## License

This project is licensed under the GNU General Public License v3.0 (GPL-3.0). See the full license in the [LICENSE](LICENSE) file.
