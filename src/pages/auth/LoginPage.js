import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { colors, spacing, borderRadius, shadows } from '../../styles/theme';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';

const LoginPage = () => {
  const [email, setEmail] = useState(localStorage.getItem('lastEmail') || '');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const user = await login(email, password);
      if (user.role === 'admin') {
        navigate('/admin');
      } else if (user.role === 'super') {
        navigate('/super');
      } else {
        navigate('/patient');
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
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
            <span style={{ fontSize: 40 }}>🏥</span>
          </div>
          <h1 style={{ 
            fontSize: 24, 
            fontWeight: 600, 
            color: colors.textPrimary,
            marginBottom: spacing.sm,
          }}>
            Welcome Back
          </h1>
          <p style={{ 
            fontSize: 14, 
            color: colors.textSecondary 
          }}>
            Sign in to continue to your health dashboard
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
                placeholder="Enter your password"
                icon={<span>🔒</span>}
                required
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
              
              <Button 
                type="submit" 
                fullWidth 
                loading={loading}
                disabled={loading}
              >
                Sign In →
              </Button>
              
              <div style={{ textAlign: 'center' }}>
                <span style={{ color: colors.textSecondary, fontSize: 14 }}>
                  Don't have an account?{' '}
                </span>
                <Link 
                  to="/register" 
                  style={{ 
                    color: colors.primary, 
                    fontWeight: 600,
                    textDecoration: 'none',
                  }}
                >
                  Register as Patient
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;