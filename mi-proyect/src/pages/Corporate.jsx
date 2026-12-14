
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import '../styles/Corporate.css';
import { LogoLoop } from '../components/LogoLoop';
import CorporativeHero from '../assets/CorporativeHero.jpg';
import ibero from '../assets/ibero.avif';
import circus from '../assets/Circus.jpeg';
import evento from '../assets/evento.webp';
import CumbreAmericas from '../assets/cumbre.jpg';
import EXMA from '../assets/exma.webp';
import BID from '../assets/BID.jpg';
import Teleton from '../assets/teleton.jpg';
import PosicionesPresidenciales from '../assets/posiones.jpg';
import Ocesa from '../assets/ocesa.webp';
import DeportivoPereira from '../assets/pereira.png';
import FestivalEstereoPicnic from '../assets/estereo.jpg';
import Paramo from '../assets/paramo.svg';
import Bizarro from '../assets/bizarro.png';
import Andres from '../assets/andres.png';
import Semana from '../assets/semana.webp';
import CMN from '../assets/CMN.jpg';
import FestivalCordillera from '../assets/LogoCordillera.png';
import Conmebol from '../assets/conmebol.webp';
import CorferiasBogota from '../assets/corferias.svg';
import Interrapidisimo from '../assets/interrapidisimo.png';
import Move from '../assets/move.png';
import BreakfastLive from '../assets/breakfastlive.jpg';
import FestivalIberoamericano from '../assets/iberoamericano.webp';
import DiomarGarciaEventos from '../assets/diomar.png';
import Idartes from '../assets/idartes.png';
import LogoEXMA from '../assets/LogoEXMA.jpg';


/* ============================================================
   IMAGES
   ============================================================ */

    const CORPORATE_IMAGES = {
      hero: CorporativeHero,
      projects: [
        ibero,
        circus,
        CumbreAmericas,
        EXMA,
        BID,
        Teleton,
        PosicionesPresidenciales,
        evento,
      ],
      cta: CorporativeHero,
    };

/* ============================================================
   LOGOTIPO
   ============================================================ */

    const CLIENT_LOGOS = [
      {id: 'client-01', name:'Marca 1', src:Ocesa, href:'https://www.ocesa.co/'},
      {id: 'client-02', name:'Marca 2', src: DeportivoPereira , href:''},
      {id: 'client-03', name:'Marca 3', src:FestivalEstereoPicnic, href:''},
      {id: 'client-04', name:'Marca 4', src: Paramo, href:'https://www.paramopresenta.com/'},
      {id: 'client-05', name:'Marca 5', src: Bizarro, href:'https://bizarro.cl/'},
      {id: 'client-06', name:'Marca 6', src: Andres, href:'https://www.andrescarnederes.com/'},
      {id: 'client-07', name:'Marca 7', src: Semana, href:'https://www.semana.com/'},
      {id: 'client-08', name:'Marca 8', src: CMN, href:'https://cmnevents.com/'},
      {id: 'client-09', name:'Marca 9', src:FestivalCordillera, href:'https://www.cordillerafestival.com/'},
      {id: 'client-10', name:'Marca 10', src: Conmebol, href:'https://www.conmebol.com/'},
      {id: 'client-11', name:'Marca 11', src: CorferiasBogota, href:'https://www.corferias.com/'},
      {id: 'client-12', name:'Marca 12', src: Interrapidisimo, href:'https://interrapidisimo.com/'},
      {id: 'client-13', name:'Marca 13', src: Move, href:'https://moveconcerts.com/es/inicio/'},
      {id: 'client-14', name:'Marca 14', src: BreakfastLive, href:'https://breakfastlive.com/en'},
      {id: 'client-15', name:'Marca 15', src:FestivalIberoamericano, href:'https://www.instagram.com/fitbogota/'},
      {id: 'client-16', name:'Marca 16', src:DiomarGarciaEventos, href:'https://diomargarciaeventos.com/'},
      {id: 'client-17', name:'Marca 17', src:Idartes, href:'https://www.idartes.gov.co/es'},
      {id: 'client-18', name:'EXMA', src:LogoEXMA, href:'https://exma.com.co/'},
    ];

/* ============================================================
   REUSABLE ICONS
   ============================================================ */

    const CorporateIcon = ({ type }) => {
      const common = {
        width: 38,
        height: 38,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
      };

      const icons = {
        energy: (
          <path d="m13 2-9 12h7l-1 8 10-13h-7V2Z" />
        ),
        technology: (
          <>
            <circle cx="12" cy="12" r="3" />
            <path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.8 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.8-1l-1.7.7-1.4-2.4 1.4-1.1a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.8-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.8 1l1.7-.7 1.4 2.4-1.4 1.1a8 8 0 0 1 0 2Z" />
          </>
        ),
        support: (
          <>
            <path d="M3 13v-2a9 9 0 0 1 18 0v2" />
            <rect x="3" y="12" width="4" height="7" rx="2" />
            <rect x="17" y="12" width="4" height="7" rx="2" />
            <path d="M17 19a5 5 0 0 1-5 3h-2" />
          </>
        ),
        sustainability: (
          <>
            <path d="M20 4C11 3 5 6 5 13a7 7 0 0 0 7 7c7 0 10-9 8-16Z" />
            <path d="M4 21c3-6 7-9 13-12" />
          </>
        ), 
      };

      return <svg {...common}>{icons[type] || icons.energy}</svg>;
    };

/* ============================================================
   PROJECT DATA
   ============================================================ */

    const PROJECTS = [
      {
        id: 'ibero',
        image: CORPORATE_IMAGES.projects[0],
        year: '2025',
      },
      {
        id: 'circus',
        image: CORPORATE_IMAGES.projects[1],
        year: '2024',
      },
      {
        id: 'cumbre', 
        image: CORPORATE_IMAGES.projects[2],
        year: '2024',
      },
      {
        id: 'exma',
        image: CORPORATE_IMAGES.projects[3],
        year: '2025',
      },
      {
        id: 'bid',
        image: CORPORATE_IMAGES.projects[4],
        year: '2024',
      },
      {
        id: 'teleton',
        image: CORPORATE_IMAGES.projects[5],
        year: '2024',
      },
      {
        id: 'posiciones',
        image: CORPORATE_IMAGES.projects[6],
        year: '2024',
      },
      {
        id: 'corporativo',
        image: CORPORATE_IMAGES.projects[7],
        year: '2024',
      },
    ];

/* ============================================================
   CORPORATE PAGE
   ============================================================ */

    export default function Corporate() {
      const { t } = useTranslation();

      const [activeProject, setActiveProject] = useState(0);

      const benefits = [
        { id: 'energy', icon: 'energy' },
        { id: 'technology', icon: 'technology' },
        { id: 'support', icon: 'support' },
        { id: 'environment', icon: 'sustainability' },
      ];

      const clients = [
        { id: 'deloitte', name: 'Deloitte.', variant: 'deloitte' },
        { id: 'samsung', name: 'SAMSUNG', variant: 'samsung' },
        { id: 'cocacola', name: 'Coca-Cola', variant: 'cocacola' },
        { id: 'claro', name: 'Claro', variant: 'claro' },
        { id: 'bancolombia', name: 'Bancolombia', variant: 'bancolombia' },
        { id: 'google', name: 'Google', variant: 'google' },
      ];

      const visibleProjects = PROJECTS.map(
        (_, index) => PROJECTS[(index + activeProject) % PROJECTS.length]
      );

      const changeProject = (direction) => {
        setActiveProject(
          (current) =>
            (current + direction + PROJECTS.length) % PROJECTS.length
        );
      };

  return (
    <main className="corporate-page">
      {/* ======================================================
          1. HERO
      ====================================================== */}
      <section className="corporate-hero">

        <div className="corporate-hero__image">
          <img
            src={CORPORATE_IMAGES.hero}
            alt={t('corporate.hero.imageAlt')}
            fetchPriority="high"
          />
        </div>

        <div className="corporate-hero__overlay" />

        <div className="corporate-container corporate-hero__content">

          <span className="corporate-eyebrow corporate-eyebrow--light">
            {t('corporate.hero.eyebrow')}
          </span>

          <h1>
            {t('corporate.hero.title')}
            <span>{t('corporate.hero.highlight')}</span>
          </h1>

          <p>{t('corporate.hero.description')}</p>

          <Link
            to="/nuevas-tecnologias"
            className="corporate-button"
          >
            {t('corporate.hero.button')}
            <span aria-hidden="true">→</span>
          </Link>

        </div>

        {/* FRASE FIRMA A LA DERECHA */}
        <aside className="corporate-hero__tagline" aria-label={t('corporate.tagline.line1')}>
          <span className="corporate-hero__tagline-bar" aria-hidden="true" />
          <p className="corporate-hero__tagline-text">
            <span>{t('corporate.tagline.line1')}</span>
            <span>{t('corporate.tagline.line2')}</span>
            <span>{t('corporate.tagline.line3')}</span>
            <span>{t('corporate.tagline.line4')}</span>
            <span>{t('corporate.tagline.line5')}</span>
          </p>
        </aside>

        <div className="corporate-hero__decoration" aria-hidden="true" />

      </section>


      {/* ======================================================
          02. WHY CHOOSE US
      ====================================================== */}
      <section className="corporate-benefits">
        <div className="corporate-container corporate-benefits__layout">
          <div className="corporate-benefits__intro">

            <span className="corporate-eyebrow">
              {t('corporate.benefits.eyebrow')}
            </span>

            <h2>
              {t('corporate.benefits.title')}
              {' '}
              <span>{t('corporate.benefits.highlight')}</span>
            </h2>

            <p>{t('corporate.benefits.description')}</p>

          </div>

          <div className="corporate-benefits__grid">

            {benefits.map((benefit) => (
              <article
                className="corporate-benefit-card"
                key={benefit.id}
              >

                <div className="corporate-benefit-card__icon">
                  <CorporateIcon type={benefit.icon} />
                </div>

                <h3>
                  {t(`corporate.benefits.items.${benefit.id}`)}
                </h3>

              </article>
            ))}
          </div>
        </div>
      </section>


      {/* ======================================================
          03. PROJECTS
      ====================================================== */}

      <section className="corporate-projects">
        <div className="corporate-container">
          <div className="corporate-projects__heading">
            <div>
              <span className="corporate-eyebrow">
                {t('corporate.projects.eyebrow')}
              </span>

              <h2>
                {t('corporate.projects.title')}
                <br />
                {t('corporate.projects.subtitle')}
                {' '}
                <span>{t('corporate.projects.highlight')}</span>
              </h2>
            </div>
          </div>

          <div className="corporate-projects__grid">

            {visibleProjects.map((project) => (
              <article
                className="corporate-project-card"
                key={project.id}
              >

                <img
                  src={project.image}
                  alt={t(`corporate.projects.items.${project.id}.imageAlt`)}
                  loading="lazy"
                />

                <div className="corporate-project-card__overlay" />

                <div className="corporate-project-card__content">

                  <span className="corporate-project-card__year">
                    <span aria-hidden="true">▣</span>
                    {project.year}
                  </span>

                  <h3>
                    {t(`corporate.projects.items.${project.id}.title`)}
                  </h3>

                  <p>
                    {t(`corporate.projects.items.${project.id}.client`)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================
          04. CLIENTS
      ====================================================== */}

      <section className="corporate-clients" aria-labelledby="corporate-clients-title">
        <div clasName="corporate-container">
          <span id="corporate-clients-title" className="corporate-eyebrow">
            {t('corporate.clients.eyebrow')}
          </span>

          <div className="corporate-clients_loop-wrapper">
            <LogoLoop
              logos={CLIENT_LOGOS.map((client) => ({
                src:client.src,
                alt:client.name,
                title:client.href || undefined,
              }))}
              speed={90}
              direction="left"
              logoHeight={62}
              gap={0}
              hoverSpeed={0}
              scaleOnHover
              fadeOut
              fadeOutWidht={0.1}
              graggable
              ariaLabel={t('corporate.clients.eyebrow')}
              className= "corporate-clients__loop"
            />
          </div>
        </div>
      </section>

      {/* ======================================================
          05. CALL TO ACTION
      ====================================================== */}

      <section className="corporate-cta">
        <div className="corporate-cta__image">
          <img
            src={CORPORATE_IMAGES.cta}
            alt={t('corporate.cta.imageAlt')}
            loading="lazy"
          />
        </div>

        <div className="corporate-cta__overlay" />

        <div className="corporate-cta__content">

          <h2>{t('corporate.cta.title')}</h2>

          <p>
            {t('corporate.cta.description')}
            {' '}
            <strong>{t('corporate.cta.highlight')}</strong>
          </p>

          <Link
            to="/contacto"
            className="corporate-button"
          >
            {t('corporate.cta.button')}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
