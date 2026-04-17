import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { colors, spacing, borderRadius, shadows } from '../../styles/theme';
import { useAuth } from '../../context/AuthContext';
import { useTickets } from '../../context/TicketContext';
import { useHospitals } from '../../context/HospitalContext';
import { Layout, PageContainer } from '../../components/Layout';
import { TicketCard } from '../../components/TicketCard';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Card, EmptyState, LoadingSpinner, Badge } from '../../components/Card';

const AdminDashboard = () => {
  const { user } = useAuth();
  const { 
    tickets, 
    isLoading, 
    loadAdminTickets, 
    updateStatus, 
    deleteTicket,
    searchQuery,
    setSearchQuery,
    setIsAdmin,
  } = useTickets();
  const { getHospitalById } = useHospitals();
  const navigate = useNavigate();
  
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    setIsAdmin(true);
    loadAdminTickets();
  }, [setIsAdmin, loadAdminTickets]);

  const hospitalName = user?.hospitalId 
    ? getHospitalById(user.hospitalId)?.name || user.hospitalId 
    : 'Hospital';

  const getStatusCounts = () => {
    const counts = { pending: 0, in_progress: 0, resolved: 0, closed: 0 };
    tickets.forEach(t => {
      const normalizedStatus = t.status?.replaceAll('-', '_') || 'pending';
      if (counts[normalizedStatus] !== undefined) counts[normalizedStatus]++;
    });
    return counts;
  };

  const handleUpdateStatus = async (status) => {
    if (!selectedTicket) return;
    setUpdating(true);
    try {
      await updateStatus(selectedTicket._id || selectedTicket.id, status);
      setShowStatusModal(false);
      setSelectedTicket(null);
    } catch (err) {
      console.error('Error updating status:', err);
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async (ticket) => {
    if (window.confirm(`Are you sure you want to delete ticket ${ticket.caseNumber}?`)) {
      try {
        await deleteTicket(ticket._id || ticket.id);
      } catch (err) {
        console.error('Error deleting ticket:', err);
      }
    }
  };

  const statusCounts = getStatusCounts();

  return (
    <Layout role="admin" title={`Admin: ${hospitalName}`}>
      <PageContainer>
        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md }}>
          <Card padding={spacing.lg}>
            <h3 style={{ 
              fontSize: 18, 
              fontWeight: 600, 
              marginBottom: spacing.md,
              color: colors.textPrimary,
            }}>
              Ticket Analytics
            </h3>
            <div style={{ 
              display: 'flex', 
              gap: spacing.md, 
              flexWrap: 'wrap',
            }}>
              {Object.entries(statusCounts).map(([status, count]) => (
                <div key={status} style={{
                  padding: `${spacing.sm} ${spacing.md}`,
                  backgroundColor: `${getStatusColor(status)}15`,
                  borderRadius: borderRadius.small,
                  display: 'flex',
                  alignItems: 'center',
                  gap: spacing.sm,
                }}>
                  <Badge 
                    text={formatStatus(status)} 
                    color={getStatusColor(status)}
                  />
                  <span style={{ fontSize: 14, fontWeight: 600, color: colors.textPrimary }}>
                    {count}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tickets by title or case number..."
            icon={<span>🔍</span>}
          />

          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
          }}>
            <h3 style={{ fontSize: 20, fontWeight: 600, color: colors.textPrimary }}>
              Recent Tickets
            </h3>
            <Badge text={`${tickets.length} tickets`} color={colors.adminRole} />
          </div>

          {isLoading ? (
            <LoadingSpinner text="Loading tickets..." />
          ) : tickets.length === 0 ? (
            <EmptyState 
              icon="📭"
              title="No Tickets Assigned"
              description="Tickets assigned to you will appear here"
            />
          ) : (
            <div>
              {tickets.map(ticket => (
                <TicketCard
                  key={ticket._id || ticket.id}
                  ticket={ticket}
                  showPatientInfo={true}
                  showActions={true}
                  role="admin"
                  onClick={() => navigate(`/chat/${ticket._id || ticket.id}`)}
                  onChat={(t) => navigate(`/chat/${t._id || t.id}`)}
                  onUpdateStatus={(t) => {
                    setSelectedTicket(t);
                    setShowStatusModal(true);
                  }}
                  onDelete={(t) => handleDelete(t)}
                />
              ))}
            </div>
          )}
        </div>

        {showStatusModal && selectedTicket && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
          }}>
            <div style={{
              backgroundColor: colors.surface,
              borderRadius: borderRadius.large,
              padding: spacing.lg,
              width: '100%',
              maxWidth: 400,
            }}>
              <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: spacing.lg }}>
                Update Ticket Status
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm }}>
                <Button 
                  onClick={() => handleUpdateStatus('in_progress')}
                  disabled={updating}
                  style={{ justifyContent: 'flex-start', backgroundColor: colors.info }}
                >
                  🔄 In Progress
                </Button>
                <Button 
                  onClick={() => handleUpdateStatus('resolved')}
                  disabled={updating}
                  style={{ justifyContent: 'flex-start', backgroundColor: colors.success }}
                >
                  ✅ Resolved
                </Button>
              </div>
              
              <Button 
                variant="outline" 
                onClick={() => {
                  setShowStatusModal(false);
                  setSelectedTicket(null);
                }}
                style={{ marginTop: spacing.md, width: '100%' }}
              >
                Cancel
              </Button>
            </div>
          </div>
        )}
      </PageContainer>
    </Layout>
  );
};

const getStatusColor = (status) => {
  switch (status) {
    case 'pending': return colors.warning;
    case 'in_progress': return colors.info;
    case 'resolved': return colors.success;
    case 'closed': return colors.gray500;
    default: return colors.gray500;
  }
};

const formatStatus = (status) => {
  switch (status) {
    case 'pending': return 'Pending';
    case 'in_progress': return 'In Progress';
    case 'resolved': return 'Resolved';
    case 'closed': return 'Closed';
    default: return status;
  }
};

export default AdminDashboard;