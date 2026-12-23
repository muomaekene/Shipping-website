import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import styled from "styled-components";

export default function ButtonLink({ url, children }) {
  return (
    <StyledLink to={url}>
      {children} <ArrowUpRight size={18} aria-hidden="true" />
    </StyledLink>
  );
}

const StyledLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  width: fit-content;
  max-width: 100%;
  padding: 0.85rem 1.3rem;
  border-radius: 0.6rem;
  background: var(--accent);
  color: white;
  font-weight: 700;
  line-height: 1.3;
  transition: background 160ms;

  &:hover { background: #a31d38; }
`;
