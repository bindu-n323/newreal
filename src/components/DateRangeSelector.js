import React from 'react';

const DateRangeSelector = ({ selectedDays, onDaysChange }) => {
  const dateRangeOptions = [
    { value: 7, label: 'Last 7 days' },
    { value: 15, label: 'Last 15 days' },
    { value: 30, label: 'Last 30 days' },
    { value: 60, label: 'Last 60 days' },
    { value: 90, label: 'Last 90 days' }
  ];

  const handleDaysChange = (event) => {
    onDaysChange(parseInt(event.target.value));
  };

  return (
    <div className="date-range-selector">
      <label htmlFor="days-select">Time Period:</label>
      <select 
        id="days-select"
        value={selectedDays} 
        onChange={handleDaysChange}
        className="days-dropdown"
      >
        {dateRangeOptions.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default DateRangeSelector;
