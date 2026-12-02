import React from 'react';
import { ShieldCheck, Users, FileText } from 'lucide-react';
import { SITE_DISCLAIMER } from '../data/content';

export const AProposPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      <header className="space-y-4">
        <span className="inline-block rounded-full bg-stone-200 px-3 py-1 text-xs font-medium text-stone-800">
          À propos
        </span>
        <h1 className="font-serif-heading text-3xl sm:text-4xl font-bold text-stone-900">
          À propos de « Le potentiel de la vie »
        </h1>
        <p className="text-lg text-stone-600 leading-relaxed">
          Un espace numérique francophone de transmission, d’écoute et de dialogue autour
          du bouddhisme de Nichiren dans la tradition de la SGI.
        </p>
      </header>

      {/* Statut non officiel */}
      <section className="rounded-2xl border border-amber-200 bg-amber-50/80 p-6 sm:p-8 space-y-2">
        <h2 className="font-serif-heading text-xl font-semibold text-stone-900">
          Statut indépendant du site
        </h2>
        <p className="text-stone-800 leading-relaxed">{SITE_DISCLAIMER}</p>
      </section>

      {/* Équipe */}
      <section className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2.5 text-emerald-800">
          <Users className="h-6 w-6" aria-hidden="true" />
          <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
            L’équipe et le fonctionnement éditorial
          </h2>
        </div>
        <p className="text-stone-700 leading-relaxed">
          Ce projet est porté bénévolement par des pratiquants souhaitant rendre les principes
          bouddhiques accessibles sans jargon. Chaque contenu suit un processus de relecture attentif :
          vérification des sources officielles, rédaction simple, respect du consentement pour les témoignages
          et modération bienveillante des échanges.
        </p>
      </section>

      {/* Charte éthique */}
      <section id="charte" className="scroll-mt-24 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2.5 text-emerald-800">
          <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
            Charte éthique
          </h2>
        </div>
        <ul className="list-disc pl-5 space-y-2 text-stone-700 leading-relaxed">
          <li>Respect absolu de toutes les personnes, croyances et cheminements.</li>
          <li>Absence totale de pression pour adhérer, donner de l’argent ou témoigner.</li>
          <li>Protection des mineurs et des personnes vulnérables.</li>
          <li>Interdiction des propos haineux, humiliants ou discriminatoires.</li>
          <li>
            Distinction claire entre spiritualité et conseil professionnel : le site ne se substitue jamais
            à un avis médical, psychologique, juridique ou financier.
          </li>
          <li>Confidentialité des demandes personnelles et droit de demander la suppression d’un témoignage à tout moment.</li>
          <li>Transparence sur les liens avec la SGI et collecte minimale des données personnelles.</li>
        </ul>
      </section>

      {/* Mentions légales & Confidentialité */}
      <section id="mentions" className="scroll-mt-24 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2.5 text-emerald-800">
          <FileText className="h-6 w-6" aria-hidden="true" />
          <h2 className="font-serif-heading text-2xl font-semibold text-stone-900">
            Mentions légales & Politique de confidentialité
          </h2>
        </div>
        <div className="space-y-3 text-stone-700 text-sm sm:text-base leading-relaxed">
          <p>
            <strong>Éditeur :</strong> Projet éditorial indépendant « Le potentiel de la vie »,
            animé par un collectif local de pratiquants.
          </p>
          <p>
            <strong>Données personnelles :</strong> Ce site ne dépose aucun traceur publicitaire.
            Les informations transmises via le formulaire de contact sont utilisées uniquement pour
            répondre à votre demande et ne sont jamais cédées à des tiers.
          </p>
          <p>
            <strong>Vos droits :</strong> Vous pouvez demander l’accès, la rectification ou la suppression
            de vos données ou de votre témoignage à tout moment via le formulaire de contact.
          </p>
        </div>
      </section>
    </div>
  );
};
