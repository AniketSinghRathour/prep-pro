'use client';
import { useState, useRef, useEffect, useCallback, memo } from 'react';
import { SUBJECTS } from '@/core/services/store';
import {
  Conversation, ChatMessage, ChatAttachment,
  createConversation, getAllConversations, appendMessageToConversation,
  deleteConversation, autoTitle,
} from '@/core/services/chatStore';
import { fetchMemories, deleteMemory, MemoryItem } from '@/core/services/memory';
import {
  MessageSquare, Plus, Trash2, Brain, Paperclip, Mic, MicOff,
  Volume2, VolumeX, Send, PanelLeftClose, PanelLeftOpen, Pencil, Check, X,
  Loader2, Sparkles, Database, Bot, User as UserIcon, Copy, ArrowUpRight
} from 'lucide-react';

interface DisplayMessage { role: 'user' | 'assistant'; content: string; timestamp: Date; }

function formatResponse(text: string) {
  return text
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*\*(.*?)\*\*/g, '<strong style="color: var(--text); font-weight: 600;">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code style="background: var(--surface-2); padding: 2px 6px; border-radius: 5px; font-family: JetBrains Mono, monospace; font-size: 0.9em; border: 1px solid var(--border); color: var(--accent-h);">$1</code>')
    .replace(/^### (.+)$/gm, '<h3 style="font-size: 1.15rem; font-weight: 700; margin: 16px 0 8px; color: var(--text);">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 style="font-size: 1.25rem; font-weight: 700; margin: 20px 0 10px; color: var(--text);">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 style="font-size: 1.4rem; font-weight: 800; margin: 24px 0 12px; color: var(--text);">$1</h1>')
    .replace(/^\d+\. (.+)$/gm, '<li style="margin-bottom: 4px;">$1</li>')
    .replace(/^[-•] (.+)$/gm, '<li style="margin-bottom: 4px;">$1</li>')
    .replace(/(<li.*<\/li>\n?)+/g, m => `<ul style="padding-left: 20px; margin: 10px 0;">${m}</ul>`)
    .replace(/\n\n/g, '</p><p style="margin-top: 10px;">')
    .replace(/\n/g, '<br/>');
}

interface ContentSegment { type: 'text' | 'code' | 'image-url' | 'math-block'; content: string; language?: string; url?: string; }

function parseMessageContent(content: string | any[]): ContentSegment[] {
  if (typeof content !== 'string') {
    try { content = Array.isArray(content) ? JSON.stringify(content) : String(content); } catch { content = ''; }
  }
  const segments: ContentSegment[] = [];
  const codeBlockRegex = /```(\w*)\s*\n?([\s\S]*?)```/g;
  let lastIndex = 0, match;
  while ((match = codeBlockRegex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      const text = content.slice(lastIndex, match.index).trim();
      if (text) extractInlineSegments(text, segments);
    }
    segments.push({ type: 'code', content: match[2].trim(), language: match[1].toLowerCase() || 'text' });
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < content.length) { const text = content.slice(lastIndex).trim(); if (text) extractInlineSegments(text, segments); }
  if (segments.length === 0) segments.push({ type: 'text', content });
  return segments;
}

function extractInlineSegments(text: string, segments: ContentSegment[]) {
  const pattern = /!\[([^\]]*)\]\(([^)]+)\)|\$\$([\s\S]*?)\$\$/g;
  let last = 0, m;
  while ((m = pattern.exec(text)) !== null) {
    if (m.index > last) { const before = text.slice(last, m.index).trim(); if (before) segments.push({ type: 'text', content: before }); }
    if (m[2] !== undefined) segments.push({ type: 'image-url', content: (m[1] || '').trim(), url: m[2].trim() });
    else if (m[3] !== undefined) segments.push({ type: 'math-block', content: m[3].trim() });
    last = m.index + m[0].length;
  }
  if (last < text.length) { const r = text.slice(last).trim(); if (r) segments.push({ type: 'text', content: r }); }
}

const ImageBlock = memo(function ImageBlock({ src, alt }: { src: string; alt: string }) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  return (
    <div style={{ margin: '14px 0', borderRadius: 12, overflow: 'hidden', border: '1px solid var(--border)', background: 'var(--surface-2)', boxShadow: '0 4px 16px rgba(0,0,0,0.1)' }}>
      <div style={{ position: 'relative', width: '100%', minHeight: status === 'loaded' ? 'auto' : 160, background: 'var(--bg-3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {status === 'loading' && <div style={{ width: 24, height: 24, border: '2px solid var(--border)', borderTopColor: 'var(--accent)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />}
        {status === 'error' && <p style={{ fontSize: 12, color: 'var(--text-3)', padding: 16, textAlign: 'center' }}>{alt || 'Diagram/Image unavailable'}</p>}
        {status !== 'error' && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} style={{ width: '100%', height: 'auto', display: status === 'loaded' ? 'block' : 'none', maxHeight: 380, objectFit: 'contain' }}
            loading="lazy" onLoad={() => setStatus('loaded')} onError={() => setStatus('error')} />
        )}
      </div>
    </div>
  );
});

function CodeBlockRenderer({ code, language }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ margin: '14px 0', borderRadius: 10, overflow: 'hidden', border: '1px solid var(--border)', background: 'var(--bg-3)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 14px', background: 'var(--surface-2)', borderBottom: '1px solid var(--border)' }}>
        <span style={{ fontSize: 11, color: 'var(--accent-h)', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          {language || 'code'}
        </span>
        <button onClick={handleCopy} style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'transparent', border: 'none', color: 'var(--text-3)', fontSize: 11, cursor: 'pointer', padding: '2px 6px', borderRadius: 4 }}>
          {copied ? <><Check size={12} color="var(--emerald)" /> Copied</> : <><Copy size={12} /> Copy</>}
        </button>
      </div>
      <pre style={{ padding: '14px 16px', margin: 0, overflowX: 'auto', fontSize: 12.5, lineHeight: 1.65 }}>
        <code style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--text)' }}>{code}</code>
      </pre>
    </div>
  );
}

function MessageContent({ content, isUser }: { content: string; isUser: boolean }) {
  if (isUser) {
    return <div className="prose-ai" style={{ color: '#ffffff', fontSize: 14, lineHeight: 1.6, fontWeight: 400 }} dangerouslySetInnerHTML={{ __html: `<p>${formatResponse(content)}</p>` }} />;
  }
  const segments = parseMessageContent(content);
  return (
    <div className="prose-ai" style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--text)' }}>
      {segments.map((seg, i) => {
        if (seg.type === 'code') return <CodeBlockRenderer key={i} code={seg.content} language={seg.language} />;
        if (seg.type === 'image-url') return <ImageBlock key={i} src={seg.url!} alt={seg.content} />;
        if (seg.type === 'math-block') return (
          <div key={i} style={{ margin: '12px 0', padding: '14px 20px', background: 'var(--surface-2)', borderRadius: 10, border: '1px solid var(--border)', fontFamily: 'JetBrains Mono, serif', fontSize: 15, textAlign: 'center', overflowX: 'auto', letterSpacing: '0.5px', color: 'var(--text)' }}>
            {seg.content}
          </div>
        );
        return <div key={i} dangerouslySetInnerHTML={{ __html: `<p>${formatResponse(seg.content)}</p>` }} />;
      })}
    </div>
  );
}

const QUICK_PROMPTS = [
  { icon: '⚡', title: "Newton's Laws", text: "Explain Newton's Laws with real-world JEE examples" },
  { icon: '🌿', title: "Photosynthesis", text: "How does photosynthesis and the Calvin Cycle work?" },
  { icon: '🧬', title: "Mitosis vs Meiosis", text: "Detailed tabular difference between mitosis and meiosis" },
  { icon: '📐', title: "Definite Integral", text: "Solve: ∫ (sin x / (sin x + cos x)) dx from 0 to π/2 step by step" },
  { icon: '💡', title: "Ohm's & Kirchhoff's Law", text: "Explain Kirchhoff's current and voltage laws with circuit diagrams" },
  { icon: '🔄', title: "Krebs Cycle", text: "Breakdown of the Citric Acid / Krebs Cycle in simple mnemonic terms" },
];

export default function AITutor() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConvoId, setActiveConvoId] = useState<string | null>(null);
  const [messages, setMessages]           = useState<DisplayMessage[]>([]);
  const [attachments, setAttachments]     = useState<ChatAttachment[]>([]);
  const [isListening, setIsListening]     = useState(false);
  const [isSpeaking, setIsSpeaking]       = useState(false);
  const recognitionRef = useRef<any>(null);
  const [input, setInput]                 = useState('');
  const [subject, setSubject]             = useState('Auto-detect');
  const [loading, setLoading]             = useState(false);
  const [apiKeyMissing, setApiKeyMissing] = useState(false);
  const [sidebarOpen, setSidebarOpen]     = useState(true);
  const [uploadingFile, setUploadingFile] = useState(false);
  const [pendingFile, setPendingFile]     = useState<{ filename: string; text: string } | null>(null);
  const [showMemory, setShowMemory]       = useState(false);
  const [memories, setMemoriesState]      = useState<MemoryItem[]>([]);
  const [editingTitle, setEditingTitle]   = useState(false);
  const [titleInput, setTitleInput]       = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef  = useRef<HTMLTextAreaElement>(null);
  const fileRef   = useRef<HTMLInputElement>(null);

  const loadConversation = useCallback((id: string, list?: Conversation[]) => {
    setActiveConvoId(id);
    setConversations(prev => {
      const pool = list || prev;
      const convo = pool.find(c => c.id === id);
      if (convo) {
        setMessages(convo.messages.map(m => ({ ...m, timestamp: new Date(m.createdAt || m.timestamp || Date.now()) })));
        setAttachments(convo.attachments || []);
      }
      return pool;
    });
    setPendingFile(null);
    setEditingTitle(false);
  }, []);

  useEffect(() => {
    let active = true;
    getAllConversations().then(all => {
      if (!active) return;
      setConversations(all);
      if (all.length > 0) {
        loadConversation(all[0].id, all);
      }
    });

    fetchMemories().then(mems => {
      if (active) setMemoriesState(mems);
    });

    if (typeof window !== 'undefined' && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SR();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-IN';
      recognitionRef.current.onresult = (event: any) => {
        let final = '', interim = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) final += event.results[i][0].transcript;
          else interim += event.results[i][0].transcript;
        }
        const text = final || interim;
        if (text) setInput(prev => prev ? prev + ' ' + text : text);
      };
      recognitionRef.current.onend = () => setIsListening(false);
    }
    return () => { active = false; };
  }, [loadConversation]);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleNewChat = async () => {
    const convo = await createConversation();
    setConversations(prev => [convo, ...prev]);
    setActiveConvoId(convo.id);
    setMessages([]);
    setAttachments([]);
    setPendingFile(null);
    setEditingTitle(false);
    inputRef.current?.focus();
  };

  const handleDeleteConvo = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    await deleteConversation(id);
    const updated = conversations.filter(c => c.id !== id);
    setConversations(updated);
    if (activeConvoId === id) {
      if (updated.length > 0) loadConversation(updated[0].id, updated);
      else handleNewChat();
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    setUploadingFile(true);
    try {
      const formData = new FormData(); formData.append('file', file);
      const res  = await fetch('/api/tutor/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.error) {
        alert(data.error);
      } else {
        const att: ChatAttachment = { filename: data.filename, text: data.text, pageCount: data.pageCount };
        setPendingFile({ filename: data.filename, text: data.text });
        setAttachments(prev => [...prev, att]);
        // Index into pgvector for semantic knowledge retrieval
        fetch('/api/tutor/vector', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'index',
            title: data.filename,
            content: data.text.slice(0, 3000),
            subject: subject !== 'Auto-detect' ? subject : undefined,
            source: 'upload',
          }),
        }).catch(() => {});
      }
    } catch { alert('Failed to upload file.'); }
    setUploadingFile(false);
    if (fileRef.current) fileRef.current.value = '';
  };

  const send = async (text?: string) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;

    let convoId = activeConvoId;
    if (!convoId) {
      const convo = await createConversation(autoTitle(msg));
      setConversations(prev => [convo, ...prev]);
      convoId = convo.id;
      setActiveConvoId(convoId);
    }

    const userMsg: DisplayMessage = { role: 'user', content: msg, timestamp: new Date() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    if (convoId) {
      await appendMessageToConversation(convoId, 'user', msg);
    }

    try {
      const apiMessages = newMessages.map(m => ({ role: m.role, content: m.content }));
      const fileContext = attachments.length > 0
        ? attachments.map(a => `[File: ${a.filename}]\n${a.text}`).join('\n\n---\n\n')
        : undefined;

      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages,
          subject: subject !== 'Auto-detect' ? subject : undefined,
          fileContext,
          userId: 'default_user',
          conversationId: convoId,
        }),
      });

      const data = await res.json();
      const replyContent = data.reply || data.error || 'Could not get a response.';
      const finalMessages = [
        ...newMessages,
        { role: 'assistant' as const, content: replyContent, timestamp: new Date() },
      ];
      setMessages(finalMessages);

      if (convoId) {
        await appendMessageToConversation(convoId, 'assistant', replyContent);
      }

      // Update memories state if LangGraph extracted new persistent student facts
      if (data.newMemories && data.newMemories.length > 0) {
        const refreshed = await fetchMemories();
        setMemoriesState(refreshed);
      }
    } catch {
      const finalMessages = [
        ...newMessages,
        { role: 'assistant' as const, content: 'Network error. Please check your connection.', timestamp: new Date() },
      ];
      setMessages(finalMessages);
    }
    setLoading(false);
  };

  const toggleListen = () => {
    if (isListening) { recognitionRef.current?.stop(); setIsListening(false); }
    else {
      if (recognitionRef.current) { recognitionRef.current.start(); setIsListening(true); }
      else alert("Speech recognition isn't supported in your browser.");
    }
  };

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[*_~`#\[\]]/g, '').replace(/!\[.*?\]\(.*?\)/g, '').replace(/\[IMAGE:.*?\]/g, '').trim();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'en-IN'; utterance.rate = 1.0;
    utterance.onstart = () => setIsSpeaking(true); utterance.onend = () => setIsSpeaking(false); utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => { if ('speechSynthesis' in window) { window.speechSynthesis.cancel(); setIsSpeaking(false); } };

  const handleRenameConvo = () => {
    if (!activeConvoId || !titleInput.trim()) return;
    setConversations(prev => prev.map(c => c.id === activeConvoId ? { ...c, title: titleInput.trim() } : c));
    setEditingTitle(false);
  };

  const activeConvo = conversations.find(c => c.id === activeConvoId);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const checkMobile = () => {
        const mobile = window.innerWidth <= 768;
        setIsMobile(mobile);
        if (mobile) setSidebarOpen(false);
      };
      checkMobile();
      window.addEventListener('resize', checkMobile);
      return () => window.removeEventListener('resize', checkMobile);
    }
  }, []);

  return (
    <div style={{ display: 'flex', height: '100%', background: 'var(--bg)', overflow: 'hidden', position: 'relative' }}>
      {/* Mobile Backdrop for Conversation Sidebar */}
      {isMobile && sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
            zIndex: 45,
          }}
        />
      )}

      {/* Conversation Sidebar */}
      <div style={{
        position: isMobile ? 'absolute' : 'relative',
        top: 0,
        left: 0,
        bottom: isMobile ? 0 : undefined,
        width: sidebarOpen ? (isMobile ? 280 : 270) : 0,
        height: '100%',
        background: 'var(--surface)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRight: sidebarOpen ? '1px solid var(--border)' : 'none',
        display: 'flex',
        flexDirection: 'column',
        transition: 'width 0.28s cubic-bezier(0.16,1,0.3,1)',
        overflow: 'hidden',
        flexShrink: 0,
        zIndex: isMobile ? 50 : 10,
        boxShadow: (isMobile && sidebarOpen) ? '0 16px 40px rgba(0,0,0,0.5)' : 'none',
      }}>
        {/* Top Controls */}
        <div style={{ padding: '14px 12px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 8, flexShrink: 0, alignItems: 'center' }}>
          <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center', fontSize: 13, padding: '8px 12px', borderRadius: 9, boxShadow: '0 4px 12px rgba(99,102,241,0.25)' }} onClick={handleNewChat}>
            <Plus size={14} /> New Chat
          </button>
          <button
            className={`btn ${showMemory ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setShowMemory(!showMemory)}
            title="LangGraph Long-Term Memory Bank"
            style={{ padding: '8px 10px', borderRadius: 9 }}
          >
            <Brain size={15} strokeWidth={2} />
          </button>
        </div>

        {/* Memory Drawer */}
        {showMemory && (
          <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--border)', maxHeight: 210, overflowY: 'auto', background: 'var(--bg-3)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span className="section-label" style={{ color: 'var(--accent-h)', display: 'flex', alignItems: 'center', gap: 5 }}>
                <Brain size={12} /> Student Memory ({memories.length})
              </span>
            </div>
            {memories.length === 0 ? (
              <p style={{ fontSize: 11.5, color: 'var(--text-3)', fontStyle: 'italic', lineHeight: 1.5 }}>
                No persistent memories yet. Concepts you struggle with will be automatically extracted and remembered.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {memories.slice(0, 15).map(m => (
                  <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 6, padding: '5px 8px', borderRadius: 6, background: 'var(--surface)', border: '1px solid var(--border)' }}>
                    <span style={{ fontSize: 11.5, color: 'var(--text-2)', lineHeight: 1.4 }}>{m.fact}</span>
                    <button onClick={async () => { await deleteMemory(m.id); setMemoriesState(prev => prev.filter(x => x.id !== m.id)); }}
                      style={{ background: 'none', border: 'none', color: 'var(--text-3)', cursor: 'pointer', flexShrink: 0, padding: 2 }}>
                      <X size={11} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Conversations List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '10px 8px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {conversations.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '36px 12px' }}>
              <MessageSquare size={22} color="var(--text-3)" style={{ margin: '0 auto 8px', opacity: 0.6 }} />
              <p style={{ fontSize: 12, color: 'var(--text-3)' }}>No conversations yet</p>
            </div>
          ) : (
            conversations.map(c => {
              const isActive = c.id === activeConvoId;
              return (
                <div
                  key={c.id}
                  onClick={() => loadConversation(c.id)}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 10,
                    cursor: 'pointer',
                    background: isActive ? 'var(--accent-dim)' : 'transparent',
                    border: `1px solid ${isActive ? 'rgba(99,102,241,0.3)' : 'transparent'}`,
                    transition: 'all 0.16s ease',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                  }}
                  onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'var(--surface-2)'; }}
                  onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
                >
                  <div style={{ overflow: 'hidden', flex: 1 }}>
                    <p style={{
                      fontSize: 13,
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? 'var(--accent-h)' : 'var(--text)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      marginBottom: 2,
                    }}>
                      {c.title}
                    </p>
                    <p style={{ fontSize: 10.5, color: 'var(--text-3)' }}>
                      {c.messages.length} msgs · {new Date(c.updatedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </p>
                  </div>
                  <button
                    onClick={e => handleDeleteConvo(c.id, e)}
                    style={{ background: 'none', border: 'none', color: 'var(--text-3)', cursor: 'pointer', opacity: 0.5, flexShrink: 0, padding: 3, borderRadius: 4 }}
                    onMouseEnter={e => { (e.currentTarget.style.opacity = '1'); (e.currentTarget.style.color = 'var(--rose)'); }}
                    onMouseLeave={e => { (e.currentTarget.style.opacity = '0.5'); (e.currentTarget.style.color = 'var(--text-3)'); }}
                    title="Delete chat"
                  >
                    <Trash2 size={13} strokeWidth={1.8} />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info in sidebar */}
        <div style={{ padding: '12px 14px', borderTop: '1px solid var(--border)', background: 'var(--surface-2)', display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: 'var(--text-3)' }}>
          <Database size={13} color="var(--emerald)" />
          <span>pgvector RAG Grounded</span>
        </div>
      </div>

      {/* Main Chat Stage */}
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0, height: '100%', position: 'relative' }}>
        {/* Header Bar */}
        <div style={{
          padding: '12px 20px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexShrink: 0,
          background: 'var(--surface)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          zIndex: 5,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0, flex: 1 }}>
            <button className="btn btn-ghost btn-sm" onClick={() => setSidebarOpen(!sidebarOpen)} style={{ padding: '6px 8px' }} title={sidebarOpen ? 'Collapse chat history' : 'Expand chat history'}>
              {sidebarOpen ? <PanelLeftClose size={16} /> : <PanelLeftOpen size={16} />}
            </button>
            <div style={{ minWidth: 0, flex: 1 }}>
              {editingTitle ? (
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <input
                    className="input"
                    style={{ fontSize: 14, padding: '4px 10px', width: 260, height: 32 }}
                    value={titleInput}
                    onChange={e => setTitleInput(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') handleRenameConvo(); if (e.key === 'Escape') setEditingTitle(false); }}
                    autoFocus
                  />
                  <button className="btn btn-ghost btn-xs" onClick={handleRenameConvo}><Check size={13} /></button>
                  <button className="btn btn-ghost btn-xs" onClick={() => setEditingTitle(false)}><X size={13} /></button>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <h1 style={{ fontSize: 16, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontFamily: 'Outfit, sans-serif', fontWeight: 700, margin: 0 }}>
                    {activeConvo?.title || 'AI STEM Tutor'}
                  </h1>
                  {activeConvo && (
                    <button className="btn btn-ghost btn-xs" style={{ padding: '3px 6px', opacity: 0.5 }} onClick={() => { setEditingTitle(true); setTitleInput(activeConvo.title); }} title="Rename conversation">
                      <Pencil size={11} />
                    </button>
                  )}
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--emerald)', display: 'inline-block' }} />
                <p style={{ color: 'var(--text-3)', fontSize: 11, margin: 0 }}>
                  StepFun 3.5 Flash · Neon pgvector Vector Search Grounding
                </p>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexShrink: 0 }}>
            <div style={{ position: 'relative' }}>
              <select
                className="input"
                style={{ width: 'auto', fontSize: 12.5, padding: '6px 12px', height: 34, borderRadius: 8, cursor: 'pointer', background: 'var(--surface-2)' }}
                value={subject}
                onChange={e => setSubject(e.target.value)}
              >
                <option>Auto-detect</option>
                {SUBJECTS.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Attachments Pill Bar */}
        {attachments.length > 0 && (
          <div style={{ padding: '8px 20px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 8, flexWrap: 'wrap', background: 'var(--surface-2)', flexShrink: 0, alignItems: 'center' }}>
            <span style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600, textTransform: 'uppercase' }}>Grounding Documents:</span>
            {attachments.map((att, i) => (
              <div key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px', borderRadius: 100, background: 'var(--accent-dim)', border: '1px solid rgba(99,102,241,0.25)', fontSize: 12, color: 'var(--accent-h)', fontWeight: 500 }}>
                <Paperclip size={12} /> {att.filename}{att.pageCount ? ` (${att.pageCount}p)` : ''}
                <button onClick={() => { const na = attachments.filter((_, j) => j !== i); setAttachments(na); }}
                  style={{ background: 'none', border: 'none', color: 'var(--text-3)', cursor: 'pointer', padding: 2, display: 'flex' }}>
                  <X size={11} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Connection Warning */}
        {apiKeyMissing && (
          <div style={{ padding: '8px 20px', background: 'var(--amber-dim)', borderBottom: '1px solid var(--amber)', flexShrink: 0 }}>
            <p style={{ fontSize: 12.5, color: 'var(--amber)', margin: 0 }}>
              Connection configuration warning — check OPENROUTER_API_KEY in .env.local.
            </p>
          </div>
        )}

        {/* Chat History View */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 'clamp(14px, 3vw, 24px) clamp(12px, 3vw, 28px)', display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Empty State / Welcome Screen */}
          {messages.length === 0 && (
            <div style={{ maxWidth: 720, margin: '14px auto', width: '100%' }}>
              <div style={{ textAlign: 'center', marginBottom: 28 }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 16,
                  background: 'var(--accent-grad)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 14px',
                  boxShadow: '0 8px 24px rgba(99,102,241,0.3)',
                }}>
                  <Sparkles size={26} color="#ffffff" strokeWidth={2} />
                </div>
                <h2 style={{ fontSize: 'clamp(20px, 4vw, 24px)', fontWeight: 800, fontFamily: 'Outfit, sans-serif', marginBottom: 8 }}>
                  How can PrepPro assist your prep today?
                </h2>
                <p style={{ color: 'var(--text-2)', fontSize: 13.5, maxWidth: 460, margin: '0 auto', lineHeight: 1.6 }}>
                  Deep conceptual breakdowns with verified equations, NCERT citations, and persistent memory across your study cycle.
                </p>
              </div>

              <div className="section-label" style={{ textAlign: 'center', marginBottom: 14, color: 'var(--text-3)' }}>
                Recommended Inquiries
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 10 }}>
                {QUICK_PROMPTS.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => send(p.text)}
                    className="card-interactive"
                    style={{
                      padding: '14px 16px',
                      borderRadius: 12,
                      border: '1px solid var(--border)',
                      background: 'var(--surface)',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 12,
                    }}
                  >
                    <span style={{ fontSize: 20 }}>{p.icon}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 2 }}>{p.title}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-3)', lineHeight: 1.4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.text}</div>
                    </div>
                    <ArrowUpRight size={14} color="var(--text-3)" style={{ flexShrink: 0, marginTop: 2 }} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          {messages.map((m, i) => {
            const isUser = m.role === 'user';
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: 12,
                  alignItems: 'flex-start',
                  flexDirection: isUser ? 'row-reverse' : 'row',
                  animation: 'fadeUp 0.3s ease forwards',
                  maxWidth: '100%',
                }}
              >
                {/* Avatar */}
                <div style={{
                  width: 32,
                  height: 32,
                  borderRadius: 10,
                  background: isUser ? 'var(--accent-grad)' : 'var(--surface-2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  border: isUser ? 'none' : '1px solid var(--border)',
                  boxShadow: isUser ? '0 4px 12px rgba(99,102,241,0.25)' : 'none',
                }}>
                  {isUser
                    ? <UserIcon size={16} color="#ffffff" strokeWidth={2.2} />
                    : <Bot size={17} color="var(--accent-h)" strokeWidth={2} />
                  }
                </div>

                {/* Bubble Container */}
                <div style={{
                  maxWidth: '82%',
                  padding: isUser ? '12px 18px' : '16px 20px',
                  borderRadius: isUser ? '18px 4px 18px 18px' : '4px 18px 18px 18px',
                  background: isUser ? 'var(--accent-grad)' : 'var(--surface)',
                  border: isUser ? 'none' : '1px solid var(--border)',
                  boxShadow: isUser ? '0 4px 18px rgba(99,102,241,0.22)' : '0 2px 12px rgba(0,0,0,0.04)',
                }}>
                  <MessageContent content={m.content} isUser={isUser} />

                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: 10,
                    paddingTop: 8,
                    borderTop: isUser ? '1px solid rgba(255,255,255,0.15)' : '1px solid var(--border)',
                  }}>
                    <span style={{ fontSize: 10.5, color: isUser ? 'rgba(255,255,255,0.65)' : 'var(--text-3)' }}>
                      {m.timestamp.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                    </span>

                    {!isUser && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <button
                          onClick={() => isSpeaking ? stopSpeaking() : speakText(m.content)}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            color: isSpeaking ? 'var(--accent)' : 'var(--text-3)',
                            padding: '2px 6px',
                            borderRadius: 4,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 4,
                            fontSize: 11,
                          }}
                          title={isSpeaking ? 'Stop vocalizer' : 'Listen via TTS'}
                        >
                          {isSpeaking ? <><VolumeX size={13} /> Stop</> : <><Volume2 size={13} /> Read Aloud</>}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Loading indicator */}
          {loading && (
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{
                width: 32, height: 32, borderRadius: 10,
                background: 'var(--surface-2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '1px solid var(--border)',
              }}>
                <Bot size={17} color="var(--accent-h)" strokeWidth={2} />
              </div>
              <div style={{
                padding: '14px 20px',
                borderRadius: '4px 18px 18px 18px',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                display: 'flex',
                gap: 6,
                alignItems: 'center',
              }}>
                <span className="dot" /><span className="dot" /><span className="dot" />
                <span style={{ fontSize: 12, color: 'var(--text-3)', marginLeft: 8 }}>Thinking & Grounding with RAG...</span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Pending File Ingestion Alert */}
        {pendingFile && (
          <div style={{ padding: '8px 24px', background: 'var(--surface-2)', borderTop: '1px solid var(--border)', flexShrink: 0 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 14px', borderRadius: 8, background: 'var(--emerald-dim)', border: '1px solid rgba(16,185,129,0.25)', fontSize: 12.5, color: 'var(--emerald)' }}>
              <Check size={14} /> &quot;{pendingFile.filename}&quot; indexed — ask anything about this document.
              <button onClick={() => setPendingFile(null)} style={{ background: 'none', border: 'none', color: 'var(--emerald)', cursor: 'pointer', padding: 2, display: 'flex' }}><X size={12} /></button>
            </div>
          </div>
        )}

        {/* Floating Input Dock */}
        <div style={{
          padding: `10px clamp(10px, 3vw, 20px) ${isMobile ? 68 : 12}px`,
          borderTop: '1px solid var(--border)',
          flexShrink: 0,
          background: 'var(--surface)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}>
          <div style={{
            display: 'flex',
            gap: 8,
            alignItems: 'flex-end',
            background: 'var(--bg-3)',
            borderRadius: 14,
            padding: '8px 12px',
            border: '1px solid var(--border)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.05)',
          }}>
            <input ref={fileRef} type="file" accept=".pdf,.txt,.md,.csv,.json,.xml,.html" onChange={handleFileUpload} style={{ display: 'none' }} />

            <button
              className="btn btn-ghost"
              style={{ height: 38, width: 38, padding: 0, borderRadius: 10, flexShrink: 0, color: uploadingFile ? 'var(--amber)' : 'var(--text-2)' }}
              onClick={() => fileRef.current?.click()}
              disabled={uploadingFile}
              title="Attach PDF, notes or assignment"
            >
              {uploadingFile ? <Loader2 size={16} className="spin" /> : <Paperclip size={16} strokeWidth={2} />}
            </button>

            <textarea
              ref={inputRef}
              rows={1}
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: 'var(--text)',
                fontSize: 14,
                fontFamily: 'Inter, sans-serif',
                resize: 'none',
                minHeight: 26,
                maxHeight: 140,
                lineHeight: 1.5,
                padding: '6px 4px',
              }}
              placeholder={isListening ? 'Listening to voice...' : 'Ask a STEM question, request derivations, or explore concepts... (Shift+Enter for newline)'}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
            />

            <button
              className="btn btn-ghost"
              style={{
                height: 38, width: 38, padding: 0, borderRadius: 10, flexShrink: 0,
                color: isListening ? '#ffffff' : 'var(--text-2)',
                background: isListening ? 'var(--rose)' : 'transparent',
                boxShadow: isListening ? '0 0 12px rgba(244,63,94,0.5)' : 'none',
              }}
              onClick={toggleListen}
              title={isListening ? 'Stop recording' : 'Dictate question via voice'}
            >
              {isListening ? <MicOff size={16} strokeWidth={2} /> : <Mic size={16} strokeWidth={2} />}
            </button>

            <button
              className="btn btn-primary"
              style={{ height: 38, width: 44, padding: 0, borderRadius: 10, justifyContent: 'center', flexShrink: 0 }}
              onClick={() => send()}
              disabled={loading || !input.trim()}
              title="Send message"
            >
              <Send size={15} strokeWidth={2} />
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, padding: '0 4px', fontSize: 11, color: 'var(--text-3)' }}>
            <span>StepFun 3.5 Flash · RAG Vector-Grounding Active</span>
            <span>{attachments.length > 0 ? `${attachments.length} attachment(s)` : 'PDF/Text Grounding Ready'} · {memories.length} facts in memory</span>
          </div>
        </div>
      </div>
    </div>
  );
}
