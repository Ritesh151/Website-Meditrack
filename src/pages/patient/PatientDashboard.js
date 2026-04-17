import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { colors, spacing, borderRadius, shadows } from '../../styles/theme';
import { useAuth } from '../../context/AuthContext';
import { useTickets } from '../../context/TicketContext';
import { useHospitals } from '../../context/HospitalContext';
import { Layout, PageContainer, Section } from '../../components/Layout';
import { TicketCard } from '../../components/TicketCard';
import { Button } from '../../components/Button';
import { Input, Select, TextArea } from '../../components/Input';
import { Card, EmptyState, LoadingSpinner, Badge } from '../../components/Card';

const PatientDashboard = () => {
  const { user } = useAuth();
  const { tickets, isLoading, loadTickets, createTicket } = useTickets();
  const { hospitals, loadHospitals } = useHospitals();
  const navigate = useNavigate();
  
  const [showModal, setShowModal] = useState(false);
  const [creating, setCreating] = useState(false);
  const [formData, setFormData] = useState({
    issueTitle: '',
    description: '',
    priority: 'medium',
    category: 'general_inquiry',
    hospitalId: '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    loadTickets();
    loadHospitals();
  }, [loadTickets, loadHospitals]);

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    setError('');
    
    if (formData.issueTitle.length < 5) {
      setError('Issue title must be at least 5 characters');
      return;
    }
    if (formData.description.length < 10) {
      setError('Description must be at least 10 characters');
      return;
    }
    if (!formData.hospitalId) {
      setError('Please select a hospital');
      return;
    }
    
    setCreating(true);
    
    try {
      await createTicket(
        formData.issueTitle,
        formData.description,
        {
          priority: formData.priority,
          category: formData.category,
          hospitalId: formData.hospitalId,
        }
      );
      setShowModal(false);
      setFormData({
        issueTitle: '',
        description: '',
        priority: 'medium',
        category: 'general_inquiry',
        hospitalId: '',
      });
      loadTickets();
    } catch (err) {
      setError(err.message);
    } finally {
      setCreating(false);
    }
  };

  const priorities = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'emergency', label: 'Emergency' },
  ];

  const categories = [
    { value: 'general_inquiry', label: 'General Inquiry' },
    { value: 'appointment', label: 'Appointment' },
    { value: 'billing', label: 'Billing' },
    { value: 'complaint', label: 'Complaint' },
    { value: 'prescription', label: 'Prescription' },
    { value: 'emergency', label: 'Emergency' },
  ];

  return (
    <Layout role="patient">
      <PageContainer>
        <div style={{ marginBottom: spacing.lg }}>
          <div style={{
            background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`,
            borderRadius: borderRadius.medium,
            boxShadow: shadows.card,
            padding: spacing.lg,
            marginBottom: spacing.md,
          }}>
            <h2 style={{ 
              fontSize: 24, 
              fontWeight: 600, 
              color: colors.textOnPrimary,
              marginBottom: spacing.sm,
            }}>
              My Health Tickets
            </h2>
            <p style={{ 
              fontSize: 14, 
              color: colors.textOnPrimary,
              opacity: 0.9,
            }}>
              📋 {tickets.length} active tickets
            </p>
          </div>

          {isLoading ? (
            <LoadingSpinner text="Loading tickets..." />
          ) : tickets.length === 0 ? (
            <EmptyState 
              icon="📭"
              title="No Tickets Yet"
              description="Create your first health ticket to get started"
            />
          ) : (
            <div>
              {tickets.map(ticket => (
                <TicketCard
                  key={ticket.id}
                  ticket={ticket}
                  onClick={() => navigate(`/ticket/${ticket.id}`)}
                  onChat={(t) => navigate(`/ticket/${t.id}/reply`)}
                />
              ))}
            </div>
          )}
        </div>

        <Button 
          onClick={() => setShowModal(true)}
          style={{
            position: 'fixed',
            bottom: spacing.lg,
            right: spacing.lg,
            boxShadow: '0 4px 12px rgba(0, 102, 204, 0.4)',
          }}
        >
          ➕ New Ticket
        </Button>

        {showModal && (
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
            padding: spacing.md,
          }}>
            <div style={{
              backgroundColor: colors.surface,
              borderRadius: borderRadius.large,
              padding: spacing.lg,
              width: '100%',
              maxWidth: 500,
              maxHeight: '90vh',
              overflow: 'auto',
            }}>
              <h2 style={{ 
                fontSize: 20, 
                fontWeight: 600, 
                marginBottom: spacing.lg,
              }}>
                Raise Healthcare Concern
              </h2>
              
              <form onSubmit={handleCreateTicket}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md }}>
                  <Input
                    label="Issue Title"
                    value={formData.issueTitle}
                    onChange={(e) => setFormData({ ...formData, issueTitle: e.target.value })}
                    placeholder="Enter issue title"
                    required
                  />
                  
                  <TextArea
                    label="Description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe your concern"
                    rows={3}
                    required
                  />
                  
                  <div style={{ display: 'flex', gap: spacing.md }}>
                    <Select
                      label="Priority"
                      value={formData.priority}
                      onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                      options={priorities}
                      style={{ flex: 1 }}
                    />
                    
                    <Select
                      label="Category"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      options={categories}
                      style={{ flex: 1 }}
                    />
                  </div>
                  
                  <Select
                    label="Select Hospital"
                    value={formData.hospitalId}
                    onChange={(e) => setFormData({ ...formData, hospitalId: e.target.value })}
                    options={hospitals.map(h => ({ 
                      value: h.id, 
                      label: `${h.name} (${h.city})` 
                    }))}
                    placeholder="Choose your hospital"
                  />
                  
                  {error && (
                    <div style={{
                      padding: spacing.sm,
                      backgroundColor: colors.errorLight,
                      borderRadius: borderRadius.small,
                      color: colors.error,
                      fontSize: 14,
                    }}>
                      {error}
                    </div>
                  )}
                  
                  <div style={{ display: 'flex', gap: spacing.md }}>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setShowModal(false)}
                      style={{ flex: 1 }}
                    >
                      Cancel
                    </Button>
                    <Button 
                      type="submit" 
                      loading={creating}
                      disabled={creating}
                      style={{ flex: 1 }}
                    >
                      Submit Ticket
                    </Button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}
      </PageContainer>
    </Layout>
  );
};

export default PatientDashboard;