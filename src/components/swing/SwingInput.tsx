import React from 'react';

interface SwingInputProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'password' | 'number';
  placeholder?: string;
  className?: string;
}

/**
 * Composant SwingInput - Simule un JTextField/JPasswordField Java Swing
 * Champ de saisie avec label optionnel
 */
const SwingInput: React.FC<SwingInputProps> = ({
  label,
  value,
  onChange,
  type = 'text',
  placeholder = '',
  className = ''
}) => {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && <label className="swing-label">{label}</label>}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="swing-input"
      />
    </div>
  );
};

export default SwingInput;
