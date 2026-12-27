import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import "@fontsource/borel";
import "@fontsource/courier-prime";

// One line per edition. A month opens on its date; before that it is locked.
const MONTHS = [
  { id: "enero", label: "Enero 2027", opens: "2026-12-01" },
  { id: "febrero", label: "Febrero 2027", opens: "2027-02-01" },
  { id: "marzo", label: "Marzo 2027", opens: "2027-03-01" },
  { id: "abril", label: "Abril 2027", opens: "2027-04-01" },
];

type Month = (typeof MONTHS)[number];

const isOpen = (m: Month) => new Date() >= new Date(m.opens + "T00:00:00");

// On slowspanishmail.com the mail club page is "/", on localhost it is "/mail"
const MAIL_PAGE = window.location.hostname.endsWith("slowspanishmail.com")
  ? "/"
  : "/mail";

const styles = `
.notas {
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
  line-height: 1.6;
}

.notas *, .notas *::before, .notas *::after { box-sizing: border-box; }

.notas-back {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 12px 2px;
  border-radius: 10px 14px 9px 15px / 14px 9px 15px 10px;
  background: var(--paper);
  color: var(--wine);
  font-size: 15px;
  text-decoration: none;
  transform: rotate(-2deg);
}

.notas-back:hover { color: var(--red); transform: rotate(0deg); }

.notas-logo {
  display: block;
  width: min(200px, 55%);
  margin: 12px auto 0;
  transform: rotate(-3deg);
}

.notas-title {
  margin: 28px auto 8px;
  color: var(--paper);
  font-family: "Borel", cursive;
  font-size: clamp(28px, 5.5vw, 40px);
  font-weight: 400;
  line-height: 1.5;
  text-align: center;
}

.notas-intro {
  max-width: 520px;
  margin: 0 auto 32px;
  color: var(--paper);
  text-align: center;
}

.notas-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  gap: 22px;
  max-width: 560px;
  margin: 0 auto;
  padding: 0;
  list-style: none;
}

/* Each month is a stamp with perforated edges */
.notas-month {
  --r: 8px;
  --s: 26px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 130px;
  padding: 22px 16px 16px;
  border: 0;
  background: var(--paper);
  color: var(--wine);
  font: inherit;
  text-align: center;
  cursor: pointer;
  transition: transform 0.15s;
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

.notas-month:hover:not(:disabled) { transform: rotate(-2deg); }
.notas-month:focus-visible { outline: 3px solid var(--paper); outline-offset: 6px; }

.notas-month-name {
  font-family: "Borel", cursive;
  font-size: 26px;
  line-height: 1.6;
}

.notas-month-note { font-size: 15px; }

.notas-month:disabled {
  cursor: not-allowed;
  opacity: 0.45;
  filter: grayscale(1);
}

/* Email form and player */
.notas-card {
  max-width: 520px;
  margin: 0 auto;
  padding: 28px 24px;
  border-radius: 14px 20px 12px 22px / 20px 12px 22px 14px;
  background: var(--paper);
}

.notas-card h2 {
  margin: 0 0 6px;
  color: var(--wine);
  font-family: "Borel", cursive;
  font-size: 28px;
  font-weight: 400;
  line-height: 1.6;
}

.notas-input {
  width: 100%;
  margin: 12px 0 18px;
  padding: 12px;
  border: 3px solid var(--wine);
  border-radius: 10px;
  background: #fff;
  color: var(--wine);
  font: inherit;
}

.notas-button {
  display: block;
  width: 100%;
  padding: 16px 20px 6px;
  border: 0;
  border-radius: 14px 20px 12px 22px / 20px 12px 22px 14px;
  background: var(--red);
  color: var(--paper);
  font-family: "Borel", cursive;
  font-size: 24px;
  line-height: 1.4;
  cursor: pointer;
  transform: rotate(-1deg);
}

.notas-button:hover { background: var(--wine); transform: rotate(0deg); }
.notas-button:disabled { opacity: 0.6; cursor: wait; }

.notas-link {
  display: inline-block;
  margin-top: 14px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--wine);
  font: inherit;
  font-size: 15px;
  text-decoration: underline;
  cursor: pointer;
}

.notas-error { margin: 0 0 14px; color: var(--red); font-size: 15px; }

.notas-help {
  max-width: 520px;
  margin: 32px auto 0;
  color: var(--paper);
  font-size: 15px;
  text-align: center;
}

.notas-help a { color: var(--paper); }

.notas-overlay {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(40, 10, 8, 0.7);
}

.notas-modal { position: relative; width: 100%; }

.notas-close {
  position: absolute;
  top: 10px;
  right: 14px;
  border: 0;
  background: none;
  color: var(--wine);
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
}

.notas-modal audio { width: 100%; margin-top: 16px; }
`;

const MonthList = ({ onPick }: { onPick: (m: Month) => void }) => (
  <>
    <p className="notas-intro">
      Elige tu edición para escuchar el audio de tu carta.
    </p>
    <ul className="notas-list">
      {MONTHS.map((m) => {
        const open = isOpen(m);
        return (
          <li key={m.id}>
            <button
              type="button"
              className="notas-month"
              disabled={!open}
              onClick={() => onPick(m)}
              aria-label={
                open
                  ? `${m.label}: escuchar`
                  : `${m.label}: disponible en el futuro`
              }
            >
              <span className="notas-month-name">{m.label}</span>
              <span className="notas-month-note">
                {open ? "Escuchar ▸" : "🔒 Disponible en el futuro"}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  </>
);

const EmailCheck = ({
  month,
  onBack,
  onOk,
}: {
  month: Month;
  onBack: () => void;
  onOk: (audio: string) => void;
}) => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Escribe tu correo electrónico.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ month: month.id, email }),
      });
      const data = await res.json();
      if (data.ok && data.audio) onOk(data.audio);
      else
        setError(
          "No encuentro este correo. Usa el mismo con el que hiciste el pago, o escríbeme a slowspanishmail@gmail.com.",
        );
    } catch {
      setError("Algo ha fallado. Inténtalo otra vez en un momento.");
    }
    setBusy(false);
  };

  return (
    <form className="notas-card" onSubmit={submit}>
      <h2>{month.label}</h2>
      <label htmlFor="notas-email">
        ¿Con qué correo electrónico hiciste el pago?
      </label>
      <input
        id="notas-email"
        type="email"
        className="notas-input"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setError("");
        }}
        autoComplete="email"
        placeholder="tu@correo.com"
      />
      {error && (
        <p className="notas-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="notas-button" disabled={busy}>
        {busy ? "Buscando…" : "Escuchar"}
      </button>
      <button type="button" className="notas-link" onClick={onBack}>
        ← Volver a los audios
      </button>
    </form>
  );
};

const Player = ({
  month,
  audio,
  onClose,
}: {
  month: Month;
  audio: string;
  onClose: () => void;
}) => (
  <div className="notas-overlay" onClick={onClose}>
    <div
      className="notas-card notas-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`Audio de ${month.label}`}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        className="notas-close"
        onClick={onClose}
        aria-label="Cerrar"
      >
        ×
      </button>
      <h2>{month.label}</h2>
      <p style={{ margin: 0 }}>¡Disfruta de tu audio!</p>
      <audio controls autoPlay src={audio} controlsList="nodownload" />
    </div>
  </div>
);

const Audios = () => {
  const [month, setMonth] = useState<Month | null>(null);
  const [audio, setAudio] = useState("");

  return (
    <main className="notas">
      <style>{styles}</style>
      <Link to={MAIL_PAGE} className="notas-back">
        ← Mail club
      </Link>
      <img src="/Spanish.png" alt="Slow Spanish Mail" className="notas-logo" />
      <h1 className="notas-title">Audios</h1>

      {month ? (
        <EmailCheck
          month={month}
          onBack={() => setMonth(null)}
          onOk={setAudio}
        />
      ) : (
        <MonthList onPick={setMonth} />
      )}

      <p className="notas-help">
        Esta página es nueva. Si algo no funciona, escríbeme a{" "}
        <a href="mailto:slowspanishmail@gmail.com">slowspanishmail@gmail.com</a>{" "}
        y te ayudo.
      </p>

      {month && audio && (
        <Player month={month} audio={audio} onClose={() => setAudio("")} />
      )}
    </main>
  );
};

export default Audios;
