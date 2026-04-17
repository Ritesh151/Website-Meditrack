import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { colors, spacing, borderRadius, shadows } from '../../styles/theme';
import { useAuth } from '../../context/AuthContext';
import { useHospitals } from '../../context/HospitalContext';
import { Button } from '../../components/Button';
import { Input, Select } from '../../components/Input';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedHospital, setSelectedHospital] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const { hospitals, loadHospitals, isLoading: hospitalsLoading } = useHospitals();
  const navigate = useNavigate();

  useEffect(() => {
    loadHospitals();
  }, [loadHospitals]);

  const cities = [...new Set(hospitals.map(h => h.city).filter(c => c))];

  const filteredHospitals = selectedCity 
    ? hospitals.filter(h => h.city === selectedCity)
    : [];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!selectedHospital) {
      setError('Please select a hospital');
      return;
    }
    
    setLoading(true);
    
    try {
      await register(name, email, password, selectedHospital);
      navigate('/patient');
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: colors.scaffoldBackground,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: spacing.lg,
    }}>
      <div style={{ width: '100%', maxWidth: 450 }}>
        <div style={{ textAlign: 'center', marginBottom: spacing.xl }}>
          <div style={{
            width: 80,
            height: 80,
            borderRadius: borderRadius.large,
            backgroundColor: colors.primary,
            boxShadow: shadows.card,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: spacing.md,
          }}>
            <span style={{ fontSize: 40 }}>👤</span>
          </div>
          <h1 style={{ 
            fontSize: 24, 
            fontWeight: 600, 
            color: colors.textPrimary,
            marginBottom: spacing.sm,
          }}>
            Create Account
          </h1>
          <p style={{ 
            fontSize: 14, 
            color: colors.textSecondary 
          }}>
            Join MediTrack Pro to manage your health
          </p>
        </div>

        <div style={{
          backgroundColor: colors.surface,
          borderRadius: borderRadius.medium,
          boxShadow: shadows.card,
          padding: spacing.lg,
        }}>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md }}>
              <Input
                label="Full Name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                icon={<span>👤</span>}
                required
              />
              
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                icon={<span>📧</span>}
                required
              />
              
              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a strong password"
                icon={<span>🔒</span>}
                required
              />
              
              {hospitalsLoading ? (
                <div style={{ 
                  padding: spacing.md, 
                  backgroundColor: colors.gray100,
                  borderRadius: borderRadius.small,
                  textAlign: 'center',
                }}>
                  Loading hospitals...
                </div>
              ) : cities.length === 0 ? (
                <div style={{
                  padding: spacing.md,
                  backgroundColor: colors.errorLight,
                  borderRadius: borderRadius.small,
                  border: `1px solid ${colors.error}`,
                  textAlign: 'center',
                }}>
                  <span style={{ color: colors.error }}>No hospitals available</span>
                  <p style={{ fontSize: 12, color: colors.error, marginTop: spacing.xs }}>
                    Please contact administrator
                  </p>
                </div>
              ) : (
                <>
                  <Select
                    label="Select City"
                    value={selectedCity}
                    onChange={(e) => { 
                      setSelectedCity(e.target.value); 
                      setSelectedHospital(''); 
                    }}
                    options={cities.map(c => ({ value: c, label: c }))}
                    placeholder="Choose your city"
                  />
                  
                  {selectedCity && (
                    <Select
                      label="Select Hospital"
                      value={selectedHospital}
                      onChange={(e) => setSelectedHospital(e.target.value)}
                      options={filteredHospitals.map(h => ({ 
                        value: h.id, 
                        label: h.name 
                      }))}
                      placeholder={selectedCity ? 'Choose your hospital' : 'Select a city first'}
                    />
                  )}
                </>
              )}
              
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
              
              <Button 
                type="submit" 
                fullWidth 
                loading={loading}
                disabled={loading || hospitalsLoading}
              >
                Create Account →
              </Button>
              
              <div style={{ textAlign: 'center' }}>
                <span style={{ color: colors.textSecondary, fontSize: 14 }}>
                  Already have an account?{' '}
                </span>
                <Link 
                  to="/login" 
                  style={{ 
                    color: colors.primary, 
                    fontWeight: 600,
                    textDecoration: 'none',
                  }}
                >
                  Sign In
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;