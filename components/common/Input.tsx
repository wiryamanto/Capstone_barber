
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Input: React.FC<InputProps> = ({ label, id, ...props }) => {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-brand-light mb-1">{label}</label>
      <input
        id={id}
        className="w-full bg-brand-gray border border-gray-600 rounded-md px-3 py-2 text-brand-light placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent"
        {...props}
      />
    </div>
  );
};

export default Input;
