import styled from "styled-components";

const SectionContent = ({ color, children }) => {
  return <Paragraph style={{ color }}>{children}</Paragraph>;
};

export default SectionContent;

const Paragraph = styled.p`
  font-size: var(--body);
  color: var(--muted);
  max-width: 64ch;
  margin-bottom: 2rem;
`;
