import React, {useRef} from "react";
import '../styles/SaleGenerators.css';

const saleImages = {
    hero: null,
    technology: null,
    diesel: null,
    silenced: null,
    container: null,
    sustainability: null,
    project1: null,
    project2: null,
    project3: null,
    cta: null,
}

function ImageFrame({src, alt, className = "", placeholder = "Imagen próximamente"}) {
    return (
        <div className = {`sale-image ${className}`} >
            {src ? (
                <img src={src} alt={alt} loading="lazy"/>
            ):(
                <div className="sale-image__placeholder" role="img" aria-label={placeholder} >
                    <span>{placeholder}</span>
                </div>
            )}
        </div>
    );
}

function SaleIcon ({type}) {
    const icons = {
        reliability:(
            <>
             <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
             <path d="m9 12 2 2 4-4" />            
            </>
        ),

        operation:(
            <>
             <circle cx= "12" cy="12" r="9" />
             <path d="M12 7v5l3 2" />
            </>
        ),

        support: (
            <>
             <path d="M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Z"/>
             <path d="M9 12h6 M12 9v6"/>
            </>
        ),
        sustainability:(
            <>
             <path d="M20 4c-8 0-14 3-14 10a7 7 0 0 0 7 7c7 0 9-9 7-17Z" />
             <path d="M3 21c3-6 7-9 13-12" />
            </>
        ),
    };

    return(
        <svg
         className= "sale-icon"
         viweBox = "0 0 24 24"
         fill= "none"
         stroke= "currentColor"
         strokeWidth= "1.7"
         strokeLinecap = "round"
         strokeLinejoin = "round"
         aria-hidden = "true"
        >
            {icons[type]}
        </svg>
    );
}

const benefits = [
    {
        id: 1,
        icon: "reliability",
        title: "Potencia",
        subtitle: "confiable",
    },
    {
        id: 2,
        icon: "operation",
        title: "Operación",
        subtitle: "eficiente",
    },
    {
        id: 3,
        icon: "support",
        title: "Soporte",
        subtitle: "especializado",
    },
    {
        id: 4,
        icon: "sustainability",
        title: "Compromiso",
        subtitle: "ambiental",
    },
];

const generators = [
    {
        id: 1,
        name: "Diésel",
        description: "Potencia y rendimiento para diferentes necesidades.",
        image: saleImages.diesel,
        placeholder: "Fotografía del generador diésel",
    },
    {
        id: 2,
        name: "Festival de música",
        image: saleImages.project1,
        placeholder: "Fotografía de festival",
    },
    {
        id: 3,
        name: "Evento corporativo",
        image: saleImages.project3,
        placeholder: "Fotografía de evento corporativo",
    },
];

export default function SaleGenerators() {
    const caroselRef = useRef(null);
    const moveCarousel = (direction) => {
        if(!carouselRef.current) return;

        const container = caroselRef.current;
        const card = container.querySelector(".generator-card");

        if(!card) return;

        const cardWidth = card.getBoundingClientRect().width;
        const gap= 14;

        container.scrollBy({
            left: direction * (cardWidth + gap),
            behavior: "smooth",
        });

    };

    return (
        <main className= "sale-page">
            {/* =============================================================
                1.HERO - GENERADORES DE ALTO RENDIMIENTO
                ========================================================= */}

                <section className = "sale-hero" aria-labellebdy="sale-hero-title">
                    <ImageFrame
                     src={saleImages.hero}
                     alt= "Generadores industriales de Gran Eventos"
                     className = "sale-hero__image"
                     placeholder= "Fotografía principal de generadores industriales"  
                    />

                    <div className="sale-hero__overlay"/>
                    <div className="sale-hero__content">
                        <span className="sale-eyebrow" >
                            <span className="sale-eyebrow__line"/>
                            GENERADORES
                        </span>
                        <h1 id="sale-hero-title">
                            DE ALTO
                            <br />
                            <span>RENDIMIENTO</span>
                        </h1>
                        <p>
                            Soluciones de energía confiables
                            para eventos, proyectos y más.
                        </p>
                        <a href="#catalogo" className="sale-button">
                            Solicita una asesoría
                            <span aria-hidden ="true">→</span>
                        </a>
                    </div>
                    <div className="sale-hero__decoration" aria-hidden="true" />
                </section>

                {/* =======================================================================
                    2. TECNOLOGÍA QUE SE ADAPTA A TI
                    ====================================================================*/}

                    <section
                     className="sale-technology"
                     aria-labelledby = "sale-technology-title"
                    >
                        <div className="sale-technology__top">
                            <div className= "sale-technology__copy" >
                                <span className="sale-section-label">
                                 / Tecnología
                                </span>

                                <h2 id= "sale-technology-title">
                                    Tecnología que
                                    <br />
                                    se adapta a <span>ti</span>
                                </h2>
                                <p>
                                    Equipos diseñados para responder a las necesidades
                                    de cada proyecto, con tecnología de ultima generación,
                                    diseñados para brindar maximo rendimeineto y eficiencia.
                                </p>
                            </div>

                            <ImageFrame
                             src={saleImages.technology}
                             alt="Generador de energía de alto rendimiento"
                             className= "sale-technology__image"
                             placeholder = "Fotografía de generador industrial"
                            />
                        </div>

                        <div className = "sale-benefits">
                            {benefits.map((benefit) => (
                                <article className = "sale-benefit" key={benefit.id}>
                                    <div className = "sale-benefit__icon" >
                                        <SaleIcon type={benefit.icon} />
                                    </div>
                                    <h3>{benefit.title}</h3>
                                    <p>{benefit.subtitle}</p>
                                </article>
                            ))}
                        </div>
                    </section>

                    {/* ========================================================================
                        3. CATÁLOGO DE GENERADORES
                    ======================================================================== */}

                    <section 
                     className = "sale-catalog"
                     id= "catalogo"
                     aria-labellebdy = "sale-catalog-title"
                    >
                        <div className= "sale-catalog__heading">
                            <span className = "sale-section-label" >
                                / Nuestra línea
                            </span>

                            <h2 id="sale-catalog-title" >
                                Conoce nuestra línea
                                <br />
                                de <span>generadores</span>
                            </h2>
                            <p>Equipos versátiles para cada desafío.</p>
                        </div>

                        <div className = "sale-carousel">
                            <button
                             type = "button"
                             className = "sale-carousel__arrow sale-carousel__arrow--left"
                             onClick={() => moveCarousel(-1)}
                             aria-label = "Ver generadores anteriores"
                            >
                                ‹
                            </button>

                            <div
                             className ="sale-carousel__track"
                             ref ={carouselRef}
                             tabIndex = {0}
                             aria-label = "Catálogo de generadores"
                            >
                                {generators.map((generator) => (
                                    <article className = "generator-card" key={generator.id} >
                                        <ImageFrame
                                         src= {generator.image}
                                         alt = {generator.name}
                                         className = "generator-card_image"
                                         placeholder = {generator.placeholder}
                                        />
                                        <h3>{generator.name}</h3>
                                        <p className="generator-card__description">
                                            {generator.description}
                                        </p>
                                    </article>
                                ))}
                            </div>
                            <button
                            type="button"
                            className = "sale-carousel__arrow sale-carousel__arrow--right"
                            onClick={() => moveCarousel(1)}
                            aria-label = "Ver siguientes generadores"
                            >
                                ›
                            </button>
                        </div>
                        <div className = "sale-carousel__indicators" aria-hidden = "true">
                            <span className= "is-active"/>
                            <span/>
                            <span/>
                            <span/>
                        </div>
                    </section>

                    {/*================================================================================
                       4.SOSTENIBILIDAD
                    =================================================================================== */}

                    <section className="sale-sustainability" >
                        <ImageFrame
                         src = {saleImages.sustainability}
                         alt="Vengetación que representa el compromiso ambiental"
                         className="sale-sustainability__image"
                         placeholder = "Fotografía de naturaleza"
                        />

                        <div className="sale-sustainability__decoration">
                         <SaleIcon type="sustainability" />    
                        </div>

                        <div className  = "sale-sustainability__content">
                            <h2>
                                Comprometidos con
                                <br />
                                un <span>futuro más verde</span>
                            </h2>
                            <p>Nuestras soluciones integran tecnologías responsables
                                que buscan reducir el impacto ambiental y optimizar
                                el consumo energético.
                            </p>
                            <a href="#contacto" className="sale-button sale-button--small" >
                                Descubre más
                                <span aria-hidden = "true" >→</span>
                            </a>
                        </div>
                    </section>

                    {/* ================================================================================
                        5.NUESTROS PROYECTOS
                        ============================================================================ */}

                        <section
                         className = "sale-projects"
                         aria-labellebdy = "sale-projects-title"
                        >
                            <div className = "sale-projects__heading" >
                                <div>
                                    <h2 id="sale-projects-title">
                                        Nuestros proyectos
                                    </h2>

                                    <p>
                                     Experiencias comprobada en grandes eventos
                                     <br className = "sale-desktop-break"/>
                                      y proyectos en toda Colombia.
                                    </p>
                                </div>

                                <a href="/proyectos" className= "sale-projects__link" >
                                 Ver todos
                                 <span aria-hidden= "true">→</span>
                                </a>
                            </div>
                            <div className = "sale-projects__grid">
                                {projects.map ((project) => (
                                    <article  className="sale-project-card" key={project.id}>
                                        <ImageFrame 
                                        src={project.image}
                                        alt={project.name}
                                        className = "sale-project-card__image"
                                        placeholder ={project.placeholder}
                                        />

                                        <h3>{project.name}</h3>
                                    </article>
                                ) )}
                            </div>
                        </section>

                        {/*=======================================================================
                           6. LLAMADO A LA ACCIÓN
                        ====================================================================== */}

                        <section 
                         className="sale-cta"
                         id="contacto"
                         aria-labelledby="sale-cta-title"
                        >
                            <ImageFrame 
                              src={saleImages.cta}
                              alt= "Generador industrial para proyectos"
                              className = "sale-cta__image"
                              placeholder="Fotografía de generador industrial"  
                            />

                            <div className="sale-cta__overlay" />
                            <div className="sale-cta__content">
                                <h2 id="sale-cta-title" >
                                    Encuentra el generador ideal
                                    <br />
                                    para tu proyecto
                                </h2>
                                <p>
                                    Nuestro equipo está listo para asesorarte
                                    y encontrar la solucion energética que necesitas.
                                </p>
                                <a href="/contacto" className = "sale-button">
                                 Contáctanos
                                 <span aria-hidden = "true">→</span>
                                </a>
                            </div>
                        </section>
        </main>
    );
}