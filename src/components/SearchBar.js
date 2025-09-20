import React from 'react';

const SearchBar = ({ selectedSymbol, onSymbolChange, stockSymbols }) => {
  const handleSymbolChange = (event) => {
    onSymbolChange(event.target.value);
  };

  return (
    <div className="search-bar">
      <label htmlFor="symbol-select">Select Stock Symbol:</label>
      <select 
        id="symbol-select"
        value={selectedSymbol} 
        onChange={handleSymbolChange}
        className="symbol-dropdown"
      >
        {stockSymbols.map(symbol => (
          <option key={symbol} value={symbol}>
            {symbol}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SearchBar;
