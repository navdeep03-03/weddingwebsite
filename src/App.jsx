import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Flower2,
  Gem,
  Instagram,
  MapPin,
  Menu,
  Pause,
  Play,
  X,
} from "lucide-react";
import {
  experiences,
  films,
  gallery,
  navigation,
  services,
  stories,
  studioName,
  video,
} from "./content.js";
import {
  Botanical,
  Button,
  Modal,
  Ornament,
  Photo,
  Reveal,
  TextLink,
} from "./ui.jsx";
import Enquiry from "./Enquiry.jsx";

function Wordmark({ onClick }) {
  return (
    <a
      className="wordmark"
      href="#home"
      onClick={onClick}
      aria-label={studioName + " home"}
    >
      <span className="crest">
        <Flower2 size={24} strokeWidth={1} />
      </span>
      <span>
        {studioName}<small>Weddings & Celebrations</small>
      </span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      className={scrolled ? "header scrolled" : "header"}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current.focus();
        }
      }}
    >
      <div className="navwrap">
        <Wordmark onClick={() => setOpen(false)} />
        <nav
          id="site-nav"
          className={open ? "nav open" : "nav"}
          aria-label="Main navigation"
        >
          {navigation.map(([label, id]) => (
            <a key={id} href={"#" + id} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="mobile-enquiry"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Make an Enquiry
          </a>
        </nav>
        <a href="#contact" className="button nav-cta">
          Make an Enquiry <ArrowUpRight size={14} />
        </a>
        <button
          type="button"
          className="icon-button menu-toggle"
          ref={toggle}
          aria-controls="site-nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  const hero = useRef(null);
  const player = useRef(null);
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const saveData =
    typeof navigator !== "undefined" && navigator.connection?.saveData;
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ["start start", "end start"],
  });
  const offset = useTransform(scrollYProgress, [0, 1], [0, 56]);
  useEffect(() => {
    if (reduced) player.current?.pause();
  }, [reduced]);
  async function togglePlayback() {
    const element = player.current;
    if (!element.paused) {
      element.pause();
      return;
    }
    try {
      await element.play();
    } catch {
      setFailed(true);
    }
  }
  return (
    <section id="home" className="hero" ref={hero}>
      <motion.div className="hero-media" style={{ y: reduced ? 0 : offset }}>
        <Photo file="palace-hero.jpg" eager fetchPriority="high" />
        <video
          ref={player}
          className={started && !failed ? "ready" : ""}
          muted
          loop
          playsInline
          autoPlay={!reduced && !saveData}
          preload={reduced || saveData ? "none" : "metadata"}
          poster="./images/palace-hero.jpg"
          onPlaying={() => {
            setStarted(true);
            setPlaying(true);
            setFailed(false);
          }}
          onPause={() => setPlaying(false)}
          onError={(event) => {
            if (event.target === event.currentTarget) setFailed(true);
          }}
          aria-label="Silent wedding film"
        >
          <source
            src={video("heritage-mobile.webm")}
            media="(max-width: 680px)"
            type="video/webm"
          />
          <source src={video("heritage-cinematic.webm")} type="video/webm" />
        </video>
      </motion.div>
      <div className="hero-scrim" />
      <div className="hero-frame" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <Botanical className="hero-bloom" />
      <div className="wrap hero-wrap">
        <motion.div
          className="hero-copy"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow">
            <span /> Luxury Indian wedding planning
          </p>
          <h1>
            Where Royal
            <br />
            Heritage Meets
            <br />
            <em>Your Love Story</em>
          </h1>
          <Ornament />
          <p className="hero-description">
            Thoughtfully curated weddings, timeless celebrations, and
            extraordinary experiences crafted around your story.
          </p>
          <div className="hero-actions">
            <a href="#weddings" className="button light">
              Discover Our Weddings <ArrowUpRight size={15} />
            </a>
            <a href="#contact" className="button outline">
              Begin Your Journey
            </a>
          </div>
        </motion.div>
      </div>
      <div className="hero-bottom">
        <a href="#destinations" className="scroll-cue">
          <ArrowDown size={16} />
          <span>Explore the collection</span>
        </a>
        {!failed && (
          <button
            type="button"
            className="motion-control"
            onClick={togglePlayback}
          >
            {playing ? <Pause size={14} /> : <Play size={14} />}
            <span>{playing ? "Pause film" : "Play film"}</span>
          </button>
        )}
      </div>
    </section>
  );
}

function SectionTitle({ label, children, description, align = "" }) {
  return (
    <Reveal className={"section-title " + align}>
      <p className="eyebrow">{label}</p>
      <h2>{children}</h2>
      <Ornament />
      {description && <p className="section-description">{description}</p>}
    </Reveal>
  );
}

function Experiences({ onOpen }) {
  return (
    <section id="destinations" className="section-space venues">
      <Botanical className="venues-bloom" />
      <div className="wrap">
        <SectionTitle label="The venue collection">
          Extraordinary places <em>to say I do</em>
        </SectionTitle>
        <div className="venues-grid">
          {experiences.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.07}>
              <button
                type="button"
                className="venue-card"
                onClick={() => onOpen(item)}
              >
                <span className="venue-arch">
                  <Photo file={item.photo} />{" "}
                  <span className="venue-arrow">
                    <ArrowUpRight size={18} />
                  </span>
                </span>
                <span className="venue-place">{item.place}</span>
                <span className="venue-name">{item.title}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const featured = [
  ["garland-ceremony.webp", "An Indian couple exchanging garlands in a warmly lit floral mandap"],
  ["brass-and-flowers.webp", "Flowers and brass vases at an Indian wedding"],
  ["palace-vows.webp", "A wedding venue framed by a sandstone palace arch"],
  ["bridal-embrace.webp", "An Indian couple embracing in traditional wedding attire"],
  ["after-dark.webp", "Bride and groom sharing a moment after dark"],
];

function Featured() {
  return (
    <section id="weddings" className="featured dark">
      <div className="featured-copy">
        <Botanical />
        <Reveal>
          <p className="eyebrow">The wedding collection</p>
          <h2>
            Made for Moments
            <br />
            That <em>Last Forever</em>
          </h2>
          <Ornament />
          <p>
            From the first welcome to the last dance, we plan celebrations
            around your families, traditions and the places you love.
          </p>
          <TextLink href="#gallery">Explore the wedding portfolio</TextLink>
        </Reveal>
      </div>
      <div className="feature-grid">
        {featured.map(([file, alt]) => (
          <Photo file={file} alt={alt} key={file} />
        ))}
      </div>
    </section>
  );
}

function Services({ onOpen }) {
  const marks = [Gem, Flower2, MapPin];
  return (
    <section id="services" className="section-space">
      <div className="wrap">
        <SectionTitle label="Our services">
          Beautifully planned. <em>Personally yours.</em>
        </SectionTitle>
        <div className="services-grid">
          {services.map((item, i) => {
            const Icon = marks[i];
            return (
              <Reveal
                key={item.title}
                delay={i * 0.09}
                className="service-card"
              >
                <button
                  type="button"
                  className="service-image"
                  aria-label={"Discover " + item.title}
                  onClick={() => onOpen(item)}
                >
                  <Photo file={item.photo} alt={item.alt} />
                </button>
                <div className="service-body">
                  <div className="service-symbol">
                    <Icon size={22} strokeWidth={1.25} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <TextLink
                    onClick={() => onOpen(item)}
                    aria-label={"Discover more about " + item.title}
                  >
                    Discover More
                  </TextLink>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Portfolio({ filter, onFilter, onOpen }) {
  const matches = filter
    ? gallery.filter((item) => item.id === filter)
    : gallery;
  return (
    <section id="gallery" className="section-space gallery">
      <div className="wrap">
        <SectionTitle label="Wedding portfolio">
          A study in <em>celebration</em>
        </SectionTitle>
        <div
          className="gallery-filters"
          role="group"
          aria-label="Filter weddings"
        >
          <button
            type="button"
            onClick={() => onFilter("")}
            aria-pressed={!filter}
          >
            View all
          </button>
          {gallery.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onFilter(item.id)}
              aria-pressed={filter === item.id}
            >
              {item.category}
            </button>
          ))}
        </div>
        <div
          className={"gallery-grid " + (filter ? "filtered" : "")}
          aria-live="polite"
        >
          {matches.map((item, i) => (
            <Reveal key={item.id} delay={Math.min(i * 0.055, 0.2)}>
              <button
                type="button"
                className="gallery-tile"
                onClick={() => onOpen(item.id, 0)}
                aria-label={"View photographs of " + item.category}
              >
                <Photo file={item.photo} alt={item.alt} />
                <span className="gallery-caption">
                  <span>{item.category}</span>
                  <strong>{item.title}</strong>
                  <ArrowUpRight size={20} />
                </span>
              </button>
            </Reveal>
          ))}
          {filter && matches[0]?.detail && (
            <Reveal key={filter + "-detail"}>
              <button
                type="button"
                className="gallery-tile"
                onClick={() => onOpen(filter, 1)}
                aria-label={"View " + matches[0].detail.title}
              >
                <Photo
                  file={matches[0].detail.photo}
                  alt={matches[0].detail.alt}
                />
                <span className="gallery-caption">
                  <span>{matches[0].category}</span>
                  <strong>{matches[0].detail.title}</strong>
                  <ArrowUpRight size={20} />
                </span>
              </button>
            </Reveal>
          )}
        </div>
        <p className="portfolio-note">
          An inspiration collection of Indian celebrations and illustrative
          venue designs.
        </p>
      </div>
    </section>
  );
}

function Films({ onOpen }) {
  const [feature, ...shorts] = films;
  return (
    <section id="films" className="section-space films dark">
      <Botanical className="film-bloom" />
      <div className="wrap">
        <SectionTitle label="Wedding cinema">
          Stories Told <em>Through Every Frame</em>
        </SectionTitle>
        <div className="films-grid">
          <Reveal className="film-feature">
            <button
              type="button"
              className="film-poster"
              onClick={() => onOpen(feature)}
              aria-label={"Play " + feature.title}
            >
              <Photo file={feature.photo} />
              <span className="film-play">
                <Play fill="currentColor" size={23} />
              </span>
              <span className="film-caption">
                <small>{feature.category}</small>
                <strong>{feature.title}</strong>
              </span>
            </button>
          </Reveal>
          <div className="film-list">
            {shorts.map((film) => (
              <button
                type="button"
                key={film.title}
                onClick={() => onOpen(film)}
              >
                <span className="film-thumb">
                  <Photo file={film.photo} />
                  <Play fill="currentColor" size={12} />
                </span>
                <span>
                  <small>{film.category}</small>
                  <strong>{film.title}</strong>
                </span>
                <ArrowUpRight size={16} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-space about">
      <Botanical className="about-bloom" />
      <div className="wrap about-grid">
        <Reveal className="about-image">
          <Photo
            file="wedding-portrait.webp"
            alt="An Indian bride and groom walking together outdoors"
          />
          <Photo
            file="bridal-jewellery.webp"
            alt="An Indian bride wearing gold jewellery and a red veil"
          />
        </Reveal>
        <Reveal className="about-copy">
          <p className="eyebrow">Our story</p>
          <h2>
            An Art of <em>Celebrating Love</em>
          </h2>
          <Ornament />
          <p>
            At {studioName}, we begin with the traditions your family carries
            and the details that make your relationship yours. Those
            conversations shape everything from the ceremony to the welcome your
            guests receive.
          </p>
          <p>
            Our team brings planning, design and hospitality together so you can
            be present for the people and moments that matter most.
          </p>
          <TextLink href="#contact">Start a conversation</TextLink>
        </Reveal>
      </div>
    </section>
  );
}

function Testimonials() {
  const [current, setCurrent] = useState(0);
  const story = stories[current];
  const move = (delta) =>
    setCurrent((index) => (index + delta + stories.length) % stories.length);
  return (
    <section className="section-space testimonials">
      <div className="wrap">
        <SectionTitle label="Wedding reflections">
          The moments <em>they remember</em>
        </SectionTitle>
        <div className="story-box" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={story.names}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.23 }}
            >
              <Photo
                file={story.photo}
                alt="Illustrative Indian wedding portrait"
              />
              <div className="story-text">
                <span aria-hidden="true" className="quote-mark">
                  “
                </span>
                <blockquote>{story.quote}</blockquote>
                <figcaption>
                  {story.names}
                  <small>{story.place}</small>
                </figcaption>
              </div>
            </motion.figure>
          </AnimatePresence>
          <div className="story-controls">
            <button
              className="icon-button round"
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous story"
            >
              <ArrowLeft size={17} />
            </button>
            <span>
              {current + 1} / {stories.length}
            </span>
            <button
              className="icon-button round"
              type="button"
              onClick={() => move(1)}
              aria-label="Next story"
            >
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
        <p className="portfolio-note">Illustrative wedding stories.</p>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="closing dark">
      <Photo file="terrace-florals.webp" />
      <Botanical className="closing-left" />
      <Botanical className="closing-right" />
      <Reveal className="closing-copy">
        <Ornament />
        <h2>
          Begin Your <em>Forever</em> With Us
        </h2>
        <p>
          Tell us about your dream celebration, and together we’ll create
          something extraordinary.
        </p>
        <Button variant="light">
          Make an Enquiry <ArrowUpRight size={15} />
        </Button>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer dark">
      <Botanical />
      <div className="wrap">
        <div className="footer-main">
          <div>
            <Wordmark />
            <p>
              Indian weddings planned with care for the places, people and
              rituals that make them yours.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            {navigation.map(([name, id]) => (
              <a key={id} href={"#" + id}>
                {name}
              </a>
            ))}
          </nav>
          <div className="footer-contact">
            <p className="eyebrow">Plan your wedding</p>
            <a href="#contact">
              Wedding enquiries <ArrowUpRight size={14} />
            </a>
            <span>
              <MapPin size={14} /> Based in India
            </span>
            <div className="socials">
              <a
                href="https://www.instagram.com/explore/tags/indianwedding/"
                aria-label="Indian wedding inspiration on Instagram"
              >
                <Instagram size={17} />
              </a>
              <a
                href="https://www.pinterest.com/search/pins/?q=indian%20palace%20wedding"
                aria-label="Indian wedding inspiration on Pinterest"
              >
                P
              </a>
            </div>
          </div>
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} {studioName}{" "}
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [filter, setFilter] = useState("");
  const [detail, setDetail] = useState(null);
  const [film, setFilm] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [interest, setInterest] = useState(null);
  const images = gallery
    .filter((item) => !filter || item.id === filter)
    .flatMap((item) =>
      [item, item.detail]
        .filter(Boolean)
        .map((entry, i) => ({
          ...entry,
          category: item.category,
          key: item.id + "-" + i,
        })),
    );
  const photoIndex = images.findIndex((item) => item.key === photo);
  const selected = images[photoIndex];
  const movePhoto = (step) =>
    setPhoto(images[(photoIndex + step + images.length) % images.length].key);
  function chooseExperience(item) {
    setInterest({ type: item.weddingType });
    setDetail(null);
  }
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Experiences onOpen={setDetail} />
        <Featured />
        <Services onOpen={setDetail} />
        <Portfolio
          filter={filter}
          onFilter={setFilter}
          onOpen={(id, index) => setPhoto(id + "-" + index)}
        />
        <Films onOpen={setFilm} />
        <About />
        <Testimonials />
        <Closing />
        <Enquiry interest={interest} />
      </main>
      <Footer />
      {detail && (
        <Modal
          label={detail.title}
          onClose={() => setDetail(null)}
          variant="detail-modal"
        >
          <Photo file={detail.photo} alt={detail.alt || ""} eager />
          <div className="detail-copy">
            <p className="eyebrow">{detail.place || "Our services"}</p>
            <h2>{detail.title}</h2>
            <p>{detail.details}</p>
            <a
              className="button"
              href="#contact"
              onClick={() =>
                detail.weddingType ? chooseExperience(detail) : setDetail(null)
              }
            >
              Make an Enquiry <ArrowUpRight size={15} />
            </a>
          </div>
        </Modal>
      )}
      {selected && (
        <Modal
          label="Wedding portfolio lightbox"
          variant="lightbox"
          onClose={() => setPhoto(null)}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") movePhoto(-1);
            if (event.key === "ArrowRight") movePhoto(1);
          }}
        >
          <Photo
            key={selected.key}
            file={selected.photo}
            alt={selected.alt}
            eager
          />
          <div className="lightbox-controls">
            <button
              type="button"
              className="icon-button round"
              aria-label="Previous photo"
              onClick={() => movePhoto(-1)}
            >
              <ArrowLeft />
            </button>
            <div aria-live="polite">
              <p className="eyebrow">
                {selected.category} · {photoIndex + 1} / {images.length}
              </p>
              <h3>{selected.title}</h3>
            </div>
            <button
              type="button"
              className="icon-button round"
              aria-label="Next photo"
              onClick={() => movePhoto(1)}
            >
              <ArrowRight />
            </button>
          </div>
        </Modal>
      )}
      {film && (
        <Modal
          label={film.title}
          variant="film-modal"
          onClose={() => setFilm(null)}
        >
          <video
            src={video(film.file)}
            poster={"./images/" + film.photo}
            controls
            autoPlay
            playsInline
            muted
            preload="metadata"
            aria-label={film.title}
          />
          <div className="detail-copy">
            <p className="eyebrow">{film.category}</p>
            <h2>{film.title}</h2>
            <p>{film.description}</p>
          </div>
        </Modal>
      )}
    </MotionConfig>
  );
}
