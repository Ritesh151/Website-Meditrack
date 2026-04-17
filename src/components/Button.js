import React from 'react';
import { colors, spacing, borderRadius, shadows } from '../styles/theme';

export const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  disabled = false, 
  loading = false,
  fullWidth = false,
  style = {},
  ...props 
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: colors.primary,
          color: colors.textOnPrimary,
        };
      case 'secondary':
        return {
          backgroundColor: colors.secondary,
          color: colors.textOnSecondary,
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          color: colors.primary,
          border: `1px solid ${colors.primary}`,
        };
      case 'danger':
        return {
          backgroundColor: colors.error,
          color: colors.textOnPrimary,
        };
      case 'success':
        return {
          backgroundColor: colors.success,
          color: colors.textOnPrimary,
        };
      default:
        return {
          backgroundColor: colors.primary,
          color: colors.textOnPrimary,
        };
    }
  };

  const baseStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: `${spacing.sm} ${spacing.md}`,
    borderRadius: borderRadius.small,
    fontSize: 14,
    fontWeight: 600,
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    opacity: disabled || loading ? 0.6 : 1,
    border: 'none',
    transition: 'all 0.2s ease',
    width: fullWidth ? '100%' : 'auto',
    ...getVariantStyles(),
    ...style,
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      style={baseStyle}
      {...props}
    >
      {loading ? (
        <span style={{ 
          width: 16, 
          height: 16, 
          border: '2px solid currentColor', 
          borderTopColor: 'transparent',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
        }} />
      ) : null}
      {children}
    </button>
  );
};

export default Button;