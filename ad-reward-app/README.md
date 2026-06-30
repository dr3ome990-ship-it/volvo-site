# AdReward App

A reward-based web application where users earn points by watching advertisements.

## Tech Stack

- **Frontend:** React 19 + Vite
- **Backend:** Node.js + Express
- **Database:** MongoDB + Mongoose
- **Authentication:** OAuth 2.0 (Google & Discord) via Passport.js

## Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- Google OAuth credentials
- Discord OAuth credentials

## Getting Started

### 1. Clone and install dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure environment variables

Copy the template below into `backend/.env`:

```env
# === OAuth Credentials ===
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
DISCORD_CLIENT_ID=your_discord_client_id_here
DISCORD_CLIENT_SECRET=your_discord_client_secret_here

# === App Configuration ===
JWT_SECRET=your_jwt_secret_here
MONGODB_URI=mongodb://localhost:27017/ad-reward-app
PORT=5000
FRONTEND_URL=http://localhost:5173
```

### 3. Setting up OAuth Credentials

#### Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Create a new project or select an existing one
3. Navigate to **APIs & Services → Credentials**
4. Click **Create Credentials → OAuth 2.0 Client ID**
5. Set **Application type** to **Web application**
6. Add **Authorized redirect URIs**:
   - `http://localhost:5000/api/auth/google/callback`
7. Copy the **Client ID** and **Client Secret** into your `.env` file

#### Discord OAuth

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click **New Application** and give it a name
3. Navigate to **OAuth2 → General**
4. Copy the **Client ID** and **Client Secret**
5. Add **Redirect**:
   - `http://localhost:5000/api/auth/discord/callback`
6. Paste the credentials into your `.env` file

#### JWT Secret

Generate a random secret key:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Paste the output as your `JWT_SECRET` value.

### 4. Start the application

Make sure MongoDB is running, then:

```bash
# Start backend (from backend directory)
npm run dev

# Start frontend (from frontend directory, in a separate terminal)
npm run dev
```

The app will be available at:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000

## Project Structure

```
ad-reward-app/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── passport.js      # OAuth strategies
│   │   ├── models/
│   │   │   └── User.js          # User schema (Mongoose)
│   │   ├── routes/
│   │   │   └── auth.js          # Authentication routes
│   │   └── index.js             # Express app entry point
│   ├── .env                     # Environment variables
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── context/
│   │   │   └── AuthContext.jsx   # Auth state management
│   │   ├── pages/
│   │   │   ├── Landing.jsx      # Landing page
│   │   │   ├── Login.jsx        # Login page
│   │   │   ├── AuthCallback.jsx # OAuth callback handler
│   │   │   └── Dashboard.jsx    # User dashboard
│   │   ├── App.jsx              # Router setup
│   │   ├── index.css            # Global styles
│   │   └── main.jsx             # Entry point
│   └── package.json
│
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/auth/google` | Initiate Google OAuth |
| GET | `/api/auth/google/callback` | Google OAuth callback |
| GET | `/api/auth/discord` | Initiate Discord OAuth |
| GET | `/api/auth/discord/callback` | Discord OAuth callback |
| GET | `/api/auth/me` | Get current user (requires Bearer token) |
| GET | `/api/auth/logout` | Logout message |
| GET | `/api/health` | Health check |

## License

MIT