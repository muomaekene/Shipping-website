import styled from "styled-components";

const Numbers = () => {
  return (
    <Container>
      <div className="testimonial">
        <div className="number">+1m</div>
        <div className="desc">Deliveries</div>
      </div>

      <div className="testimonial">
        <div className="number">+102k</div>
        <div className="desc">Customers</div>
      </div>

      <div className="testimonial">
        <div className="number">+1.5k</div>
        <div className="desc">Reviews</div>
      </div>
    </Container>
  );
};

export default Numbers;

const Container = styled.div`
  display: flex;
  justify-content: space-between;
  max-width: 28rem;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #ffffff30;

  .number {
    font: 600 clamp(1.2rem, 2.3vw, 1.8rem)/1.3 var(--display);
  }

  .desc {
    color: #ced7e6;
    font-size: clamp(0.8rem, 1.3vw, 1rem);
  }
`;
