import styled from "styled-components";

const ArticleContent = ({ children }) => {
  return <Paragraph>{children}</Paragraph>;
};

export default ArticleContent;

const Paragraph = styled.p`
  font-size: 1rem;
  color: var(--muted);
  max-width: 64ch;
  margin-top: 0.6rem;
`;
