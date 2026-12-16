/**
 * MULTI BUSINESS SARL - Composant Carte de Référencement vers l'Application
 * Carte en verre dépoli clair, 100% cohérente avec le Hero (aucun fond vert foncé dominant)
 * Piloté dynamiquement par CONFIG.app.links (source de vérité unique)
 */

import { CONFIG } from '../config.js';
import { icon, iconBadge } from '../icons.js';

/**
 * Composant Réutilisable : Indicateur / Bulle Animée "En direct"
 * Conforme WCAG AA, pastille verre dépoli, 2 anneaux concentriques pulsants
 */
export function renderLiveBadge(extraClasses = '') {
  return `
    <span class="live-badge ${extraClasses}" role="status" aria-label="Application disponible en direct">
      <span class="live-indicator" aria-hidden="true">
        <span class="live-ring-2"></span>
        <span class="live-ring-1"></span>
        <span class="live-dot-core"></span>
      </span>
    </span>
  `;
}

/**
 * Rendu du bloc complet de référencement vers l'application
 * Utilisable dans le Hero, la section application, ou toute vue
 */
export function renderAppReferralCard(options = {}) {
  const links = CONFIG.app.links || [];
  const primaryLinks = links.filter(l => l.priority || l.isPrimary);
  const secondaryLinks = links.filter(l => !l.priority && !l.isPrimary);
  const appHomeUrl = CONFIG.app.url || 'https://apps.multibusiness.cm/locataire';

  return `
    <div class="relative mx-auto w-full max-w-md lg:max-w-[460px] bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-200/90 p-4 sm:p-5 overflow-hidden transition-all duration-300" id="hero-app-referral-card">
      
      <!-- Décoration lumineuse subtile (sans vert foncé) -->
      <div class="absolute -top-24 -right-24 w-48 h-48 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none" aria-hidden="true"></div>
      <div class="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-100/40 rounded-full blur-2xl pointer-events-none" aria-hidden="true"></div>

      <!-- EN-TÊTE : Logo MB détouré + Titre + Domaine apps.multibusiness.cm + Bulle "En direct" -->
      <div class="relative flex items-center justify-between pb-3.5 mb-3.5 border-b border-slate-100 gap-3">
        <div class="flex items-center gap-3 min-w-0">
          <img src="./assets/images/logo-transparent.png" 
               srcset="./assets/images/logo-64x64.png 1x, ./assets/images/logo-128x128.png 2x" 
               width="42" height="42" 
               alt="Logo MULTI BUSINESS SARL" 
               class="w-10 h-10 object-contain rounded-2xl bg-white shadow-xs border border-slate-100 p-1 flex-shrink-0" />
          <div class="text-left min-w-0">
            <h3 class="font-display font-extrabold text-sm sm:text-base text-marine-900 leading-tight truncate">App Multi Business</h3>
            <p class="text-[11px] text-slate-500 font-medium truncate">Vos services en ligne, en un clic</p>
            <div class="mt-0.5">
              <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] sm:text-[11px] font-mono font-semibold border border-slate-200/70" title="Plateforme officielle">
                ${CONFIG.app.domain}
              </span>
            </div>
          </div>
        </div>
        <div class="flex items-center flex-shrink-0">
          ${renderLiveBadge()}
        </div>
      </div>

      <!-- CORPS : Deux actions prioritaires + Grille compacte des services + Localisation -->
      <div class="relative space-y-2 mb-4 text-left" role="list" aria-label="Accès directs aux services de l'application">
        
        <!-- 2 Actions Principales Mises en Avant (Recherche d'un local & Paiement des factures) -->
        ${primaryLinks.map(link => renderPrimaryReferralRow(link)).join('')}

        <!-- 4 Lignes de services clés : grille compacte 1 cols sur desktop, pleine largeur sur mobile -->
        <div class="grid grid-cols-1 sm:grid-cols-1 gap-2 pt-0.5">
          ${secondaryLinks.map((link, idx) => renderReferralRow(link, idx)).join('')}
        </div>

        <!-- Ligne dédiée à la Localisation : Visite / Fiche Google Maps -->
        ${renderLocationReferralRow()}

      </div>

      <!-- PIED : Bouton d'accès principal vers l'accueil de l'application (/locataire) -->
      <div class="relative pt-1 border-t border-slate-100">
        <a href="${appHomeUrl}" 
           target="_blank" 
           rel="noopener noreferrer" 
           class="w-full btn-primary !py-3 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all group"
           aria-label="Ouvrir l'application Multi Business, s'ouvre dans un nouvel onglet">
          <span>Ouvrir l'application</span>
          <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
          </svg>
          <svg class="w-3.5 h-3.5 text-marine-950/70 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
          </svg>
        </a>
      </div>

    </div>
  `;
}

/**
 * Lignes d'action principale mise en avant (Recherche d'un local & Paiement)
 */
function renderPrimaryReferralRow(link) {
  if (!link) return '';
  const isViolet = link.color === 'violet' || link.id === 'paiement';

  const theme = isViolet ? {
    border: 'border-violet-300 hover:border-violet-500',
    bg: 'bg-gradient-to-br from-violet-100 via-purple-50 to-indigo-100/70 hover:from-violet-200/80 hover:to-purple-100',
    badgeBg: 'bg-gradient-to-r from-violet-700 to-indigo-700 text-white shadow-2xs',
    titleText: 'text-violet-950',
    subText: 'text-violet-900/85',
    ctaText: 'text-violet-800',
    iconBg: 'bg-gradient-to-br from-violet-600 to-indigo-700 text-white shadow-md'
  } : {
    border: 'border-emerald-300 hover:border-emerald-500',
    bg: 'bg-gradient-to-br from-emerald-100 via-teal-50 to-emerald-100/70 hover:from-emerald-200/80 hover:to-teal-100',
    badgeBg: 'bg-gradient-to-r from-emerald-700 to-teal-700 text-white shadow-2xs',
    titleText: 'text-emerald-950',
    subText: 'text-emerald-900/85',
    ctaText: 'text-emerald-800',
    iconBg: 'bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md'
  };

  return `
    <a href="${link.url}" 
       target="_blank" 
       rel="noopener noreferrer" 
       role="listitem"
       class="group referral-link-row flex items-center justify-between p-2.5 sm:p-3 rounded-2xl ${theme.bg} border-2 ${theme.border} shadow-sm hover:shadow-md transition-all duration-200 min-h-[58px]"
       aria-label="${link.ariaLabel || (link.question + ', s\'ouvre dans un nouvel onglet')}">
      <div class="flex items-center gap-2.5 sm:gap-3 min-w-0 pr-2">
        <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl ${theme.iconBg} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform" aria-hidden="true">
          ${icon(link.icon || (isViolet ? 'wallet' : 'search'), { class: 'w-4 h-4 sm:w-5 sm:h-5 text-white' })}
        </div>
        <div class="min-w-0">
          <div class="flex items-center gap-1.5 flex-wrap">
            <h4 class="font-bold text-xs sm:text-sm ${theme.titleText} transition-colors leading-snug">${link.question}</h4>
            <span class="px-1.5 py-0.5 rounded text-[9px] font-black uppercase ${theme.badgeBg} leading-tight">Priorité</span>
          </div>
          <p class="text-[11px] ${theme.subText} font-medium truncate mt-0.5">${link.subtext}</p>
        </div>
      </div>
      <div class="flex items-center gap-1 flex-shrink-0 ${theme.ctaText} font-bold text-xs">
        <span class="hidden sm:inline text-[11px]">${link.cta}</span>
        <svg class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"/>
        </svg>
      </div>
    </a>
  `;
}

/**
 * Ligne secondaire standard (Gestion locative, Création, Fiscalité, Dédouanement)
 */
function renderReferralRow(link, index) {
  if (!link) return '';

  const colorStyles = {
    mint: {
      row: 'bg-gradient-to-br from-teal-100/90 via-emerald-50 to-teal-100/60 border-teal-300 hover:border-teal-500 hover:from-teal-200/75 hover:to-emerald-100/70',
      badge: 'bg-gradient-to-br from-teal-600 to-emerald-700 text-white shadow-sm',
      title: 'text-teal-950',
      subtext: 'text-teal-900/85',
      arrow: 'text-teal-800'
    },
    amber: {
      row: 'bg-gradient-to-br from-amber-100/95 via-yellow-50 to-amber-100/65 border-amber-300 hover:border-amber-500 hover:from-amber-200/80 hover:to-yellow-100/70',
      badge: 'bg-gradient-to-br from-amber-600 to-orange-600 text-white shadow-sm',
      title: 'text-amber-950',
      subtext: 'text-amber-900/85',
      arrow: 'text-amber-800'
    },
    indigo: {
      row: 'bg-gradient-to-br from-indigo-100/90 via-blue-50 to-indigo-100/60 border-indigo-300 hover:border-indigo-500 hover:from-indigo-200/75 hover:to-blue-100/70',
      badge: 'bg-gradient-to-br from-indigo-600 to-blue-700 text-white shadow-sm',
      title: 'text-indigo-950',
      subtext: 'text-indigo-900/85',
      arrow: 'text-indigo-800'
    },
    ocean: {
      row: 'bg-gradient-to-br from-sky-100/90 via-cyan-50 to-sky-100/60 border-sky-300 hover:border-sky-500 hover:from-sky-200/75 hover:to-cyan-100/70',
      badge: 'bg-gradient-to-br from-sky-600 to-cyan-700 text-white shadow-sm',
      title: 'text-sky-950',
      subtext: 'text-sky-900/85',
      arrow: 'text-sky-800'
    },
    violet: {
      row: 'bg-gradient-to-br from-violet-100/90 via-purple-50 to-violet-100/60 border-violet-300 hover:border-violet-500 hover:from-violet-200/75 hover:to-purple-100/70',
      badge: 'bg-gradient-to-br from-violet-600 to-purple-700 text-white shadow-sm',
      title: 'text-violet-950',
      subtext: 'text-violet-900/85',
      arrow: 'text-violet-800'
    },
    lime: {
      row: 'bg-gradient-to-br from-lime-100/90 via-emerald-50 to-lime-100/60 border-lime-400 hover:border-lime-600 hover:from-lime-200/75 hover:to-emerald-100/70',
      badge: 'bg-gradient-to-br from-lime-700 to-emerald-700 text-white shadow-sm',
      title: 'text-emerald-950',
      subtext: 'text-emerald-900/85',
      arrow: 'text-emerald-800'
    }
  };

  const scheme = colorStyles[link.color] || colorStyles.mint;

  return `
    <a href="${link.url}" 
       target="_blank" 
       rel="noopener noreferrer" 
       role="listitem"
       class="group referral-link-row flex items-center justify-between p-2 sm:p-2.5 rounded-2xl border-2 ${scheme.row} shadow-xs hover:shadow-md transition-all duration-200 min-h-[56px] sm:min-h-[52px]"
       aria-label="${link.ariaLabel || (link.question + ', s\'ouvre dans un nouvel onglet')}">
      <div class="flex items-center gap-2.5 min-w-0 pr-1">
        <div class="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105 ${scheme.badge}" aria-hidden="true">
          ${icon(link.icon, { class: 'w-4 h-4 text-white' })}
        </div>
        <div class="min-w-0">
          <h4 class="font-bold text-xs ${scheme.title} transition-colors leading-tight truncate">${link.question}</h4>
          <p class="text-[10px] sm:text-[11px] ${scheme.subtext} font-medium truncate mt-0.5">${link.subtext}</p>
        </div>
      </div>
      <div class="flex items-center gap-1 flex-shrink-0 ${scheme.arrow} text-xs font-semibold">
        <svg class="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M9 5l7 7-7 7"/>
        </svg>
      </div>
    </a>
  `;
}

/**
 * Ligne dédiée à la Localisation Google Maps (Visite physique)
 */
function renderLocationReferralRow() {
  const mapsUrl = CONFIG.company?.mapsUrl || CONFIG.contact?.headquarters?.mapUrl || 'https://www.google.com/maps/place/multibusiness/@4.0309087,9.7352805,837m/data=!3m1!1e3!4m6!3m5!1s0x4ba9e03f6fac8b13:0x36fdaca035b5355b!8m2!3d4.0300055!4d9.7370284!16s%2Fg%2F11tp937fdl!5m1!1e2?entry=ttu&g_ep=EgoyMDI2MTAwNy4wIKXMDSoASAFQAw%3D%3D';

  return `
    <a href="${mapsUrl}" 
       target="_blank" 
       rel="noopener noreferrer" 
       role="listitem"
       class="group referral-link-row flex items-center justify-between p-2.5 sm:p-2.5 rounded-2xl bg-gradient-to-br from-rose-100/95 via-pink-50 to-rose-100/65 border-2 border-rose-300 hover:border-rose-500 hover:from-rose-200/80 hover:to-pink-100/70 shadow-xs hover:shadow-md transition-all duration-200 min-h-[56px] sm:min-h-[50px]"
       aria-label="Voir MULTI BUSINESS SARL sur Google Maps (s'ouvre dans un nouvel onglet)">
      <div class="flex items-center gap-2.5 sm:gap-3 min-w-0 pr-2">
        <div class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-rose-600 to-red-700 text-white shadow-sm flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105" aria-hidden="true">
          ${icon('map-pin', { class: 'w-4 h-4 text-white' })}
        </div>
        <div class="min-w-0">
          <div class="flex items-center gap-1.5 flex-wrap">
            <h4 class="font-bold text-xs text-rose-950 transition-colors leading-tight truncate">Vous cherchez notre adresse ?</h4>
            <span class="px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase bg-rose-700 text-white leading-tight">Siège</span>
          </div>
          <p class="text-[10px] sm:text-[11px] text-rose-900/85 font-medium truncate mt-0.5">Retrouvez-nous à Dakar (Douala), Immeuble Express Union.</p>
        </div>
      </div>
      <div class="flex items-center gap-1 flex-shrink-0 text-rose-800 text-xs font-semibold">
        <span class="hidden sm:inline text-[11px] text-rose-800 group-hover:text-rose-950 transition-colors">Google Maps</span>
        <svg class="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M9 5l7 7-7 7"/>
        </svg>
      </div>
    </a>
  `;
}
