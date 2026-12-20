
import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Search, Plus, Send, Paperclip, Mic, MoreHorizontal, ArrowLeft, ShieldCheck, Sparkles, Users, MessageCircle, Settings, Image as ImageIcon } from 'lucide-react';
import './style.css';

const initialChats = [
  { id: 1, name: 'Александр', avatar: 'А', color: 'blue', preview: 'Отлично, тогда договорились!', time: '12:42', unread: 2, online: true, messages: [{ id: 1, from: 'them', text: 'Привет! Как продвигается GetX?', time: '12:38' }, { id: 2, from: 'me', text: 'Уже начинаем собирать основу 🚀', time: '12:40' }, { id: 3, from: 'them', text: 'Отлично, тогда договорились!', time: '12:42' }] },
  { id: 2, name: 'Команда GetX', avatar: 'G', color: 'violet', preview: 'Новый дизайн выглядит круто', time: '11:18', unread: 0, group: true, messages: [{ id: 1, from: 'them', text: 'Новый дизайн выглядит круто', time: '11:18' }] },
  { id: 3, name: 'Мария', avatar: 'М', color: 'pink', preview: 'Отправила фотографии', time: 'Вчера', unread: 0, messages: [{ id: 1, from: 'them', text: 'Отправила фотографии', time: 'Вчера' }] },
  { id: 4, name: 'Избранное', avatar: '★', color: 'gold', preview: 'Личные заметки', time: 'Пн', unread: 0, messages: [{ id: 1, from: 'me', text: 'Добро пожаловать в GetX!', time: 'Пн' }] },
];

function App() {
  const [chats, setChats] = useState(initialChats);
  const [activeId, setActiveId] = useState(1);
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');
  const [mobileChat, setMobileChat] = useState(false);
  const active = chats.find(c => c.id === activeId) || chats[0];
  const filtered = useMemo(() => chats.filter(c => c.name.toLowerCase().includes(query.toLowerCase())), [chats, query]);

  function openChat(id) { setActiveId(id); setMobileChat(true); setChats(prev => prev.map(c => c.id === id ? { ...c, unread: 0 } : c)); }
  function sendMessage(e) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const now = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    setChats(prev => prev.map(c => c.id === activeId ? { ...c, preview: text, time: now, messages: [...c.messages, { id: Date.now(), from: 'me', text, time: now }] } : c));
    setDraft('');
  }

  return <main className="app-shell">
    <aside className={`sidebar ${mobileChat ? 'hide-mobile' : ''}`}>
      <header className="brandbar"><div className="brand-mark">X</div><div><div className="brand-name">Get<span>X</span></div><div className="brand-caption">ОБЩЕНИЕ БЕЗ ГРАНИЦ</div></div><button className="icon-btn add-btn" aria-label="Новый чат"><Plus size={19}/></button></header>
      <div className="profile-strip"><div className="my-avatar">Я<span className="online-dot"/></div><div className="profile-copy"><b>Мой профиль</b><small>На связи</small></div><button className="icon-btn" aria-label="Настройки"><Settings size={18}/></button></div>
      <div className="section-label">СООБЩЕНИЯ <span>{chats.length}</span></div>
      <label className="searchbox"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Поиск чатов" /></label>
      <div className="chat-list">{filtered.map(chat => <button key={chat.id} className={`chat-item ${activeId === chat.id ? 'selected' : ''}`} onClick={() => openChat(chat.id)}><div className={`avatar ${chat.color}`}>{chat.avatar}{chat.online && <i/>}</div><div className="chat-info"><div className="chat-line"><b>{chat.name}</b><time>{chat.time}</time></div><div className="chat-line"><p>{chat.preview}</p>{chat.unread > 0 && <span className="unread">{chat.unread}</span>}</div></div></button>)}{filtered.length === 0 && <p className="empty-search">Ничего не найдено</p>}</div>
      <footer className="sidebar-footer"><div className="lock-icon"><ShieldCheck size={17}/></div><div><b>GetLock</b><small>Защита переписки — в разработке</small></div><span className="soon">СКОРО</span></footer>
    </aside>

    <section className={`conversation ${mobileChat ? 'show-mobile' : ''}`}>
      <header className="chat-header"><button className="icon-btn back-btn" onClick={() => setMobileChat(false)} aria-label="Назад"><ArrowLeft size={20}/></button><div className={`avatar small ${active.color}`}>{active.avatar}</div><div className="header-person"><b>{active.name}</b><small>{active.online ? '● В сети' : active.group ? 'Групповой чат' : 'Был(а) недавно'}</small></div><div className="header-actions"><button className="icon-btn" aria-label="ИИ-помощник"><Sparkles size={18}/></button><button className="icon-btn" aria-label="Ещё"><MoreHorizontal size={20}/></button></div></header>
      <div className="messages-area"><div className="date-pill">СЕГОДНЯ</div>{active.messages.map(msg => <div key={msg.id} className={`message-row ${msg.from === 'me' ? 'mine' : ''}`}><div className="bubble">{msg.text}<time>{msg.time}{msg.from === 'me' && <span className="ticks"> ✓✓</span>}</time></div></div>)}<div className="encryption-note"><ShieldCheck size={14}/> GetX — пространство для общения</div></div>
      <form className="composer" onSubmit={sendMessage}><button type="button" className="icon-btn attach" aria-label="Прикрепить файл"><Paperclip size={19}/></button><input value={draft} onChange={e => setDraft(e.target.value)} placeholder="Написать сообщение..."/><button type="button" className="icon-btn attach" aria-label="Изображение"><ImageIcon size={18}/></button><button type="submit" className="send-btn" aria-label="Отправить"><Send size={18}/></button></form>
      <div className="prototype-note">Предварительный интерфейс · сообщения пока хранятся только в памяти этой страницы</div>
    </section>

    <nav className="mobile-nav"><button className="nav-active"><MessageCircle size={19}/>Чаты</button><button><Users size={19}/>Контакты</button><button><Sparkles size={19}/>eye.ai</button><button><Settings size={19}/>Настройки</button></nav>
  </main>;
}

createRoot(document.getElementById('root')).render(<App/>);
