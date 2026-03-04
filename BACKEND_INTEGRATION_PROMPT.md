# Backend Integration Prompt for DogBro Market Data

Use this prompt to create the backend service that integrates with the DogBro Market Data frontend.

---

## Project Requirements

I need you to build a backend market data service that connects to the Taiwan Stock Exchange (TAIFEX) using the Shioaji API and streams real-time options market data to a React frontend via Socket.IO.

## Architecture Overview

```
React Frontend (Port 3000)
     ↓ Socket.IO
Node.js Gateway (Port 3001)
     ↓ Socket.IO
Python Market Data Service
     ↓ Shioaji API
Taiwan Stock Exchange (TAIFEX)
```

## Technical Stack

### Required Technologies:
- **Python 3.8+** - Core market data service
- **Shioaji API** - Taiwan stock exchange integration
- **Node.js** - Socket.IO gateway server
- **Socket.IO** - Real-time bidirectional communication

### Project Structure:
```
dogbro-market-data-backend/
├── python-service/
│   ├── src/
│   │   ├── main.py              # Main Python service
│   │   ├── shioaji_client.py    # Shioaji API wrapper
│   │   └── socket_emitter.py    # Socket.IO event emitter
│   ├── requirements.txt
│   └── .env
├── gateway/
│   ├── server.js                # Node.js Socket.IO gateway
│   ├── package.json
│   └── .env
└── README.md
```

## Frontend Integration Requirements

The frontend is already built and expects the following Socket.IO events on **port 3001**:

### 1. Event: `shioaji_ready`
**When to emit:** Once when Shioaji API connection is established
**Purpose:** Notify frontend that service is ready

```javascript
{
  status: "ready",
  simulation: boolean,        // true if using simulation mode
  version: "1.1.4",          // Shioaji version
  service_type: "market_data"
}
```

### 2. Event: `heartbeat`
**When to emit:** Every 10 seconds
**Purpose:** Service health monitoring

```javascript
{
  status: "running",
  shioaji_connected: boolean,
  gateway_connected: boolean,
  current_price: number,      // Current Taiwan index price
  subscribed_contracts: number,
  timestamp: "2026-03-04T09:00:00.123Z"
}
```

### 3. Event: `market_tick`
**When to emit:** Real-time on every price update
**Purpose:** Live OHLC price data

```javascript
{
  exchange: "TAIFEX",
  code: "TXO123456",         // Contract code
  datetime: "2026-03-04 09:00:00",
  open: number,
  high: number,
  low: number,
  close: number,
  price: number,             // Current price (same as close)
  volume: number,
  total_volume: number,
  timestamp: "2026-03-04T09:00:00.123Z"
}
```

### 4. Event: `market_bidask`
**When to emit:** Real-time on order book updates
**Purpose:** Bid/Ask price levels

```javascript
{
  exchange: "TAIFEX",
  code: "TXO123456",
  datetime: "2026-03-04 09:00:00",
  bid_price: [number, number, number],    // 3-5 levels
  bid_volume: [number, number, number],
  ask_price: [number, number, number],
  ask_volume: [number, number, number],
  timestamp: "2026-03-04T09:00:00.123Z"
}
```

### 5. Event: `market_snapshot`
**When to emit:** Every 5 seconds
**Purpose:** Market summary data

```javascript
{
  code: "TXO123456",
  name: "台指選擇權 202603 CALL 18500",
  open: number,
  high: number,
  low: number,
  close: number,
  volume: number,
  amount: number,
  total_volume: number,
  timestamp: "2026-03-04T09:00:00.123Z"
}
```

### 6. Event: `python_error`
**When to emit:** On any error or exception
**Purpose:** Error reporting

```javascript
{
  error: string,
  message: string,
  timestamp: "2026-03-04T09:00:00.123Z"
}
```

## Implementation Requirements

### Python Service (Market Data):

1. **Shioaji Integration:**
   - Authenticate with Shioaji API
   - Support both live and simulation modes
   - Subscribe to Taiwan options contracts (TXO)
   - Handle quote callbacks (tick, bidask)
   - Implement error handling and reconnection logic

2. **Contract Selection:**
   - Subscribe to ATM (at-the-money) options contracts
   - Calculate ATM strike prices based on current index
   - Subscribe to both CALL and PUT options
   - Support multiple expiry months

3. **Data Processing:**
   - Convert Shioaji quote data to frontend format
   - Calculate OHLC from tick data
   - Aggregate bid/ask levels
   - Generate periodic snapshots

4. **Socket.IO Communication:**
   - Connect to Node.js gateway via Socket.IO
   - Emit events in real-time as data arrives
   - Handle disconnections gracefully
   - Implement heartbeat mechanism

### Node.js Gateway:

1. **Socket.IO Server:**
   - Listen on port 3001
   - Handle CORS for frontend (port 3000)
   - Support multiple client connections
   - Forward events from Python service to frontend clients

2. **Connection Management:**
   - Track connected clients
   - Handle client connect/disconnect
   - Broadcast events to all connected clients
   - Implement reconnection logic

3. **Configuration:**
   - Environment variables for ports
   - Configurable CORS origins
   - Logging configuration

## Environment Configuration

### Python Service (.env):
```bash
SHIOAJI_API_KEY=your_api_key
SHIOAJI_SECRET_KEY=your_secret_key
SHIOAJI_SIMULATION=true
GATEWAY_URL=http://localhost:3001
```

### Node.js Gateway (.env):
```bash
PORT=3001
PYTHON_SERVICE_PORT=3002
CORS_ORIGIN=http://localhost:3000
```

## Key Features to Implement

1. **Auto-Reconnection:**
   - Reconnect to Shioaji on connection loss
   - Reconnect to gateway on connection loss
   - Resume subscriptions after reconnection

2. **Error Handling:**
   - Catch and emit all errors to frontend
   - Log errors to console/file
   - Graceful degradation on API failures

3. **Performance:**
   - Efficient data processing
   - Minimal latency (<100ms)
   - Handle high-frequency updates

4. **Monitoring:**
   - Service health checks
   - Connection status tracking
   - Performance metrics

## Testing Requirements

1. Create a simulation mode that works without real API credentials
2. Include sample data generators for testing
3. Provide unit tests for key functions
4. Document how to test with frontend

## Documentation Needed

1. **README.md:**
   - Setup instructions
   - API credentials configuration
   - Running the service
   - Architecture overview

2. **API_GUIDE.md:**
   - Shioaji API integration details
   - Contract selection logic
   - Data transformation details

3. **DEPLOYMENT.md:**
   - Production deployment guide
   - Environment setup
   - Security considerations

## Frontend Repository

The frontend is already complete and available at:
**https://github.com/julian7862/dogbro-index-client**

Clone it to test integration:
```bash
git clone https://github.com/julian7862/dogbro-index-client.git
cd dogbro-index-client
npm install
npm start
```

The frontend expects the Socket.IO gateway at: `http://localhost:3001`

## Success Criteria

The backend is complete when:
1. ✅ Python service connects to Shioaji API
2. ✅ Real-time tick data flows to frontend
3. ✅ Bid/Ask data updates in real-time
4. ✅ Snapshots emit every 5 seconds
5. ✅ Heartbeat shows all connections as active
6. ✅ Frontend displays live market data
7. ✅ Error handling works properly
8. ✅ Reconnection logic is robust
9. ✅ Documentation is complete

## Additional Context

- This is for Taiwan futures and options market (TAIFEX)
- Focus on TXO (Taiwan Stock Exchange Options)
- Real-time data is critical for trading decisions
- Use Shioaji library: https://sinotrade.github.io/
- The frontend supports unlimited contracts simultaneously

## Questions to Consider

1. Which Shioaji plan/tier do you have access to?
2. Do you have API credentials, or should I set up simulation mode?
3. Which contract expiry months should be tracked?
4. How many strike prices around ATM should be subscribed?
5. Should historical data be stored, or only real-time?

---

## Example Usage Prompt

When you're ready to build this, you can say:

> "Build a Python market data service with Node.js gateway that connects to Taiwan Stock Exchange via Shioaji API and streams real-time options data to a React frontend. Follow the specifications in BACKEND_INTEGRATION_PROMPT.md. The frontend is already built at https://github.com/julian7862/dogbro-index-client"

Or simply:

> "Build the backend for the DogBro market data project according to BACKEND_INTEGRATION_PROMPT.md"
