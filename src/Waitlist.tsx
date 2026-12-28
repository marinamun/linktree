import { useState, type FormEvent } from "react";

// Saved with Netlify Forms: see the hidden "waitlist" form in index.html.
// Sign-ups appear in Netlify → Forms → waitlist.

const styles = `
.wait-overlay {
  position: fixed;
  inset: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(40, 10, 8, 0.7);
}

.wait-card {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 480px;
  padding: 30px 26px 26px;
  border-radius: 14px 20px 12px 22px / 20px 12px 22px 14px;
  background: #e9e5d4;
  color: #8a2822;
  font-family: "Courier Prime", "Courier New", monospace;
  font-size: 17px;
  line-height: 1.55;
}

.wait-card h2 {
  margin: 0 0 8px;
  color: #8a2822;
  font-family: "Borel", cursive;
  font-size: 28px;
  font-weight: 400;
  line-height: 1.6;
}

.wait-card p { margin: 0 0 14px; }

.wait-input {
  box-sizing: border-box;
  width: 100%;
  margin: 4px 0 16px;
  padding: 12px;
  border: 3px solid #8a2822;
  border-radius: 10px;
  background: #fff;
  color: #8a2822;
  font: inherit;
}

.wait-button {
  display: block;
  width: 100%;
  padding: 16px 20px 6px;
  border: 0;
  border-radius: 14px 20px 12px 22px / 20px 12px 22px 14px;
  background: #b8020a;
  color: #e9e5d4;
  font-family: "Borel", cursive;
  font-size: 22px;
  line-height: 1.4;
  cursor: pointer;
  transform: rotate(-1deg);
}

.wait-button:hover { background: #8a2822; transform: rotate(0deg); }
.wait-button:disabled { opacity: 0.6; cursor: wait; }

.wait-close {
  position: absolute;
  top: 10px;
  right: 14px;
  border: 0;
  background: none;
  color: #8a2822;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
}

.wait-error { color: #b8020a; font-size: 15px; }
`;

const Waitlist = ({
  letter,
  onClose,
}: {
  letter: string;
  onClose: () => void;
}) => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Please enter your email address.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": "waitlist",
          email: email.trim(),
          letter,
        }).toString(),
      });
      if (!res.ok) throw new Error();
      setDone(true);
    } catch {
      setError("Something went wrong. Please try again in a moment.");
    }
    setBusy(false);
  };

  return (
    <div className="wait-overlay" onClick={onClose}>
      <style>{styles}</style>
      <div
        className="wait-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="wait-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="wait-close"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>

        {done ? (
          <>
            <h2 id="wait-title">¡Gracias!</h2>
            <p>
              You’re on the list. I’ll email you as soon as new spots are available.
            </p>
          </>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 id="wait-title">We are currently full</h2>
            <p>
              All the letters for the first edition have been taken. Leave your
              email and I’ll let you know when there is new availability, gracias.
            </p>
            <label htmlFor="wait-email">Your email</label>
            <input
              id="wait-email"
              type="email"
              className="wait-input"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              autoComplete="email"
              placeholder="you@email.com"
            />
            {error && (
              <p className="wait-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="wait-button" disabled={busy}>
              {busy ? "Sending…" : "Join the waiting list"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Waitlist;
