import TopFooter from "./TopFooter";
import styled from "styled-components";

const Footer = () => {
  return (
    <PageFooter>
      <TopFooter />
      <Paragraph className="copyright">
        &copy; 2025 EXPEDIT Shipping Co. <br /> All rights reserved
      </Paragraph>
    </PageFooter>
  );
};

export default Footer;

const PageFooter = styled.footer`
  background: var(--dark);
`;

const Paragraph = styled.p`
  padding: 20px;
  border-top: 1px solid #3a3c3d;
  width: 100%;
  font-size: 0.9rem;
  color: #cbd4e2;
  text-align: center;
`;
