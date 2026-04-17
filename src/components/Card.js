import React from 'react';
import { colors, spacing, borderRadius, shadows } from '../styles/theme';

export const Card = ({ 
  children, 
  style = {}, 
  onClick,
  hoverable = false,
  padding = spacing.md,
  ...props 
}) => {
  const cardStyle = {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.medium,
    boxShadow: shadows.card,
    border: `1px solid ${colors.border}`,
    padding,
    cursor: onClick ? 'pointer' : 'default',
    transition: hoverable ? 'all 0.2s ease' : 'none',
    ...style,
  };

  return (
    <div 
      onClick={onClick} 
      style={cardStyle}
      onMouseEnter={(e) => {
        if (hoverable && onClick) {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        }
      }}
      onMouseLeave={(e) => {
        if (hoverable && onClick) {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = shadows.card;
        }
      }}
      {...props}
    >
      {children}
    </div>
  );
};

export const LoadingSpinner = ({ size = 24, color = colors.primary, text }) => {
  const spinnerStyle = {
    width: size,
    height: size,
    border: `2px solid ${color}20`,
    borderTopColor: color,
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: spacing.sm }}>
      <div style={spinnerStyle} />
      {text && <span style={{ fontSize: 12, color: colors.textSecondary }}>{text}</span>}
    </div>
  );
};

export const EmptyState = ({ icon, title, description }) => {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      padding: spacing.xl,
      textAlign: 'center',
    }}>
      {icon && (
        <div style={{
          width: 80,
          height: 80,
          borderRadius: borderRadius.large,
          backgroundColor: colors.infoLight,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: spacing.md,
        }}>
          <span style={{ fontSize: 40, color: colors.info }}>{icon}</span>
        </div>
      )}
      <h3 style={{ 
        fontSize: 20, 
        fontWeight: 600, 
        color: colors.textPrimary,
        marginBottom: spacing.sm,
      }}>
        {title}
      </h3>
      {description && (
        <p style={{ fontSize: 14, color: colors.textSecondary }}>
          {description}
        </p>
      )}
    </div>
  );
};

export const Badge = ({ text, color = colors.primary, variant = 'solid' }) => {
  const badgeStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    padding: `${spacing.xs} ${spacing.sm}`,
    borderRadius: borderRadius.small,
    fontSize: 12,
    fontWeight: 600,
    backgroundColor: variant === 'solid' ? `${color}20` : 'transparent',
    color: color,
    border: variant === 'outline' ? `1px solid ${color}` : 'none',
  };

  return <span style={badgeStyle}>{text}</span>;
};

export const Avatar = ({ name, size = 40, color = colors.primary }) => {
  const initial = name ? name.charAt(0).toUpperCase() : '?';
  
  return (
    <div style={{
      width: size,
      height: size,
      borderRadius: '50%',
      backgroundColor: color,
      color: colors.textOnPrimary,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: size * 0.4,
      fontWeight: 600,
    }}>
      {initial}
    </div>
  );
};

export default Card;