import { useState, useEffect } from 'react';
import socketService from '../services/socketService';

export const useMarketData = () => {
  const [tickData, setTickData] = useState({});
  const [bidaskData, setBidaskData] = useState({});
  const [snapshotData, setSnapshotData] = useState({});
  const [heartbeat, setHeartbeat] = useState(null);
  const [optionMetadata, setOptionMetadata] = useState(null);
  const [serviceReady, setServiceReady] = useState(false);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    // Connect to socket
    socketService.connect();

    // Connection status handlers
    const handleConnect = () => {
      console.log('Connected to market data service');
      setConnected(true);
    };

    const handleDisconnect = () => {
      console.log('Disconnected from market data service');
      setConnected(false);
      setServiceReady(false);
    };

    // Market data handlers
    const handleTick = (data) => {
      setTickData(prev => ({
        ...prev,
        [data.code]: data
      }));
    };

    const handleBidask = (data) => {
      setBidaskData(prev => ({
        ...prev,
        [data.code]: data
      }));
    };

    const handleSnapshot = (data) => {
      console.log('Snapshot received:', data.code, data);
      setSnapshotData(prev => ({
        ...prev,
        [data.code]: data
      }));
    };

    const handleHeartbeat = (data) => {
      setHeartbeat(data);
      // Also set serviceReady from heartbeat if shioaji is connected
      if (data?.shioaji_connected && data?.status === 'running') {
        setServiceReady(true);
      }
    };

    const handleReady = (data) => {
      console.log('Service ready:', data);
      setServiceReady(true);
    };

    const handleOptionMetadata = (data) => {
      console.log('Option metadata received:', data);
      console.log('Strikes:', data?.strikes);
      setOptionMetadata(data);
    };

    const handleError = (data) => {
      console.error('Service error:', data);
    };

    // Register event listeners
    socketService.on('connect', handleConnect);
    socketService.on('disconnect', handleDisconnect);
    socketService.on('market_tick', handleTick);
    socketService.on('market_bidask', handleBidask);
    socketService.on('market_snapshot', handleSnapshot);
    socketService.on('heartbeat', handleHeartbeat);
    socketService.on('shioaji_ready', handleReady);
    socketService.on('option_metadata', handleOptionMetadata);
    socketService.on('python_error', handleError);

    // Cleanup
    return () => {
      socketService.off('connect', handleConnect);
      socketService.off('disconnect', handleDisconnect);
      socketService.off('market_tick', handleTick);
      socketService.off('market_bidask', handleBidask);
      socketService.off('market_snapshot', handleSnapshot);
      socketService.off('heartbeat', handleHeartbeat);
      socketService.off('shioaji_ready', handleReady);
      socketService.off('option_metadata', handleOptionMetadata);
      socketService.off('python_error', handleError);
      socketService.disconnect();
    };
  }, []);

  return {
    tickData,
    bidaskData,
    snapshotData,
    heartbeat,
    optionMetadata,
    serviceReady,
    connected
  };
};
