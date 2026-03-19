import React from 'react';

/**
 * OptionChain Component
 *
 * Displays a table of 16 CALL options with real-time prices
 * Uses snapshot data as default, updates with live tick/bidask data
 */
const OptionChain = ({ tickData, bidaskData, snapshotData, metadata }) => {
  // Debug logging
  console.log('OptionChain render - metadata:', metadata);
  console.log('OptionChain render - snapshotData keys:', Object.keys(snapshotData || {}));

  // Get strikes from metadata
  const strikes = metadata?.strikes || [];
  const futuresMonth = metadata?.futures_month || '';
  const closingIndex = metadata?.closing_index || 0;

  // Calculate ATM strike (closest to closing index)
  const atmStrike = closingIndex
    ? Math.round(closingIndex / 100) * 100
    : null;

  // Month code mapping for CALL options (A=Jan, B=Feb, ... L=Dec)
  const CALL_MONTH_CODES = 'ABCDEFGHIJKL';

  // Build contract code from strike
  // Format: TXO{Strike}{MonthCode}{YearSuffix}
  // Example: TXO33000D6 (Strike 33000, April (D), 2026 (6))
  const buildContractCode = (strike) => {
    if (!futuresMonth) return `TXO${strike}C`;

    const year = parseInt(futuresMonth.substring(0, 4), 10);
    const month = parseInt(futuresMonth.substring(4, 6), 10);
    const monthCode = CALL_MONTH_CODES[month - 1]; // 1-indexed to 0-indexed
    const yearSuffix = year % 10; // Last digit of year

    return `TXO${strike}${monthCode}${yearSuffix}`;
  };

  // Format price
  const formatPrice = (price) => {
    if (price === null || price === undefined) return '--';
    return price.toFixed(1);
  };

  // Format volume
  const formatVolume = (vol) => {
    if (vol === null || vol === undefined) return '--';
    return vol.toLocaleString();
  };

  // Get option data for a strike
  // Priority: live tick data > snapshot data (as default)
  const getOptionData = (strike) => {
    const code = buildContractCode(strike);
    const tick = tickData[code] || {};
    const bidask = bidaskData[code] || {};
    const snapshot = snapshotData?.[code] || {};

    // Use tick data if available, otherwise fall back to snapshot
    const lastPrice = tick.close ?? tick.price ?? snapshot.close;
    const volume = tick.total_volume ?? tick.volume ?? snapshot.total_volume;

    return {
      code,
      strike,
      lastPrice,
      bid: Array.isArray(bidask.bid_price) ? bidask.bid_price[0] : bidask.bid_price,
      ask: Array.isArray(bidask.ask_price) ? bidask.ask_price[0] : bidask.ask_price,
      volume,
      isAtm: strike === atmStrike
    };
  };

  return (
    <div className="option-chain">
      <table className="option-table">
        <thead>
          <tr>
            <th>履約價</th>
            <th>最新價</th>
            <th>買價</th>
            <th>賣價</th>
            <th>成交量</th>
          </tr>
        </thead>
        <tbody>
          {strikes.length > 0 ? (
            strikes.map(strike => {
              const opt = getOptionData(strike);
              return (
                <tr
                  key={strike}
                  className={opt.isAtm ? 'atm-row' : ''}
                >
                  <td className="strike-cell">
                    {strike}
                    {opt.isAtm && <span className="atm-badge">ATM</span>}
                  </td>
                  <td className="price-cell">{formatPrice(opt.lastPrice)}</td>
                  <td className="bid-cell">{formatPrice(opt.bid)}</td>
                  <td className="ask-cell">{formatPrice(opt.ask)}</td>
                  <td className="volume-cell">{formatVolume(opt.volume)}</td>
                </tr>
              );
            })
          ) : (
            // Placeholder rows when no data
            [...Array(16)].map((_, idx) => (
              <tr key={`placeholder-${idx}`} className="placeholder-row">
                <td>--</td>
                <td>--</td>
                <td>--</td>
                <td>--</td>
                <td>--</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default OptionChain;
