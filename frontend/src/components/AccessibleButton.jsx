import React from 'react';

function AccessibleButton({ onClick, label, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      style={{
        minWidth: 44,
        minHeight: 44,
        fontSize: 16,
        padding: '12px 20px',
        borderRadius: 6,
        backgroundColor: disabled ? '#ccc' : '#2563eb',
        color: 'white',
        border: 'none',
        cursor: disabled ? 'not-allowed' : 'pointer',
      }}
    >
      {label}
    </button>
  );
}

export default AccessibleButton;
