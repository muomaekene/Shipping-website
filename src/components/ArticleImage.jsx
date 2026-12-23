import styled from "styled-components";

const ArticleImage = ({ imgSrc, imgAlt }) => {
  return <Image src={imgSrc} alt={imgAlt} loading="lazy" />;
};

export default ArticleImage;

const Image = styled.img`
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
`;
