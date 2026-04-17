import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { colors, spacing, borderRadius, shadows } from '../styles/theme';
import { useAuth } from '../context/AuthContext';

export const Layout = ({ 
  children, 
  title,
  showHeader = true,
  headerColor = colors.surface,
  showBackButton = false,
  onBack,
  actions = [],
  role = 'patient',
  customTitle = null,
}) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const getRoleIcon = () => {
    switch (role) {
      case 'admin': return '🏥';
      case 'super': return '⚡';
      default: return '👤';
    }
  };

  const getRoleColor = () => {
    switch (role) {
      case 'admin': return colors.adminRole;
      case 'super': return colors.superRole;
      default: return colors.primary;
    }
  };

  const getWelcomeTitle = () => {
    if (customTitle) return customTitle;
    switch (role) {
      case 'admin':
        return `Admin: ${user?.hospitalId || 'Dashboard'}`;
      case 'super':
        return 'Super User Portal';
      default:
        return `Welcome, ${user?.name || 'Patient'}`;
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const defaultActions = [
    {
      icon: '⚙️',
      onClick: () => navigate('/settings'),
      tooltip: 'Settings',
    },
    {
      icon: '🚪',
      onClick: handleLogout,
      tooltip: 'Logout',
    },
  ];

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: colors.scaffoldBackground,
      display: 'flex',
      flexDirection: 'column',
    }}>
      {showHeader && (
        <header style={{
          backgroundColor: role === 'super' ? colors.primary : headerColor,
          padding: `${spacing.md} ${spacing.lg}`,
          boxShadow: shadows.card,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: spacing.sm }}>
            {showBackButton && (
              <button 
                onClick={onBack || (() => navigate(-1))}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: 20,
                  cursor: 'pointer',
                  padding: spacing.xs,
                  color: role === 'super' ? colors.textOnPrimary : colors.textPrimary,
                }}
              >
                {role === 'super' ? 'Back' : 'Back'}
              </button>
            )}
            <div style={{
              padding: spacing.xs,
              borderRadius: borderRadius.small,
              backgroundColor: role === 'super' ? 'rgba(255,255,255,0.2)' : getRoleColor(),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <span style={{ fontSize: 18 }}>{getRoleIcon()}</span>
            </div>
            <h1 style={{
              fontSize: 20,
              fontWeight: 600,
              color: role === 'super' ? colors.textOnPrimary : colors.textPrimary,
              margin: 0,
            }}>
              {title || getWelcomeTitle()}
            </h1>
          </div>
          <div style={{ display: 'flex', gap: spacing.sm }}>
            {(actions.length > 0 ? actions : defaultActions).map((action, index) => (
              <button
                key={index}
                onClick={action.onClick}
                title={action.tooltip}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: 20,
                  cursor: 'pointer',
                  padding: spacing.xs,
                  color: role === 'super' ? colors.textOnPrimary : colors.textSecondary,
                  borderRadius: borderRadius.small,
                  transition: 'background 0.2s',
                }}
              >
                {action.icon}
              </button>
            ))}
          </div>
        </header>
      )}
      <main style={{ flex: 1, padding: spacing.md }}>
        {children}
      </main>
    </div>
  );
};

export const PageContainer = ({ children, maxWidth = '1200px' }) => {
  return (
    <div style={{
      maxWidth,
      margin: '0 auto',
      width: '100%',
    }}>
      {children}
    </div>
  );
};

export const Section = ({ title, children, actions }) => {
  return (
    <div style={{ marginBottom: spacing.lg }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: spacing.md,
      }}>
        <h2 style={{
          fontSize: 24,
          fontWeight: 700,
          color: colors.textPrimary,
          margin: 0,
        }}>
          {title}
        </h2>
        {actions}
      </div>
      {children}
    </div>
  );
};

export default Layout;