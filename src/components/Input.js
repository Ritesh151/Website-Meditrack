import React from 'react';
import { colors, spacing, borderRadius } from '../styles/theme';

export const Input = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  disabled = false,
  icon,
  suffixIcon,
  onSuffixClick,
  fullWidth = true,
  style = {},
  ...props
}) => {
  const inputStyle = {
    width: fullWidth ? '100%' : 'auto',
    padding: `${spacing.md} ${spacing.md}`,
    paddingLeft: icon ? 40 : spacing.md,
    paddingRight: suffixIcon ? 40 : spacing.md,
    fontSize: 14,
    border: `1px solid ${error ? colors.error : colors.border}`,
    borderRadius: borderRadius.small,
    backgroundColor: colors.surface,
    color: colors.textPrimary,
    outline: 'none',
    transition: 'border-color 0.2s ease',
    ...style,
  };

  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.xs,
    width: fullWidth ? '100%' : 'auto',
  };

  const labelStyle = {
    fontSize: 12,
    fontWeight: 500,
    color: colors.textSecondary,
  };

  return (
    <div style={containerStyle}>
      {label && <label style={labelStyle}>{label}</label>}
      <div style={{ position: 'relative', width: fullWidth ? '100%' : 'auto' }}>
        {icon && (
          <span style={{
            position: 'absolute',
            left: spacing.md,
            top: '50%',
            transform: 'translateY(-50%)',
            color: colors.textTertiary,
            display: 'flex',
            alignItems: 'center',
          }}>
            {icon}
          </span>
        )}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          style={inputStyle}
          {...props}
        />
        {suffixIcon && (
          <span
            onClick={onSuffixClick}
            style={{
              position: 'absolute',
              right: spacing.md,
              top: '50%',
              transform: 'translateY(-50%)',
              color: colors.textTertiary,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {suffixIcon}
          </span>
        )}
      </div>
      {error && (
        <span style={{ fontSize: 12, color: colors.error }}>{error}</span>
      )}
    </div>
  );
};

export const Select = ({
  label,
  value,
  onChange,
  options = [],
  placeholder = 'Select...',
  fullWidth = true,
  style = {},
  ...props
}) => {
  const selectStyle = {
    width: fullWidth ? '100%' : 'auto',
    padding: `${spacing.md} ${spacing.md}`,
    fontSize: 14,
    border: `1px solid ${colors.border}`,
    borderRadius: borderRadius.small,
    backgroundColor: colors.surface,
    color: colors.textPrimary,
    outline: 'none',
    cursor: 'pointer',
    ...style,
  };

  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.xs,
    width: fullWidth ? '100%' : 'auto',
  };

  const labelStyle = {
    fontSize: 12,
    fontWeight: 500,
    color: colors.textSecondary,
  };

  return (
    <div style={containerStyle}>
      {label && <label style={labelStyle}>{label}</label>}
      <select value={value} onChange={onChange} style={selectStyle} {...props}>
        <option value="">{placeholder}</option>
        {options.map((option, index) => (
          <option key={index} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export const TextArea = ({
  label,
  value,
  onChange,
  placeholder,
  error,
  disabled = false,
  rows = 3,
  fullWidth = true,
  style = {},
  ...props
}) => {
  const textareaStyle = {
    width: fullWidth ? '100%' : 'auto',
    padding: spacing.md,
    fontSize: 14,
    border: `1px solid ${error ? colors.error : colors.border}`,
    borderRadius: borderRadius.small,
    backgroundColor: colors.surface,
    color: colors.textPrimary,
    outline: 'none',
    resize: 'vertical',
    minHeight: rows * 24,
    fontFamily: 'inherit',
    ...style,
  };

  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.xs,
    width: fullWidth ? '100%' : 'auto',
  };

  const labelStyle = {
    fontSize: 12,
    fontWeight: 500,
    color: colors.textSecondary,
  };

  return (
    <div style={containerStyle}>
      {label && <label style={labelStyle}>{label}</label>}
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        rows={rows}
        style={textareaStyle}
        {...props}
      />
      {error && (
        <span style={{ fontSize: 12, color: colors.error }}>{error}</span>
      )}
    </div>
  );
};

export default Input;