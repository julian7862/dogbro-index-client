# Demo Guide

## What Was Fixed

### 1. Fallback Values for Missing Data
Updated all components to show placeholder values when data is not available:

- **Current Price**: Shows `99999` when no data
- **Other Prices**: Shows `--` when no data
- **Volumes**: Shows `--` when no data
- **Timestamps**: Shows `--:--:--` when no data
- **Status**: Shows `--` when no data

### 2. Placeholder Cards
When disconnected from server, the UI now shows 3 placeholder cards in each section with fallback values, so you can see what the interface looks like even without a connection.

### 3. Fixed iTerm Launch Script
Updated `launch-demo.sh` to properly change directories before running commands.

## How to Demo

### Quick Start
```bash
npm run demo
```

This opens two iTerm windows:
1. **Mock Data Server** (Port 3001)
2. **React Frontend** (Port 3000)

### What You'll See

#### When Connected to Mock Server:
- Live updating data (0 to 99999 range)
- Green/red color-coded prices
- Real-time order book updates
- System status showing "Connected"

#### When Disconnected (No Server):
- Red "Disconnected" status indicators
- Placeholder cards with fallback values
- Current price shows: `99999`
- Other fields show: `--`
- Timestamps show: `--:--:--`

## Testing Disconnected State

### Option 1: Start Frontend Only
```bash
# Terminal 1 - Start React app only (no mock server)
npm start
```

Visit http://localhost:3000 - You'll see all fallback values.

### Option 2: Stop Mock Server While Running
1. Run full demo: `npm run demo`
2. In the mock server iTerm window, press `Ctrl+C`
3. Watch the frontend switch to fallback values

## Current Demo Status

✅ **Mock Server**: Running on port 3001
✅ **React App**: Running on port 3000
✅ **Browser**: Should be open at http://localhost:3000

## Screenshots of States

### Connected State
- Status indicators: Green "Connected"
- Live prices updating every second
- Order book updating every 2 seconds
- Snapshots updating every 5 seconds

### Disconnected State
- Status indicators: Red "Disconnected"
- All price fields show: `99999` or `--`
- Placeholder cards visible
- No timestamp updates

## Stopping the Demo

Close the iTerm windows or press `Ctrl+C` in each terminal.

## Manual Launch

If you prefer manual control:

**Terminal 1 - Mock Server:**
```bash
cd /Users/julian/dogbro-index-client
npm run mock-server
```

**Terminal 2 - React App:**
```bash
cd /Users/julian/dogbro-index-client
npm start
```

## Troubleshooting

**Error: "Cannot find package.json"**
- Make sure you're in the project directory: `cd /Users/julian/dogbro-index-client`

**Port already in use:**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on port 3001
lsof -ti:3001 | xargs kill -9
```

**iTerm windows not opening:**
- Make sure iTerm2 is installed
- Grant terminal automation permissions in System Preferences
