import React from 'react';

/**
 * @param {object} props
 * @param {string} props.variant - 'primary', 'secondary', 'outline'
 * @param {React.ReactNode} props.children
 * @param {string} [props.className] - Additional CSS classes
 * @param {function} [props.onClick]
 * @param {string} [props.type='button'] - 'button', 'submit', 'reset'
 */
function Button({ variant = 'primary', children, className = '', onClick, type = 'button', ...props }) {
  const baseStyles = 'font-bold py-3 px-8 rounded-lg shadow-md transition-all duration-300 ease-in-out transform hover:-translate-y-1';

  const variants = {
    primary: 'bg-primary text-white hover:shadow-lg',
    secondary: 'bg-secondary text-dark hover:shadow-lg',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
  };

  const combinedStyles = `${baseStyles} ${variants[variant]} ${className}`;

  return (
    <button type={type} className={combinedStyles} onClick={onClick} {...props}>
      {children}
    </button>
  );
}

export default Button;