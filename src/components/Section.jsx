import styled from "styled-components";

const Section = ({ children, hex }) => {
  return <Container style={{ background: hex }}>{children}</Container>;
};

export default Section;

const Container = styled.section`
  padding: var(--space) var(--gutter);
`;
