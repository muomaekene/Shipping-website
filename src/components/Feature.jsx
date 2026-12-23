import BodyContent from "./BodyContent";
import SectionTitle from "./SectionTitle";
import SectionImage from "./SectionImage";
import ButtonLink from "./ButtonLink";

import { devices } from "../utils/breakpoints";

import styled from "styled-components";

const Feature = ({ title, content, buttonName, imgSrc, imgAlt, url }) => {
  return (
    <Flex>
      <div className="section-body">
        <SectionTitle color="#f5f7ff">{title}</SectionTitle>
        <BodyContent color="#c1c1c6">{content}</BodyContent>

        <ButtonLink url={url}>
          {buttonName}
        </ButtonLink>
      </div>
      <div className="section-image">
        <SectionImage imgSrc={imgSrc} imgAlt={imgAlt} />
      </div>
    </Flex>
  );
};

export default Feature;

const Flex = styled.div`
  display: grid;
  align-items: center;
  gap: var(--gap);

  @media ${devices.tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  img { max-height: 23rem; object-fit: contain; }
`;
