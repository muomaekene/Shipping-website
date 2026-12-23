import martenLogo from "../images/marten.png";
import styled from "styled-components";

const Partners = () => {
  return (
    <Container>
      <h2 className="title">Our Official Partners</h2>
      <div className="images">
        <img
          src="https://www.maersk.com/~/media_sc9/maersk/homepage/brands/svitzer.svg"
          alt="Svitzer"
          width="200"
        />
        <img src={martenLogo} alt="Marten" width="400" />
        <img
          src="https://www.maersk.com/~/media_sc9/maersk/homepage/brands/apm-terminals_pos.svg"
          alt="APM Terminals"
          width="400"
        />
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/9/9d/FedEx_Express.svg"
          alt="FedEx Express"
          width="200"
        />

        <img
          src="https://upload.wikimedia.org/wikipedia/commons/e/e6/Maersk_Group_Logo.svg"
          alt="Maersk"
          width="300"
        />
      </div>
    </Container>
  );
};

export default Partners;

const Container = styled.div`
  background: #f5f7fb;
  padding: var(--space) var(--gutter);
  text-align: center;

  .images {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2rem 5%;
    margin-top: 2rem;
  }

  img {
    width: clamp(7rem, 15vw, 12rem);
    height: 4rem;
    object-fit: contain;
  }
`;
