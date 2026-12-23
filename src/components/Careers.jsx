import SectionTitle from "./SectionTitle";
import BodyContent from "./BodyContent";
import Section from "./Section";
import SectionImage from "./SectionImage";
import ButtonLink from "./ButtonLink";

import deliveryPeople from "../images/delivery-people.jpg";
import manWriting from "../images/man-writing.jpg";
import manInStore from "../images/man-in-store.jpg";

import { devices } from "../utils/breakpoints";

import styled from "styled-components";

const Careers = () => {
  return (
    <Section>
      <Flex>
        <div className="flex-item-1">
          <SectionTitle>Become A Part of Our Team</SectionTitle>
          <BodyContent>
            Interested in building a career while making an impact in a fast
            developing and connected world? Meet our people, see where we work
            and join a diverse, dynamic and growing organization that
            continually invests in advancing your skills and professional
            opportunities while contributing something meaningful to the modern
            world
          </BodyContent>
          <BodyContent>
            EXPEDIT is home and every staff is a member of a big and diverse
            family of innovative service providers. Check out our job openings
            and see where you can come in
          </BodyContent>

          <ButtonLink url="/careers">
            Find Opportunities
          </ButtonLink>
        </div>

        <div className="flex-item-2">
          <SectionImage imgSrc={deliveryPeople} imgAlt="delivering items" />
          <SectionImage imgSrc={manWriting} imgAlt="man writing" />
          <SectionImage imgSrc={manInStore} imgAlt="man inspecting store" />
        </div>
      </Flex>
    </Section>
  );
};

export default Careers;

const Flex = styled.div`
  display: grid;
  align-items: center;
  gap: var(--gap);

  @media ${devices.tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .flex-item-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;
  }

  img {
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border-radius: 0.85rem;
  }

  img:first-child { grid-column: 1 / -1; aspect-ratio: 2 / 1; }
`;
