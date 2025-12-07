# Zona-API

A RESTful API powered by Google's Gemini AI for text generation. This Express.js-based API provides an easy-to-use interface for integrating Google's Gemini 2.5 Flash model into your applications.

## 🚀 Features

- **Text Generation**: Generate AI-powered text responses using Google's Gemini 2.5 Flash model
- **RESTful API**: Simple POST endpoint for easy integration
- **CORS Enabled**: Cross-Origin Resource Sharing enabled for frontend integration
- **Error Handling**: Comprehensive error handling and response formatting
- **Environment Variables**: Secure API key management using dotenv

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **Google Gemini API Key** - Get one from [Google AI Studio](https://makersuite.google.com/app/apikey)

## 🔧 Installation

1. **Clone the repository** (or download the project):
   ```bash
   cd Zona-API
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   
   Create a `.env` file in the root directory:
   ```bash
   echo. > .env
   ```
   
   Add your Gemini API key to the `.env` file:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

## 🎯 Usage

### Starting the Server

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

The server will start on `http://localhost:3000`

### API Endpoints

#### POST `/text`

Generate text using Google Gemini AI.

**Request:**
```http
POST http://localhost:3000/text
Content-Type: application/json

{
  "text": "Explain how AI works in a few words"
}
```

**Response:**
```json
{
  "title": "Zona API (Powered by @Google/GenAI)",
  "author": "Pasindu OG: https://github.com/PasinduOG",
  "version": "1.0.0",
  "message": "AI works by using algorithms and data to learn patterns and make predictions or decisions..."
}
```

**Error Response:**
```json
{
  "error": "Error message here"
}
```

### Example Usage

#### Using cURL:
```bash
curl -X POST http://localhost:3000/text ^
  -H "Content-Type: application/json" ^
  -d "{\"text\": \"What is Node.js?\"}"
```

#### Using JavaScript (Fetch):
```javascript
fetch('http://localhost:3000/text', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    text: 'What is Node.js?'
  })
})
  .then(response => response.json())
  .then(data => console.log(data.message))
  .catch(error => console.error('Error:', error));
```

#### Using Python (requests):
```python
import requests

url = 'http://localhost:3000/text'
payload = {'text': 'What is Node.js?'}

response = requests.post(url, json=payload)
print(response.json()['message'])
```

## 📁 Project Structure

```
Zona-API/
│
├── app.js                 # Main Express application
├── package.json           # Project dependencies and scripts
├── .env                   # Environment variables (not in git)
├── .gitignore            # Git ignore file
├── README.md             # This file
│
└── model/
    └── gemini.js         # Gemini AI integration module
```

## 🛠️ Technologies Used

- **[Express.js](https://expressjs.com/)** - Web framework for Node.js
- **[Google GenAI SDK](https://www.npmjs.com/package/@google/genai)** - Official Google Gemini AI SDK
- **[CORS](https://www.npmjs.com/package/cors)** - Enable Cross-Origin Resource Sharing
- **[dotenv](https://www.npmjs.com/package/dotenv)** - Environment variable management
- **[Nodemon](https://nodemon.io/)** - Development auto-reload utility

## 📝 API Key Setup

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key
5. Add it to your `.env` file:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   ```

## ⚙️ Configuration

### Change Port

To change the default port (3000), edit `app.js`:

```javascript
const PORT = 3000; // Change to your desired port
```

### Change AI Model

To use a different Gemini model, edit `model/gemini.js`:

```javascript
model: "gemini-2.5-flash" // Change to another model like "gemini-pro"
```

Available models:
- `gemini-2.5-flash` - Fast responses, good for most tasks
- `gemini-pro` - More powerful, better for complex tasks
- `gemini-1.5-pro` - Latest stable version

## 🔒 Security Notes

- **Never commit your `.env` file** to version control
- **Keep your API key secure** and don't share it publicly
- Consider implementing rate limiting for production use
- Add authentication/authorization for public deployments

## 🐛 Troubleshooting

### Error: "No response received"
- Check if your API key is correctly set in the `.env` file
- Verify your API key has not expired
- Ensure you have internet connectivity

### Error: "Cannot find module"
- Run `npm install` to install all dependencies
- Check that `"type": "module"` is in package.json

### Port Already in Use
- Change the PORT in `app.js` to another value (e.g., 3001)
- Or stop the process using port 3000

### API Key Issues
- Regenerate your API key from Google AI Studio
- Check for extra spaces in your `.env` file
- Ensure the `.env` file is in the root directory

## 📄 License

ISC

## 👤 Author

**Pasindu OG**
- GitHub: [@PasinduOG](https://github.com/PasinduOG)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## ⭐ Show Your Support

Give a ⭐️ if this project helped you!

## 📞 Support

For support, create an issue in the repository or contact the author.

---

**Note**: This API uses Google's Gemini AI. Make sure to comply with [Google's Terms of Service](https://policies.google.com/terms) and [Generative AI Prohibited Use Policy](https://policies.google.com/terms/generative-ai/use-policy).

