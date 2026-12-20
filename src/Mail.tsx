import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import "@fontsource/borel";
import "@fontsource/courier-prime";

// Change to "Join the waiting list" while sales are not open yet
const BUTTON_TEXT = "Get this letter";

// Paste a payment link (or your waiting list form) in each "link"
const LETTERS = [
  {
    name: "Typed",
    text: "Typed and printed on white paper.",
    price: "€12",
    later: "€15",
    places: 10,
    link: "https://buy.stripe.com/aFabJ1bRrdfY8iQ2TWb7y02",
  },
  {
    name: "Handwritten",
    text: "Written completely by hand on cream paper",
    price: "€20",
    later: "€24",
    places: 3,
    link: "https://buy.stripe.com/28EbJ1f3Dgsa42Acuwb7y03",
  },
];

// The code at the end of your YouTube link: youtube.com/watch?v=THIS_PART
// While it is empty, the thank-you page shows no video
const VIDEO_ID = "";

const styles = `
/* Colours taken from the Slow Spanish Mail logo */
.mail {
  --wine: #8a2822;
  --paper: #e9e5d4;
  --red: #b8020a;

  /* Fills the whole screen, whatever padding #root or App.css has */
  position: fixed;
  inset: 0;
  overflow-y: auto;
  box-sizing: border-box;
  padding: 40px 20px 64px;
  background: var(--wine);
  color: var(--wine);
  font-family: "Courier Prime", "Courier New", monospace;
  font-size: 18px;
  line-height: 1.6;
  text-align: left;
}

/* Small paper tag in the top left corner, back to all links */
.mail .mail-back {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 1;
  padding: 4px 12px 2px;
  border-radius: 10px 14px 9px 15px / 14px 9px 15px 10px;
  background: var(--paper);
  color: var(--wine);
  font-size: 15px;
  line-height: 1.6;
  text-decoration: none;
  transform: rotate(-2deg);
  transition: transform 0.15s, color 0.15s;
}

.mail .mail-back:hover {
  color: var(--red);
  transform: rotate(0deg);
}

.mail .mail-back:focus-visible {
  outline: 3px solid var(--paper);
  outline-offset: 3px;
}

.mail-logo {
  display: block;
  width: min(300px, 70%);
  height: auto;
  margin: 0 auto;
  transform: rotate(-3deg);
}

.mail-title {
  max-width: 620px;
  margin: 44px auto 20px;
  color: var(--paper);
  font-family: "Borel", cursive;
  font-size: clamp(28px, 5.5vw, 42px);
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: normal;
  text-align: center;
  text-wrap: balance;
}

.mail-deadline {
  margin: 0 auto 32px;
  color: var(--paper);
  text-align: center;
}

/* The letter: a big stamp with perforated edges */
.mail-paper {
  --r: 11px; /* size of the holes */
  --s: 44px; /* space between them */

  box-sizing: border-box;
  max-width: 680px;
  margin: 0 auto;
  padding: 30px;
  background: var(--paper);
  -webkit-mask:
    linear-gradient(#000 0 0) center / calc(100% - 2 * var(--r) + 1px) calc(100% - 2 * var(--r) + 1px) no-repeat,
    radial-gradient(circle var(--r) at 50% 0, #0000 95%, #000) top left / var(--s) var(--r) round no-repeat,
    radial-gradient(circle var(--r) at 50% 100%, #0000 95%, #000) bottom left / var(--s) var(--r) round no-repeat,
    radial-gradient(circle var(--r) at 0 50%, #0000 95%, #000) top left / var(--r) var(--s) no-repeat round,
    radial-gradient(circle var(--r) at 100% 50%, #0000 95%, #000) top right / var(--r) var(--s) no-repeat round;
  mask:
    linear-gradient(#000 0 0) center / calc(100% - 2 * var(--r) + 1px) calc(100% - 2 * var(--r) + 1px) no-repeat,
    radial-gradient(circle var(--r) at 50% 0, #0000 95%, #000) top left / var(--s) var(--r) round no-repeat,
    radial-gradient(circle var(--r) at 50% 100%, #0000 95%, #000) bottom left / var(--s) var(--r) round no-repeat,
    radial-gradient(circle var(--r) at 0 50%, #0000 95%, #000) top left / var(--r) var(--s) no-repeat round,
    radial-gradient(circle var(--r) at 100% 50%, #0000 95%, #000) top right / var(--r) var(--s) no-repeat round;
}

/* Hand-inked dots, like the ones in the logo */
.mail-dots {
  padding: 22px 18px 12px;
  border: 20px solid transparent;
  border-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' fill='%238a2822'%3E%3Cellipse cx='10' cy='10' rx='4' ry='3' transform='rotate(-15 10 10)'/%3E%3Cellipse cx='30' cy='10' rx='3' ry='4' transform='rotate(-12 30 10)'/%3E%3Cellipse cx='50' cy='10' rx='4' ry='3' transform='rotate(-15 50 10)'/%3E%3Cellipse cx='10' cy='30' rx='4' ry='3' transform='rotate(-10 10 30)'/%3E%3Cellipse cx='50' cy='30' rx='4' ry='3' transform='rotate(8 50 30)'/%3E%3Cellipse cx='10' cy='50' rx='4' ry='3' transform='rotate(-15 10 50)'/%3E%3Cellipse cx='30' cy='50' rx='3' ry='4' transform='rotate(-10 30 50)'/%3E%3Cellipse cx='50' cy='50' rx='4' ry='3' transform='rotate(-15 50 50)'/%3E%3C/svg%3E") 20 / 20px round;
}

.mail-dots p {
  margin: 0 0 18px;
}

.mail-dots .mail-hand {
  margin: 0;
  color: var(--red);
  font-family: "Borel", cursive;
  font-size: 32px;
  line-height: 1.7;
}

.mail-list {
  margin: 0 0 30px;
  padding: 0;
  list-style: none;
}

.mail-list li {
  position: relative;
  margin-bottom: 8px;
  padding-left: 26px;
}

.mail-list li::before {
  content: "";
  position: absolute;
  top: 10px;
  left: 2px;
  width: 11px;
  height: 8px;
  border-radius: 50%;
  background: var(--red);
  transform: rotate(-15deg);
}

/* Uneven corners, so it looks cut by hand */
.mail-button {
  display: block;
  padding: 20px 24px 8px; /* Borel sits high, so more space on top */
  border-radius: 14px 20px 12px 22px / 20px 12px 22px 14px;
  background: var(--red);
  color: var(--paper);
  font-family: "Borel", cursive;
  font-size: 26px;
  font-weight: 400;
  line-height: 1.4;
  text-align: center;
  text-decoration: none;
  transform: rotate(-1deg);
  transition: transform 0.15s, background 0.15s;
}

.mail-button:hover {
  background: var(--wine);
  color: var(--paper);
  transform: rotate(0deg);
}

.mail-button:focus-visible {
  outline: 3px solid var(--wine);
  outline-offset: 4px;
}

.mail-dots .mail-note {
  margin: 22px 0 0;
  font-size: 16px;
  text-align: center;
}

.mail-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  gap: 36px 32px;
  margin: 8px 0 0;
}

.mail-option {
  display: flex;
  flex-direction: column;
}

.mail-option h2 {
  margin: 0;
  color: var(--red);
  font-family: "Borel", cursive;
  font-size: 28px;
  font-weight: 400;
  line-height: 1.7;
  letter-spacing: normal;
}

.mail-dots .mail-price {
  margin: auto 0 0;
  font-size: 44px;
  font-weight: 400;
  line-height: 1.1;
}

.mail-dots .mail-later {
  margin: 6px 0 16px;
  font-size: 16px;
  line-height: 1.5;
}

.mail-video {
  display: block;
  box-sizing: border-box;
  width: 100%;
  aspect-ratio: 16 / 9;
  margin: 0 0 24px;
  border: 4px solid var(--wine);
  border-radius: 10px 14px 9px 15px / 14px 9px 15px 10px;
}

.mail-dots .mail-bye {
  margin-top: 30px;
  font-size: 26px;
}

@media (max-width: 480px) {
  .mail {
    padding-top: 60px; /* room for the "All links" tag */
    padding-inline: 12px;
    font-size: 17px;
  }
  .mail-paper {
    padding: 20px;
  }
  .mail-dots {
    padding-inline: 6px;
  }
  .mail-button {
    padding-inline: 8px;
    font-size: 24px;
  }
}
`;

const Invitation = () => (
  <>
    <p className="mail-hand" lang="es">
      ¡Hola!
    </p>
    <p>
      In an attempt to get away from screens a bit while still learning Spanish,
      I have started this project: I will send you a real envelope to your
      doorstep every month. This first edition is a test. I want to see if you
      like it, try out the system, and use your feedback to make it better.
      Let's learn Spanish away from the screens.
    </p>
    <p>In every envelope:</p>
    <ul className="mail-list">
      <li>a letter in Spanish</li>
      <li>a crossword game to revise the difficult vocabulary of the letter</li>
      <li>a link to a voice note</li>
    </ul>
    <p>
      Everything is in Spanish: the letter, the crossword and the recording.
    </p>

    <p>Choose your letter:</p>
    <div className="mail-options">
      {LETTERS.map((letter) => (
        <section key={letter.name} className="mail-option">
          <h2>{letter.name}</h2>
          <p>{letter.text}</p>
          <p className="mail-price">{letter.price}</p>
          <p className="mail-later">
            First edition price, {letter.places} letters only. Later editions
            will cost {letter.later}.
          </p>
          <a
            href={letter.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mail-button"
            aria-label={`${BUTTON_TEXT}: ${letter.name}, ${letter.price}`}
          >
            {BUTTON_TEXT}
          </a>
        </section>
      ))}
    </div>
    <p className="mail-note">Postage included. One letter, no subscription.</p>

    <p style={{ marginTop: 36 }}>What happens next:</p>
    <ul className="mail-list">
      <li>Sign up until 31 December</li>
      <li>I’ll post your letter in the first week of January</li>
      <li>
        It should arrive within 3 weeks, depending on the country you live in
      </li>
      <li>I’ll email you updates on the progress of your letter</li>
    </ul>
  </>
);

const ThankYou = () => (
  <>
    <p className="mail-hand" lang="es">
      ¡Gracias!
    </p>
    {VIDEO_ID && (
      <>
        <p>I made you a short video about this project:</p>
        <iframe
          className="mail-video"
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}`}
          title="About the Slow Spanish mail club"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </>
    )}
    <p>What happens now:</p>
    <ul className="mail-list">
      <li>I’ll email you to check your address</li>
      <li>I’ll prepare your letter and sign it by hand</li>
      <li>I’ll post it in the first week of January and email you that day</li>
      <li>
        It should arrive within 3 weeks, depending on the country you live in
      </li>
    </ul>
  </>
);

// <Mail /> is the sales page, <Mail thanks /> is the page after buying
const Mail = ({ thanks = false }: { thanks?: boolean }) => {
  return (
    <main className="mail">
      <style>{styles}</style>

      <Link to="/" className="mail-back">
        ← All links
      </Link>

      <img src="/Spanish.png" alt="Slow Spanish Mail" className="mail-logo" />

      <h1 className="mail-title">
        {thanks
          ? "Your letter is on my list"
          : "Try the first edition of our Slow Spanish mail club"}
      </h1>
      {!thanks && <p className="mail-deadline">Sign up until 31 December</p>}

      <div className="mail-paper">
        <div className="mail-dots">
          {thanks ? <ThankYou /> : <Invitation />}

          <p className="mail-hand mail-bye" lang="es">
            Muchas gracias, Marina
          </p>
        </div>
      </div>
    </main>
  );
};

export const Listen = () => {
  const [word, setWord] = useState("");
  const [src, setSrc] = useState("");
  const [wrong, setWrong] = useState(false);

  const open = (e: FormEvent) => {
    e.preventDefault();
    // "  Árbol " becomes "arbol"
    const clean = word
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[^a-z]/g, "");
    setWrong(false);
    setSrc(clean ? `/enero-${clean}.mp3` : "");
  };

  return (
    <main className="mail">
      <style>{styles}</style>
      <h1 className="mail-title">Listen to your letter</h1>
      <div className="mail-paper">
        <div className="mail-dots">
          <form onSubmit={open}>
            <label htmlFor="word">
              What is the secret word in your letter?
            </label>
            <input
              id="word"
              value={word}
              onChange={(e) => setWord(e.target.value)}
              autoComplete="off"
              autoCapitalize="none"
              style={{
                boxSizing: "border-box",
                width: "100%",
                margin: "12px 0 20px",
                padding: 12,
                font: "inherit",
                color: "#8a2822",
                background: "#fff",
                border: "3px solid #8a2822",
                borderRadius: 10,
              }}
            />
            <button
              type="submit"
              className="mail-button"
              style={{ width: "100%", border: 0, cursor: "pointer" }}
            >
              Listen
            </button>
          </form>

          {src && !wrong && (
            <audio
              key={src}
              controls
              src={src}
              onError={() => setWrong(true)}
              style={{ width: "100%", marginTop: 24 }}
            />
          )}
          <p role="status" style={{ marginTop: 20 }}>
            {wrong && "That’s not the word. Look in your letter again."}
          </p>
        </div>
      </div>
    </main>
  );
};

export default Mail;
