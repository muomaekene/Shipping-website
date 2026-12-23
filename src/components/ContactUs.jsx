import { Mail, Phone } from "lucide-react";
import styled from "styled-components";
import SectionTitle from "./SectionTitle";
import BodyContent from "./BodyContent";
import ContactForm from "./ContactForm";

const email = "info@expedit.com";

export default function ContactUs() {
  return (
    <Contact id="contact">
      <div>
        <span>Contact us</span>
        <SectionTitle>How can we help?</SectionTitle>
        <BodyContent>
          Ask about our shipping services or get help with a delivery.
          If you have a tracking number, include it in your message.
        </BodyContent>
        <a href={`mailto:${email}`}>
          <Mail aria-hidden="true" size={21} /> {email}
        </a>
        <a href="tel:+17235484843">
          <Phone aria-hidden="true" size={21} /> (723) 548-4843
        </a>
      </div>
      <ContactForm email={email} />
    </Contact>
  );
}

const Contact = styled.section`
  padding: var(--space) var(--gutter);
  background: #f2f5fb;
  display: grid;
  align-items: center;
  gap: var(--gap);

  @media (min-width: 52rem) {
    grid-template-columns: 2fr 3fr;
  }

  & > div > span {
    display: block;
    color: var(--accent);
    font-size: 0.82rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    margin-bottom: 0.8rem;
  }

  a {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    width: fit-content;
    min-height: 3rem;
    font-weight: 600;
    font-size: var(--body);

    svg { color: var(--accent); }
    &:hover { text-decoration: underline; }
  }
`;
