import React from "react";
import '../styles/PowerPlants.css';
import HeroPowerPlants from '../assets/card2.jpg';
import SolarPowerPlants from '../assets/card2.jpg';

const powerImages = {
    hero: HeroPowerPlants,
    solar: null,
}

function EnergyIcon({type}){
   const icons = {
    diesel: (
        <path d="M13 2 5 13h6l-1 9 9-13h-6l1-7Z"/>
    ),
    solar:(
        <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2 M12 20v2 M4.93 4.93l1.42 1.42 M17.65 17.65l1.42 1.42 M2 12h2 M20 12h2 M4.93 19.07l1.42-1.42 M17.65 6.35l1.42-1.42"/>
        </>
    ),
    battery:(
        <>
         <rect x="5" y="5" width="14" height="17" rx="2" />
         <path d="M9 2h6v3H9z" />
         <path d="M13 8l-3 5h3l-1 4 4-6h-3l1-3Z" />
        </>
    ),

    storage:(
        <>
         <rect x="5" y="5" width="14" height="17" rx="2" />
            <path d="M9 2h6v3H9z" />
            <path d="M13 8l-3 5h3l-1 4 4-6h-3l1-3Z" />
        </>
    ),

    hybrid:(
        <>
         <path d="M20 4c-8 0-14 3-14 10a7 7 0 0 0 7 7c7 0 9-9 7-17Z"/>
         <path d="M3 21c3-6 7-9 13-12" />
        </>
    ),
  };

    return(
        <svg
         className={`energy-icon energy-icon--${type}`}
         viewBox="0 0 24 24"
         fill="none"
         stroke="currenyColor"
         strokeWidth="1.8"
         strokeLinecap="round"
         strokeLineJoin="round"
         aria-hidden="true"
         focusable = "false"
        >
            {icons[type] || icons.battery}
        </svg>
    );
}
const energySolutions = [
  {
    id: "diesel",
    title: "Generadores",
    subtitle: "diésel",
    icon: "diesel",
  },
  {
    id: "solar",
    title: "Generadores",
    subtitle: "solares",
    icon: "solar",
  },
  {
    id: "storage",
    title: "Sistemas de",
    subtitle: "almacenamiento",
    icon: "storage",
  },
  {
    id: "hybrid",
    title: "Soluciones",
    subtitle: "híbridas",
    icon: "hybrid",
  },
];


export default function PowerPlants(){
    return (
        <main className="power-plants">
            {/* ===============================================
                 HERO
            ==================================================*/}

            <section className="power-hero" aria-labelledby="power-hero-title" >
                {powerImages.hero && ( 
                    <img 
                     className="power-hero__background"
                     src={powerImages.hero}
                     alt=""
                     fetchPriority="high"
                    />
                )}

                <div className="power-hero__overlay"/>
                <div className="power-hero__content" >
                    <span className="power-hero__eyebrow">
                        <span className="power-hero__accent"/>
                        PLANTAS DE ENERGÍA
                    </span>

                    <h1 id="power-hero-title">
                        SOLUCIONES DE
                        <br/>
                        ENERGÍA CONFIABLE
                        <br/>
                        <span>PARA TUS EVENTOS Y </span>
                        <br/>
                        <span>PROYECTOS.</span>
                    </h1>

                    <p className="power-hero__description">
                        Tecnología de vanguardia, rendimiento garantizado y un
                        compromiso real con la sostenibilidad.
                    </p>

                    <a href="#plantas" className="power-button">
                        Conoce nuestras plantas
                        <span aria-hidden="true">→</span>
                    </a>
                </div>

                <div className="power-hero__decoration" aria-hidden="true" >
                    <span/>
                    <span/>
                </div>
            </section>

            {/*===================================================================
               SOLUCIONES ENERGÉTICAS
            ===================================================================*/}

            <section
             className="power-solutions"
             id = "plantas"
             aria-labelledby = "power-solutions-title"
            >
                <div className="power-solutions__intro" >
                    <h2 id="power-solutions-title">
                        Nuestras
                        <br/>
                        <span>plantas de energía</span>
                    </h2>
                    <p>
                        Contamos con una flota moderna de generadores y 
                        soluciones energéticas,diseñadas para adaptarse
                        a las necesidades de cada proyecto, desde eventos
                        hasta grandes obras.
                    </p>

                    <a href="#energia-sostenible" className="power-text-link">
                        Conoce más
                        <span aria-hidden="true">→</span>
                    </a>
                </div>

                <div className="power-solutions__grid">
                    {energySolutions.map((solution)=> (
                        <article
                         className="power-solution-card"
                         key={solution.id}
                        >
                            <div className="power-solution-card__icon" >
                                <EnergyIcon type={solution.icon} />
                            </div>

                            <h3>
                                {solution.title}
                                <br/>
                                {solution.subtitle}
                            </h3>
                        </article>
                    ))}
                </div>
            </section>
 
            {/* ================================================================
                ENERGÍA SOSTENIBLE
            =================================================================*/}

            <section 
             className="power-sustainability" 
             id="energia-sostenible"
             aria-labelledby="power-sustainability-title"
            >
                <div className="power-sustainability__image" >
                    {powerImages.solar ?(
                        <img 
                         src={powerImages.solar}
                         alt="Instalacion de paneles solares para generación de energía"
                         loading="lazy"
                        />
                    ):(
                        <div
                          className="power-image-placeholder"
                          role="img"
                          aria_label="Espacio reservado para fotografía de paneles solares"
                          loading="lazy"  
                        >
                            <span>Imagen de paneles solares</span>
                        </div>
                    )}
                </div>

                <div className="power-susteinability__content" >
                    <span className="power-sustainability__eyebrow" >
                        <span aria-hidden="true" >/</span>
                        Energía más sostenible
                    </span>

                    <h2 id="power-sustainability-title">
                        Combinamos tecnología para 
                        <br className="desktop-break"/>
                        redicir el impacto ambiental.
                    </h2>

                    <p>
                        Integramos fuentes de energía renobable con nuestros
                        generadores para ofrecer soluciones eficientes
                        y responsables.
                    </p>
                </div>

                <a 
                 href="#contacto"
                 className="power-sustainability__button"
                 aria-label="Conoce nuestras soluciones energéticas sostenibles"
                >
                    <span aria-hidden="true">›</span>
                </a>
            </section>
        </main>

    );
}