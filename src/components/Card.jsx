import React from 'react';

/**
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.className] - Additional CSS classes
 */
function Card({ children, className = '' }) {
  return (
    <div className={`bg-white rounded-lg shadow-custom-card p-6 text-center transition-all duration-300 ease-in-out hover:shadow-custom-hover hover:-translate-y-2 ${className}`}>
      {children}
    </div>
  );
}

export default Card;