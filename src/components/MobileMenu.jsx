import { useEffect } from "react";
import { Link } from "react-router-dom";

import { X } from "lucide-react";

import styled from "styled-components";
import ButtonLink from "./ButtonLink";

const MobileMenu = ({ showMenu, setShowMenu }) => {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => setShowMenu(false);
    const onKey = (event) => {
      if (event.key === "Escape") close();
    };
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [setShowMenu]);

  const menuToggle = () => {
    setShowMenu(!showMenu);

  };

  return (
    <Container>
      <div className="menu-top">
        <p>MENU</p>

        <button autoFocus aria-label="Close menu" onClick={menuToggle}>
          <X size="30" strokeWidth="1.4" color="#000" />
        </button>
      </div>

      <ul>
        <li>
          <Link to="/about">Company</Link>
        </li>
        <li>
          <Link to="/services">Services</Link>
        </li>
        <li>
          <Link to="/careers">Careers</Link>
        </li>
        <li>
          <Link to="/latest-news">News</Link>
        </li>
      </ul>

      <ButtonLink url="/get-quote">Ship Now</ButtonLink>
    </Container>
  );
};

export default MobileMenu;

const Container = styled.div`
  width: 100%;
  inset: 0;
  overflow: auto;
  position: fixed;
  top: 0;
  z-index: 666;
  background: #fff;
  display: flex;
  flex-direction: column;
  padding: 20px;

  .menu-top {
    display: flex;
    justify-content: space-between;
    margin-bottom: 30px;

    p {
      font-weight: 400;
      font-size: 24px;
    }

    button {
      background: none;
    }
  }

  ul {
    list-style-type: none;
    margin-top: 30px;
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  li {
    font-size: 20px;
    display: inline-block;
    height: 3.5rem;
    width: 100%;
  }

  li a {
    color: #2a3f68;
    display: flex;
    align-items: center;
  }
`;
