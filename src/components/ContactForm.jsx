import { ArrowUpRight } from "lucide-react";
import styled from "styled-components";

export default function ContactForm({ email }) {
  function openDraft(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const body = [
      fields.get("message").trim(),
      "",
      fields.get("name").trim(),
      fields.get("email"),
      fields.get("phone").trim(),
    ].join("\r\n");

    window.location.href = `mailto:${email}?subject=Shipping%20inquiry&body=${encodeURIComponent(body)}`;
  }

  return (
    <Form onSubmit={openDraft} aria-labelledby="contact-title">
      <h3 id="contact-title">Write to our team</h3>
      <label>
        Full name
        <input name="name" autoComplete="name" placeholder="Your name" required pattern=".*\S.*" />
      </label>
      <div className="details">
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        </label>
        <label>
          Phone number <span>(optional)</span>
          <input name="phone" type="tel" autoComplete="tel" placeholder="(555) 123-4567" />
        </label>
      </div>
      <label>
        Message
        <textarea name="message" rows={5} placeholder="Tell us about your shipment" required
          onInput={({ currentTarget }) => currentTarget.setCustomValidity(
            currentTarget.value.trim() ? "" : "Please enter a message."
          )}
        />
      </label>
      <div>
        <button type="submit">
          Open email draft <ArrowUpRight size={19} aria-hidden="true" />
        </button>
        <p>Review and send your message in your email app.</p>
      </div>
    </Form>
  );
}

const Form = styled.form`
  min-width: 0;
  display: grid;
  gap: 1.2rem;
  background: white;
  padding: clamp(1.1rem, 3vw, 2.5rem);
  border-radius: 1.25rem;
  border: 1px solid var(--line);
  box-shadow: 0 14px 40px #1729490d;
  container-type: inline-size;

  .details {
    display: grid;
    gap: 1.2rem;

    @container (min-width: 28rem) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  label {
    min-width: 0;
    font-size: 0.95rem;
    font-weight: 700;
  }

  label span, p {
    display: inline;
    font-size: 0.875rem;
    font-weight: 400;
    color: var(--muted);
    letter-spacing: normal;
    text-transform: none;
  }

  input, textarea {
    display: block;
    width: 100%;
    margin-top: 0.4rem;
    padding: 0.8rem 0.95rem;
    border: 1px solid #aab7ca;
    border-radius: 0.6rem;
    font-size: 1rem;
    font-weight: 400;
    background: #fafbfd;

    &::placeholder { color: #627188; }
    &:focus {
      outline: 3px solid #cedfff;
      border-color: #315fb4;
      background: white;
    }
    &:user-invalid { border-color: var(--accent); }
  }

  textarea { resize: vertical; min-height: 7rem; }

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
    padding: 0.85rem;
    background: var(--accent);
    color: white;
    border-radius: 0.6rem;
    font-weight: 700;
    width: 100%;
    &:hover { background: #a31d38; }
  }

  p { display: block; margin-top: 0.65rem; text-align: center; }
`;
