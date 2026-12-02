import React from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  Sprout,
  BookOpen,
  ArrowRight,
  Calendar,
  MessageCircleHeart,
  Quote,
} from 'lucide-react';
import {
  DAILY_ARTICLES,
  TESTIMONIES,
  FEATURED_QUOTE,
  MEETINGS,
} from '../data/content';

export const HomePage: React.FC = () => {
  const featuredArticle = DAILY_ARTICLES[0];
  const featuredTestimony = TESTIMONIES[0];
  const upcomingMeetings = MEETINGS.slice(0, 2);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-emerald-50/70 via-[#FAF8F5] to-[#FAF8F5] border-b border-stone-200/60">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-14 sm:py-20 text-center">
          <p className="inline-block rounded-full bg-emerald-100/80 px-3.5 py-1 text-xs sm:text-sm font-medium text-emerald-900 mb-5">
            Bouddhisme de Nichiren · Tradition de la SGI
          </p>
          <h1 className="font-serif-heading text-3xl sm:text-5xl font-bold text-stone-900 tracking-tight leading-tight">
            Le potentiel de la vie
          </h1>
          <p className="mt-4 text-lg sm:text-2xl font-medium text-emerald-900 max-w-3xl mx-auto">
            Transformer sa vie, développer sa sagesse et contribuer à la paix
          </p>
          <p className="mt-4 text-base sm:text-lg text-stone-600 max-w-2xl mx-auto leading-relaxed">
            Découvrez la pratique du bouddhisme de Nichiren dans la tradition de la SGI :
            ses principes, ses expériences humaines et ses moyens de progresser au quotidien.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/pratiquer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm sm:text-base font-medium text-white shadow-xs hover:bg-emerald-900 transition-colors"
            >
              Commencer ici
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/rencontrer#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm sm:text-base font-medium text-stone-800 hover:bg-stone-50 transition-colors"
            >
              <MessageCircleHeart className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              Poser une question
            </Link>
          </div>
        </div>
      </section>

      {/* Trois parcours principaux */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-serif-heading text-2xl sm:text-3xl font-semibold text-stone-900">
            Choisissez votre parcours
          </h2>
          <p className="mt-2 text-stone-600">
            Un chemin progressif, à votre rythme, sans prérequis ni obligation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/decouvrir"
            className="group rounded-2xl border border-stone-200 bg-white p-6 sm:p-7 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 mb-5">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-serif-heading text-xl font-semibold text-stone-900 group-hover:text-emerald-800 transition-colors">
                Je découvre
              </h3>
              <p className="mt-2 text-stone-600 text-sm sm:text-base leading-relaxed">
                Qu’est-ce que le bouddhisme de Nichiren ? Comprendre les bases simplement :
                Nam-myoho-renge-kyo, l’état de bouddha, la cause et l’effet.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-800">
              Explorer les fondements
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </span>
          </Link>

          <Link
            to="/pratiquer"
            className="group rounded-2xl border border-stone-200 bg-white p-6 sm:p-7 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-800 mb-5">
                <Sprout className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-serif-heading text-xl font-semibold text-stone-900 group-hover:text-emerald-800 transition-colors">
                Je commence
              </h3>
              <p className="mt-2 text-stone-600 text-sm sm:text-base leading-relaxed">
                Comment pratiquer concrètement ? Les premiers pas, le daimoku, le gongyo,
                participer à une réunion et poser vos questions.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-800">
              Guide du débutant
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </span>
          </Link>

          <Link
            to="/etudier"
            className="group rounded-2xl border border-stone-200 bg-white p-6 sm:p-7 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-stone-100 text-stone-800 mb-5">
                <BookOpen className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-serif-heading text-xl font-semibold text-stone-900 group-hover:text-emerald-800 transition-colors">
                J’approfondis
              </h3>
              <p className="mt-2 text-stone-600 text-sm sm:text-base leading-relaxed">
                Où puis-je étudier davantage ? Textes de Nichiren, conférences, glossaire
                et sources officielles vérifiées.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-800">
              Accéder à l’étude
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      {/* Citation étudiée */}
      <section className="bg-emerald-900 text-white py-12 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <Quote className="h-8 w-8 text-emerald-300 mx-auto mb-4" aria-hidden="true" />
          <blockquote className="font-serif-heading text-xl sm:text-2xl italic leading-relaxed">
            « {FEATURED_QUOTE.text} »
          </blockquote>
          <p className="mt-4 text-sm sm:text-base text-emerald-100 font-medium">
            {FEATURED_QUOTE.author} — <span className="font-normal">{FEATURED_QUOTE.source}</span>
          </p>
          <span className="mt-2 inline-block rounded-full bg-emerald-800 px-3 py-0.5 text-xs text-emerald-200">
            {FEATURED_QUOTE.sourceType}
          </span>
        </div>
      </section>

      {/* Contenus mis en avant : Article + Témoignage */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Article pédagogique récent */}
          <article className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-medium text-emerald-800 mb-3">
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5">
                  Vivre au quotidien · {featuredArticle.category}
                </span>
                <span className="text-stone-500">{featuredArticle.readTime}</span>
              </div>
              <h2 className="font-serif-heading text-xl sm:text-2xl font-semibold text-stone-900">
                {featuredArticle.title}
              </h2>
              <p className="mt-3 text-stone-600 leading-relaxed">
                {featuredArticle.summary}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between">
              <span className="text-xs text-stone-500">{featuredArticle.date}</span>
              <Link
                to={`/vivre#${featuredArticle.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-800 hover:underline"
              >
                Lire l’article
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Témoignage mis en avant */}
          <article className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-medium text-amber-900 mb-3">
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5">
                  Témoignage · {featuredTestimony.theme}
                </span>
                <span className="text-stone-500">{featuredTestimony.date}</span>
              </div>
              <h2 className="font-serif-heading text-xl sm:text-2xl font-semibold text-stone-900">
                {featuredTestimony.title}
              </h2>
              <p className="mt-3 text-stone-600 leading-relaxed line-clamp-3">
                {featuredTestimony.situation}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between">
              <span className="text-xs text-stone-500">{featuredTestimony.author}</span>
              <Link
                to={`/temoignages#${featuredTestimony.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-800 hover:underline"
              >
                Lire le témoignage
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* Prochaines rencontres & Contact */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-8">
        <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-serif-heading text-2xl font-semibold text-stone-900 flex items-center gap-2.5">
                <Calendar className="h-6 w-6 text-emerald-700" aria-hidden="true" />
                Prochaines rencontres
              </h2>
              <p className="mt-1 text-sm text-stone-600">
                Des espaces ouverts et bienveillants pour découvrir, échanger et poser vos questions.
              </p>
            </div>
            <Link
              to="/rencontrer"
              className="text-sm font-medium text-emerald-800 hover:underline inline-flex items-center gap-1 shrink-0"
            >
              Voir tout le calendrier
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcomingMeetings.map((m) => (
              <div
                key={m.id}
                className="rounded-xl border border-stone-200/80 bg-[#FAF8F5] p-4 sm:p-5"
              >
                <span className="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-900 mb-2">
                  {m.format}
                </span>
                <h3 className="font-medium text-stone-900">{m.title}</h3>
                <p className="mt-1 text-sm text-stone-600">
                  {m.date} · {m.time}
                </p>
                <p className="mt-1 text-xs text-stone-500">{m.location}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-stone-600">
              Vous avez une question ou souhaitez être mis en relation avec un groupe local ?
            </p>
            <Link
              to="/rencontrer#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-900 transition-colors shrink-0"
            >
              <MessageCircleHeart className="h-4 w-4" aria-hidden="true" />
              Nous écrire en toute confidentialité
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
