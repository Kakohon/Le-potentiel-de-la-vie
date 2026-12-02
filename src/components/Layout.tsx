import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, Sun, Type } from 'lucide-react';
import { SITE_DISCLAIMER } from '../data/content';
import { SearchModal } from './SearchModal';

const NAV_LINKS = [
  { to: '/', label: 'Accueil' },
  { to: '/decouvrir', label: 'Découvrir' },
  { to: '/pratiquer', label: 'Pratiquer' },
  { to: '/vivre', label: 'Vivre au quotidien' },
  { to: '/temoignages', label: 'Témoignages' },
  { to: '/etudier', label: 'Étudier' },
  { to: '/rencontrer', label: 'Rencontrer' },
  { to: '/a-propos', label: 'À propos' },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [textScale, setTextScale] = useState<'normal' | 'lg' | 'xl'>('normal');
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.remove('text-scale-lg', 'text-scale-xl');
    if (textScale === 'lg') html.classList.add('text-scale-lg');
    if (textScale === 'xl') html.classList.add('text-scale-xl');
  }, [textScale]);

  const cycleTextScale = () => {
    setTextScale((prev) =>
      prev === 'normal' ? 'lg' : prev === 'lg' ? 'xl' : 'normal'
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-800">
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-emerald-800 focus:px-4 focus:py-2 focus:text-white focus:shadow-lg"
      >
        Aller au contenu principal
      </a>

      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAF8F5]/95 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between gap-4">
            <Link
              to="/"
              className="flex items-center gap-2.5 text-stone-900 hover:text-emerald-800 transition-colors"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                <Sun className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-serif-heading text-lg sm:text-xl font-semibold tracking-tight">
                Le potentiel de la vie
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-emerald-800 text-white'
                        : 'text-stone-700 hover:bg-stone-200/60 hover:text-stone-900'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Actions: Text Size + Search + Mobile Menu */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={cycleTextScale}
                className="flex items-center gap-1 rounded-lg px-2.5 py-2 text-xs font-medium text-stone-700 hover:bg-stone-200/60 transition-colors"
                title="Agrandir la taille du texte"
                aria-label={`Taille du texte actuelle : ${
                  textScale === 'normal' ? 'normale' : textScale === 'lg' ? 'grande' : 'très grande'
                }. Cliquer pour changer.`}
              >
                <Type className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {textScale === 'normal' ? 'A' : textScale === 'lg' ? 'A+' : 'A++'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium text-stone-700 hover:bg-stone-200/60 transition-colors"
                aria-label="Rechercher sur le site"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline text-xs">Rechercher</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden rounded-lg p-2 text-stone-700 hover:bg-stone-200/60"
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navigation mobile"
            className="lg:hidden border-t border-stone-200 bg-white px-4 py-3 space-y-1 shadow-sm"
          >
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`block px-3 py-2.5 rounded-lg text-base font-medium ${
                    isActive
                      ? 'bg-emerald-800 text-white'
                      : 'text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        )}
      </header>

      <main id="contenu-principal" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-stone-200 bg-stone-100/80 text-stone-700 mt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-8">
          <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-4 sm:p-5 text-sm text-stone-800">
            <p className="font-medium text-stone-900 mb-1">Statut du site</p>
            <p>{SITE_DISCLAIMER}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
            <div>
              <h2 className="font-serif-heading font-semibold text-stone-900 text-base mb-3">
                Le potentiel de la vie
              </h2>
              <p className="text-stone-600 leading-relaxed">
                Comprendre, pratiquer et avancer avec la sagesse bouddhique dans la vie quotidienne.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-stone-900 mb-3">Parcours</h3>
              <ul className="space-y-2">
                <li><Link to="/decouvrir" className="hover:text-emerald-800 hover:underline">Je découvre</Link></li>
                <li><Link to="/pratiquer" className="hover:text-emerald-800 hover:underline">Je commence à pratiquer</Link></li>
                <li><Link to="/vivre" className="hover:text-emerald-800 hover:underline">Vivre au quotidien</Link></li>
                <li><Link to="/etudier" className="hover:text-emerald-800 hover:underline">J’approfondis</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-stone-900 mb-3">Écoute & Rencontres</h3>
              <ul className="space-y-2">
                <li><Link to="/temoignages" className="hover:text-emerald-800 hover:underline">Témoignages</Link></li>
                <li><Link to="/rencontrer" className="hover:text-emerald-800 hover:underline">Prochaines rencontres</Link></li>
                <li><Link to="/rencontrer#contact" className="hover:text-emerald-800 hover:underline">Poser une question</Link></li>
                <li><Link to="/pratiquer#faq" className="hover:text-emerald-800 hover:underline">Questions fréquentes</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-stone-900 mb-3">Informations</h3>
              <ul className="space-y-2">
                <li><Link to="/a-propos" className="hover:text-emerald-800 hover:underline">À propos du projet</Link></li>
                <li><Link to="/a-propos#charte" className="hover:text-emerald-800 hover:underline">Charte éthique</Link></li>
                <li><Link to="/a-propos#mentions" className="hover:text-emerald-800 hover:underline">Mentions légales & Confidentialité</Link></li>
                <li>
                  <a
                    href="https://www.sokaglobal.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-800 hover:underline"
                  >
                    Site officiel SGI (sokaglobal.org)
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-stone-200 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-stone-500">
            <p>© {new Date().getFullYear()} Le potentiel de la vie — Projet éditorial indépendant de pratiquants.</p>
            <p>Conçu avec respect, clarté et accessibilité.</p>
          </div>
        </div>
      </footer>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
};
