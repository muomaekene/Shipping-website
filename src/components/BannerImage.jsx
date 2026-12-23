import styled from "styled-components";

export default function BannerImage({ imgSrc, imgAlt }) {
  return <Image src={imgSrc} alt={imgAlt} />;
}

const Image = styled.img`
  width: 100%;
  max-width: 38rem;
  justify-self: center;
`;
