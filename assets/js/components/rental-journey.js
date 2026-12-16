/**
 * MULTI BUSINESS SARL - Les 14 Étapes du Parcours Locatif
 * Design unifié avec Partenaires Institutionnels : surfaces teintées riches, icônes dégradées, bordures nettes
 * Filtrage interactif par profil : Locataire (8), Bailleur (6), Toutes (14)
 */

import { icon } from '../icons.js';

export const RENTAL_JOURNEY_STEPS = [
  {
    number: '01',
    role: 'bailleur',
    roleLabel: 'Gestion Bailleur',
    title: 'Acquisition du Site',
    description: "Prise en charge et intégration des biens locatifs (bureaux, magasins, boutiques, logements) confiés par le bailleur propriétaire au sein de notre portefeuille de gestion.",
    icon: 'building',
    cardClass: 'bg-gradient-to-br from-emerald-100 via-emerald-50/90 to-teal-100/70 border-emerald-300 hover:border-emerald-500',
    iconClass: 'bg-gradient-to-br from-emerald-600 to-teal-700',
    titleClass: 'text-emerald-950',
    bodyClass: 'text-emerald-900/90',
    stepBadgeClass: 'bg-emerald-700 text-white',
    roleBadgeClass: 'bg-emerald-200/80 text-emerald-950 border-emerald-400/70'
  },
  {
    number: '02',
    role: 'bailleur',
    roleLabel: 'Gestion Bailleur',
    title: 'Recouvrement des Loyers Non Perçus',
    description: "En cas de reprise d'un bâtiment contenant déjà des locataires actifs, nous effectuons un état financier pour identifier et recouvrer rigoureusement les loyers historiques non perçus (les mois impayés), dans l'optique de repartir sur des bases saines et transparentes.",
    icon: 'wallet',
    cardClass: 'bg-gradient-to-br from-blue-100 via-slate-50 to-blue-100/75 border-blue-300 hover:border-blue-500',
    iconClass: 'bg-gradient-to-br from-slate-800 to-blue-800',
    titleClass: 'text-slate-950',
    bodyClass: 'text-blue-950/85',
    stepBadgeClass: 'bg-blue-800 text-white',
    roleBadgeClass: 'bg-blue-200/80 text-blue-950 border-blue-400/70'
  },
  {
    number: '03',
    role: 'bailleur',
    roleLabel: 'Gestion Bailleur',
    title: 'Marketing & Promotion',
    description: "Déploiement d'une stratégie publicitaire ciblée et multi-canal pour valoriser les locaux, maximiser leur visibilité et attirer rapidement une clientèle favorable.",
    icon: 'trending-up',
    cardClass: 'bg-gradient-to-br from-teal-100 via-cyan-50/85 to-teal-100/70 border-teal-300 hover:border-teal-500',
    iconClass: 'bg-gradient-to-br from-teal-600 to-emerald-700',
    titleClass: 'text-teal-950',
    bodyClass: 'text-teal-900/90',
    stepBadgeClass: 'bg-teal-700 text-white',
    roleBadgeClass: 'bg-teal-200/80 text-teal-950 border-teal-400/70'
  },
  {
    number: '04',
    role: 'locataire',
    roleLabel: 'Obligation Locataire',
    title: 'Enquête de Moralité & Sélection',
    description: "Analyse minutieuse des profils des clients intéressés à travers une enquête de moralité approfondie, garantissant la sécurité et la sérénité du réseau.",
    icon: 'search',
    cardClass: 'bg-gradient-to-br from-indigo-100 via-blue-50/85 to-indigo-100/70 border-indigo-300 hover:border-indigo-500',
    iconClass: 'bg-gradient-to-br from-indigo-600 to-blue-700',
    titleClass: 'text-indigo-950',
    bodyClass: 'text-indigo-900/90',
    stepBadgeClass: 'bg-indigo-700 text-white',
    roleBadgeClass: 'bg-indigo-200/80 text-indigo-950 border-indigo-400/70'
  },
  {
    number: '05',
    role: 'locataire',
    roleLabel: 'Obligation Locataire',
    title: "Prise d'Engagement",
    description: "Signature d'un engagement par le candidat locataire, formalisant sa volonté d'occuper le local et validant le respect des conditions initiales.",
    icon: 'file-text',
    cardClass: 'bg-gradient-to-br from-sky-100 via-cyan-50/85 to-sky-100/70 border-sky-300 hover:border-sky-500',
    iconClass: 'bg-gradient-to-br from-sky-600 to-blue-700',
    titleClass: 'text-sky-950',
    bodyClass: 'text-sky-900/90',
    stepBadgeClass: 'bg-sky-700 text-white',
    roleBadgeClass: 'bg-sky-200/80 text-sky-950 border-sky-400/70'
  },
  {
    number: '06',
    role: 'locataire',
    roleLabel: 'Obligation Locataire',
    title: 'Paiement des Frais de Contrat',
    description: "Le paiement des frais de contrat par le future locataire afin de valider definitivement la reservation de son espace de vie ou de travail et l'établissement du contrat de bail et autre document par la société de gestion.",
    icon: 'credit-card',
    cardClass: 'bg-gradient-to-br from-violet-100 via-purple-50/85 to-violet-100/70 border-violet-300 hover:border-violet-500',
    iconClass: 'bg-gradient-to-br from-violet-600 to-purple-700',
    titleClass: 'text-violet-950',
    bodyClass: 'text-violet-900/90',
    stepBadgeClass: 'bg-violet-700 text-white',
    roleBadgeClass: 'bg-violet-200/80 text-violet-950 border-violet-400/70'
  },
  {
    number: '07',
    role: 'locataire',
    roleLabel: 'Obligation Locataire',
    title: 'Établissement du Contrat',
    description: "Rédaction juridique et personnalisée du contrat de bail, intégrant toutes les clauses légales, le règlement intérieur et les modalités spécifiques au bien.",
    icon: 'scale',
    cardClass: 'bg-gradient-to-br from-amber-100 via-yellow-50/90 to-amber-100/70 border-amber-300 hover:border-amber-500',
    iconClass: 'bg-gradient-to-br from-amber-600 to-orange-600',
    titleClass: 'text-amber-950',
    bodyClass: 'text-amber-900/90',
    stepBadgeClass: 'bg-amber-700 text-white',
    roleBadgeClass: 'bg-amber-200/85 text-amber-950 border-amber-400/70'
  },
  {
    number: '08',
    role: 'locataire',
    roleLabel: 'Obligation Locataire',
    title: 'Signature Officielle',
    description: "Validation finale par la signature conjointe du contrat de bail par l'ensemble des partenaires, scellant l'accord juridique et commercial.",
    icon: 'check-circle',
    cardClass: 'bg-gradient-to-br from-rose-100 via-pink-50/85 to-rose-100/70 border-rose-300 hover:border-rose-500',
    iconClass: 'bg-gradient-to-br from-rose-600 to-red-700',
    titleClass: 'text-rose-950',
    bodyClass: 'text-rose-900/90',
    stepBadgeClass: 'bg-rose-700 text-white',
    roleBadgeClass: 'bg-rose-200/80 text-rose-950 border-rose-400/70'
  },
  {
    number: '09',
    role: 'locataire',
    roleLabel: 'Obligation Locataire',
    title: 'État des Lieux',
    description: "Rédaction d'un document précis et détaillé attestant de l'état exact du local avant l'entrée. Cette étape juridique essentielle protège les deux parties et assure que le bien sera restitué dans le même état.",
    icon: 'layers',
    cardClass: 'bg-gradient-to-br from-slate-200/90 via-slate-100 to-slate-200/70 border-slate-400/80 hover:border-slate-600',
    iconClass: 'bg-gradient-to-br from-slate-700 to-slate-900',
    titleClass: 'text-slate-950',
    bodyClass: 'text-slate-800',
    stepBadgeClass: 'bg-slate-800 text-white',
    roleBadgeClass: 'bg-slate-300/80 text-slate-950 border-slate-400'
  },
  {
    number: '10',
    role: 'locataire',
    roleLabel: 'Obligation Locataire',
    title: 'Intégration du Locataire',
    description: "Remise officielle des clés et installation du locataire dans ses nouveaux locaux. C'est l'entrée officielle dans les lieux et l'accès complet à nos services.",
    icon: 'key',
    cardClass: 'bg-gradient-to-br from-lime-100 via-emerald-50/90 to-lime-100/70 border-lime-400 hover:border-lime-600',
    iconClass: 'bg-gradient-to-br from-lime-700 to-emerald-700',
    titleClass: 'text-emerald-950',
    bodyClass: 'text-emerald-900/90',
    stepBadgeClass: 'bg-emerald-800 text-white',
    roleBadgeClass: 'bg-lime-200/90 text-emerald-950 border-lime-500/60'
  },
  {
    number: '11',
    role: 'bailleur',
    roleLabel: 'Gestion Bailleur',
    title: 'Suivi Permanent & Maintenance',
    description: "Accompagnement continu du locataire au quotidien, gestion rigoureuse des requêtes, entretien technique et valorisation permanente du patrimoine locatif qui nous a été confié.",
    icon: 'wrench',
    cardClass: 'bg-gradient-to-br from-cyan-100 via-sky-50/85 to-cyan-100/70 border-cyan-300 hover:border-cyan-500',
    iconClass: 'bg-gradient-to-br from-cyan-600 to-teal-700',
    titleClass: 'text-cyan-950',
    bodyClass: 'text-cyan-900/90',
    stepBadgeClass: 'bg-cyan-800 text-white',
    roleBadgeClass: 'bg-cyan-200/80 text-cyan-950 border-cyan-400/70'
  },
  {
    number: '12',
    role: 'bailleur',
    roleLabel: 'Gestion Bailleur',
    title: 'Représentation Juridique Totale',
    description: "En cas de litige juridique, notre entreprise représente totalement le bailleur qui n'a plus à intervenir. Nous prenons tout en charge et résolvons le problème de manière autonome, sans que le propriétaire ne soit présent, sollicité ou interpellé.",
    icon: 'shield-check',
    cardClass: 'bg-gradient-to-br from-red-100 via-rose-50/85 to-red-100/70 border-red-300 hover:border-red-500',
    iconClass: 'bg-gradient-to-br from-red-600 to-rose-700',
    titleClass: 'text-red-950',
    bodyClass: 'text-red-900/90',
    stepBadgeClass: 'bg-red-800 text-white',
    roleBadgeClass: 'bg-red-200/80 text-red-950 border-red-400/70'
  },
  {
    number: '13',
    role: 'locataire',
    roleLabel: 'Obligation Locataire',
    title: 'Suivi Permanent & Assistance Continue',
    description: "Suivi permanent et assistance continue de l'occupant pendant tout son séjour sous contrat de bail valide : accompagnement réactif au quotidien, suivi transparent des loyers et quittances, et prise en charge diligente de vos requêtes.",
    icon: 'user-check',
    cardClass: 'bg-gradient-to-br from-purple-100 via-fuchsia-50/85 to-purple-100/70 border-purple-300 hover:border-purple-500',
    iconClass: 'bg-gradient-to-br from-purple-600 to-fuchsia-700',
    titleClass: 'text-purple-950',
    bodyClass: 'text-purple-900/90',
    stepBadgeClass: 'bg-purple-800 text-white',
    roleBadgeClass: 'bg-purple-200/80 text-purple-950 border-purple-400/70'
  },
  {
    number: '14',
    role: 'bailleur',
    roleLabel: 'Gestion Bailleur',
    title: 'Intégration de Notre Système & Sécurisation',
    description: "Intégration complète à notre système : vérification permanente du processus d'intégration des nouveaux occupants, suivi rigoureux de la perception de vos loyers et sécurisation totale de vos biens et finances.",
    icon: 'lock',
    cardClass: 'bg-gradient-to-br from-orange-100 via-amber-50/90 to-orange-100/70 border-orange-300 hover:border-orange-500',
    iconClass: 'bg-gradient-to-br from-orange-600 to-amber-700',
    titleClass: 'text-orange-950',
    bodyClass: 'text-orange-900/90',
    stepBadgeClass: 'bg-orange-800 text-white',
    roleBadgeClass: 'bg-orange-200/85 text-orange-950 border-orange-400/70'
  }
];

function renderJourneyCard(step) {
  return `
    <article class="rental-step-card group flex flex-col justify-between gap-4 p-5 sm:p-6 rounded-2xl border-2 ${step.cardClass} shadow-sm hover:shadow-lg transition-all duration-300 text-left"
             data-role="${step.role}">
      <div class="space-y-4">
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-center gap-3.5 min-w-0">
            <div class="w-12 h-12 rounded-2xl ${step.iconClass} text-white flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-105 transition-transform" aria-hidden="true">
              ${icon(step.icon, { class: 'w-6 h-6 text-white' })}
            </div>
            <div class="min-w-0">
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-extrabold uppercase tracking-wider ${step.stepBadgeClass} shadow-2xs">
                Étape ${step.number}
              </span>
              <span class="block mt-1.5 inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${step.roleBadgeClass}">
                ${step.roleLabel}
              </span>
            </div>
          </div>
        </div>

        <div class="space-y-2">
          <h3 class="font-serif text-lg sm:text-xl font-extrabold ${step.titleClass} leading-snug">
            ${step.title}
          </h3>
          <p class="${step.bodyClass} text-xs sm:text-sm font-medium leading-relaxed">
            ${step.description}
          </p>
        </div>
      </div>
    </article>
  `;
}

export function renderRentalJourneySection() {
  return `
    <section id="parcours-locatif-section" class="py-16 sm:py-20 bg-[#FAF9F5] border-y border-slate-200/90 relative overflow-hidden">
      <div class="container max-w-7xl mx-auto px-4 relative z-10">
        <!-- En-tête épuré -->
        <div class="max-w-3xl mx-auto text-center mb-8 sm:mb-10" data-reveal="up">
          <h2 class="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-marine-950 leading-tight">
            Les 14 Étapes du Parcours Locatif
          </h2>
        </div>

        <!-- Barre de Filtrage Interactif par Profil -->
        <div class="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 mb-10 p-3.5 sm:px-6 sm:py-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm max-w-3xl mx-auto">
          <span class="text-xs sm:text-sm font-bold text-slate-800 whitespace-nowrap">
            Afficher le parcours selon votre profil :
          </span>
          <div class="inline-flex flex-wrap sm:flex-nowrap items-center justify-center gap-2" role="tablist" aria-label="Filtrer les étapes du parcours locatif">
            <button type="button"
                    role="tab"
                    aria-selected="false"
                    data-journey-filter="locataire"
                    class="journey-filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border border-slate-300 bg-slate-50 text-slate-800 hover:bg-indigo-50 hover:border-indigo-400 transition-all inline-flex items-center gap-2">
              <span>Locataire</span>
              <span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-indigo-100 text-indigo-900">8</span>
            </button>
            <button type="button"
                    role="tab"
                    aria-selected="false"
                    data-journey-filter="bailleur"
                    class="journey-filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border border-slate-300 bg-slate-50 text-slate-800 hover:bg-emerald-50 hover:border-emerald-400 transition-all inline-flex items-center gap-2">
              <span>Bailleur</span>
              <span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-900">6</span>
            </button>
            <button type="button"
                    role="tab"
                    aria-selected="true"
                    data-journey-filter="all"
                    class="journey-filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border border-marine-950 bg-marine-950 text-white shadow-sm transition-all inline-flex items-center gap-2">
              <span>Toutes</span>
              <span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-white/20 text-white">14</span>
            </button>
          </div>
        </div>

        <!-- Grille unifiée des 14 Étapes -->
        <div id="rental-journey-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          ${RENTAL_JOURNEY_STEPS.map(renderJourneyCard).join('')}
        </div>
      </div>
    </section>
  `;
}

/**
 * Initialise le filtrage interactif Locataire (8) / Bailleur (6) / Toutes (14)
 */
export function initRentalJourney(container) {
  const section = container.querySelector('#parcours-locatif-section');
  if (!section) return () => {};

  const buttons = Array.from(section.querySelectorAll('.journey-filter-btn'));
  const cards = Array.from(section.querySelectorAll('.rental-step-card'));

  const setActiveFilter = (filter) => {
    buttons.forEach((btn) => {
      const btnFilter = btn.dataset.journeyFilter;
      const isSelected = btnFilter === filter;
      btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');

      const countBadge = btn.querySelector('span:last-child');

      if (isSelected) {
        if (btnFilter === 'locataire') {
          btn.className = 'journey-filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border border-indigo-700 bg-gradient-to-r from-indigo-700 to-blue-700 text-white shadow-sm transition-all inline-flex items-center gap-2';
        } else if (btnFilter === 'bailleur') {
          btn.className = 'journey-filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border border-emerald-700 bg-gradient-to-r from-emerald-700 to-teal-700 text-white shadow-sm transition-all inline-flex items-center gap-2';
        } else {
          btn.className = 'journey-filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border border-marine-950 bg-marine-950 text-white shadow-sm transition-all inline-flex items-center gap-2';
        }
        if (countBadge) countBadge.className = 'px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-white/20 text-white';
      } else {
        btn.className = 'journey-filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100 transition-all inline-flex items-center gap-2';
        if (countBadge) {
          if (btnFilter === 'locataire') {
            countBadge.className = 'px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-indigo-100 text-indigo-900';
          } else if (btnFilter === 'bailleur') {
            countBadge.className = 'px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-900';
          } else {
            countBadge.className = 'px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-slate-200 text-slate-900';
          }
        }
      }
    });

    cards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.role === filter;
      if (matches) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  };

  const listeners = [];
  buttons.forEach((btn) => {
    const onClick = () => setActiveFilter(btn.dataset.journeyFilter || 'all');
    btn.addEventListener('click', onClick);
    listeners.push(() => btn.removeEventListener('click', onClick));
  });

  return () => {
    listeners.forEach((fn) => fn());
  };
}
