import React from 'react';
import { useMarketData } from './hooks/useMarketData';
import MarketMetadata from './components/MarketMetadata';
import OptionChain from './components/OptionChain';
import './App.css';

function App() {
  const {
    tickData,
    bidaskData,
    snapshotData,
    heartbeat,
    optionMetadata,
    serviceReady,
    connected
  } = useMarketData();

  return (
    <div className="App">
      <header className="App-header">
        <h1>DogBro Market Data</h1>
        <div className="status">
          <StatusIndicator
            connected={connected}
            serviceReady={serviceReady}
          />
        </div>
      </header>

      <main>
        {/* Heartbeat Monitor */}
        <section className="heartbeat-section">
          <h2>System Status</h2>
          <HeartbeatDisplay data={heartbeat} />
        </section>

        {/* Market Parameters (NEW) */}
        <section className="metadata-section">
          <h2>Market Parameters</h2>
          <MarketMetadata data={optionMetadata} />
        </section>

        {/* TXO Option Chain (NEW) */}
        <section className="option-chain-section">
          <h2>TXO Call Options (16 Strikes)</h2>
          <OptionChain
            tickData={tickData}
            bidaskData={bidaskData}
            snapshotData={snapshotData}
            metadata={optionMetadata}
          />
        </section>

        {/* Real-time Tick Data */}
        <section className="tick-section">
          <h2>Live Tick Data</h2>
          <div className="data-grid">
            {Object.values(tickData).length > 0 ? (
              Object.values(tickData).map(tick => (
                <TickCard key={tick.code} data={tick} />
              ))
            ) : (
              // Show placeholder cards when no data
              [...Array(3)].map((_, i) => (
                <TickCard key={`placeholder-${i}`} data={null} />
              ))
            )}
          </div>
        </section>

        {/* Order Book (Bid/Ask) */}
        <section className="orderbook-section">
          <h2>Order Book</h2>
          <div className="data-grid">
            {Object.values(bidaskData).length > 0 ? (
              Object.values(bidaskData).map(bidask => (
                <OrderBookCard key={bidask.code} data={bidask} />
              ))
            ) : (
              // Show placeholder cards when no data
              [...Array(3)].map((_, i) => (
                <OrderBookCard key={`placeholder-${i}`} data={null} />
              ))
            )}
          </div>
        </section>

        {/* Snapshots */}
        <section className="snapshot-section">
          <h2>Market Snapshots</h2>
          <div className="data-grid">
            {Object.values(snapshotData).length > 0 ? (
              Object.values(snapshotData).map(snapshot => (
                <SnapshotCard key={snapshot.code} data={snapshot} />
              ))
            ) : (
              // Show placeholder cards when no data
              [...Array(3)].map((_, i) => (
                <SnapshotCard key={`placeholder-${i}`} data={null} />
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

// Status Indicator Component
const StatusIndicator = ({ connected, serviceReady }) => (
  <div className="status-indicator">
    <div className={`indicator ${connected ? 'online' : 'offline'}`}>
      Socket: {connected ? 'Connected' : 'Disconnected'}
    </div>
    <div className={`indicator ${serviceReady ? 'online' : 'offline'}`}>
      Service: {serviceReady ? 'Ready' : 'Not Ready'}
    </div>
  </div>
);

// Heartbeat Display Component
const HeartbeatDisplay = ({ data }) => (
  <div className="heartbeat-card">
    <div className="stat">
      <label>Status:</label>
      <span>{data?.status || '--'}</span>
    </div>
    <div className="stat">
      <label>Current Price:</label>
      <span>{data?.current_price?.toFixed(2) || '--'}</span>
    </div>
    <div className="stat">
      <label>Subscribed Contracts:</label>
      <span>{data?.subscribed_contracts ?? '--'}</span>
    </div>
    <div className="stat">
      <label>Shioaji:</label>
      <span className={data?.shioaji_connected ? 'online' : 'offline'}>
        {data?.shioaji_connected ? '✓' : '✗'}
      </span>
    </div>
    <div className="stat">
      <label>Gateway:</label>
      <span className={data?.gateway_connected ? 'online' : 'offline'}>
        {data?.gateway_connected ? '✓' : '✗'}
      </span>
    </div>
  </div>
);

// Tick Card Component
const TickCard = ({ data }) => {
  const priceColor = (data?.close ?? 0) >= (data?.open ?? 0) ? 'green' : 'red';

  return (
    <div className="tick-card">
      <div className="card-header">
        <h3>{data?.code || '--'}</h3>
        <span className="exchange">{data?.exchange || '--'}</span>
      </div>
      <div className="price-info">
        <div className={`current-price ${priceColor}`}>
          {data?.price?.toFixed(2) || '99999'}
        </div>
        <div className="ohlc">
          <span>O: {data?.open?.toFixed(2) || '--'}</span>
          <span>H: {data?.high?.toFixed(2) || '--'}</span>
          <span>L: {data?.low?.toFixed(2) || '--'}</span>
          <span>C: {data?.close?.toFixed(2) || '--'}</span>
        </div>
      </div>
      <div className="volume-info">
        <div>Vol: {data?.volume ?? '--'}</div>
        <div>Total: {data?.total_volume ?? '--'}</div>
      </div>
      <div className="timestamp">
        {data?.timestamp ? new Date(data.timestamp).toLocaleTimeString() : '--:--:--'}
      </div>
    </div>
  );
};

// Order Book Card Component
const OrderBookCard = ({ data }) => (
  <div className="orderbook-card">
    <div className="card-header">
      <h3>{data?.code || '--'}</h3>
    </div>
    <div className="orderbook">
      <div className="asks">
        <h4>Ask (賣)</h4>
        {Array.isArray(data?.ask_price) ? (
          data.ask_price.map((price, idx) => (
            <div key={idx} className="order-level ask">
              <span className="price">{price?.toFixed(2) || '--'}</span>
              <span className="volume">{data?.ask_volume?.[idx] ?? '--'}</span>
            </div>
          ))
        ) : (
          <div className="order-level ask">
            <span className="price">{data?.ask_price?.toFixed(2) || '--'}</span>
            <span className="volume">{data?.ask_volume ?? '--'}</span>
          </div>
        )}
      </div>
      <div className="bids">
        <h4>Bid (買)</h4>
        {Array.isArray(data?.bid_price) ? (
          data.bid_price.map((price, idx) => (
            <div key={idx} className="order-level bid">
              <span className="price">{price?.toFixed(2) || '--'}</span>
              <span className="volume">{data?.bid_volume?.[idx] ?? '--'}</span>
            </div>
          ))
        ) : (
          <div className="order-level bid">
            <span className="price">{data?.bid_price?.toFixed(2) || '--'}</span>
            <span className="volume">{data?.bid_volume ?? '--'}</span>
          </div>
        )}
      </div>
    </div>
    <div className="timestamp">
      {data?.timestamp ? new Date(data.timestamp).toLocaleTimeString() : '--:--:--'}
    </div>
  </div>
);

// Snapshot Card Component
const SnapshotCard = ({ data }) => (
  <div className="snapshot-card">
    <div className="card-header">
      <h3>{data?.code || '--'}</h3>
      <p className="contract-name">{data?.name || '--'}</p>
    </div>
    <div className="price-summary">
      <div>Open: {data?.open?.toFixed(2) || '--'}</div>
      <div>High: {data?.high?.toFixed(2) || '--'}</div>
      <div>Low: {data?.low?.toFixed(2) || '--'}</div>
      <div>Close: {data?.close?.toFixed(2) || '--'}</div>
    </div>
    <div className="volume-summary">
      <div>Volume: {data?.volume ?? '--'}</div>
      <div>Amount: {data?.amount?.toLocaleString() || '--'}</div>
      <div>Total Vol: {data?.total_volume ?? '--'}</div>
    </div>
  </div>
);

export default App;
