import React from 'react';
import { useNavigate } from 'react-router-dom';
import { colors, spacing, borderRadius, shadows } from '../styles/theme';
import { Badge } from './Card';

export const TicketCard = ({ 
  ticket, 
  onClick, 
  onChat,
  showPatientInfo = false,
  showActions = false,
  onUpdateStatus,
  onDelete,
  role = 'patient',
}) => {
  const navigate = useNavigate();

  const getStatusColor = (status) => {
    const normalized = status.replaceAll('-', '_');
    switch (normalized) {
      case 'pending': return colors.warning;
      case 'assigned': return colors.primary;
      case 'in_progress': return colors.info;
      case 'resolved': return colors.success;
      case 'closed': return colors.gray500;
      default: return colors.gray500;
    }
  };

  const formatStatus = (status) => {
    const normalized = status?.replaceAll('-', '_') || 'pending';
    switch (normalized) {
      case 'pending': return 'Pending';
      case 'assigned': return 'Assigned';
      case 'in_progress': return 'In Progress';
      case 'resolved': return 'Resolved';
      case 'closed': return 'Closed';
      default: return status || 'Pending';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'low': return colors.success;
      case 'medium': return colors.info;
      case 'high': return colors.warning;
      case 'emergency': return colors.error;
      default: return colors.gray500;
    }
  };

  const formatLastActivity = (lastActivity) => {
    if (!lastActivity) return 'Never';
    const now = new Date();
    const diff = now - new Date(lastActivity);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const mins = Math.floor(diff / (1000 * 60));
    
    if (days > 0) return `${days} day${days === 1 ? '' : 's'} ago`;
    if (hours > 0) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
    if (mins > 0) return `${mins} min${mins === 1 ? '' : 's'} ago`;
    return 'Just now';
  };

  const cardStyle = {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.medium,
    boxShadow: shadows.card,
    border: `1px solid ${colors.border}`,
    padding: spacing.md,
    cursor: onClick ? 'pointer' : 'default',
    transition: 'all 0.2s ease',
    marginBottom: spacing.md,
  };

  return (
    <div 
      style={cardStyle}
      onClick={onClick || (() => navigate(`/ticket/${ticket.id}`))}
      onMouseEnter={(e) => {
        if (onClick) {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        }
      }}
      onMouseLeave={(e) => {
        if (onClick) {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = shadows.card;
        }
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: spacing.md }}>
        <div style={{
          padding: spacing.sm,
          borderRadius: borderRadius.small,
          backgroundColor: `${getStatusColor(ticket.status.replaceAll('-', '_'))}15`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <span style={{ fontSize: 20 }}>Ticket</span>
        </div>
        <div style={{ flex: 1 }}>
          {showPatientInfo && (
            <span style={{ 
              fontSize: 12, 
              color: colors.primary, 
              fontWeight: 600 
            }}>
              {ticket.caseNumber}
            </span>
          )}
          <h3 style={{ 
            fontSize: 16, 
            fontWeight: 600, 
            color: colors.textPrimary,
            margin: showPatientInfo ? `${spacing.xs} 0` : 0,
          }}>
            {ticket.issueTitle}
          </h3>
          {showPatientInfo && (
            <p style={{ 
              fontSize: 12, 
              color: colors.textSecondary,
              margin: `${spacing.xs} 0`,
            }}>
              Patient: {ticket.patientName}
            </p>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', gap: spacing.sm, marginTop: spacing.sm, flexWrap: 'wrap' }}>
        <Badge 
          text={ticket.priority?.toUpperCase() || 'MEDIUM'} 
          color={getPriorityColor(ticket.priority)}
        />
        <Badge 
          text={formatStatus(ticket.status).toUpperCase()} 
          color={getStatusColor(ticket.status)}
        />
      </div>

      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginTop: spacing.sm,
        paddingTop: spacing.sm,
        borderTop: `1px solid ${colors.border}`,
      }}>
        <span style={{ 
          fontSize: 11, 
          color: colors.textTertiary 
        }}>
          Last activity: {formatLastActivity(ticket.lastActivityAt)}
        </span>
        
        {(onChat || showActions) && (
          <div style={{ display: 'flex', gap: spacing.xs }}>
            {onChat && (
              <button
                onClick={(e) => { e.stopPropagation(); onChat(ticket); }}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: 16,
                  cursor: 'pointer',
                  padding: spacing.xs,
                  color: colors.primary,
                }}
                title="Chat"
              >
                💬
              </button>
            )}
            {showActions && role === 'admin' && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); onUpdateStatus?.(ticket); }}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: 16,
                    cursor: 'pointer',
                    padding: spacing.xs,
                    color: colors.adminRole,
                  }}
                  title="Update Status"
                >
                  ✏️
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); onDelete?.(ticket); }}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: 16,
                    cursor: 'pointer',
                    padding: spacing.xs,
                    color: colors.error,
                  }}
                  title="Delete"
                >
                  🗑️
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TicketCard;