// Conversation persistence backed by PostgreSQL / Database API (no localStorage)

export interface ChatMessage {
  id?: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp?: string;
  createdAt?: string;
}

export interface ChatAttachment {
  id?: string;
  filename: string;
  text: string;
  pageCount?: number;
}

export interface Conversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  attachments: ChatAttachment[];
  createdAt: string;
  updatedAt: string;
}

// In-memory cache for ultra-fast local responsiveness while syncing with DB
let cachedConversations: Conversation[] = [];
let hasFetched = false;

export async function getAllConversations(): Promise<Conversation[]> {
  try {
    const res = await fetch('/api/tutor/chat', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      cachedConversations = (data.conversations || []).map((c: any) => ({
        id: c.id,
        title: c.title,
        messages: (c.messages || []).map((m: any) => ({
          id: m.id,
          role: m.role,
          content: m.content,
          timestamp: m.createdAt,
          createdAt: m.createdAt,
        })),
        attachments: c.attachments || [],
        createdAt: c.createdAt,
        updatedAt: c.updatedAt,
      }));
      hasFetched = true;
    }
  } catch (err) {
    console.error('getAllConversations error:', err);
  }
  return cachedConversations;
}

export function getCachedConversations(): Conversation[] {
  return cachedConversations;
}

export async function createConversation(title?: string): Promise<Conversation> {
  const convoTitle = title || 'New Conversation';
  try {
    const res = await fetch('/api/tutor/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'create', title: convoTitle }),
    });
    if (res.ok) {
      const data = await res.json();
      const newConvo: Conversation = {
        id: data.conversation.id,
        title: data.conversation.title,
        messages: [],
        attachments: [],
        createdAt: data.conversation.createdAt,
        updatedAt: data.conversation.updatedAt,
      };
      cachedConversations.unshift(newConvo);
      return newConvo;
    }
  } catch (err) {
    console.error('createConversation error:', err);
  }

  // Graceful local creation
  const now = new Date().toISOString();
  const fallback: Conversation = {
    id: `convo_${Date.now()}`,
    title: convoTitle,
    messages: [],
    attachments: [],
    createdAt: now,
    updatedAt: now,
  };
  cachedConversations.unshift(fallback);
  return fallback;
}

export async function appendMessageToConversation(
  conversationId: string,
  role: 'user' | 'assistant',
  content: string
): Promise<ChatMessage> {
  const msg: ChatMessage = {
    role,
    content,
    timestamp: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  };

  // Optimistically update cache
  const convo = cachedConversations.find(c => c.id === conversationId);
  if (convo) {
    convo.messages.push(msg);
    convo.updatedAt = new Date().toISOString();
  }

  // Sync to database
  try {
    const res = await fetch('/api/tutor/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'message',
        conversationId,
        role,
        content,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.message?.id) {
        msg.id = data.message.id;
      }
    }
  } catch (err) {
    console.error('appendMessageToConversation error:', err);
  }

  return msg;
}

export async function deleteConversation(id: string): Promise<void> {
  cachedConversations = cachedConversations.filter(c => c.id !== id);
  try {
    await fetch(`/api/tutor/chat?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
  } catch (err) {
    console.error('deleteConversation error:', err);
  }
}

export function autoTitle(firstMessage: string): string {
  const clean = firstMessage.replace(/\n/g, ' ').trim();
  if (clean.length <= 40) return clean;
  return clean.slice(0, 40).trim() + '…';
}
