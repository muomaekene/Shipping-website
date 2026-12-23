import { NavLink } from "react-router-dom";

import ButtonLink from "./ButtonLink";
import Logo from "./Logo";

import { Menu } from "lucide-react";
import { devices } from "../utils/breakpoints";

import styled from "styled-components";

const Navbar = ({ showMenu, setShowMenu }) => {
  return (
    <Nav>
      <Logo />
      <ul>
        <li>
          <NavLink to="/about">Company</NavLink>
        </li>
        <li>
          <NavLink to="/services">Services</NavLink>
        </li>
        <li>
          <NavLink to="/careers">Careers</NavLink>
        </li>
        <li>
          <NavLink to="/latest-news">News</NavLink>
        </li>
        <li>
          <ButtonLink url="/get-quote">
            Ship Now
          </ButtonLink>
        </li>
      </ul>

      <button
        aria-label="Open menu"
        aria-expanded={showMenu}
        className="menu-btn"
        onClick={() => {
          setShowMenu(!showMenu);
        }}
      >
        <Menu size="30" strokeWidth="1.4" color="#fff" />
      </button>
    </Nav>
  );
};

export default Navbar;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem var(--gutter);
  color: white;
  border-bottom: 1px solid #ffffff20;
  font-weight: 500;

  ul { display: none; list-style: none; }
  .menu-btn { background: transparent; padding: 7px; }

  @media ${devices.tablet} {
    ul { display: flex; align-items: center; gap: clamp(1rem, 3vw, 3rem); }
    li:not(:last-child) a:is(:hover, .active) { color: #ff8599; }
    .menu-btn { display: none; }
  }
`;
