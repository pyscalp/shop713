import React from 'react';

/**
 * @param {object} props
 * @param {string} props.label
 * @param {string} props.name
 * @param {string} props.type
 * @param {object} props.register
 * @param {object} [props.errors]
 * @param {string} [props.placeholder]
 * @param {string} [props.className]
 */
function FormInput({ label, name, type, register, errors, placeholder, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="form-label">{label}</label>
      <input
        id={name}
        type={type}
        {...register(name)}
        placeholder={placeholder}
        className={`form-input ${errors[name] ? 'border-red-500 focus:ring-red-500' : ''}`}
      />
      {errors[name] && <p className="text-red-500 text-sm mt-1">{errors[name].message}</p>}
    </div>
  );
}

export default FormInput;