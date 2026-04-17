import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { colors, spacing, borderRadius, shadows } from '../styles/theme';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import { Layout, PageContainer } from '../components/Layout';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Card, LoadingSpinner } from '../components/Card';

const Chat = () => {
  const { ticketId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { 
    messages, 
    isLoading, 
    error, 
    sendMessage, 
    startPolling, 
    stopPolling,
    isMessageFromCurrentUser 
  } = useChat();
  
  const [messageText, setMessageText] = useState('');
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (ticketId) {
      startPolling(ticketId);
    }
    
    return () => {
      stopPolling();
    };
  }, [ticketId, startPolling, stopPolling]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!messageText.trim() || sending) return;

    setSending(true);
    try {
      const success = await sendMessage(ticketId, messageText);
      if (success) {
        setMessageText('');
        inputRef.current?.focus();
      }
    } catch (err) {
      console.error('Failed to send message:', err);
    } finally {
      setSending(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return colors.adminRole;
      case 'super': return colors.superRole;
      default: return colors.primary;
    }
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case 'admin': return 'Admin';
      case 'super': return 'Super';
      default: return 'Patient';
    }
  };

  return (
    <Layout 
      title={`Chat - Ticket #${ticketId}`}
      showBackButton
      onBack={() => navigate('/dashboard')}
      role={user?.role || 'patient'}
    >
      <PageContainer>
        <Card>
          {isLoading && messages.length === 0 ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: spacing.xl }}>
              <LoadingSpinner />
            </div>
          ) : (
            <>
              <div style={{
                height: 'calc(100vh - 300px)',
                minHeight: '400px',
                overflowY: 'auto',
                padding: spacing.md,
                backgroundColor: colors.scaffoldBackground,
                borderRadius: borderRadius.medium,
                marginBottom: spacing.md,
              }}>
                {messages.length === 0 ? (
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%',
                    color: colors.textSecondary,
                  }}>
                    <div style={{ fontSize: 48, marginBottom: spacing.md }}>Message</div>
                    <p>No messages yet. Start the conversation!</p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md }}>
                    {messages.map((message) => {
                      const isCurrentUser = isMessageFromCurrentUser(message, user?.id);
                      return (
                        <div
                          key={message.id}
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: isCurrentUser ? 'flex-end' : 'flex-start',
                            maxWidth: '70%',
                          }}
                        >
                          <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: spacing.xs,
                            alignItems: isCurrentUser ? 'flex-end' : 'flex-start',
                          }}>
                            <div style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: spacing.xs,
                              fontSize: 12,
                              color: colors.textSecondary,
                            }}>
                              <span style={{ fontWeight: 600 }}>
                                {message.senderName || 'Unknown'}
                              </span>
                              <span style={{
                                padding: '2px 8px',
                                borderRadius: borderRadius.small,
                                backgroundColor: getRoleColor(message.senderRole || 'patient'),
                                color: colors.textOnPrimary,
                                fontSize: 10,
                              }}>
                                {getRoleBadge(message.senderRole || 'patient')}
                              </span>
                              <span>
                                {new Date(message.createdAt).toLocaleTimeString()}
                              </span>
                            </div>
                            <div style={{
                              padding: spacing.sm,
                              borderRadius: borderRadius.medium,
                              backgroundColor: isCurrentUser 
                                ? colors.primary 
                                : colors.surface,
                              color: isCurrentUser 
                                ? colors.textOnPrimary 
                                : colors.textPrimary,
                              boxShadow: shadows.small,
                            }}>
                              {message.text || message.content || ''}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    <div ref={messagesEndRef} />
                  </div>
                )}
              </div>

              {error && (
                <div style={{
                  padding: spacing.sm,
                  backgroundColor: colors.error,
                  color: colors.textOnError,
                  borderRadius: borderRadius.small,
                  marginBottom: spacing.md,
                }}>
                  {error}
                </div>
              )}

              <div style={{
                display: 'flex',
                gap: spacing.sm,
                alignItems: 'flex-end',
              }}>
                <div style={{ flex: 1 }}>
                  <Input
                    ref={inputRef}
                    placeholder="Type your message..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyPress={handleKeyPress}
                    multiline
                    rows={2}
                    disabled={sending}
                  />
                </div>
                <Button
                  onClick={handleSendMessage}
                  disabled={!messageText.trim() || sending}
                  loading={sending}
                  style={{
                    height: 'auto',
                    minHeight: 56,
                  }}
                >
                  Send
                </Button>
              </div>
            </>
          )}
        </Card>
      </PageContainer>
    </Layout>
  );
};

export default Chat;
