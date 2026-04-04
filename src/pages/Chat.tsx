import { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Sparkles, Shield, AlertTriangle, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { glassPanel } from '@/lib/aegis-styles';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  metadata?: {
    processingTime?: number;
    model?: string;
    tokens?: number;
  };
}

interface SuggestedQuestion {
  id: string;
  text: string;
  icon: React.ReactNode;
  prompt: string;
}

export default function SecurityChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const suggestedQuestions: SuggestedQuestion[] = [
    {
      id: '1',
      text: 'Explain NoSQL Injection',
      icon: <Database className="w-4 h-4" />,
      prompt: 'Explain NoSQL injection attacks, how they work, and how to prevent them in modern applications.'
    },
    {
      id: '2', 
      text: 'Check my last scan',
      icon: <Shield className="w-4 h-4" />,
      prompt: 'Based on my recent security scans, what are the most critical vulnerabilities I should address first?'
    },
    {
      id: '3',
      text: 'Security Best Practices',
      icon: <AlertTriangle className="w-4 h-4" />,
      prompt: 'What are the top 10 security best practices every developer should follow?'
    }
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (messageContent: string) => {
    if (!messageContent.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageContent,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setIsTyping(true);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Generate contextual mock responses
      let mockResponse = '';
      const lowerMessage = messageContent.toLowerCase();
      
      if (lowerMessage.includes('nosql') || lowerMessage.includes('injection')) {
        mockResponse = `NoSQL injection attacks target NoSQL databases by injecting malicious input into database queries. Here's how to prevent them:

**Prevention Strategies:**
1. **Input Validation**: Sanitize and validate all user inputs
2. **Parameterized Queries**: Use safe query methods instead of string concatenation
3. **ORM Libraries**: Use Object-Document Mapping (ODM) libraries like Mongoose
4. **Access Controls**: Implement proper user permissions and data access controls
5. **Regular Testing**: Conduct security testing and code reviews

**Example Safe Code:**
\`\`\`javascript
// Instead of: db.query('SELECT * FROM users WHERE id = ' + userId)
// Use: db.findOne({ _id: ObjectId(userId) })
\`\`\`

Would you like more specific guidance for your database setup?`;
      } else if (lowerMessage.includes('security') && lowerMessage.includes('best')) {
        mockResponse = `Here are the top 10 security best practices every developer should follow:

**1. Authentication & Authorization**
- Implement strong password policies with bcrypt/scrypt
- Use multi-factor authentication (MFA)
- Follow principle of least privilege

**2. Data Protection**
- Encrypt sensitive data at rest and in transit
- Use HTTPS/TLS for all communications
- Implement proper key management

**3. Input Validation**
- Validate all user inputs on both client and server
- Use parameterized queries to prevent SQL/NoSQL injection
- Sanitize outputs to prevent XSS

**4. Secure Coding**
- Keep dependencies updated
- Use security headers (CSP, HSTS, etc.)
- Implement proper error handling without information disclosure

**5. Monitoring & Logging**
- Log security events and suspicious activities
- Implement real-time monitoring and alerting
- Regular security audits and penetration testing

Would you like me to elaborate on any of these practices?`;
      } else if (lowerMessage.includes('vulnerability') || lowerMessage.includes('audit')) {
        mockResponse = `Vulnerability auditing is crucial for maintaining security. Here's a comprehensive approach:

**Audit Methodology:**
1. **Static Analysis**: Use tools like ESLint, SonarQube, or Snyk
2. **Dynamic Testing**: Perform penetration testing and fuzzing
3. **Dependency Scanning**: Check for vulnerable third-party packages
4. **Code Review**: Manual review of critical security areas

**Common Vulnerabilities to Check:**
- OWASP Top 10 (Injection, Broken Auth, Sensitive Data Exposure, etc.)
- Cryptographic flaws
- Authentication bypasses
- Authorization issues
- Input validation problems

**Tools I Recommend:**
- **SAST**: SonarQube, CodeQL, Semgrep
- **DAST**: OWASP ZAP, Burp Suite
- **SCA**: Snyk, Dependabot, npm audit
- **Container**: Trivy, Clair

Would you like guidance on implementing a specific vulnerability scanning process?`;
      } else {
        mockResponse = `I'm your Aegis AI Security Assistant, specialized in cybersecurity guidance and threat analysis. I can help you with:

🔒 **Security Topics:**
- Authentication and authorization best practices
- Secure coding patterns and vulnerability prevention
- Network security and encryption
- Incident response and threat detection

🛡️ **Analysis Services:**
- Code vulnerability assessment
- Log analysis and threat identification
- Security architecture review
- Compliance and policy guidance

🤖 **AI-Powered Insights:**
- Real-time threat intelligence
- Vulnerability prioritization
- Security recommendations
- Risk assessment

Please ask me about any security concern, or try one of the suggested questions above. I'm here to help enhance your security posture!`;
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: mockResponse,
        timestamp: new Date().toISOString(),
        metadata: {
          processingTime: 1.2,
          model: 'aegis-ai',
          tokens: mockResponse.length
        }
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error: any) {
      console.error('Chat error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'I apologize, but I encountered an error processing your request. Please try again.',
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(input);
    }
  };

  const handleSuggestedQuestion = (question: SuggestedQuestion) => {
    handleSendMessage(question.prompt);
  };

  const formatMessage = (content: string) => {
    // Simple markdown-like formatting
    return content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`(.*?)`/g, '<code class="bg-[#00d4c3]/20 text-[#00d4c3] px-1 rounded">$1</code>')
      .replace(/\n/g, '<br />');
  };

  return (
    <div className="mx-auto flex max-w-4xl flex-col" style={{ minHeight: 'calc(100vh - 7rem)' }}>
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="mb-6 min-h-0 flex-1 space-y-4 overflow-y-auto pr-1">
          {messages.length === 0 && (
            <div className="py-8 text-center">
              <Bot className="mx-auto mb-4 h-16 w-16 text-zinc-600" />
              <h3 className="mb-2 text-xl font-semibold text-zinc-100">Welcome to Aegis AI</h3>
              <p className="mb-8 text-sm text-zinc-500">
                Ask about cybersecurity, vulnerabilities, or best practices.
              </p>

              <div className="mx-auto grid max-w-2xl grid-cols-1 gap-3 md:grid-cols-3">
                {suggestedQuestions.map((question) => (
                  <motion.button
                    key={question.id}
                    type="button"
                    data-aegis-stagger
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSuggestedQuestion(question)}
                    className={`${glassPanel} group p-4 text-left transition-all hover:scale-[1.02] hover:border-[#00d4c3]/30 hover:shadow-[0_8px_32px_rgba(0,212,195,0.08)]`}
                  >
                    <div className="mb-2 flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#00d4c3]/20 bg-[#00d4c3]/10 transition-colors group-hover:bg-[#00d4c3]/20">
                        {question.icon}
                      </div>
                    </div>
                    <p className="text-sm text-zinc-200 transition-colors group-hover:text-[#00d4c3]">{question.text}</p>
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start gap-3 max-w-2xl ${
                  message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                }`}>
                  <div
                    className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-white/[0.08] backdrop-blur-md ${
                      message.role === 'user'
                        ? 'border-[#00d4c3]/30 bg-[#00d4c3]/15 text-[#00d4c3]'
                        : 'bg-[#111318]/80 text-zinc-300'
                    }`}
                  >
                    {message.role === 'user' ? (
                      <User className="w-4 h-4" />
                    ) : (
                      <Bot className="w-4 h-4" />
                    )}
                  </div>
                  
                  <div
                    className={`rounded-2xl border p-4 backdrop-blur-xl ${
                      message.role === 'user'
                        ? 'border-[#00d4c3]/35 bg-[#00d4c3]/[0.12] shadow-[0_0_28px_rgba(0,212,195,0.12)]'
                        : 'border-white/[0.08] bg-[#111318]/80 shadow-[0_8px_32px_rgba(0,0,0,0.2)]'
                    }`}
                  >
                    <div
                      className="text-sm leading-relaxed text-zinc-100"
                      dangerouslySetInnerHTML={{ __html: formatMessage(message.content) }}
                    />

                    {message.metadata && (
                      <div className="mt-3 flex items-center gap-4 text-xs text-zinc-500">
                        <span>{message.metadata.model}</span>
                        {message.metadata.processingTime && (
                          <span>{message.metadata.processingTime}ms</span>
                        )}
                        {message.metadata.tokens && (
                          <span>{message.metadata.tokens} tokens</span>
                        )}
                      </div>
                    )}
                    
                    <div className="mt-2 text-xs text-zinc-500">{new Date(message.timestamp).toLocaleTimeString()}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.08] bg-[#111318]/80 backdrop-blur-md">
                  <Bot className="h-4 w-4 text-zinc-400" />
                </div>
                <div className={`${glassPanel} p-4`}>
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 animate-pulse text-[#00d4c3]" />
                    <span className="text-sm text-zinc-500">Aegis AI is thinking…</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div data-aegis-stagger className={`${glassPanel} mt-auto p-4`}>
          <div className="flex items-end gap-3">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about vulnerabilities, logs, or hardening…"
              className="min-h-[44px] flex-1 resize-none border-0 bg-transparent text-sm text-zinc-100 outline-none placeholder:text-zinc-600"
              rows={1}
              disabled={isLoading}
            />

            <button
              type="button"
              onClick={() => handleSendMessage(input)}
              disabled={!input.trim() || isLoading}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#00d4c3] to-[#00a896] text-[#050505] shadow-md shadow-[#00d4c3]/20 transition-all hover:scale-[1.05] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-2 text-xs text-zinc-600">Enter to send · Shift+Enter for new line</p>
        </div>
      </div>
    </div>
  );
}
