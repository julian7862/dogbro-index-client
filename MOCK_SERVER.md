# Mock Data Server

A Socket.IO server that emits mock market data for testing and demonstration purposes.

## Overview

The mock server simulates a real-time Taiwan options market data feed, emitting random data values ranging from **0 to 99999** across various event types.

## Running the Mock Server

### Option 1: Using npm script
```bash
npm run mock-server
```

### Option 2: Direct execution
```bash
node mock-server.js
```

### Option 3: Launch full demo (iTerm required)
```bash
npm run demo
# OR
./launch-demo.sh
```

This will open two iTerm windows:
1. Mock Data Server (port 3001)
2. React Frontend (port 3000)

## Mock Data Specifications

### Port
- **3001** (default Socket.IO gateway port)

### CORS Settings
- Allows connections from: `http://localhost:3000`

### Mock Contracts
The server simulates 6 Taiwan options contracts:
- `TXO24030018500C` - Call option, strike 18500
- `TXO24030018600C` - Call option, strike 18600
- `TXO24030018700C` - Call option, strike 18700
- `TXO24030018500P` - Put option, strike 18500
- `TXO24030018600P` - Put option, strike 18600
- `TXO24030018700P` - Put option, strike 18700

### Data Ranges

| Field | Range |
|-------|-------|
| Prices (OHLC) | 0 - 99999 |
| Current Index Price | 18000 - 19000 |
| Volume | 1 - 100 (tick) / 1000 - 50000 (total) |
| Bid/Ask Mid Price | 100 - 500 |
| Amount | 1000000 - 99999999 |

## Events Emitted

### 1. `shioaji_ready`
**When**: On client connection
**Purpose**: Notify frontend that service is ready

```javascript
{
  status: 'ready',
  simulation: true,
  version: '1.1.4',
  service_type: 'market_data'
}
```

### 2. `heartbeat`
**Interval**: Every 3 seconds
**Purpose**: System health monitoring

```javascript
{
  status: 'running',
  shioaji_connected: true,
  gateway_connected: true,
  current_price: 18000-19000,      // Random
  subscribed_contracts: 6,
  timestamp: '2024-03-04T...'
}
```

### 3. `market_tick`
**Interval**: Every 1 second
**Purpose**: Real-time price updates
**Contracts**: All 6 contracts (emitted simultaneously)

```javascript
{
  exchange: 'TAIFEX',
  code: 'TXO24030018500C',
  datetime: '2024/3/4 下午3:30:15',
  open: 0-99999,                   // Random
  high: open + (0-500),            // Random increase
  low: open - (0-500),             // Random decrease
  close: low-high,                 // Random between low-high
  price: close,                    // Same as close
  volume: 1-100,                   // Random
  total_volume: 1000-50000,        // Random
  timestamp: '2024-03-04T...'
}
```

### 4. `market_bidask`
**Interval**: Every 2 seconds
**Purpose**: Order book updates
**Contracts**: All 6 contracts

```javascript
{
  exchange: 'TAIFEX',
  code: 'TXO24030018500C',
  datetime: '2024/3/4 下午3:30:15',
  bid_price: [mid-1, mid-2, mid-3],    // 3 levels
  bid_volume: [10-50, 10-50, 10-50],   // Random volumes
  ask_price: [mid+1, mid+2, mid+3],    // 3 levels
  ask_volume: [10-50, 10-50, 10-50],   // Random volumes
  timestamp: '2024-03-04T...'
}
```

### 5. `market_snapshot`
**Interval**: Every 5 seconds
**Purpose**: Market summary
**Contracts**: All 6 contracts

```javascript
{
  code: 'TXO24030018500C',
  name: '台指選擇權 202403 CALL 18500',
  open: 0-99999,                   // Random
  high: 50000-99999,               // Random (high range)
  low: 0-50000,                    // Random (low range)
  close: 10000-80000,              // Random (mid range)
  volume: 100-1000,                // Random
  amount: 1000000-99999999,        // Random
  total_volume: 5000-100000,       // Random
  timestamp: '2024-03-04T...'
}
```

## Features

- **Auto-cleanup**: Intervals are cleared when client disconnects
- **Real-time simulation**: Data updates at different intervals to simulate real market behavior
- **Console logging**: Connection/disconnection events are logged
- **Multiple contracts**: Simulates 6 different options contracts simultaneously

## Testing

1. Start the mock server
2. Open the React frontend at http://localhost:3000
3. Watch the console for connection messages
4. Observe real-time data updates in the frontend UI

## Stopping the Server

- Press `Ctrl+C` in the terminal
- Or close the iTerm window if launched via demo script

## Notes

- This is for **demonstration and testing only**
- Data is completely random and does not reflect real market conditions
- The simulation flag is set to `true` in the `shioaji_ready` event
- All prices are randomized within specified ranges for visual variety
