import React, { useRef, useState } from 'react';
import { useLang } from '../../context/LangContext';
import { PROJECT_MEDIA } from '../../data/assets';

export function RagLiveWidget() {
  const { lang } = useLang();
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const listRef = useRef(null);

  const scrollToEnd = () => {
    requestAnimationFrame(() => {
      if (listRef.current) {
        listRef.current.scrollTop = listRef.current.scrollHeight;
      }
    });
  };

  const ask = async (e) => {
    e.preventDefault();
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    const userCount = messages.filter((m) => m.role === 'user').length;
    setMessages((prev) => [...prev, { role: 'user', content: trimmed }]);
    setQuestion('');
    setLoading(true);
    scrollToEnd();

    const fetchAnswer = async () => {
      try {
        const response = await fetch('/api/vera-qa', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question: trimmed, history: [] }),
        });
        const data = await response.json();
        return { response, data };
      } catch (error) {
        return { error };
      }
    };

    let result = await fetchAnswer();
    if (userCount === 0 && (result.error || !result.response.ok)) {
      result = await fetchAnswer();
    }

    if (result.error) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: lang === 'en' ? 'Connection failed. Please try again.' : 'Bağlantı kurulamadı, lütfen tekrar deneyin.',
        },
      ]);
    } else if (result.response.ok && result.data?.answer) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: result.data.answer,
          sources: result.data.sources || [],
        },
      ]);
    } else {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            result.data?.error?.message ||
            (lang === 'en' ? 'Something went wrong. Please try again.' : 'Bir hata oluştu, lütfen tekrar deneyin.'),
        },
      ]);
    }

    setLoading(false);
    scrollToEnd();
  };

  return (
    <>
      <div className="artifact-box" style={{ padding: 0, overflow: 'hidden' }}>
        <img
          src={PROJECT_MEDIA.rag.screenshot}
          alt={lang === 'en' ? 'RAG Assistant interface' : 'RAG Assistant arayüzü'}
          loading="lazy"
          style={{ width: '100%', height: 'auto' }}
        />
      </div>

      <div className="artifact-box">
        <div className="artifact-title">
          <span>{lang === 'en' ? 'Live Proxy Demo — Ask the Assistant' : 'Canlı Proxy Demo — Asistana Sor'}</span>
          <span>/api/vera-qa</span>
        </div>

        <div ref={listRef} className="rag-messages" aria-live="polite">
          {messages.length === 0 ? (
            <p className="rag-empty">
              {lang === 'en'
                ? 'Type a question below to query the local RAG backend through the authenticated proxy.'
                : 'Kimlik doğrulamalı proxy üzerinden yerel RAG sistemine soru göndermek için aşağıya yazın.'}
            </p>
          ) : (
            messages.map((msg, i) => (
              <div key={i} className={`rag-msg rag-msg--${msg.role}`}>
                <div>{msg.content}</div>
                {msg.sources && msg.sources.length > 0 && (
                  <div className="rag-sources">
                    {msg.sources.map((src, idx) => (
                      <div key={idx}>
                        •{' '}
                        {src.url ? (
                          <a href={src.url} target="_blank" rel="noopener noreferrer">
                            {src.title}
                          </a>
                        ) : (
                          src.title
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
          {loading && (
            <div className="rag-msg rag-msg--assistant" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
              {lang === 'en' ? 'Generating answer…' : 'Yanıt üretiliyor…'}
            </div>
          )}
        </div>

        <form className="rag-form" onSubmit={ask}>
          <label htmlFor="rag-question-input" className="visually-hidden">
            {lang === 'en' ? 'Ask a question' : 'Soru yazın'}
          </label>
          <input
            id="rag-question-input"
            type="text"
            maxLength={1000}
            required
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={lang === 'en' ? 'Type a question…' : 'Bir soru yazın…'}
          />
          <button type="submit" className="btn-solid" disabled={loading}>
            {loading ? '…' : lang === 'en' ? 'Send' : 'Gönder'}
          </button>
        </form>

        <p className="rag-note">
          {lang === 'en'
            ? 'The first question is slower than the rest, since the model is being loaded into memory.'
            : 'İlk soru, modelin belleğe yüklenmesi nedeniyle sonrakilerden yavaş yanıtlanır.'}
        </p>
      </div>
    </>
  );
}
