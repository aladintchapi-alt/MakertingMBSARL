/**
 * MULTI BUSINESS SARL - Page ACCUEIL (Phase 3 Production)
 * Direction Artistique : Luxe Moderne, Blanc Dominant (50%), Ivoire (30%), Rythme des fonds & 15 Images HD
 */

import { CONFIG } from '../config.js';
import { showToast } from '../ui.js';
import { init3DPhoneViewer, destroy3DPhoneViewer } from '../scene3d.js';
import { icon, iconBadge } from '../icons.js';
import { PremiumMapController } from '../modules/map/map-controller.js';
import { renderAppReferralCard, renderLiveBadge } from '../components/app-referral-card.js';
import { renderRentalJourneySection, initRentalJourney } from '../components/rental-journey.js';
import { PremiumSlideshow } from '../modules/slideshow/index.js';

export default {
  meta: {
    title: "Accueil | Gestion Locative Intelligente & Conseil d'Affaires au Cameroun",
    description: "MULTI BUSINESS SARL : Leader de la gestion locative moderne au Cameroun, fiscalité, création d'entreprise et dédouanement des marchandises.",
    image: "./assets/images/hero-accueil.jpg"
  },

  _cleanups: [],

  async render() {
    return `
      <!-- ================================================================= -->
      <!-- SECTION 1 : HERO PLEIN ÉCRAN IMMERSIF (Photo HD Éclatante)        -->
      <!-- ================================================================= -->
      <section class="relative min-h-[100svh] flex items-center justify-center pt-hero pb-16 px-4 md:px-8 overflow-hidden bg-white" data-theme="light">
        <!-- Photo d'arrière-plan HD nette avec voile asymétrique protégeant le texte -->
        <div class="hero-photo-bg">
          <img src="./assets/images/gestionlocative/pexels-sami-aksu-48867324-17872459.jpg" alt="Patrimoine locatif de prestige au Cameroun" class="w-full h-full object-cover object-center filter brightness-[0.98] contrast-[1.02]" />
          <div class="hero-photo-overlay-light"></div>
        </div>

        <div class="container max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <!-- Colonne Gauche : Titre, Accroche & CTA -->
          <div class="lg:col-span-7 text-left space-y-6">
            
            <!-- Badge Live Institutionnel avec vraie respiration au-dessus -->
            <div id="hero-badge" class="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-mint-50/95 border border-mint-300 text-emerald-900 text-xs font-bold tracking-wider uppercase shadow-xs backdrop-blur-xs" data-stagger-item>
              <span class="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
              <span>Votre Partenaire d'Affaires</span>
            </div>

            <!-- Titre Révélé Mot par Mot avec Nuances Harmoniques Premium -->
            <h1 id="hero-split-title" class="font-serif text-2xl min-[380px]:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0B1B2B] leading-[1.18] tracking-tight" data-stagger-item>
              <span class="block text-slate-900 mb-1 sm:mb-1.5">Bienvenue chez</span>
              <span class="brand-wordmark"><span class="brand-word-multi">MULTI</span> <span class="brand-word-business">BUSINESS</span> <span class="brand-word-sarl">SARL</span></span>
            </h1>

            <!-- Accroche Métier Complète avec Contraste Renforcé -->
            <p class="text-base sm:text-lg md:text-xl text-slate-800 font-medium leading-relaxed max-w-2xl" data-stagger-item>
              Votre partenaire stratégique au Cameroun. Nous unifions l'excellence de la <strong>Gestion Locative Sécurisée</strong>, la <strong>Fiscalité</strong>, la <strong>Création d'Entreprise</strong> et le <strong>Dédouanement des marchandises</strong>.
            </p>

            <!-- 2 CTA Magnétiques & Téléphone Direct -->
            <div class="flex flex-wrap items-center gap-4 pt-2" data-stagger-item>
              <a href="/services" data-link class="btn-primary !px-6 !py-3.5 text-sm shadow-md" data-magnetic>
                <span>Découvrir nos services</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </a>
              <a href="#rdv-section" class="btn-outline !px-6 !py-3.5 text-sm bg-white" data-magnetic>
                <span>Prendre rendez-vous</span>
              </a>
              <a href="tel:+237690843497" class="inline-flex items-center gap-2 text-xs font-bold tabular-nums text-marine-900 bg-white/90 hover:bg-slate-100 border border-slate-300 px-4 py-3 rounded-full transition-colors shadow-2xs">
                <span class="w-2 h-2 rounded-full bg-[#FF7900]"></span>
                <span>Orange : (+237) 690 84 34 97</span>
              </a>
              <a href="tel:+237671461791" class="inline-flex items-center gap-2 text-xs font-bold tabular-nums text-marine-900 bg-white/90 hover:bg-slate-100 border border-slate-300 px-4 py-3 rounded-full transition-colors shadow-2xs">
                <span class="w-2 h-2 rounded-full bg-[#FFCC00]"></span>
                <span>MTN : (+237) 671 46 17 91</span>
              </a>
            </div>

            <!-- Indicateurs de réassurance sur barre en verre dépoli translucide -->
            <div id="hero-markers" class="bg-white/85 backdrop-blur-md rounded-2xl p-4 border border-slate-200/90 shadow-sm max-w-xl text-left grid grid-cols-3 gap-4" data-stagger-item>
              <div>
                <span class="block font-serif text-base sm:text-lg font-bold text-marine-950">Baux OHADA</span>
                <span class="text-xs text-slate-700">Sécurisation légale</span>
              </div>
              <div>
                <span class="block font-serif text-base sm:text-lg font-bold text-emerald-800">Orange / MTN</span>
                <span class="text-xs text-slate-700">Reversements directs</span>
              </div>
              <div>
                <span class="block font-serif text-base sm:text-lg font-bold text-marine-950">Siège à Douala</span>
                <span class="text-xs text-slate-700">Immeuble Express Union</span>
              </div>
            </div>
          </div>

          <!-- Colonne Droite : Système de Référencement Direct vers l'Application Digitale -->
          <div class="lg:col-span-5 relative" data-stagger-item>
            ${renderAppReferralCard()}
          </div>

        </div>
      </section>

      <!-- ================================================================= -->
      <!-- SECTION 2 : LES 14 ÉTAPES DU PARCOURS LOCATIF (Exclusif)        -->
      <!-- ================================================================= -->
      ${renderRentalJourneySection()}

      <!-- ================================================================= -->
      <!-- SECTION 3 : PARTENAIRES INSTITUTIONNELS & CHIFFRES CLÉS           -->
      <!-- ================================================================= -->
      <section class="py-16 sm:py-20 bg-white border-b border-slate-200 relative overflow-hidden">
        <div class="container max-w-7xl mx-auto px-4">
          
          <!-- En-tête Partenaires Institutionnels & Écosystème Agréé -->
          <div class="mb-12 text-center max-w-3xl mx-auto" data-reveal="up">
            <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-extrabold uppercase tracking-widest mb-3">
              <span class="w-2 h-2 rounded-full bg-emerald-600"></span>
              <span>Écosystème Officiel & Agréé</span>
            </span>
            <h2 class="font-serif text-2xl sm:text-3xl md:text-4xl font-extrabold text-marine-950 leading-tight mb-3">
              Partenaires Institutionnels & Écosystème Agréé
            </h2>
            <p class="text-slate-600 text-sm sm:text-base">
              Une synergie directe avec les institutions publiques, juridiques et financières majeures du Cameroun.
            </p>
          </div>

          <!-- Grille Agrandie & Colorée des 6 Partenaires -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-14" data-reveal="up">
            
            <div class="group flex items-center gap-4 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-blue-100 via-slate-50 to-blue-100/70 border-2 border-blue-300 hover:border-blue-500 shadow-sm hover:shadow-lg transition-all duration-300 text-left">
              <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-slate-800 to-blue-900 text-white flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-105 transition-transform" aria-hidden="true">
                ${icon('scale', { class: 'w-6 h-6 sm:w-7 sm:h-7 text-white' })}
              </div>
              <div class="min-w-0">
                <h3 class="font-serif text-base sm:text-lg font-extrabold text-slate-950 leading-snug">Autorités Judiciaires</h3>
                <p class="text-xs sm:text-sm text-blue-900/80 font-medium mt-0.5">Tribunaux, baux OHADA & sécurisation légale</p>
              </div>
            </div>

            <div class="group flex items-center gap-4 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-indigo-100 via-blue-50 to-indigo-100/70 border-2 border-indigo-300 hover:border-indigo-500 shadow-sm hover:shadow-lg transition-all duration-300 text-left">
              <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-700 text-white flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-105 transition-transform" aria-hidden="true">
                ${icon('landmark', { class: 'w-6 h-6 sm:w-7 sm:h-7 text-white' })}
              </div>
              <div class="min-w-0">
                <h3 class="font-serif text-base sm:text-lg font-extrabold text-indigo-950 leading-snug">DGI Cameroun (Fiscalité)</h3>
                <p class="text-xs sm:text-sm text-indigo-900/80 font-medium mt-0.5">Déclarations fiscales, NIU & conformité DSF</p>
              </div>
            </div>

            <div class="group flex items-center gap-4 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-emerald-100 via-teal-50 to-emerald-100/70 border-2 border-emerald-300 hover:border-emerald-500 shadow-sm hover:shadow-lg transition-all duration-300 text-left">
              <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-105 transition-transform" aria-hidden="true">
                ${icon('briefcase', { class: 'w-6 h-6 sm:w-7 sm:h-7 text-white' })}
              </div>
              <div class="min-w-0">
                <h3 class="font-serif text-base sm:text-lg font-extrabold text-emerald-950 leading-snug">CFCE (Création Entreprise)</h3>
                <p class="text-xs sm:text-sm text-emerald-900/80 font-medium mt-0.5">Guichet unique, RCCM & immatriculation 72h</p>
              </div>
            </div>

            <div class="group flex items-center gap-4 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-sky-100 via-cyan-50 to-sky-100/70 border-2 border-sky-300 hover:border-sky-500 shadow-sm hover:shadow-lg transition-all duration-300 text-left">
              <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-700 text-white flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-105 transition-transform" aria-hidden="true">
                ${icon('ship', { class: 'w-6 h-6 sm:w-7 sm:h-7 text-white' })}
              </div>
              <div class="min-w-0">
                <h3 class="font-serif text-base sm:text-lg font-extrabold text-sky-950 leading-snug">Douane Camerounaise & Port</h3>
                <p class="text-xs sm:text-sm text-sky-900/80 font-medium mt-0.5">CAMCIS, transit portuaire Douala & Kribi</p>
              </div>
            </div>

            <div class="group flex items-center gap-4 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-violet-100 via-purple-50 to-violet-100/70 border-2 border-violet-300 hover:border-violet-500 shadow-sm hover:shadow-lg transition-all duration-300 text-left">
              <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-700 text-white flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-105 transition-transform" aria-hidden="true">
                ${icon('shield-check', { class: 'w-6 h-6 sm:w-7 sm:h-7 text-white' })}
              </div>
              <div class="min-w-0">
                <h3 class="font-serif text-base sm:text-lg font-extrabold text-violet-950 leading-snug">Huissiers & Avocats</h3>
                <p class="text-xs sm:text-sm text-violet-900/80 font-medium mt-0.5">Représentation juridique totale & constats</p>
              </div>
            </div>

            <div class="group flex items-center gap-4 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-amber-100 via-yellow-50 to-amber-100/75 border-2 border-amber-300 hover:border-amber-500 shadow-sm hover:shadow-lg transition-all duration-300 text-left">
              <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-white flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-105 transition-transform" aria-hidden="true">
                ${icon('wallet', { class: 'w-6 h-6 sm:w-7 sm:h-7 text-white' })}
              </div>
              <div class="min-w-0">
                <h3 class="font-serif text-base sm:text-lg font-extrabold text-amber-950 leading-snug">Orange Money & MTN MoMo</h3>
                <p class="text-xs sm:text-sm text-amber-900/80 font-medium mt-0.5">Paiements digitaux & reversements directs</p>
              </div>
            </div>

          </div>

          <!-- 4 Compteurs Numériques Animés -->
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center" data-reveal="up">
            <div class="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm">
              <div class="font-mono text-3xl md:text-4xl font-extrabold text-mint-700 mb-1" data-counter="1250" data-prefix="+">1250</div>
              <span class="text-xs md:text-sm font-semibold text-slate-700">Lots & Biens sous gestion</span>
            </div>

            <div class="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm">
              <div class="font-mono text-3xl md:text-4xl font-extrabold text-marine-900 mb-1" data-counter="100" data-suffix="%">98%</div>
              <span class="text-xs md:text-sm font-semibold text-slate-700">Taux de recouvrement ponctuel</span>
            </div>

            <div class="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm">
              <div class="font-mono text-3xl md:text-4xl font-extrabold text-amber-600 mb-1" data-counter="72" data-suffix="h">72h</div>
              <span class="text-xs md:text-sm font-semibold text-slate-700">Création Entreprise (CFCE)</span>
            </div>

            <div class="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm">
              <div class="font-mono text-3xl md:text-4xl font-extrabold text-indigo-600 mb-1" data-counter="10" data-prefix="+" data-suffix=" ans">10 ans</div>
              <span class="text-xs md:text-sm font-semibold text-slate-700">D'expertise au cameroun</span>
            </div>
          </div>

        </div>
      </section>

      <!-- ================================================================= -->
      <!-- SECTION 4 : DIRECTION & VISION + BLOC PDG + DIAPORAMA (Après étapes) -->
      <!-- ================================================================= -->
      <section class="py-0 bg-white border-b border-slate-200 overflow-hidden">
        <div class="container max-w-7xl mx-auto px-4 pt-16 pb-5">
          
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            
            <!-- Bloc PDG & Présentation -->
            <div class="lg:col-span-6 space-y-6 text-left" data-reveal="left">
              <span class="px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider">Direction & Vision</span>
              <h2 class="font-serif text-3xl md:text-4xl font-extrabold text-marine-900">
                La Rigueur et l'Intégrité au Service de Vos Projets
              </h2>
              <p class="text-slate-600 text-sm md:text-base leading-relaxed">
                Fondée à Douala, <strong>MULTI BUSINESS SARL</strong> est une société camerounaise de prestations de services intellectuels. Notre ambition est d'offrir aux entrepreneurs, bailleurs, locataires et particuliers une structure de confiance, respectueuse des normes légales et dotée d'une technologie d'avant-garde.
              </p>

              <!-- Badges de Réassurance -->
              <div class="flex flex-wrap gap-3">
                <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-mint-50 border border-mint-200 text-mint-800 text-xs font-bold">
                  ${icon('award', { class: 'w-4 h-4 text-mint-700' })}
                  <span>Service de Qualité Certifié</span>
                </span>
                <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold">
                  ${icon('zap', { class: 'w-4 h-4 text-amber-700' })}
                  <span>Rapidité d'Exécution Garantie</span>
                </span>
              </div>

              <!-- Bloc Portrait du PDG avec Téléphone Direct -->
              <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-5">
                <img src="./assets/images/gestionlocative/multibusiness2.jpeg" alt="Directeur Général MULTI BUSINESS SARL" class="w-16 h-16 rounded-full object-cover border-2 border-mint-500 shadow-md" />
                <div class="space-y-0.5">
                  <h4 class="font-serif font-bold text-sm text-marine-900">SIEGE</h4>
                  <p class="text-xs text-slate-500">MULTI BUSINESS SARL • Dakar, Douala</p>
                  <a href="tel:+237690843497" class="text-xs font-bold text-mint-700 hover:underline inline-block pt-1 tabular-nums">
                    Ligne directe : (+237) 690 843 497
                  </a>
                  <a href="tel:+237671461791" class="text-xs font-bold text-mint-700 hover:underline inline-block pt-1 tabular-nums">
                    | 671 461 791
                  </a>
                  <br>
                  <a href="tel:+237651589411" class="text-xs font-bold text-mint-700 hover:underline inline-block pt-1 tabular-nums">
                    Whatsapp : <span class="text-slate-500">+237 651 589 411</span>
                  </a>
                </div>
              </div>
            </div>

            <!-- Diaporama Photographique d'Entreprise Hyper Premium -->
            <div class="lg:col-span-6 -mx-2 sm:mx-0" data-reveal="right">
              <div data-slideshow="gestion-locative" data-aspect-ratio="16/9" data-aspect-mobile="4/5" data-aspect-tablet="16/10" class="w-full"></div>
            </div>

          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- SECTION 4 : LES 4 SERVICES EN CARTES IMMERSIVES (Fond Ivoire)      -->
      <!-- ================================================================= -->
      <section id="services-section" class="py-24 bg-[#FAF9F5] relative">
        <div class="container max-w-7xl mx-auto px-4">
          
          <div class="max-w-3xl mx-auto text-center mb-16" data-reveal="up">
            <span class="inline-block px-3 py-1 rounded-full bg-mint-100 text-mint-800 text-xs font-bold tracking-wider uppercase mb-3">Nos Domaines d'Intervention</span>
            <h2 class="font-serif text-3xl md:text-4xl lg:text-5xl font-extrabold text-marine-900 mb-4">
              4 Pôles d'Excellence pour Votre Réussite
            </h2>
            <p class="text-slate-600 text-sm md:text-base">
              Une offre pluridisciplinaire pensée pour sécuriser vos investissements, valoriser votre patrimoine et accélérer votre développement au Cameroun.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <!-- SERVICE 1 : GESTION LOCATIVE (Pôle Phare - Pleine Largeur) -->
            <div class="col-span-1 md:col-span-2 lg:col-span-3 rounded-3xl bg-white border-2 border-mint-400 p-8 shadow-card flex flex-col lg:flex-row gap-8 items-center relative overflow-hidden group" data-reveal="up">
              <div class="w-full lg:w-5/12 h-64 lg:h-full min-h-[280px] rounded-2xl overflow-hidden relative">
                <img src="./assets/images/gestionlocative/pexels-jakubzerdzicki-34811748.jpg" alt="Gestion Locative au Cameroun" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span class="absolute top-3 left-3 px-3 py-1.5 bg-mint-600 text-white font-bold text-xs rounded-full shadow-md flex items-center gap-1.5">
                  ${icon('star', { class: 'w-3.5 h-3.5 fill-current' })}
                  <span>PÔLE PHARE</span>
                </span>
              </div>
              <div class="w-full lg:w-7/12 space-y-4 text-left">
                <div class="flex items-center gap-2">
                  <span class="w-3 h-3 rounded-full bg-mint-500"></span>
                  <span class="text-xs font-bold text-mint-800 uppercase tracking-wider">Gestion Locative • Conciergerie • Suivi Technique</span>
                </div>
                <h3 class="font-serif text-2xl md:text-3xl font-bold text-marine-900">
                  Gestion Locative Intelligente & Espace Propriétaire
                </h3>
                <p class="text-slate-600 text-sm leading-relaxed">
                  Confiez-nous vos immeubles, duplex, appartements, studios et espaces commerciaux. Nous prenons en charge la sélection rigoureuse des locataires, les baux conformes OHADA, les quittances certifiées et le reversement garanti de vos loyers chaque mois via virement, Orange Money ou MTN MoMo.
                </p>
                <div class="flex flex-wrap gap-2 pt-1">
                  <span class="text-[11px] px-2.5 py-1 bg-mint-50 text-mint-800 rounded-lg font-medium border border-mint-200">Huissiers & Avocats</span>
                  <span class="text-[11px] px-2.5 py-1 bg-mint-50 text-mint-800 rounded-lg font-medium border border-mint-200">Zéro litige locatif</span>
                  <span class="text-[11px] px-2.5 py-1 bg-mint-50 text-mint-800 rounded-lg font-medium border border-mint-200">Reporting en Ligne 24/7</span>
                  <span class="text-[11px] px-2.5 py-1 bg-emerald-50 text-emerald-800 rounded-lg font-medium border border-emerald-200 inline-flex items-center gap-1.5">
                    ${icon('wrench', { class: 'w-3 h-3 text-emerald-700' })}
                    <span>Entretien technique & maintenance des biens gérés</span>
                  </span>
                </div>
                <div class="pt-3">
                  <a href="/gestion-locative" data-link class="btn-primary !px-6 !py-3 text-xs inline-flex items-center gap-2">
                    <span>Explorer l'offre Locative complète</span>
                    ${icon('arrow-right', { class: 'w-3.5 h-3.5' })}
                  </a>
                </div>
              </div>
            </div>

            <!-- SERVICE 2 : CRÉATION D'ENTREPRISE -->
            <div class="rounded-3xl bg-white border border-amber-200 p-6 shadow-card flex flex-col justify-between group text-left" data-reveal="up" data-delay="0.1">
              <div class="space-y-4">
                <div class="h-48 rounded-2xl overflow-hidden relative">
                  <img src="./assets/images/creationentreprise/pexels-contact-me-923323219715-262056873-12703094.jpg" alt="Création Entreprise CFCE" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span class="absolute top-3 left-3 px-2.5 py-0.5 bg-amber-500 text-white font-bold text-[10px] rounded-md">EXPRESS</span>
                </div>
                <div class="flex items-center gap-2 text-xs font-bold text-amber-800">
                  ${icon('landmark', { class: 'w-3.5 h-3.5 text-amber-600' })}
                  <span>Partenaire CFCE & Notaires</span>
                </div>
                <h3 class="font-serif text-xl font-bold text-marine-900">Création d'Entreprise PME-PMI</h3>
                <p class="text-slate-600 text-xs leading-relaxed">
                  Immatriculation complète (SARL, SAS, Ets) : rédaction des statuts, RCCM, carte de contribuable, NIU et publication au journal d'annonces légales en 72 heures.
                </p>
              </div>
              <div class="pt-4 border-t border-slate-100 mt-4">
                <a href="/creation-entreprise" data-link class="text-xs font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1.5">
                  <span>Créer mon entreprise</span>
                  ${icon('arrow-right', { class: 'w-3.5 h-3.5' })}
                </a>
              </div>
            </div>

            <!-- SERVICE 3 : DÉDOUANEMENT DES MARCHANDISES -->
            <div class="rounded-3xl bg-white border border-ocean-200 p-6 shadow-card flex flex-col justify-between group text-left" data-reveal="up" data-delay="0.2">
              <div class="space-y-4">
                <div class="h-48 rounded-2xl overflow-hidden relative">
                  <img src="./assets/images/service-dedouanement.jpg" alt="Dédouanement Portuaire Douala et Kribi" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span class="absolute top-3 left-3 px-2.5 py-0.5 bg-ocean-500 text-white font-bold text-[10px] rounded-md">PORTS DOUALA & KRIBI</span>
                </div>
                <div class="flex items-center gap-2 text-xs font-bold text-ocean-800">
                  ${icon('ship', { class: 'w-3.5 h-3.5 text-ocean-600' })}
                  <span>Douane, Transit & Fret</span>
                </div>
                <h3 class="font-serif text-xl font-bold text-marine-900">Dédouanement des Marchandises</h3>
                <p class="text-slate-600 text-xs leading-relaxed">
                  Passage portuaire accéléré, déclarations CAMCIS/SYDONIA, transit conteneurs, assurance cargaison et élimination des surestaries.
                </p>
              </div>
              <div class="pt-4 border-t border-slate-100 mt-4">
                <a href="/dedouanement" data-link class="text-xs font-bold text-ocean-700 hover:text-ocean-800 flex items-center gap-1.5">
                  <span>Dédouaner une cargaison</span>
                  ${icon('arrow-right', { class: 'w-3.5 h-3.5' })}
                </a>
              </div>
            </div>

            <!-- SERVICE 4 : FISCALITÉ ET CONSEIL -->
            <div class="rounded-3xl bg-white border border-indigo-200 p-6 shadow-card flex flex-col justify-between group text-left" data-reveal="up" data-delay="0.3">
              <div class="space-y-4">
                <div class="h-48 rounded-2xl overflow-hidden relative">
                  <img src="./assets/images/service-fiscalite.jpg" alt="Fiscalité et Conseil DGI" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span class="absolute top-3 left-3 px-2.5 py-0.5 bg-indigo-600 text-white font-bold text-[10px] rounded-md">CONFORMITÉ DGI</span>
                </div>
                <div class="flex items-center gap-2 text-xs font-bold text-indigo-800">
                  ${icon('scale', { class: 'w-3.5 h-3.5 text-indigo-600' })}
                  <span>Centre des Impôts Cameroun</span>
                </div>
                <h3 class="font-serif text-xl font-bold text-marine-900">Fiscalité & Conseil Juridique</h3>
                <p class="text-slate-600 text-xs leading-relaxed">
                  Déclarations fiscales mensuelles, DSF, TVA, acomptes IS, audits préventifs et assistance stratégique lors des contrôles fiscaux.
                </p>
              </div>
              <div class="pt-4 border-t border-slate-100 mt-4">
                <a href="/fiscalite-conseil" data-link class="text-xs font-bold text-indigo-700 hover:text-indigo-800 flex items-center gap-1.5">
                  <span>Consulter un fiscaliste</span>
                  ${icon('arrow-right', { class: 'w-3.5 h-3.5' })}
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- SECTION 5 : LES 3 VALEURS (Fond Pastel Doux)                       -->
      <!-- ================================================================= -->
      <section class="py-20 bg-emerald-50/50 border-y border-mint-100">
        <div class="container max-w-7xl mx-auto px-4">
          <div class="text-center max-w-2xl mx-auto mb-14" data-reveal="up">
            <span class="text-xs font-bold uppercase tracking-wider text-mint-800 block mb-2">Notre ADN d'Entreprise</span>
            <h2 class="font-serif text-3xl md:text-4xl font-bold text-marine-900">Les 3 Piliers de Notre Engagement</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            
            <!-- Valeur 1 : Dynamisme -->
            <div class="p-8 rounded-3xl bg-white border border-mint-200/80 shadow-sm space-y-4 hover:shadow-md transition-shadow" data-reveal="up">
              <div class="w-12 h-12 rounded-2xl bg-mint-100 text-mint-700 flex items-center justify-center text-xl font-bold font-mono">01</div>
              <h3 class="font-serif text-2xl font-bold text-marine-900">Dynamisme</h3>
              <p class="text-slate-600 text-sm leading-relaxed">
                Une équipe réactive et proactive, intégrant les nouvelles technologies (Application web & mobile, Mobile Money) pour accélérer chaque procédure sans délai inutile.
              </p>
            </div>

            <!-- Valeur 2 : Expertise -->
            <div class="p-8 rounded-3xl bg-white border border-amber-200/80 shadow-sm space-y-4 hover:shadow-md transition-shadow" data-reveal="up" data-delay="0.1">
              <div class="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center text-xl font-bold font-mono">02</div>
              <h3 class="font-serif text-2xl font-bold text-marine-900">Expertise</h3>
              <p class="text-slate-600 text-sm leading-relaxed">
                Maîtrise rigoureuse des normes juridiques OHADA, de la législation fiscale camerounaise et des circuits portuaires pour une sécurité totale.
              </p>
            </div>

            <!-- Valeur 3 : Disponibilité -->
            <div class="p-8 rounded-3xl bg-white border border-indigo-200/80 shadow-sm space-y-4 hover:shadow-md transition-shadow" data-reveal="up" data-delay="0.2">
              <div class="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center text-xl font-bold font-mono">03</div>
              <h3 class="font-serif text-2xl font-bold text-marine-900">Disponibilité</h3>
              <p class="text-slate-600 text-sm leading-relaxed">
                Un interlocuteur dédié accessible Lun–Ven 08h–17h et Sam 08h–14h, par téléphone, WhatsApp ou au siège de Douala (Dakar, Immeuble Express Union).
              </p>
            </div>

          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- ================================================================= -->
      <!-- SECTION 6 : GESTION LOCATIVE EN GRAND (Fond Blanc Pur)              -->
      <!-- ================================================================= -->
      <section class="py-24 bg-white">
        <div class="container max-w-7xl mx-auto px-4">
          
          <div class="max-w-3xl mx-auto text-center mb-16" data-reveal="up">
            <span class="inline-block px-3 py-1 rounded-full bg-mint-100 text-mint-800 text-xs font-bold tracking-wider uppercase mb-3">Spécialité Principale</span>
            <h2 class="font-serif text-3xl md:text-4xl lg:text-5xl font-extrabold text-marine-900 mb-4">
              La Gestion Locative Simplifiée
            </h2>
            <p class="text-slate-600 text-sm md:text-base">
              Que vous soyez bailleur propriétaire d'un patrimoine ou locataire à la recherche du logement idéal, découvrez une expérience sur mesure.
            </p>
          </div>

          <!-- Bascule Onglets Bailleurs vs Locataires -->
          <div class="flex justify-center mb-12" data-reveal="up">
            <div class="inline-flex p-1.5 rounded-full bg-slate-100 border border-slate-200">
              <button id="tab-btn-bailleurs" class="px-6 py-2.5 rounded-full text-xs font-bold transition-all bg-white text-marine-900 shadow-sm flex items-center gap-2">
                ${icon('building', { class: 'w-4 h-4 text-emerald-700' })}
                <span>Espace Bailleurs (Propriétaires)</span>
              </button>
              <button id="tab-btn-locataires" class="px-6 py-2.5 rounded-full text-xs font-bold transition-all text-slate-600 hover:text-marine-900 flex items-center gap-2">
                ${icon('key', { class: 'w-4 h-4 text-slate-500' })}
                <span>Espace Locataires (Résidents)</span>
              </button>
            </div>
          </div>

          <!-- Contenu Onglet Bailleurs -->
          <div id="tab-content-bailleurs" class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div class="space-y-6 text-left" data-reveal="left">
              <h3 class="font-serif text-2xl md:text-3xl font-bold text-marine-900">
                Propriétaires : Confiez votre bien et percevez vos loyers sans retard
              </h3>
              <ul class="space-y-3 text-sm text-slate-700">
                <li class="flex items-start gap-3">
                  <span class="w-5 h-5 rounded-full bg-mint-100 text-mint-800 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">${icon('check', { class: 'w-3 h-3' })}</span>
                  <span><strong>Recherche & Filtrage rigoureux des locataires :</strong> solvabilité vérifiée, contrats de bail et cautions.</span>
                </li>
                <li class="flex items-start gap-3">
                  <span class="w-5 h-5 rounded-full bg-mint-100 text-mint-800 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">${icon('check', { class: 'w-3 h-3' })}</span>
                  <span><strong>Recouvrement ponctuel & Relances automatiques :</strong> virement sur compte bancaire, Orange Money ou MTN MoMo chaque mois.</span>
                </li>
                <li class="flex items-start gap-3">
                  <span class="w-5 h-5 rounded-full bg-mint-100 text-mint-800 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">${icon('check', { class: 'w-3 h-3' })}</span>
                  <span><strong>Assistance juridique & Huissiers assermentés :</strong> prise en charge totale des éventuels litiges sans frais imprévus.</span>
                </li>
              </ul>
              <div class="pt-2">
                <a href="/gestion-locative" data-link class="btn-primary !px-6 !py-3 text-xs inline-flex items-center gap-2">
                  <span>Confier la gestion de mon bien</span>
                  ${icon('arrow-right', { class: 'w-3.5 h-3.5' })}
                </a>
              </div>
            </div>
            <div class="rounded-3xl overflow-hidden border border-slate-200 shadow-xl" data-reveal="right">
              <img src="./assets/images/gestionlocative/pexels-jakubzerdzicki-29568695.jpg" alt="Bailleurs au Cameroun" class="w-full h-80 object-cover" />
            </div>
          </div>

          <!-- Contenu Onglet Locataires (masqué au départ) -->
          <div id="tab-content-locataires" class="hidden grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div class="space-y-6 text-left">
              <h3 class="font-serif text-2xl md:text-3xl font-bold text-marine-900">
                Locataires : Trouvez votre futur logement en toute transparence
              </h3>
              <ul class="space-y-3 text-sm text-slate-700">
                <li class="flex items-start gap-3">
                  <span class="w-5 h-5 rounded-full bg-mint-100 text-mint-800 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">${icon('check', { class: 'w-3 h-3' })}</span>
                  <span><strong>Logements audités & vérifiés :</strong> électricité conforme, plomberie saine, propreté irréprochable.</span>
                </li>
                <li class="flex items-start gap-3">
                  <span class="w-5 h-5 rounded-full bg-mint-100 text-mint-800 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">${icon('check', { class: 'w-3 h-3' })}</span>
                  <span><strong>Paiement facile par Mobile Money :</strong> payez votre loyer depuis votre smartphone et recevez votre quittance instantanément.</span>
                </li>
                <li class="flex items-start gap-3">
                  <span class="w-5 h-5 rounded-full bg-mint-100 text-mint-800 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">${icon('check', { class: 'w-3 h-3' })}</span>
                  <span><strong>Service d'assistance réactif :</strong> intervention rapide d'artisans qualifiés en cas de panne ou de besoin d'entretien.</span>
                </li>
              </ul>
              <div class="pt-2">
                <a href="/gestion-locative" data-link class="btn-secondary !px-6 !py-3 text-xs inline-flex items-center gap-2">
                  <span>Voir les logements disponibles</span>
                  ${icon('arrow-right', { class: 'w-3.5 h-3.5' })}
                </a>
              </div>
            </div>
            <div class="rounded-3xl overflow-hidden border border-slate-200 shadow-xl">
              <img src="./assets/images/gestionlocative/pexels-alexander-f-ungerer-157458816-20849804.jpg" alt="Locataires au Cameroun" class="w-full h-80 object-cover" />
            </div>
          </div>

          <!-- Catalogue des Types de Biens Locatifs Gérés -->
          <div class="pt-10 border-t border-slate-100">
            <h3 class="font-serif text-2xl font-bold text-marine-900 text-center mb-8">Types de Biens Pris en Charge</h3>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              
              <!-- Bien 1 : Appartements -->
              <div class="rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden shadow-sm group text-left" data-reveal="up">
                <div class="h-40 overflow-hidden">
                  <img src="./assets/images/gestionlocative/pexels-alexander-f-ungerer-157458816-21297744.jpg" alt="Appartements standing Douala" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div class="p-3.5 space-y-1">
                  <h4 class="font-bold text-sm text-marine-900">Appartements</h4>
                  <p class="text-[11px] text-slate-500">Résidences modernes non meublées (cadre de vie agréable).</p>
                </div>
              </div>

              <!-- Bien 2 : Studios -->
              <div class="rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden shadow-sm group text-left" data-reveal="up" data-delay="0.1">
                <div class="h-40 overflow-hidden">
                  <img src="./assets/images/gestionlocative/pexels-alexander-f-ungerer-157458816-20600277.jpg" alt="Studios modernes Douala" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div class="p-3.5 space-y-1">
                  <h4 class="font-bold text-sm text-marine-900">Studios & Chambres</h4>
                  <p class="text-[11px] text-slate-500">Logements modernes pour cadres et étudiants.</p>
                </div>
              </div>

              <!-- Bien 3 : Magasins & Commerces -->
              <div class="rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden shadow-sm group text-left" data-reveal="up" data-delay="0.2">
                <div class="h-40 overflow-hidden">
                  <img src="./assets/images/gestionlocative/pexels-matreding-11666903.jpg" alt="Commerces Douala" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div class="p-3.5 space-y-1">
                  <h4 class="font-bold text-sm text-marine-900">Magasins & Boutiques</h4>
                  <p class="text-[11px] text-slate-500">Emplacements commerciaux stratégiques.</p>
                </div>
              </div>

              <!-- Bien 4 : Bureaux d'Affaires -->
              <div class="rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden shadow-sm group text-left" data-reveal="up" data-delay="0.3">
                <div class="h-40 overflow-hidden">
                  <img src="./assets/images/gestionlocative/pexels-davegarcia-37241151.jpg" alt="Bureaux d'affaires Douala" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div class="p-3.5 space-y-1">
                  <h4 class="font-bold text-sm text-marine-900">Bureaux d'Affaires</h4>
                  <p class="text-[11px] text-slate-500">Plateaux professionnels pour entreprises.</p>
                </div>
              </div>

              <!-- Bien 5 : Immeubles & Ensembles -->
              <div class="rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden shadow-sm group text-left" data-reveal="up" data-delay="0.4">
                <div class="h-40 overflow-hidden">
                  <img src="./assets/images/gestionlocative/pexels-mohammadhu1-12983570.jpg" alt="Immeubles collectifs au Cameroun" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div class="p-3.5 space-y-1">
                  <h4 class="font-bold text-sm text-marine-900">Immeubles Complets</h4>
                  <p class="text-[11px] text-slate-500">Gestion intégrale d'immeubles de rapport.</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      <!-- ================================================================= -->
      <!-- SECTION 7 : ESPACE PRÉSENTATION DES APPLICATIONS (WEB & MOBILE)    -->
      <!-- ================================================================= -->
      <section id="app-section" class="py-24 bg-[#FAF9F5] border-y border-slate-200 relative overflow-hidden">
        
        <!-- Lueur de fond subtile -->
        <div class="absolute -top-32 -right-32 w-96 h-96 bg-mint-200/40 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute -bottom-32 -left-32 w-96 h-96 bg-ocean-200/30 rounded-full blur-3xl pointer-events-none"></div>

        <div class="container max-w-7xl mx-auto px-4 relative z-10">
          
          <!-- En-tête de la section avec bulle En direct synchronisée -->
          <div class="max-w-3xl mx-auto text-center mb-12" data-reveal="up">
            <div class="inline-flex items-center gap-3 mb-4 flex-wrap justify-center">
              <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-mint-100 text-mint-800 text-xs font-bold uppercase tracking-wider border border-mint-200">
                <span>Plateforme Digitale Propriétaire • apps.multibusiness.cm</span>
              </div>
              ${renderLiveBadge()}
            </div>
            <h2 class="font-serif text-3xl md:text-4xl lg:text-5xl font-extrabold text-marine-900 mb-4">
              L'Application Qui Révolutionne la Gestion Locative au Cameroun
            </h2>
            <p class="text-slate-600 text-sm md:text-base leading-relaxed">
              Conçue sur mesure pour les bailleurs résidents, la diaspora et les locataires. Suivez vos encaissements, générez vos quittances et pilotez votre patrimoine en temps réel.
            </p>

            <!-- Sélecteur Animé Version Mobile vs Version Web -->
            <div class="mt-8 inline-flex p-1.5 rounded-full bg-white border border-slate-200 shadow-sm">
              <button id="btn-app-mobile" class="px-6 py-2.5 rounded-full text-xs font-bold transition-all bg-mint-500 text-white shadow-sm flex items-center gap-2">
                ${icon('smartphone', { class: 'w-4 h-4' })}
                <span>Version Mobile (iPhone 3D)</span>
              </button>
              <button id="btn-app-web" class="px-6 py-2.5 rounded-full text-xs font-bold transition-all text-slate-600 hover:text-marine-900 flex items-center gap-2">
                ${icon('monitor', { class: 'w-4 h-4' })}
                <span>Version Web (Desktop)</span>
              </button>
            </div>
          </div>

          <!-- VUE 1 : VERSION MOBILE (SCÈNE 3D IPHONE INTERACTIVE) -->
          <div id="app-view-mobile" class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            
            <!-- Colonne Gauche : Les 4 Écrans et Fonctionnalités Synchronisées -->
            <div class="lg:col-span-6 space-y-4 text-left order-2 lg:order-1" data-reveal="left">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">Cliquez pour tester les écrans sur le smartphone</span>
              
              <!-- Écran 1 : Tableau de bord -->
              <div id="step-btn-dashboard" class="app-step-card p-5 rounded-2xl bg-white border-2 border-mint-500 shadow-md cursor-pointer transition-all hover:scale-[1.01]" data-screen="dashboard">
                <div class="flex items-center justify-between mb-1.5">
                  <div class="flex items-center gap-2.5">
                    <span class="w-3 h-3 rounded-full bg-mint-500"></span>
                    <h4 class="font-bold text-sm text-marine-900">1. Tableau de Bord Bailleurs</h4>
                  </div>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-mint-50 text-mint-700">Revenus garantis</span>
                </div>
                <p class="text-xs text-slate-600 leading-relaxed">
                  Visualisez en temps réel l'ensemble des loyers collectés, l'état d'occupation de vos biens et la date de reversement garanti le 5 du mois.
                </p>
              </div>

              <!-- Écran 2 : Gestion des Biens & Baux OHADA -->
              <div id="step-btn-logements" class="app-step-card p-5 rounded-2xl bg-white border border-slate-200 shadow-sm cursor-pointer transition-all hover:scale-[1.01]" data-screen="logements">
                <div class="flex items-center justify-between mb-1.5">
                  <div class="flex items-center gap-2.5">
                    <span class="w-3 h-3 rounded-full bg-indigo-600"></span>
                    <h4 class="font-bold text-sm text-marine-900">2. Gestion des Biens & Baux OHADA</h4>
                  </div>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">48 Lots actifs</span>
                </div>
                <p class="text-xs text-slate-600 leading-relaxed">
                  Fiche détaillée de chaque appartement, studio, magasin et bureau avec identité du locataire et validité juridique du contrat de bail.
                </p>
              </div>

              <!-- Écran 3 : Paiements Instantanés Mobile Money -->
              <div id="step-btn-paiements" class="app-step-card p-5 rounded-2xl bg-white border border-slate-200 shadow-sm cursor-pointer transition-all hover:scale-[1.01]" data-screen="paiements">
                <div class="flex items-center justify-between mb-1.5">
                  <div class="flex items-center gap-2.5">
                    <span class="w-3 h-3 rounded-full bg-amber-500"></span>
                    <h4 class="font-bold text-sm text-marine-900">3. Paiements Orange Money & MTN MoMo</h4>
                  </div>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-700">Réconciliation 24/7</span>
                </div>
                <p class="text-xs text-slate-600 leading-relaxed">
                  Les locataires règlent en un clic sans se déplacer. Notification instantanée et validation automatique des encaissements sans fraude.
                </p>
              </div>

              <!-- Écran 4 : Quittances Électroniques & Rapports -->
              <div id="step-btn-quittances" class="app-step-card p-5 rounded-2xl bg-white border border-slate-200 shadow-sm cursor-pointer transition-all hover:scale-[1.01]" data-screen="quittances">
                <div class="flex items-center justify-between mb-1.5">
                  <div class="flex items-center gap-2.5">
                    <span class="w-3 h-3 rounded-full bg-ocean-500"></span>
                    <h4 class="font-bold text-sm text-marine-900">4. Quittances Infalsifiables avec QR Code</h4>
                  </div>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-ocean-50 text-ocean-700">Certifié Huissier</span>
                </div>
                <p class="text-xs text-slate-600 leading-relaxed">
                  Émission automatique de reçus de loyer officiels avec code de vérification infalsifiable et téléchargement PDF instantané.
                </p>
              </div>

              <div class="flex flex-wrap items-center gap-4 pt-2">
                <a href="${CONFIG.app.url}" target="_blank" rel="noopener noreferrer" class="btn-primary !px-6 !py-3 text-xs flex items-center gap-2" aria-label="Ouvrir l'application mobile Multi Business, s'ouvre dans un nouvel onglet">
                  <span>Ouvrir l'application mobile</span>
                  ${icon('arrow-right', { class: 'w-3.5 h-3.5' })}
                </a>
                <a href="#rdv-section" class="btn-outline !px-5 !py-3 text-xs bg-white">
                  <span>Demander une démo</span>
                </a>
              </div>
            </div>

            <!-- Colonne Droite : Visualiseur 3D Three.js Interactif (Drag & Float) -->
            <div class="lg:col-span-6 relative flex flex-col items-center justify-center order-1 lg:order-2" data-reveal="right">
              
              <!-- Sélecteur de Finition Titane iPhone 18 Pro Max -->
              <div class="w-full max-w-md flex items-center justify-between px-3 py-2 mb-2 bg-slate-50/80 rounded-2xl border border-slate-200/80 backdrop-blur-sm">
                <div class="flex items-center gap-2">
                  <span class="text-[11px] font-bold text-slate-600 uppercase tracking-wider">Châssis Titane :</span>
                  <div id="iphone-finishes-selector" class="flex items-center gap-2"></div>
                </div>
                <div class="text-[10px] font-semibold text-slate-400 bg-white px-2 py-0.5 rounded-full border border-slate-200">
                  Titane Grade 5 • 6.9"
                </div>
              </div>

              <div class="relative w-full max-w-md h-[520px] rounded-3xl bg-gradient-to-b from-white via-slate-50 to-mint-50/30 border border-slate-200 shadow-xl overflow-hidden flex items-center justify-center p-2">
                <!-- Zone Canvas 3D -->
                <div id="home-3d-phone-container" class="w-full h-full cursor-grab active:cursor-grabbing"></div>
                
                <!-- Badge d'aide interaction -->
                <div class="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-marine-900/80 text-white text-[10px] tracking-wide backdrop-blur-sm pointer-events-none flex items-center gap-1.5 shadow-md">
                  ${icon('refresh-cw', { class: 'w-3 h-3 text-lime-400' })}
                  <span>Glissez pour faire pivoter le téléphone</span>
                </div>
              </div>

              <p id="iphone-disclaimer" class="text-[11px] text-slate-400 text-center mt-2.5 font-normal">
                iPhone est une marque déposée d'Apple Inc. Rendu conceptuel 3D de l'application MULTI BUSINESS SARL.
              </p>

            </div>

          </div>

          <!-- VUE 2 : VERSION WEB DESKTOP (MOCKUP NAVIGATEUR BUREAU - Masqué au départ) -->
          <div id="app-view-web" class="hidden mb-16">
            <div class="max-w-5xl mx-auto rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden text-left">
              
              <!-- Barre d'en-tête du navigateur -->
              <div class="bg-slate-100 border-b border-slate-200 px-4 py-3 flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <span class="w-3 h-3 rounded-full bg-rose-400"></span>
                  <span class="w-3 h-3 rounded-full bg-amber-400"></span>
                  <span class="w-3 h-3 rounded-full bg-mint-400"></span>
                </div>
                <div class="px-6 py-1 rounded-lg bg-white border border-slate-200 text-xs font-mono text-slate-600 flex items-center gap-2 w-72 justify-center shadow-inner">
                  ${icon('lock', { class: 'w-3.5 h-3.5 text-mint-700' })}
                  <span>https://apps.multibusiness.cm/locataire</span>
                </div>
                <span class="text-xs font-semibold text-slate-400">APPLICATION MULTI BUSINESS</span>
              </div>

              <!-- Corps de l'interface bureau -->
              <div class="grid grid-cols-12 min-h-[460px]">
                
                <!-- Sidebar -->
                <div class="col-span-3 bg-marine-900 text-slate-300 p-5 space-y-6 hidden md:block">
                  <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-lg bg-mint-500 text-white font-black flex items-center justify-center text-xs">MB</div>
                    <span class="font-bold text-xs text-white">Espace Bailleurs</span>
                  </div>
                  <nav class="space-y-1 text-xs">
                    <div class="px-3 py-2 rounded-xl bg-marine-800 text-mint-400 font-bold flex items-center gap-2">
                      ${icon('layout-dashboard', { class: 'w-3.5 h-3.5' })}
                      <span>Vue d'ensemble</span>
                    </div>
                    <div class="px-3 py-2 rounded-xl hover:bg-marine-800/50 text-slate-400 flex items-center gap-2">
                      ${icon('building-2', { class: 'w-3.5 h-3.5' })}
                      <span>Mes Biens (48)</span>
                    </div>
                    <div class="px-3 py-2 rounded-xl hover:bg-marine-800/50 text-slate-400 flex items-center gap-2">
                      ${icon('users', { class: 'w-3.5 h-3.5' })}
                      <span>Locataires & Baux</span>
                    </div>
                    <div class="px-3 py-2 rounded-xl hover:bg-marine-800/50 text-slate-400 flex items-center gap-2">
                      ${icon('credit-card', { class: 'w-3.5 h-3.5' })}
                      <span>Paiements MoMo / OM</span>
                    </div>
                    <div class="px-3 py-2 rounded-xl hover:bg-marine-800/50 text-slate-400 flex items-center gap-2">
                      ${icon('file-text', { class: 'w-3.5 h-3.5' })}
                      <span>Quittances & Rapports</span>
                    </div>
                    <div class="px-3 py-2 rounded-xl hover:bg-marine-800/50 text-slate-400 flex items-center gap-2">
                      ${icon('settings', { class: 'w-3.5 h-3.5' })}
                      <span>Paramètres</span>
                    </div>
                  </nav>
                </div>

                <!-- Contenu principal Dashboard -->
                <div class="col-span-12 md:col-span-9 p-6 md:p-8 space-y-6 bg-slate-50">
                  <div class="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 class="font-bold text-lg text-marine-900">Tableau de Bord Portefeuille Locatif</h3>
                      <p class="text-xs text-slate-500">Mise à jour en temps réel • Partout au Cameroun</p>
                    </div>
                    <a href="https://apps.multibusiness.cm/locataire" target="_blank" rel="noopener noreferrer" class="btn-primary !px-4 !py-2 text-xs" aria-label="Accéder à l'application Multi Business, s'ouvre dans un nouvel onglet">Accéder à l'application</a>
                  </div>

                  <!-- Métriques financières en cartes -->
                  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div class="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                      <span class="text-[11px] text-slate-500 font-semibold block mb-1">Recouvrement des Loyers</span>
                      <div class="text-xl font-bold text-marine-900 tabular-nums">100% à date fixe</div>
                      <span class="text-[10px] text-mint-700 font-bold block mt-1">↑ Zéro impayé garanti</span>
                    </div>
                    <div class="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                      <span class="text-[11px] text-slate-500 font-semibold block mb-1">Taux d'Occupation</span>
                      <div class="text-xl font-bold text-mint-700 tabular-nums">Optimal</div>
                      <span class="text-[10px] text-slate-500 block mt-1">Sélection stricte des dossiers</span>
                    </div>
                    <div class="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                      <span class="text-[11px] text-slate-500 font-semibold block mb-1">Reversement Garanti</span>
                      <div class="text-xl font-bold text-indigo-600">Le 5 du mois</div>
                      <span class="text-[10px] text-slate-500 block mt-1">Orange Money / Virement</span>
                    </div>
                  </div>

                  <!-- Tableau interactif des lots -->
                  <div class="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm">
                    <div class="px-4 py-3 bg-slate-100/70 border-b border-slate-200 font-bold text-xs text-slate-700 flex justify-between">
                      <span>Lots Locatifs Récents</span>
                      <span class="text-mint-700">Tous les baux conformes OHADA</span>
                    </div>
                    <div class="divide-y divide-slate-100 text-xs">
                      <div class="px-4 py-3 flex items-center justify-between">
                        <div>
                          <span class="font-bold text-slate-900 block">Résidence Belvédère, Apt 3B</span>
                          <span class="text-[11px] text-slate-500">Locataire : M. Jean Paul T.</span>
                        </div>
                        <div class="text-right">
                          <span class="font-bold text-slate-900 block tabular-nums">350 000 FCFA</span>
                          <span class="text-[10px] font-bold text-mint-700">Payé via Orange Money</span>
                        </div>
                      </div>
                      <div class="px-4 py-3 flex items-center justify-between">
                        <div>
                          <span class="font-bold text-slate-900 block">Immeuble Horizon, Bureau 204</span>
                          <span class="text-[11px] text-slate-500">Locataire : Cabinet Audit & Conseil</span>
                        </div>
                        <div class="text-right">
                          <span class="font-bold text-slate-900 block tabular-nums">750 000 FCFA</span>
                          <span class="text-[10px] font-bold text-mint-700">Payé via Virement</span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>

          <!-- GRILLE DES 8 FONCTIONNALITÉS CLÉS EN CARTES COLORÉES -->
          <div class="pt-8 border-t border-slate-200">
            <h3 class="font-serif text-2xl font-bold text-marine-900 text-center mb-8">Fonctionnalités Incluses sur Web et Mobile</h3>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
              
              <div class="p-5 rounded-2xl bg-white border border-mint-200 shadow-sm space-y-2 hover:shadow-md transition-shadow group" data-reveal="up">
                ${iconBadge('building-2', 'mint')}
                <h4 class="font-bold text-xs text-marine-900">Espace Bailleurs & Locataires</h4>
                <p class="text-[11px] text-slate-600">Portail séparé avec accès sécurisé 24/7 pour chaque partie prenante.</p>
              </div>

              <div class="p-5 rounded-2xl bg-white border border-amber-200 shadow-sm space-y-2 hover:shadow-md transition-shadow group" data-reveal="up" data-delay="0.1">
                ${iconBadge('smartphone', 'amber')}
                <h4 class="font-bold text-xs text-marine-900">Paiements Mobile Money</h4>
                <p class="text-[11px] text-slate-600">Intégration directe Orange Money et MTN MoMo avec zéro déplacement.</p>
              </div>

              <div class="p-5 rounded-2xl bg-white border border-ocean-200 shadow-sm space-y-2 hover:shadow-md transition-shadow group" data-reveal="up" data-delay="0.2">
                ${iconBadge('file-text', 'ocean')}
                <h4 class="font-bold text-xs text-marine-900">Quittances avec QR Code</h4>
                <p class="text-[11px] text-slate-600">Reçus électroniques infalsifiables avec certification immédiate.</p>
              </div>

              <div class="p-5 rounded-2xl bg-white border border-indigo-200 shadow-sm space-y-2 hover:shadow-md transition-shadow group" data-reveal="up" data-delay="0.3">
                ${iconBadge('scale', 'indigo')}
                <h4 class="font-bold text-xs text-marine-900">Baux Sécurisés OHADA</h4>
                <p class="text-[11px] text-slate-600">Rédaction légale et collaboration avec huissiers de 1ère et 2e charges.</p>
              </div>

              <div class="p-5 rounded-2xl bg-white border border-rose-200 shadow-sm space-y-2 hover:shadow-md transition-shadow group" data-reveal="up" data-delay="0.4">
                ${iconBadge('bell', 'rose')}
                <h4 class="font-bold text-xs text-marine-900">Relances Automatiques</h4>
                <p class="text-[11px] text-slate-600">Rappels de loyer cordiaux par SMS et WhatsApp avant l'échéance.</p>
              </div>

              <div class="p-5 rounded-2xl bg-white border border-emerald-200 shadow-sm space-y-2 hover:shadow-md transition-shadow group" data-reveal="up" data-delay="0.5">
                ${iconBadge('wrench', 'mint')}
                <h4 class="font-bold text-xs text-marine-900">Suivi Travaux & Maintenance</h4>
                <p class="text-[11px] text-slate-600">Gestion des interventions d'artisans (électricité, plomberie, peinture).</p>
              </div>

              <div class="p-5 rounded-2xl bg-white border border-purple-200 shadow-sm space-y-2 hover:shadow-md transition-shadow group" data-reveal="up" data-delay="0.6">
                ${iconBadge('bar-chart-3', 'slate')}
                <h4 class="font-bold text-xs text-marine-900">Rapports & Synthèses</h4>
                <p class="text-[11px] text-slate-600">Export comptable mensuel et annuel pour vos déclarations fiscales.</p>
              </div>

              <div class="p-5 rounded-2xl bg-white border border-sky-200 shadow-sm space-y-2 hover:shadow-md transition-shadow group" data-reveal="up" data-delay="0.7">
                ${iconBadge('layers', 'ocean')}
                <h4 class="font-bold text-xs text-marine-900">Multi-Bâtiments & Lots</h4>
                <p class="text-[11px] text-slate-600">Gestion centralisée de plusieurs résidences et immeubles sur un seul compte.</p>
              </div>

            </div>
          </div>

        </div>
      </section>

      <!-- ================================================================= -->
      <!-- SECTION 8 : "NOS PRESTATIONS" & PARTENAIRES ASSOCIES (Fond Ivoire) -->
      <!-- ================================================================= -->
      <section class="py-24 bg-[#FAF9F5] border-y border-slate-200">
        <div class="container max-w-7xl mx-auto px-4">
          <div class="text-center max-w-3xl mx-auto mb-16" data-reveal="up">
            <span class="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">Prestations & Cadre Légal</span>
            <h2 class="font-serif text-3xl md:text-4xl font-bold text-marine-900">Nos Prestations avec Partenaires Agréés</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3 text-left" data-reveal="up">
              <span class="text-xs font-bold text-mint-800 block">Pôle Gestion Locative</span>
              <h4 class="font-bold text-sm text-marine-900">Autorités Judiciaires</h4>
              <p class="text-xs text-slate-600">Huissiers de justice & avocats pour sécuriser les baux et exécuter les procédures légales.</p>
            </div>

            <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3 text-left" data-reveal="up" data-delay="0.1">
              <span class="text-xs font-bold text-amber-800 block">Pôle Création</span>
              <h4 class="font-bold text-sm text-marine-900">Partenaire CFCE & Notaires</h4>
              <p class="text-xs text-slate-600">Circuit officiel pour l'obtention rapide du Registre de Commerce et de la Carte de Contribuable.</p>
            </div>

            <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3 text-left" data-reveal="up" data-delay="0.2">
              <span class="text-xs font-bold text-ocean-800 block">Pôle Dédouanement</span>
              <h4 class="font-bold text-sm text-marine-900">Direction des Douanes & Syndicats</h4>
              <p class="text-xs text-slate-600">Accès direct aux systèmes CAMCIS et collaboration étroite avec les transitaires portuaires.</p>
            </div>

            <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3 text-left" data-reveal="up" data-delay="0.3">
              <span class="text-xs font-bold text-indigo-800 block">Pôle Fiscal</span>
              <h4 class="font-bold text-sm text-marine-900">Centres des Impôts (DGI)</h4>
              <p class="text-xs text-slate-600">Conformité rigoureuse du calendrier déclaratif pour éviter toute pénalité ou redressement.</p>
            </div>

          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- SECTION 9 : TÉMOIGNAGES & FAQ (Fond Blanc Pur)                     -->
      <!-- ================================================================= -->
      <section class="py-24 bg-white">
        <div class="container max-w-7xl mx-auto px-4">
          
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            <!-- Témoignages Clients -->
            <div class="lg:col-span-5 space-y-6 text-left" data-reveal="left">
              <span class="px-3 py-1 rounded-full bg-mint-100 text-mint-800 text-xs font-bold uppercase tracking-wider">Avis de Propriétaires</span>
              <h2 class="font-serif text-3xl font-bold text-marine-900">Ce Que Disent Nos Clients</h2>
              
              <div class="space-y-4">
                <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <div class="flex items-center gap-3">
                    <img src="./assets/images/pexels-temoin4.jpg" alt="M. Ibrahim K." class="w-11 h-11 rounded-full object-cover border-2 border-mint-500 shadow-sm" />
                    <div>
                      <span class="block text-xs font-bold text-marine-900">M. Ibrahim K.</span>
                      <span class="block text-[11px] text-slate-500">Propriétaire d'un immeuble (Akwa)</span>
                    </div>
                  </div>
                  <div class="flex text-amber-400 gap-1">${Array(5).fill(icon('star', { class: 'w-3.5 h-3.5 fill-amber-400 text-amber-400' })).join('')}</div>
                  <p class="text-xs text-slate-700 italic">"Étant basé en France, j'avais d'énormes difficultés à recouvrer mes loyers à Douala. Depuis que j'ai confié mon immeuble à MULTI BUSINESS, je reçois mes virements chaque mois avec quittances claires."</p>
                </div>

                <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <div class="flex items-center gap-3">
                    <img src="./assets/images/temoin-4.jpg" alt="Mme Sophie M." class="w-11 h-11 rounded-full object-cover border-2 border-mint-500 shadow-sm" />
                    <div>
                      <span class="block text-xs font-bold text-marine-900">Mme Sophie M.</span>
                      <span class="block text-[11px] text-slate-500">Dirigeante PME (Douala)</span>
                    </div>
                  </div>
                  <div class="flex text-amber-400 gap-1">${Array(5).fill(icon('star', { class: 'w-3.5 h-3.5 fill-amber-400 text-amber-400' })).join('')}</div>
                  <p class="text-xs text-slate-700 italic">"Création de ma SARL en un temps record au CFCE avec tous les documents officiels. Service rapide, transparent et très professionnel."</p>
                </div>
              </div>
            </div>

            <!-- FAQ Accordéon -->
            <div class="lg:col-span-7 space-y-6 text-left" data-reveal="right">
              <span class="px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider">Foire Aux Questions</span>
              <h2 class="font-serif text-3xl font-bold text-marine-900">Questions Fréquentes</h2>

              <div class="space-y-3">
                <details class="group p-4 rounded-2xl bg-slate-50 border border-slate-200 transition-all cursor-pointer">
                  <summary class="font-bold text-xs md:text-sm text-marine-900 flex justify-between items-center list-none">
                    <span>Comment se déroule la mise en gestion locative de mon bien ?</span>
                    <span class="text-mint-700 text-lg transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p class="text-xs text-slate-600 pt-3 leading-relaxed">
                    Nous réalisons un audit de votre bien, rédigeons le mandat de gestion et assurons la sélection des locataires avec signature d'un bail conforme OHADA.
                  </p>
                </details>

                <details class="group p-4 rounded-2xl bg-slate-50 border border-slate-200 transition-all cursor-pointer">
                  <summary class="font-bold text-xs md:text-sm text-marine-900 flex justify-between items-center list-none">
                    <span>Quels sont les modes de versement des loyers pour les bailleurs ?</span>
                    <span class="text-mint-700 text-lg transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p class="text-xs text-slate-600 pt-3 leading-relaxed">
                    Vous pouvez recevoir vos loyers par virement bancaire ou par transfert instantané Orange Money et MTN MoMo le 5 de chaque mois.
                  </p>
                </details>

                <details class="group p-4 rounded-2xl bg-slate-50 border border-slate-200 transition-all cursor-pointer">
                  <summary class="font-bold text-xs md:text-sm text-marine-900 flex justify-between items-center list-none">
                    <span>Où se situe exactement le siège de MULTI BUSINESS SARL ?</span>
                    <span class="text-mint-700 text-lg transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p class="text-xs text-slate-600 pt-3 leading-relaxed">
                    Notre siège est situé à Douala, à Dakar, à quelques mètres du commissariat du 8ᵉ arrondissement, Immeuble Express Union, 1er niveau.
                  </p>
                </details>
              </div>
            </div>

          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- SECTION 10 : FORMULAIRE DE RENDEZ-VOUS & BLOC CONTACT (Fond Ivoire) -->
      <!-- ================================================================= -->
      <section id="rdv-section" class="py-24 bg-[#FAF9F5] border-y border-slate-200">
        <div class="container max-w-7xl mx-auto px-4">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <!-- Formulaire de Prise de Rendez-vous -->
            <div class="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200 shadow-card text-left" data-reveal="left">
              <span class="text-xs font-bold uppercase tracking-wider text-mint-700 block mb-2">Demande Immédiate</span>
              <h3 class="font-serif text-2xl md:text-3xl font-bold text-marine-900 mb-6">Prendre Rendez-vous ou Demander un Devis</h3>
              
              <form id="home-appointment-form" class="space-y-4">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Votre Nom & Prénom *</label>
                    <input type="text" id="home-form-name" required placeholder="Ex: Kamga Baurel" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-mint-500 bg-slate-50" />
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Numéro Téléphone / WhatsApp *</label>
                    <input type="tel" id="home-form-phone" required placeholder="Ex: 690 84 34 97 ou 671 46 17 91" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-mint-500 bg-slate-50 tabular-nums" />
                  </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Service Concerné *</label>
                    <select id="home-form-service" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-mint-500 bg-slate-50">
                      <option value="gestion-locative">Gestion Locative (Bailleurs)</option>
                      <option value="locataire">Recherche Logement (Locataire)</option>
                      <option value="creation">Création d'Entreprise (CFCE)</option>
                      <option value="douane">Dédouanement des Marchandises</option>
                      <option value="fiscalite">Fiscalité & Conseil Juridique</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Ville d'intervention *</label>
                    <select id="home-form-city" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-mint-500 bg-slate-50">
                      <option value="douala">Douala</option>
                      <option value="yaounde">Yaoundé</option>
                      <option value="autre">Autre ville au Cameroun</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Détails de votre demande</label>
                  <textarea id="home-form-details" rows="3" placeholder="Décrivez brièvement votre besoin (type de bien, localisation, délai souhaité)..." class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-mint-500 bg-slate-50"></textarea>
                </div>

                <button type="submit" class="btn-primary w-full !py-3 text-xs flex items-center justify-center gap-2">
                  <span>Envoyer ma demande de rendez-vous</span>
                  ${icon('arrow-right', { class: 'w-3.5 h-3.5' })}
                </button>
              </form>
            </div>

            <!-- Bloc Coordonnées & Lignes Officielles -->
            <div class="lg:col-span-5 space-y-6 text-left" data-reveal="right">
              <div class="p-8 bg-marine-900 text-white rounded-3xl shadow-xl space-y-6">
                <div>
                  <span class="text-xs font-bold text-lime-400 block mb-1 uppercase tracking-wider">Contactez directement un conseiller</span>
                  <h3 class="font-serif text-2xl font-bold">Nos Lignes Directes</h3>
                </div>

                <div class="space-y-3 text-sm">
                  <a href="tel:+237690843497" class="p-3.5 rounded-xl bg-marine-800/80 border border-orange-500/40 flex items-center justify-between hover:bg-marine-800 transition-colors">
                    <span class="text-xs text-slate-300 flex items-center gap-2">
                      <span class="w-2.5 h-2.5 rounded-full bg-[#FF7900]"></span>
                      <span>Orange :</span>
                    </span>
                    <span class="font-bold text-white tabular-nums">(+237) 690 84 34 97</span>
                  </a>
                  <a href="tel:+237671461791" class="p-3.5 rounded-xl bg-marine-800/80 border border-yellow-500/40 flex items-center justify-between hover:bg-marine-800 transition-colors">
                    <span class="text-xs text-slate-300 flex items-center gap-2">
                      <span class="w-2.5 h-2.5 rounded-full bg-[#FFCC00]"></span>
                      <span>MTN :</span>
                    </span>
                    <span class="font-bold text-white tabular-nums">(+237) 671 46 17 91</span>
                  </a>
                </div>

                <div class="pt-2 border-t border-slate-800 text-xs text-slate-300 space-y-2">
                  <p><strong>Siège :</strong> Douala, Dakar, à quelques mètres du commissariat du 8ᵉ arr., Immeuble Express Union, 1er niveau</p>
                  <p><strong>Horaires :</strong> Lundi au Vendredi : 08h00 – 17h00</p>
                  <p><strong>Horaires :</strong> Samedi : 08h00 – 14h00</p>
                  <p><strong>E-mail :</strong> <a href="mailto:contacts@multibusiness.cm" class="text-mint-400 hover:underline">contacts@multibusiness.cm</a></p>
                </div>

                <a href="https://wa.me/237651559411" target="_blank" rel="noopener noreferrer" class="w-full btn-primary bg-lime-400 hover:bg-lime-300 text-marine-900 font-bold !py-3 text-xs flex items-center justify-center gap-2">
                  ${icon('phone', { class: 'w-4 h-4' })}
                  <span>Ouvrir WhatsApp direct (+237 651 55 94 11)</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- SECTION 10B : NOUS TROUVER À DOUALA (Carte Interactive Satellite) -->
      <!-- ================================================================= -->
      <section class="py-20 bg-[#FAF9F5] border-t border-slate-200" data-theme="ivory">
        <div class="container max-w-7xl mx-auto px-4 space-y-8">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4" data-reveal="up">
            <div>
              <span class="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider mb-2">
                Localisation • Douala
              </span>
              <h2 class="font-serif text-3xl md:text-4xl font-extrabold text-marine-900">
                Nous Trouver à Douala (Dakar)
              </h2>
              <p class="text-xs md:text-sm text-slate-600 max-w-xl">
                Dakar (Douala), près du commissariat du 8ᵉ arrondissement, Immeuble Express Union, 1er niveau. Basculez en mode Satellite ou vue 3D pour explorer nos locaux.
              </p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <a href="${CONFIG.contact.headquarters.googleDirectionsUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline !py-2 !px-4 text-xs inline-flex items-center gap-1.5 bg-white">
                <span>Itinéraire Google Maps</span>
                <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </a>
              <a href="tel:+237690843497" class="btn-primary !py-2 !px-4 text-xs inline-flex items-center gap-1.5">
                <span>Appeler (+237) 690 84 34 97</span>
              </a>
            </div>
          </div>

          <div id="home-interactive-map" class="w-full h-[440px] rounded-3xl overflow-hidden shadow-xl border border-slate-200" data-reveal="up"></div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- SECTION 11 : CTA FINAL SUR FOND PHOTO CINÉMATOGRAPHIQUE           -->
      <!-- ================================================================= -->
      <section id="cta-final-section" data-theme="photo" class="relative py-28 px-4 overflow-hidden">
        <div class="absolute inset-0 z-0">
          <img src="./assets/images/gestionlocative/pexels-sami-aksu-48867324-17872459.jpg" alt="MULTI BUSINESS SARL Cameroun" class="w-full h-full object-cover object-center filter brightness-75" />
          <div class="cta-photo-overlay"></div>
        </div>

        <div class="container max-w-4xl mx-auto text-center relative z-10 text-white space-y-6" data-reveal="up">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-lime-400 text-xs font-semibold">
            ${icon('shield-check', { class: 'w-4 h-4' })}
            <span>MULTI BUSINESS SARL • CAMEROUN</span>
          </div>
          <h2 class="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-white drop-shadow-md">
            Prêt à Valoriser Votre Patrimoine et Sécuriser Vos Revenus ?
          </h2>
          <p class="text-sm sm:text-base md:text-lg text-slate-100 max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
            Rejoignez les centaines de bailleurs et entrepreneurs qui font confiance à notre rigueur au Cameroun.
          </p>
          <div class="flex flex-wrap items-center justify-center gap-4 pt-4">
            <a href="/contact" data-link class="btn-primary !px-8 !py-4 text-sm font-bold shadow-xl flex items-center gap-2" data-magnetic>
              <span>Prendre contact avec la Direction</span>
              ${icon('arrow-right', { class: 'w-4 h-4' })}
            </a>
            <a href="https://wa.me/237651559411" target="_blank" rel="noopener noreferrer" class="btn-ghost-photo !px-8 !py-4 text-sm font-bold flex items-center gap-2" data-magnetic>
              ${icon('phone', { class: 'w-4 h-4' })}
              <span>Échanger sur WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    `;
  },

  async init(container = (typeof document !== 'undefined' ? document.getElementById('app') || document : null)) {
    console.log('[Home View] init() exécuté');
    if (!container) return;

    // 0. Filtrage interactif des 14 Étapes du Parcours Locatif
    const cleanupJourney = initRentalJourney(container);
    if (cleanupJourney) this._cleanups.push(cleanupJourney);

    // 1. Initialisation de la scène 3D Three.js pour l'iPhone Mobile
    const phoneContainer = container.querySelector('#home-3d-phone-container');
    let phoneViewer = null;
    if (phoneContainer) {
      try {
        phoneViewer = init3DPhoneViewer(phoneContainer, { initialScreen: 'dashboard' });
      } catch (err) {
        console.warn('[Home View] Erreur initialisation Three.js:', err);
      }
    }

    // 2. Bascule Animée Application Mobile vs Application Web
    const btnAppMobile = container.querySelector('#btn-app-mobile');
    const btnAppWeb = container.querySelector('#btn-app-web');
    const viewMobile = container.querySelector('#app-view-mobile');
    const viewWeb = container.querySelector('#app-view-web');

    if (btnAppMobile && btnAppWeb && viewMobile && viewWeb) {
      const showMobile = () => {
        btnAppMobile.className = 'px-6 py-2.5 rounded-full text-xs font-bold transition-all bg-mint-500 text-white shadow-sm flex items-center gap-2';
        btnAppWeb.className = 'px-6 py-2.5 rounded-full text-xs font-bold transition-all text-slate-600 hover:text-marine-900 flex items-center gap-2';
        viewMobile.classList.remove('hidden');
        viewMobile.classList.add('grid');
        viewWeb.classList.add('hidden');
      };

      const showWeb = () => {
        btnAppWeb.className = 'px-6 py-2.5 rounded-full text-xs font-bold transition-all bg-mint-500 text-white shadow-sm flex items-center gap-2';
        btnAppMobile.className = 'px-6 py-2.5 rounded-full text-xs font-bold transition-all text-slate-600 hover:text-marine-900 flex items-center gap-2';
        viewWeb.classList.remove('hidden');
        viewMobile.classList.add('hidden');
        viewMobile.classList.remove('grid');
      };

      btnAppMobile.addEventListener('click', showMobile);
      btnAppWeb.addEventListener('click', showWeb);

      this._cleanups.push(() => {
        btnAppMobile.removeEventListener('click', showMobile);
        btnAppWeb.removeEventListener('click', showWeb);
      });
    }

    // 3. Changement d'Écran Interactif sur l'iPhone 3D au clic sur les cartes
    const stepCards = container.querySelectorAll('.app-step-card');
    stepCards.forEach((card) => {
      const screenType = card.dataset.screen;
      const handleClick = () => {
        // Met à jour la texture de l'écran du smartphone 3D
        if (phoneViewer && typeof phoneViewer.setScreen === 'function') {
          phoneViewer.setScreen(screenType);
        }
        // Met à jour le style visuel des cartes
        stepCards.forEach((c) => {
          c.classList.remove('border-2', 'border-mint-500', 'shadow-md');
          c.classList.add('border', 'border-slate-200', 'shadow-sm');
        });
        card.classList.remove('border', 'border-slate-200', 'shadow-sm');
        card.classList.add('border-2', 'border-mint-500', 'shadow-md');
      };

      card.addEventListener('click', handleClick);
      this._cleanups.push(() => card.removeEventListener('click', handleClick));
    });

    // 4. Bascule Onglets Bailleurs vs Locataires
    const tabBailleurs = container.querySelector('#tab-btn-bailleurs');
    const tabLocataires = container.querySelector('#tab-btn-locataires');
    const contentBailleurs = container.querySelector('#tab-content-bailleurs');
    const contentLocataires = container.querySelector('#tab-content-locataires');

    if (tabBailleurs && tabLocataires && contentBailleurs && contentLocataires) {
      const showBailleurs = () => {
        tabBailleurs.className = 'px-6 py-2.5 rounded-full text-xs font-bold transition-all bg-white text-marine-900 shadow-sm';
        tabLocataires.className = 'px-6 py-2.5 rounded-full text-xs font-bold transition-all text-slate-600 hover:text-marine-900';
        contentBailleurs.classList.remove('hidden');
        contentBailleurs.classList.add('grid');
        contentLocataires.classList.add('hidden');
        contentLocataires.classList.remove('grid');
      };

      const showLocataires = () => {
        tabLocataires.className = 'px-6 py-2.5 rounded-full text-xs font-bold transition-all bg-white text-marine-900 shadow-sm';
        tabBailleurs.className = 'px-6 py-2.5 rounded-full text-xs font-bold transition-all text-slate-600 hover:text-marine-900';
        contentLocataires.classList.remove('hidden');
        contentLocataires.classList.add('grid');
        contentBailleurs.classList.add('hidden');
        contentBailleurs.classList.remove('grid');
      };

      tabBailleurs.addEventListener('click', showBailleurs);
      tabLocataires.addEventListener('click', showLocataires);

      this._cleanups.push(() => {
        tabBailleurs.removeEventListener('click', showBailleurs);
        tabLocataires.removeEventListener('click', showLocataires);
      });
    }

    // 5. Formulaire de prise de rendez-vous
    // 5. Formulaire de prise de rendez-vous avec redirection WhatsApp et vidage
    const form = container.querySelector('#home-appointment-form');
    if (form) {
      const handleForm = (e) => {
        e.preventDefault();

        const nameInput = form.querySelector('#home-form-name') || form.querySelector('input[type="text"]');
        const phoneInput = form.querySelector('#home-form-phone') || form.querySelector('input[type="tel"]');
        const serviceSelect = form.querySelector('#home-form-service') || form.querySelector('select');
        const citySelect = form.querySelector('#home-form-city') || form.querySelectorAll('select')[1];
        const detailsTextarea = form.querySelector('#home-form-details') || form.querySelector('textarea');

        const name = nameInput ? nameInput.value.trim() : '';
        const phone = phoneInput ? phoneInput.value.trim() : '';
        const serviceText = serviceSelect && serviceSelect.selectedOptions && serviceSelect.selectedOptions[0] ? serviceSelect.selectedOptions[0].text : 'Gestion Locative';
        const cityText = citySelect && citySelect.selectedOptions && citySelect.selectedOptions[0] ? citySelect.selectedOptions[0].text : 'Douala';
        const details = detailsTextarea ? detailsTextarea.value.trim() : '';

        if (!name || !phone) {
          showToast('Veuillez renseigner votre nom et votre numéro de téléphone.', 'error');
          return;
        }

        const formattedMsg = `*Demande de Rendez-vous / Devis - MULTI BUSINESS SARL*%0A%0A` +
          `👤 *Nom & Prénom :* ${encodeURIComponent(name)}%0A` +
          `📞 *Téléphone / WhatsApp :* ${encodeURIComponent(phone)}%0A` +
          `💼 *Service concerné :* ${encodeURIComponent(serviceText)}%0A` +
          `📍 *Ville d'intervention :* ${encodeURIComponent(cityText)}%0A` +
          (details ? `📝 *Détails du besoin :*%0A${encodeURIComponent(details)}` : `📝 *Détails :* Demande de contact direct.`);

        showToast('Demande envoyée avec succès ! Redirection vers WhatsApp...', 'success');
        form.reset();

        const whatsappUrl = `https://wa.me/237651559411?text=${formattedMsg}`;
        setTimeout(() => {
          window.open(whatsappUrl, '_blank');
        }, 500);
      };
      form.addEventListener('submit', handleForm);
      this._cleanups.push(() => form.removeEventListener('submit', handleForm));
    }

    // 6. Diaporamas Photographiques Haute Définition
    const slideshowEls = container.querySelectorAll('[data-slideshow]');
    slideshowEls.forEach(el => {
      try {
        const ss = new PremiumSlideshow(el);
        this._cleanups.push(() => ss.destroy());
      } catch (err) {
        console.warn('[Home] Erreur init slideshow:', err);
      }
    });


    // 7. Carte interactive compacte
    const homeMapEl = container.querySelector('#home-interactive-map');
    if (homeMapEl) {
      try {
        this.mapController = new PremiumMapController({
          container: homeMapEl,
          compact: true,
          autoFlyIn: true
        });
        this.mapController.init();
      } catch (e) {
        console.warn('[Home] Erreur init map:', e);
      }
    }
  },

  destroy() {
    console.log('[Home View] destroy() exécuté : Nettoyage');
    destroy3DPhoneViewer();
    if (this.mapController) {
      try {
        this.mapController.destroy();
      } catch (e) {}
      this.mapController = null;
    }
    this._cleanups.forEach(fn => {
      try { fn(); } catch(e) {}
    });
    this._cleanups = [];
  }
};
