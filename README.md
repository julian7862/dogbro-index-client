# DogBro Market Data - React Frontend

A real-time market data visualization frontend for Taiwan options market, built with React and Socket.IO.

## Features

- Real-time market tick data display
- Live order book (Bid/Ask) visualization
- Market snapshots every 5 seconds
- System health monitoring via heartbeat
- Auto-reconnection on connection loss
- Responsive grid layout
- **Mock data server** for testing and demos (data range: 0 - 99999)

## Quick Start - Demo Mode

Launch the full demo with mock data in separate iTerm windows:

```bash
npm run demo
```

This will automatically:
1. Open a new iTerm window running the mock data server (port 3001)
2. Open another iTerm window running the React app (port 3000)
3. Generate random market data ranging from 0 to 99999
4. Open your browser to http://localhost:3000

**Requirements**: macOS with iTerm2 installed

### Manual Demo Launch

If you prefer to run manually in separate terminals:

**Terminal 1 - Mock Server:**
```bash
npm run mock-server
```

**Terminal 2 - React App:**
```bash
npm start
```

See [MOCK_SERVER.md](MOCK_SERVER.md) for detailed mock server documentation.

## Project Structure

```
dogbro-index-client/
├── public/
│   └── index.html
├── src/
│   ├── services/
│   │   └── socketService.js    # Socket.IO connection management
│   ├── hooks/
│   │   └── useMarketData.js    # React hook for market data
│   ├── App.js                  # Main application component
│   ├── App.css                 # Application styles
│   ├── index.js                # Entry point
│   └── index.css               # Global styles
├── .env                        # Environment variables
├── package.json
└── README.md
```

## Installation

Dependencies are already installed. If you need to reinstall:

```bash
npm install
```

## Environment Configuration

The `.env` file contains the Socket.IO gateway URL:

```
REACT_APP_GATEWAY_URL=http://localhost:3001
```

Update this URL if your backend gateway is running on a different port or host.

## Running the Application

### Prerequisites

Make sure the backend market data service is running on port 3001 before starting the frontend.

### Start the Development Server

```bash
npm start
```

The app will automatically open at `http://localhost:3000`.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Runs the test suite
- `npm run eject` - Ejects from Create React App (one-way operation)

## Socket.IO Events

The frontend listens to the following events from the backend:

### `market_tick`
Real-time tick data with OHLC prices and volume information.

### `market_bidask`
Order book data showing bid/ask prices and volumes.

### `market_snapshot`
Periodic snapshot of market data (every 5 seconds).

### `heartbeat`
Service health status sent every 10 seconds.

### `shioaji_ready`
Emitted when the market data service is ready.

### `python_error`
Error messages from the backend service.

## Components

### StatusIndicator
Displays connection status for Socket.IO and backend service readiness.

### HeartbeatDisplay
Shows system status including current price, subscribed contracts, and connection states.

### TickCard
Displays real-time tick data with OHLC prices and volume in a card format.

### OrderBookCard
Shows the order book with bid/ask prices and volumes.

### SnapshotCard
Displays market snapshot data including daily high/low and total volume.

## Styling

The app uses a dark theme with cyan accents:
- Background: `#1a1a2e`
- Cards: `#16213e`
- Accent color: `#00d9ff`
- Green (up): `#00ff88`
- Red (down): `#ff4444`

## Architecture

```
React App (Port 3000)
     |
     | Socket.IO
     ↓
Node.js Gateway (Port 3001)
     |
     | Socket.IO
     ↓
Python Market Data Service
     |
     | Shioaji API
     ↓
Taiwan Stock Exchange
```

## Browser Support

Supports all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Private project for DogBro market data visualization.
