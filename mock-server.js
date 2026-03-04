const { Server } = require('socket.io');

const io = new Server(3001, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

console.log('Mock Socket.IO server running on port 3001');

// Mock contract codes
const contracts = [
  'TXO24030018500C',
  'TXO24030018600C',
  'TXO24030018700C',
  'TXO24030018500P',
  'TXO24030018600P',
  'TXO24030018700P'
];

// Generate random price between min and max
function randomPrice(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Generate random volume
function randomVolume(min = 0, max = 1000) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  // Send shioaji_ready event on connection
  socket.emit('shioaji_ready', {
    status: 'ready',
    simulation: true,
    version: '1.1.4',
    service_type: 'market_data'
  });

  // Send heartbeat every 3 seconds
  const heartbeatInterval = setInterval(() => {
    socket.emit('heartbeat', {
      status: 'running',
      shioaji_connected: true,
      gateway_connected: true,
      current_price: randomPrice(18000, 19000),
      subscribed_contracts: contracts.length,
      timestamp: new Date().toISOString()
    });
  }, 3000);

  // Send market tick data every 1 second
  const tickInterval = setInterval(() => {
    contracts.forEach(code => {
      const open = randomPrice(0, 99999);
      const high = open + randomPrice(0, 500);
      const low = open - randomPrice(0, 500);
      const close = randomPrice(low, high);

      socket.emit('market_tick', {
        exchange: 'TAIFEX',
        code: code,
        datetime: new Date().toLocaleString('zh-TW'),
        open: open,
        high: high,
        low: low,
        close: close,
        price: close,
        volume: randomVolume(1, 100),
        total_volume: randomVolume(1000, 50000),
        timestamp: new Date().toISOString()
      });
    });
  }, 1000);

  // Send bid/ask data every 2 seconds
  const bidaskInterval = setInterval(() => {
    contracts.forEach(code => {
      const midPrice = randomPrice(100, 500);

      socket.emit('market_bidask', {
        exchange: 'TAIFEX',
        code: code,
        datetime: new Date().toLocaleString('zh-TW'),
        bid_price: [midPrice - 1, midPrice - 2, midPrice - 3],
        bid_volume: [randomVolume(10, 50), randomVolume(10, 50), randomVolume(10, 50)],
        ask_price: [midPrice + 1, midPrice + 2, midPrice + 3],
        ask_volume: [randomVolume(10, 50), randomVolume(10, 50), randomVolume(10, 50)],
        timestamp: new Date().toISOString()
      });
    });
  }, 2000);

  // Send snapshot data every 5 seconds
  const snapshotInterval = setInterval(() => {
    contracts.forEach((code, index) => {
      const contractType = code.includes('C') ? 'CALL' : 'PUT';
      const strike = code.match(/\d{5}/)[0];

      socket.emit('market_snapshot', {
        code: code,
        name: `台指選擇權 202403 ${contractType} ${strike}`,
        open: randomPrice(0, 99999),
        high: randomPrice(50000, 99999),
        low: randomPrice(0, 50000),
        close: randomPrice(10000, 80000),
        volume: randomVolume(100, 1000),
        amount: randomPrice(1000000, 99999999),
        total_volume: randomVolume(5000, 100000),
        timestamp: new Date().toISOString()
      });
    });
  }, 5000);

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
    clearInterval(heartbeatInterval);
    clearInterval(tickInterval);
    clearInterval(bidaskInterval);
    clearInterval(snapshotInterval);
  });
});

console.log('Emitting mock market data...');
console.log('Mock data range: 0 - 99999');
console.log('Press Ctrl+C to stop');
