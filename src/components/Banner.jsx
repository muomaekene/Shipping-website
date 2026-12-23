import truckIllustration from "../images/truck-illustration.png";

import Numbers from "./Numbers";
import BannerImage from "./BannerImage";
import BodyContent from "./BodyContent";
import ButtonLink from "./ButtonLink";

import { devices } from "../utils/breakpoints";
import styled from "styled-components";

const Banner = () => {
  return (
    <Container>
      <article className="banner-article">
        <h1 className="banner-title">
          Swift Solutions, <br />
          Seamless Services, <br />
          Tailored For You
        </h1>
        <BodyContent color="#ced7e6">
          With our state-of-the-art logistics network and experienced team, we
          offer a comprehensive range of services tailored to your business
        </BodyContent>

        <ButtonLink url="/services">
          Explore services
        </ButtonLink>

        <Numbers />
      </article>
      <BannerImage
        imgSrc={truckIllustration}
        imgAlt="Delivery truck and driver"
      />
    </Container>
  );
};

export default Banner;

const Container = styled.section`
  display: grid;
  align-items: center;
  gap: 2rem;
  padding: var(--space) var(--gutter);
  background: var(--dark);
  color: white;

  h1 { margin-bottom: 1.25rem; }
  p { max-width: 46ch; }

  @media ${devices.tablet} {
    grid-template-columns: 1.1fr 1fr;
    gap: 1rem;
    h1 { font-size: clamp(2rem, 4.15vw, 3.65rem); }
  }
`;
