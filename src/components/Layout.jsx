import Header from "./Header";
import Footer from "./Footer";

import styled from "styled-components";

const Layout = ({ children, title }) => {
  return (
    <>
      <Header />
      <main>
        {title && <PageTitle>{title}</PageTitle>}
        {children}
      </main>
      <Footer />
    </>
  );
};

export default Layout;

const PageTitle = styled.h1`
  padding: var(--space) var(--gutter);
  background: #f5f7fb;
`;
