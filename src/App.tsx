import { Link } from "react-router-dom";
import "@fontsource/borel";
import "@fontsource/courier-prime";
import logo from "/logo.png";

const LINKS = [
  {
    text: "Podcast on Spotify",
    url: "https://open.spotify.com/show/4KYtGSXTcR9dj22kuNy1Yg?si=t8pDJoLUQIKBT35ejbh_Ow&nd=1&dlsi=78633e8d365447ed",
  },
  {
    text: "Podcast on YouTube",
    url: "https://www.youtube.com/channel/UCtCqI5Q9Jyn5MtU_Oqo2e6g",
  },
  {
    text: "Podcast transcriptions with vocabulary lists",
    url: "https://slow-and-clear-spanish-pod.beehiiv.com/",
  },
  {
    text: "Instagram",
    url: "https://www.instagram.com/spanishgitana/",
  },
];

const styles = `
/* Same colours as the Slow Spanish Mail page */
.home {
  --wine: #8a2822;
  --paper: #e9e5d4;
  --red: #b8020a;

  position: fixed;
  inset: 0;
  overflow-y: auto;
  box-sizing: border-box;
  padding: 40px 20px 64px;
  background: var(--wine);
  color: var(--wine);
  font-family: "Courier Prime", "Courier New", monospace;
  font-size: 18px;
  line-height: 1.4;
  text-align: center;
}

.home-inner {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 460px;
  margin: 0 auto;
}

.home-photo {
  display: block;
  box-sizing: border-box;
  width: 130px;
  height: 130px;
  margin: 0 auto;
  border: 5px solid var(--paper);
  border-radius: 50%;
  object-fit: cover;
}

.home .home-name {
  margin: 8px 0 4px;
  color: var(--paper);
  font-family: "Borel", cursive;
  font-size: 32px;
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: normal;
}

/* Paper labels with a row of stamp holes on the left and right */
.home .home-link {
  --r: 7px;
  --s: 21px;

  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-height: 63px;
  padding: 12px 28px;
  background: var(--paper);
  color: var(--wine);
  font-weight: 400;
  text-decoration: none;
  transition: transform 0.15s, color 0.15s;
  -webkit-mask:
    linear-gradient(#000 0 0) center / calc(100% - 2 * var(--r) + 1px) 100% no-repeat,
    radial-gradient(circle var(--r) at 0 50%, #0000 95%, #000) top left / var(--r) var(--s) no-repeat round,
    radial-gradient(circle var(--r) at 100% 50%, #0000 95%, #000) top right / var(--r) var(--s) no-repeat round;
  mask:
    linear-gradient(#000 0 0) center / calc(100% - 2 * var(--r) + 1px) 100% no-repeat,
    radial-gradient(circle var(--r) at 0 50%, #0000 95%, #000) top left / var(--r) var(--s) no-repeat round,
    radial-gradient(circle var(--r) at 100% 50%, #0000 95%, #000) top right / var(--r) var(--s) no-repeat round;
}

.home .home-link:hover {
  color: var(--red);
  transform: rotate(-1deg);
}

/* The mail club: the stamp itself, with a button */
.home .home-mail {
  display: block;
  margin-bottom: 16px;
  color: var(--paper);
  text-decoration: none;
}

.home-mail img {
  display: block;
  width: 250px;
  max-width: 80%;
  height: auto;
  margin: 0 auto 20px;
  transform: rotate(-3deg);
  transition: transform 0.15s;
}

.home-mail:hover img {
  transform: rotate(0deg);
}

.home-mail span {
  display: block;
  padding: 18px 16px 6px; /* Borel sits high, so more space on top */
  border-radius: 14px 20px 12px 22px / 20px 12px 22px 14px;
  background: var(--red);
  color: var(--paper);
  font-family: "Borel", cursive;
  font-size: clamp(18px, 5vw, 23px);
  text-wrap: balance;
  line-height: 1.5;
}

.home a:focus-visible {
  outline: 3px solid var(--paper);
  outline-offset: 4px;
}
`;

function App() {
  return (
    <main className="home">
      <style>{styles}</style>
      <div className="home-inner">
        <img src={logo} alt="" className="home-photo" />
        <h1 className="home-name">@spanishgitana</h1>

        <Link to="/mail" className="home-link">
          NEW! Our mail club 📮
        </Link>

        {LINKS.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="home-link"
          >
            {link.text}
          </a>
        ))}
      </div>
      <p style={{ margin: "32px 0 0", color: "#e9e5d4", textAlign: "center" }}>
        Created by Marina ❤️
      </p>
    </main>
  );
}

export default App;
