
import React, { useState } from "react";
import "./index.css";

const products = [
  {
    id: 1,
    name: "Gentle Face Wash",
    category: "DAILY CLEANSER",
    price: 499,
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    description:
      "A gentle daily cleanser that refreshes your skin without stripping away its natural moisture.",
    tag: "BESTSELLER",
  },
  {
    id: 2,
    name: "Radiance Serum",
    category: "SKIN BRIGHTENING",
    price: 799,
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85",
    description:
      "A lightweight glow serum designed to leave your skin looking fresh, smooth and radiant.",
    tag: "GLOW ESSENTIAL",
  },
  {
    id: 3,
    name: "Hydra Day Cream",
    category: "DAILY MOISTURE",
    price: 699,
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85",
    description:
      "A nourishing everyday moisturiser that helps keep skin soft, hydrated and comfortable.",
    tag: "DAILY ESSENTIAL",
  },
  {
    id: 4,
    name: "Daily Sunscreen",
    category: "SUN PROTECTION",
    price: 599,
    image:
      "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=900&q=85",
    description:
      "An everyday skincare essential for a comfortable daytime skincare routine.",
    tag: "YOUR DAILY SHIELD",
  },
];

const routine = [
  {
    number: "01",
    label: "STEP ONE",
    title: "Cleanse",
    text: "Start fresh with a gentle cleanse.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "02",
    label: "STEP TWO",
    title: "Nourish",
    text: "Give your skin the care it needs.",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "03",
    label: "STEP THREE",
    title: "Protect",
    text: "Finish your routine with daytime care.",
    image:
      "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=1000&q=85",
  },
];

function Home() {
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [flippedCards, setFlippedCards] = useState({});
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const addToBag = () => {
    setCartCount((previous) => previous + 1);
  };

  const flipCard = (id) => {
    setFlippedCards((previous) => ({
      ...previous,
      [id]: !previous[id],
    }));
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  // Fallback image if an image URL fails
  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src =
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85";
  };

  return (
    <div className="pure-rose">

      {/* NAVBAR */}
      <header className="pr-header">
        <div className="pr-navbar">

          <a href="#home" className="pr-logo" onClick={closeMenu}>
            PURE <span>ROSE</span>
            <small>SKINCARE, SIMPLIFIED</small>
          </a>

          <nav className={`pr-nav ${menuOpen ? "pr-nav-open" : ""}`}>
            <a href="#home" onClick={closeMenu}>HOME</a>
            <a href="#about" onClick={closeMenu}>OUR STORY</a>
            <a href="#products" onClick={closeMenu}>SHOP</a>
            <a href="#routine" onClick={closeMenu}>OUR ROUTINE</a>
            <a href="#journal" onClick={closeMenu}>JOURNAL</a>
          </nav>

          <div className="pr-nav-right">
            <button
              className="pr-cart"
              onClick={() => alert(`Your bag has ${cartCount} item(s).`)}
              aria-label="Shopping bag"
            >
              BAG ({cartCount})
            </button>

            <button
              className="pr-menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>

        </div>
      </header>

      {/* HERO */}
      <section className="pr-hero" id="home">
        <div className="pr-hero-image"></div>

        <div className="pr-hero-content">
          <p className="pr-eyebrow">A LITTLE LOVE FOR YOUR SKIN</p>

          <h1 style={{ lineHeight: "1.12" }}>
            Your skin.
            <br />
            Your <em style={{ display: "inline-block" }}>beautiful</em>
            <br />
            story.
          </h1>

          <p className="pr-hero-description">
            Thoughtful skincare made for everyday moments.
            Simple rituals. Gentle ingredients. A little more love.
          </p>

          <a href="#products" className="pr-primary-btn">
            DISCOVER YOUR ROUTINE <span>↗</span>
          </a>
        </div>

        <div className="pr-hero-bottom">
          <span>MADE WITH LOVE</span>
          <span>LESS, BUT BETTER.</span>
        </div>
      </section>

      {/* BRAND MESSAGE */}
      <section className="pr-brand-message">
        <div className="pr-brand-inner">
          <p className="pr-eyebrow">THE PURE ROSE PHILOSOPHY</p>

          <h2>
            Skincare should feel like
            <br />
            <em>coming home to yourself.</em>
          </h2>

          <p>
            Not a complicated routine. Not a hundred different steps.
            Just beautiful essentials that make you feel good in your skin.
          </p>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="pr-benefits">
        <div className="pr-benefit">
          <span>✳</span>
          <h3>GENTLE BY NATURE</h3>
          <p>Everyday care that feels kind to your skin.</p>
        </div>

        <div className="pr-benefit">
          <span>♡</span>
          <h3>MADE FOR YOU</h3>
          <p>Thoughtful essentials for your daily rituals.</p>
        </div>

        <div className="pr-benefit">
          <span>✧</span>
          <h3>LESS IS LOVELY</h3>
          <p>Simple skincare without the overwhelming routine.</p>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="pr-products-section" id="products">

        <div className="pr-section-heading">
          <div>
            <p className="pr-eyebrow">YOUR DAILY FAVOURITES</p>

            <h2>
              Meet your new <em>favourites.</em>
            </h2>
          </div>

          <a href="#routine" className="pr-text-link">
            EXPLORE YOUR ROUTINE ↗
          </a>
        </div>

        <div className="pr-product-grid">

          {products.map((product) => (
            <article
              className="pr-product-card"
              key={product.id}
            >

              <div
                className={`pr-flip-container ${
                  flippedCards[product.id] ? "pr-flipped" : ""
                }`}
                onClick={() => flipCard(product.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    flipCard(product.id);
                  }
                }}
                tabIndex="0"
                role="button"
                aria-label={`Flip ${product.name} product card`}
              >

                <div className="pr-flip-inner">

                  {/* FRONT */}
                  <div className="pr-flip-front">

                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      onError={handleImageError}
                    />

                    <span className="pr-product-tag">
                      {product.tag}
                    </span>

                    <div className="pr-flip-hint">
                      <span>HOVER TO DISCOVER</span>
                      <span>↗</span>
                    </div>

                  </div>

                  {/* BACK */}
                  <div className="pr-flip-back">

                    <span className="pr-eyebrow">
                      {product.category}
                    </span>

                    <span className="pr-product-flower">✿</span>

                    <h3>{product.name}</h3>

                    <p>{product.description}</p>

                    <div className="pr-flip-price">
                      ₹{product.price}
                    </div>

                    <button
                      className="pr-add-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        addToBag(product);
                      }}
                    >
                      ADD TO BAG <span>＋</span>
                    </button>

                    <button
                      className="pr-details-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProduct(product);
                      }}
                    >
                      VIEW DETAILS ↗
                    </button>

                  </div>

                </div>
              </div>

              {/* PRODUCT DETAILS */}
              <div className="pr-product-info">

                <p className="pr-eyebrow">
                  {product.category}
                </p>

                <div className="pr-product-name-row">
                  <h3>{product.name}</h3>
                  <span>₹{product.price}</span>
                </div>

                <button
                  className="pr-product-add"
                  onClick={() => addToBag(product)}
                >
                  ADD TO BAG <span>＋</span>
                </button>

              </div>

            </article>
          ))}

        </div>
      </section>

      {/* STORY SECTION */}
      <section className="pr-story-section" id="about">

        <div className="pr-story-image">
          <img
            src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=85"
            alt="Skincare and self care"
            loading="lazy"
            onError={handleImageError}
          />
        </div>

        <div className="pr-story-content">

          <p className="pr-eyebrow">A MOMENT JUST FOR YOU</p>

          <h2>
            Because you
            <br />
            deserve <em>softness.</em>
          </h2>

          <p>
            We believe that caring for your skin is more than a routine.
            It's a quiet moment in a busy day. A reminder to slow down,
            breathe deeply and give yourself the same love you give everyone else.
          </p>

          <a href="#routine" className="pr-primary-btn">
            FIND YOUR RITUAL ↗
          </a>

        </div>

      </section>

      {/* QUOTE */}
      <section className="pr-quote-section">
        <div className="pr-quote-decoration">“</div>

        <p>
          Beauty begins the moment
          <br />
          you decide to be yourself.
        </p>

        <span>— YOUR DAILY REMINDER</span>
      </section>

      {/* ROUTINE */}
      <section className="pr-routine-section" id="routine">

        <div className="pr-routine-heading">
          <p className="pr-eyebrow">YOUR EVERYDAY RITUAL</p>

          <h2>
            Three steps. <em>One lovely ritual.</em>
          </h2>

          <p className="pr-routine-subtitle">
            Keep your routine simple and make time for yourself.
          </p>
        </div>

        <div className="pr-routine-grid">

          {routine.map((step) => (
            <article className="pr-routine-card" key={step.number}>

              <div className="pr-routine-image">
                <img
                  src={step.image}
                  alt={step.title}
                  loading="lazy"
                  onError={handleImageError}
                />

                <span className="pr-routine-number">
                  {step.number}
                </span>
              </div>

              <div className="pr-routine-info">

                <p className="pr-eyebrow">{step.label}</p>

                <h3>{step.title}</h3>

                <p>{step.text}</p>

              </div>

            </article>
          ))}

        </div>

      </section>

      {/* INGREDIENTS */}
      <section className="pr-ingredients-section">

        <div className="pr-ingredients-content">
          <p className="pr-eyebrow">A LITTLE NATURE, A LOT OF CARE</p>

          <h2>
            Inspired by nature.
            <br />
            <em>Made for your everyday.</em>
          </h2>

          <p>
            Thoughtful textures, lovely little rituals and skincare
            that fits into your life.
          </p>

          <a href="#products" className="pr-primary-btn">
            SHOP THE COLLECTION ↗
          </a>
        </div>

        <div className="pr-ingredients-image">
          <img
            src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1100&q=85"
            alt="Skincare essentials"
            loading="lazy"
            onError={handleImageError}
          />
        </div>

      </section>

      {/* VIDEO SECTION */}
      <section className="pr-video-section" id="journal">

        <div className="pr-video-image">

          <img
            src="https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=1600&q=85"
            alt="A skincare ritual"
            loading="lazy"
            onError={handleImageError}
          />

          <div className="pr-video-overlay">

            <p className="pr-eyebrow">SLOW DOWN. TAKE A BREATH.</p>

            <h2>
              Your skin deserves
              <br />
              a <em>little love.</em>
            </h2>

            <button
              className="pr-play-button"
              onClick={() => setVideoOpen(true)}
              aria-label="Play skincare video"
            >
              ▶
            </button>

            <span className="pr-video-label">
              WATCH OUR LITTLE RITUAL
            </span>

          </div>

        </div>

      </section>

      {/* REVIEWS */}
      <section className="pr-reviews-section">

        <p className="pr-eyebrow">LOVE NOTES</p>

        <h2>
          A little love from <em>you.</em>
        </h2>

        <div className="pr-reviews-grid">

          <article className="pr-review">
            <div className="pr-stars">★★★★★</div>

            <p>
              “My routine finally feels simple. I love how clean and
              calming everything feels.”
            </p>

            <span>— ANANYA</span>
          </article>

          <article className="pr-review">
            <div className="pr-stars">★★★★★</div>

            <p>
              “The textures, the packaging, the little details.
              Everything feels so thoughtfully made.”
            </p>

            <span>— MEERA</span>
          </article>

          <article className="pr-review">
            <div className="pr-stars">★★★★★</div>

            <p>
              “My favourite part of the day is actually taking
              a few minutes for my skincare.”
            </p>

            <span>— PRIYA</span>
          </article>

        </div>

      </section>

      {/* NEWSLETTER */}
      <section className="pr-newsletter-section">

        <div className="pr-newsletter-image">
          <img
            src="https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1000&q=85"
            alt="Skincare products"
            loading="lazy"
            onError={handleImageError}
          />
        </div>

        <div className="pr-newsletter-content">

          <p className="pr-eyebrow">LET'S STAY IN TOUCH</p>

          <h2>
            Little love
            <br />
            <em>letters.</em>
          </h2>

          <p>
            A little skincare inspiration, self-care reminders
            and lovely things delivered to your inbox.
          </p>

          {subscribed ? (
            <div className="pr-success-message">
              ♡ Thank you for joining our little community!
            </div>
          ) : (
            <form
              className="pr-newsletter-form"
              onSubmit={handleSubscribe}
            >
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button type="submit">
                JOIN US ↗
              </button>
            </form>
          )}

          <small>NO SPAM. JUST A LITTLE LOVE.</small>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="pr-footer">

        <div className="pr-footer-main">

          <div className="pr-footer-brand">

            <a href="#home" className="pr-logo pr-footer-logo">
              PURE <span>ROSE</span>
              <small>SKINCARE, SIMPLIFIED</small>
            </a>

            <p>
              A little love for your skin.
              <br />
              A little more love for yourself.
            </p>

          </div>

          <div className="pr-footer-column">
            <h4>EXPLORE</h4>
            <a href="#home">Home</a>
            <a href="#about">Our Story</a>
            <a href="#products">Shop</a>
            <a href="#routine">Our Routine</a>
          </div>

          <div className="pr-footer-column">
            <h4>NEED HELP?</h4>
            <a href="#journal">Contact Us</a>
            <a href="#journal">FAQs</a>
            <a href="#journal">Shipping</a>
            <a href="#journal">Returns</a>
          </div>

          <div className="pr-footer-column">
            <h4>FOLLOW OUR LITTLE WORLD</h4>

            <div className="pr-socials">
              <a href="https://instagram.com" target="_blank" rel="noreferrer">IG</a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer">FB</a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer">YT</a>
            </div>

            <p className="pr-footer-note">
              Made with love ♡
            </p>
          </div>

        </div>

        <div className="pr-footer-bottom">
          <span>© 2026 PURE ROSE. ALL RIGHTS RESERVED.</span>
          <span>MADE FOR YOUR EVERYDAY RITUAL.</span>
        </div>

      </footer>

      {/* PRODUCT DETAILS MODAL */}
      {selectedProduct && (
        <div
          className="pr-modal-backdrop"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="pr-product-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="pr-modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close popup"
            >
              ×
            </button>

            <div className="pr-modal-product-image">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                onError={handleImageError}
              />
            </div>

            <div className="pr-modal-product-content">

              <p className="pr-eyebrow">
                {selectedProduct.category}
              </p>

              <h2>{selectedProduct.name}</h2>

              <p>{selectedProduct.description}</p>

              <h3>₹{selectedProduct.price}</h3>

              <button
                className="pr-primary-btn pr-modal-add"
                onClick={() => {
                  addToBag();
                  setSelectedProduct(null);
                }}
              >
                ADD TO BAG ↗
              </button>

            </div>

          </div>
        </div>
      )}

      {/* VIDEO MODAL */}
      {videoOpen && (
        <div
          className="pr-video-modal-backdrop"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="pr-video-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="pr-video-close"
              onClick={() => setVideoOpen(false)}
              aria-label="Close video"
            >
              ×
            </button>

            <video
              className="pr-modal-video"
              controls
              autoPlay
              playsInline
              preload="metadata"
            >
              <source
                src="/videos/rose-video.mp4"
                type="video/mp4"
              />

              Your browser does not support video playback.
            </video>

          </div>
        </div>
      )}

    </div>
  );
}

export default Home;
