import { Link } from "react-router-dom";

import styled from "styled-components";

const Logo = () => {
  return <Heading to="/">EXPEDIT.</Heading>;
};

export default Logo;

const Heading = styled(Link)`
  font: 800 1.65rem/1 var(--display);
  letter-spacing: -0.055em;
  color: #ff617b;
`;
