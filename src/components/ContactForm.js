'use client';

import { useState } from 'react';

const initialState = {
  nome: '',
  email: '',
  azienda: '',
  messaggio: ''
};

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState({ type: null, message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/consultazione', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        throw new Error('Errore durante l\'invio. Riprova.');
      }

      setStatus({ type: 'success', message: 'Richiesta inviata! Ti ricontatteremo entro 24 ore.' });
      setForm(initialState);
    } catch (error) {
      setStatus({ type: 'error', message: error.message || 'Qualcosa è andato storto. Riprova più tardi.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-6">
      <div className="space-y-2">
        <label htmlFor="nome" className="text-sm font-medium text-slate-200">
          Nome e cognome
        </label>
        <input
          id="nome"
          name="nome"
          value={form.nome}
          onChange={handleChange}
          placeholder="Come ti chiami?"
          required
          className="w-full rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm text-white outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-500/30"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium text-slate-200">
          Email di contatto
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="dario@azienda.it"
          required
          className="w-full rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm text-white outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-500/30"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="azienda" className="text-sm font-medium text-slate-200">
          Azienda / Brand
        </label>
        <input
          id="azienda"
          name="azienda"
          value={form.azienda}
          onChange={handleChange}
          placeholder="Nome della tua azienda"
          className="w-full rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm text-white outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-500/30"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="messaggio" className="text-sm font-medium text-slate-200">
          Obiettivi e sfide
        </label>
        <textarea
          id="messaggio"
          name="messaggio"
          value={form.messaggio}
          onChange={handleChange}
          placeholder="Raccontaci in breve che cosa vuoi potenziare con l'AI."
          rows={5}
          required
          className="w-full rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm text-white outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-500/30"
        />
      </div>

      {status.message && (
        <p
          className={`rounded-2xl border px-4 py-3 text-sm ${
            status.type === 'success'
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
              : 'border-red-500/30 bg-red-500/10 text-red-200'
          }`}
        >
          {status.message}
        </p>
      )}

      <button type="submit" className="btn-primary w-full" disabled={isSubmitting}>
        {isSubmitting ? 'Invio in corso…' : 'Richiedi una consulenza gratuita'}
      </button>

      <p className="text-xs text-slate-400">
        Compilando il form accetti la nostra{' '}
        <a href="#privacy" className="text-brand-300 underline decoration-dotted">informativa privacy</a> e riceverai una risposta entro 1 giorno lavorativo.
      </p>
    </form>
  );
}
