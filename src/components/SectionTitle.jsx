import styled from "styled-components";


const SectionTitle = ({ color, children }) => {
  return <Container style={{ color }}>{children}</Container>;
};

export default SectionTitle;

const Container = styled.h2`
  color: var(--ink);
`;
