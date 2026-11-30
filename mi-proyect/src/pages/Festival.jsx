import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import '../styles/Festival.css';
import festival from '../assets/festival.jpg';
import stereo from '../assets/stereo.jpg';
import vive from '../assets/vive.jpg';
import colombia from '../assets/colombia.png';
import estereop from '../assets/estereop.png';
import Cordillera from '../assets/Cordillera.png';
import Rituales from '../assets/rituales.jpg';
import EDC from '../assets/EDC.avif';
import BAUM from '../assets/baum.avif';
import VASSAR from '../assets/vassar.jpg';

const projects = [
  {
    title: 'ESTÉREO PICNIC',
    location: 'Bogotá, 2024',
    image: estereop,
  },
  {
    title: 'CORDILLERA',
    location: 'Bogotá, 2023',
    image: Cordillera,
  },
  {
    title: 'RITUALES',
    location: 'Bogotá, 2022',
    image: Rituales,
  },{
    title: 'EDC',
    location: 'Bogotá, 2024',
    image: EDC,
  },
  {
    title: 'BAUM FESTIVAL',
    location: 'Bogotá, 2023',
    image: BAUM,
  },
  {
    title: 'VASSAR',
    location: 'Bogotá, 2022',
    image: VASSAR,
  },
];

export default function Festival() {
  const { t } = useTranslation();

  return (
    <main className="festival-page">
      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="festival-hero">
        <div className="festival-hero__background" aria-hidden="true">
          <img src={festival} alt="" />
        </div>

        <div className="festival-hero__overlay" aria-hidden="true" />

        <div className="festival-container festival-hero__content">
          <div className="festival-hero__text">
            <span className="festival-eyebrow">
              <span className="festival-slash">/</span>
              {t('festival.hero.eyebrow')}
            </span>

            <h1>
              {t('festival.hero.title1')}{' '}
              <span>{t('festival.hero.title2')}</span>{' '}
              {t('festival.hero.title3')}
            </h1>

            <p>{t('festival.hero.description')}</p>

            <span className="festival-line" />

            <Link to="/nuevas-tecnologias" className="festival-hero__link">
              {t('festival.hero.discoverBtn')}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* FRASE FIRMA DENTRO DEL HERO (ARRIBA A LA DERECHA) */}
        <aside className="festival-hero__tagline" aria-label={t('festival.tagline.line1')}>
          <span className="festival-hero__tagline-bar" aria-hidden="true" />
          <p className="festival-hero__tagline-text">
            <span>{t('festival.tagline.line1')}</span>
            <span>{t('festival.tagline.line2')}</span>
            <span>{t('festival.tagline.line3')}</span>
            <span>{t('festival.tagline.line4')}</span>
            <span>{t('festival.tagline.line5')}</span>
          </p>
        </aside>
      </section>

      {/* =====================================================
          PROYECTOS (Se mantiene tal cual)
      ===================================================== */}
      <section className="festival-projects">
        <div className="festival-container">
          <div className="festival-projects__header">
            <div>
              <span className="festival-eyebrow">
                <span className="festival-slash">/</span>
                {t('festival.projects.eyebrow')}
              </span>
              <h2>
                {t('festival.projects.title1')}
                <strong>{t('festival.projects.title2')}</strong>
              </h2>
            </div>

            <div className="festival-projects__intro">
              <p>{t('festival.projects.intro')}</p>
            </div>
          </div>

          <div className="festival-projects__grid">
            {projects.map((project) => (
              <article className="festival-project-card" key={project.title}>
                <div className="festival-project-card__image">
                  <img src={project.image} alt={t('festival.projects.imageAlt', { title: project.title })} />
                </div>
                <div className="festival-project-card__content">
                  <div>
                    <h3>{project.title}</h3>
                    <span>{project.location}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="festival-projects__controls">
            <button type="button" aria-label={t('festival.projects.prevProjectAria')} className="festival-slider-button">
              ←
            </button>
            <button type="button" aria-label={t('festival.projects.nextProjectAria')} className="festival-slider-button">
              →
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}