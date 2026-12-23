import Logo from "../components/Logo";

import { Facebook, Instagram, Linkedin } from "lucide-react";
import { devices } from "../utils/breakpoints";

import styled from "styled-components";

const TopFooter = () => {
  return (
    <Container>
      <div className="footer-info">
        <Logo />

        <Paragraph>
          EXPEDIT simplifies how individuals and companies send and receive
          freight across the United States
        </Paragraph>


        <LocationGroup>
          <Header>Our Location</Header>
          <Paragraph>
            70 Washington Square South, New York, NY 10012, United States
          </Paragraph>
          <Paragraph>office@expedit.com</Paragraph>
          <Paragraph>(734) 621-9936</Paragraph>
          <div className="socials">
            <Instagram color="#d1cfcf" size="30" strokeWidth="1.2" />
            <Facebook color="#d1cfcf" size="30" strokeWidth="1.2" />
            <Linkedin color="#d1cfcf" size="30" strokeWidth="1.2" />
          </div>
        </LocationGroup>
      </div>

      <Grid>
        <div className="footer-menu">
          <Header>Services</Header>
          <ul>
            <li>
              <Link href="#">Road Freight</Link>
            </li>
            <li>
              <Link href="#">Air Freight</Link>
            </li>
            <li>
              <Link href="#">Ocean Freight</Link>
            </li>
            <li>
              <Link href="#">Distribution</Link>
            </li>
            <li>
              <Link href="#">Warehousing</Link>
            </li>
            <li>
              <Link href="#">Fleet Mgmt</Link>
            </li>
          </ul>
        </div>
        <div className="footer-menu">
          <Header>Company</Header>
          <ul>
            <li>
              <Link href="#">Mission</Link>
            </li>
            <li>
              <Link href="#">Why Choose Us</Link>
            </li>

            <li>
              <Link href="#">Our Certificates</Link>
            </li>
            <li>
              <Link href="#">Our Partners</Link>
            </li>
            <li>
              <Link href="#">Work With Us</Link>
            </li>
            <li>
              <Link href="/#contact">Contact us</Link>
            </li>
          </ul>
        </div>
        <div className="footer-menu">
          <Header>Industries</Header>
          <ul>
            <li>
              <Link href="#">Global Coverage</Link>
            </li>
            <li>
              <Link href="#">Distribution</Link>
            </li>
            <li>
              <Link href="#">Accounting Tools</Link>
            </li>
            <li>
              <Link href="#">Freight Recovery</Link>
            </li>
            <li>
              <Link href="#">Supply Chain</Link>
            </li>
            <li>
              <Link href="#">Warehousing</Link>
            </li>
          </ul>
        </div>
        <div className="footer-menu">
          <Header>Useful Links</Header>
          <ul>
            <li>
              <Link href="#">Careers</Link>
            </li>
            <li>
              <Link href="#">Services</Link>
            </li>
            <li>
              <Link href="#">Get Quote</Link>
            </li>
            <li>
              <Link href="#">Tracking</Link>
            </li>
            <li>
              <Link href="#">Location</Link>
            </li>
            <li>
              <Link href="#">FAQ</Link>
            </li>
          </ul>
        </div>
      </Grid>
    </Container>
  );
};

export default TopFooter;

const Container = styled.section`
  padding: var(--space) var(--gutter);
  display: grid;
  gap: var(--gap);
  @media ${devices.tablet} {
    grid-template-columns: 1fr 2fr;
  }

  .socials { display: flex; gap: 1rem; margin-top: 1.25rem; }
  ul { list-style: none; }
  li { padding: 0.45rem 0; }
`;

const Header = styled.h3`
  font-size: 1.125rem;
  color: white;
  margin-bottom: 0.65rem;
`;

const Paragraph = styled.p`
  color: #cbd4e2;
  margin-top: 0.6rem;
`;

const Link = styled.a`
  color: #cbd4e2;
  &:hover { text-decoration: underline; color: white; }
`;

const LocationGroup = styled.div`
  margin-top: 2rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem 1rem;

  @media (min-width: 70rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;
