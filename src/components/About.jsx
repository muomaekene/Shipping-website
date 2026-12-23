import { MapPinned, MessagesSquare, Users } from "lucide-react";
import styled from "styled-components";
import Section from "./Section";
import SectionTitle from "./SectionTitle";
import BodyContent from "./BodyContent";
import ButtonLink from "./ButtonLink";
import seaport from "../images/seaport.jpg";

export default function About() {
  return (
    <Section>
      <Overview>
        <figure>
          <img src={seaport} alt="Freight operations at a seaport" loading="lazy" />
          <figcaption>
            <Users size={32} aria-hidden="true" />
            <strong>50+</strong>
            U.S. team members
          </figcaption>
        </figure>

        <div>
          <p className="eyebrow">About Expedit</p>
          <SectionTitle>From the port to your doorstep</SectionTitle>
          <BodyContent>
            Expedit Shipping Co. connects freight, warehousing and local delivery
            across the United States. Our team works with a nationwide network
            of partners to move everything from a single package to a store's
            next shipment of inventory.
          </BodyContent>
          <ul>
            <li>
              <MapPinned aria-hidden="true" />
              <div>
                <h3>One plan for the whole trip</h3>
                <p>We coordinate pickup, storage and final delivery so you can
                  work with one team across each stage of the trip.</p>
              </div>
            </li>
            <li>
              <MessagesSquare aria-hidden="true" />
              <div>
                <h3>Help along the way</h3>
                <p>Follow your shipment with a tracking code or contact our
                  team if you have a question about a delivery.</p>
              </div>
            </li>
          </ul>
          <ButtonLink url="/about">More about Expedit</ButtonLink>
        </div>
      </Overview>
    </Section>
  );
}

const Overview = styled.div`
  display: grid;
  gap: var(--gap);
  align-items: center;

  figure {
    position: relative;
    min-height: clamp(17rem, 60vw, 25rem);
    border-radius: 1.25rem;
    overflow: hidden;
    background: var(--dark);
    display: flex;
    align-items: end;
    padding: clamp(1.25rem, 3vw, 2.25rem);
  }

  img, figure::after {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  figure::after {
    content: "";
    background: linear-gradient(transparent 30%, #08162bf5);
  }

  figcaption {
    position: relative;
    z-index: 1;
    display: grid;
    grid-template-columns: auto 1fr;
    align-items: center;
    column-gap: 1rem;
    color: white;
    font-weight: 500;
  }

  figcaption svg {
    grid-row: span 2;
    box-sizing: content-box;
    padding: 0.8rem;
    background: var(--accent);
    border-radius: 50%;
  }

  strong { font: 700 clamp(2rem, 3vw, 3rem)/1.1 var(--display); }

  ul {
    list-style: none;
    display: grid;
    gap: 1.2rem;
    margin: 1.6rem 0 2rem;
    color: var(--muted);
  }

  li { display: flex; gap: 1rem; }
  li svg { flex: none; color: var(--accent); }
  h3 { font-size: 1.125rem; color: var(--ink); margin-bottom: 0.4rem; }

  @media (min-width: 56rem) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    figure { align-self: stretch; }
  }
`;
