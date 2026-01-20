import React from 'react';

interface SwingComboBoxProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  className?: string;
}

/**
 * Composant SwingComboBox - Simule un JComboBox Java Swing
 * Liste déroulante avec label optionnel
 */
const SwingComboBox: React.FC<SwingComboBoxProps> = ({
  label,
  value,
  onChange,
  options,
  className = ''
}) => {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && <label className="swing-label">{label}</label>}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="swing-combobox"
      >
        <option value="">-- Sélectionner --</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SwingComboBox;
