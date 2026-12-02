import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Send, CheckCircle2, Shield } from 'lucide-react';
import { MEETINGS } from '../data/content';

export const RencontrerPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('question');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 sm:py-14 space-y-14">
      <header className="space-y-4">
        <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-900">
          Rencontre humaine & Écoute
        </span>
        <h1 className="font-serif-heading text-3xl sm:text-4xl font-bold text-stone-900">
          Rencontrer et poser vos questions
        </h1>
        <p className="text-lg text-stone-600 leading-relaxed">
          Participez à une réunion de discussion près de chez vous ou en ligne, ou écrivez-nous
          librement en toute confidentialité.
        </p>
      </header>

      {/* Calendrier des activités */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5">
          <Calendar className="h-6 w-6 text-emerald-700" aria-hidden="true" />
          <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
            Calendrier des prochaines rencontres
          </h2>
        </div>

        <div className="space-y-4">
          {MEETINGS.map((m) => (
            <div
              key={m.id}
              className="rounded-2xl border border-stone-200 bg-white p-6 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-medium text-emerald-900">
                  {m.format}
                </span>
                <span className="text-sm font-medium text-stone-700">{m.date}</span>
              </div>
              <h3 className="font-serif-heading text-xl font-semibold text-stone-900">
                {m.title}
              </h3>
              <p className="text-stone-600 leading-relaxed">{m.description}</p>
              <div className="flex flex-wrap gap-4 pt-2 text-sm text-stone-500">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  {m.time}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  {m.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Formulaire de contact / question modéré */}
      <section id="contact" className="scroll-mt-24 space-y-6">
        <div>
          <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
            Poser une question ou demander un contact local
          </h2>
          <p className="mt-1 text-stone-600">
            Votre message est lu avec respect et confidentialité par un membre modérateur de l’équipe.
          </p>
        </div>

        {submitted ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8 text-center space-y-3">
            <CheckCircle2 className="h-10 w-10 text-emerald-700 mx-auto" aria-hidden="true" />
            <h3 className="font-serif-heading text-xl font-semibold text-stone-900">
              Merci pour votre message
            </h3>
            <p className="text-stone-700 max-w-lg mx-auto">
              Votre demande a bien été enregistrée. Un membre de l’équipe vous répondra
              avec attention dans les meilleurs délais.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-2 inline-flex items-center rounded-xl border border-emerald-300 bg-white px-4 py-2 text-sm font-medium text-emerald-800 hover:bg-emerald-50"
            >
              Envoyer un autre message
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-stone-800 mb-1.5">
                  Prénom ou pseudonyme (facultatif)
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex. : Camille"
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-stone-900 focus:border-emerald-700 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-stone-800 mb-1.5">
                  Adresse e-mail <span className="text-rose-700">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vous@exemple.fr"
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-stone-900 focus:border-emerald-700 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-topic" className="block text-sm font-medium text-stone-800 mb-1.5">
                Objet de votre message
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-stone-900 bg-white focus:border-emerald-700 focus:outline-none"
              >
                <option value="question">Poser une question sur le bouddhisme ou la pratique</option>
                <option value="reunion">Participer à une réunion de discussion</option>
                <option value="contact-local">Être mis en relation avec un groupe local</option>
                <option value="temoignage">Proposer ou modifier/supprimer un témoignage</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-stone-800 mb-1.5">
                Votre message <span className="text-rose-700">*</span>
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Écrivez librement votre question ou votre demande…"
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-stone-900 focus:border-emerald-700 focus:outline-none"
              />
            </div>

            <div className="flex items-start gap-2.5 text-xs text-stone-500 bg-stone-50 p-3 rounded-xl">
              <Shield className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Collecte minimale : votre adresse e-mail est utilisée uniquement pour vous répondre.
                Elle n’est jamais partagée, vendue ni utilisée à des fins commerciales.
              </p>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-medium text-white hover:bg-emerald-900 transition-colors"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Envoyer mon message
            </button>
          </form>
        )}
      </section>
    </div>
  );
};
