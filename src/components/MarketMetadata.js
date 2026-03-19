import React from 'react';

/**
 * MarketMetadata Component
 *
 * Displays current market parameters:
 * - Futures month (期貨月份)
 * - Closing index (收盤指數)
 */
const MarketMetadata = ({ data }) => {
  // Format futures month for display (e.g., 202603 -> 2026年03月)
  const formatFuturesMonth = (month) => {
    if (!month || month.length !== 6) return '--';
    const year = month.substring(0, 4);
    const m = month.substring(4, 6);
    return `${year}年${m}月`;
  };

  // Format closing index with thousands separator
  const formatIndex = (index) => {
    if (index === null || index === undefined) return '--';
    return index.toLocaleString('zh-TW', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  // Format timestamp
  const formatTimestamp = (timestamp) => {
    if (!timestamp) return '--:--:--';
    return new Date(timestamp).toLocaleTimeString('zh-TW');
  };

  return (
    <div className="market-metadata-card">
      <div className="metadata-item">
        <label>期貨月份</label>
        <span className="metadata-value futures-month">
          {formatFuturesMonth(data?.futures_month)}
        </span>
      </div>
      <div className="metadata-item">
        <label>收盤指數</label>
        <span className="metadata-value closing-index">
          {formatIndex(data?.closing_index)}
        </span>
      </div>
      <div className="metadata-item">
        <label>訂閱合約數</label>
        <span className="metadata-value">
          {data?.subscribed_count ?? '--'}
        </span>
      </div>
      <div className="metadata-item">
        <label>更新時間</label>
        <span className="metadata-value timestamp">
          {formatTimestamp(data?.timestamp)}
        </span>
      </div>
    </div>
  );
};

export default MarketMetadata;
