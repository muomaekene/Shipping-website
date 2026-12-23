import { Truck, Plane, Ship, Warehouse, Timer, ShieldCheck, MapPin, Wallet } from "lucide-react";
import styled from "styled-components";
import Section from "./Section";
import SectionTitle from "./SectionTitle";
import Service from "./Service";
import ButtonLink from "./ButtonLink";

import truck from "../images/semi-truck-on-the-road.avif";
import plane from "../images/cargo-plane.jpg";
import ship from "../images/cargo-ship.jpeg";
import warehouse from "../images/men-in-wharehouse.jpg";

const services = [
  {
    title: "Road freight",
    icon: Truck,
    image: truck,
    description: "Move pallets and packages between suppliers, stores and customers by truck.",
    preparation: "Share both ZIP codes, the pickup date and the weight of each pallet or package.",
  },
  {
    title: "Air freight",
    icon: Plane,
    image: plane,
    description: "Choose air transport for urgent orders, samples or spare parts with a tight deadline.",
    preparation: "List the contents, packed dimensions and weight, plus the latest arrival date.",
  },
  {
    title: "Ocean freight",
    icon: Ship,
    image: ship,
    description: "Ship bulky goods or large inventory orders overseas when you can plan ahead.",
    preparation: "Include the origin, destination, cargo volume and the date your goods will be ready.",
  },
  {
    title: "Warehousing",
    icon: Warehouse,
    image: warehouse,
    description: "Store goods between deliveries and distribute stock as your locations need it.",
    preparation: "Estimate the number of pallets, how long you need storage and how often orders go out.",
  },
];

export default function Services() {
  return (
    <Section hex="#f5f7fb">
      <Intro>
        <div>
          <p className="eyebrow">Our services</p>
          <SectionTitle>How will your freight travel?</SectionTitle>
        </div>
        <ButtonLink url="/services">View all services</ButtonLink>
      </Intro>
      <Grid>
        {services.map((service) => (
          <Service key={service.title} {...service} />
        ))}
      </Grid>
      <Benefits>
        <li><Timer aria-hidden="true" /> Speedy delivery</li>
        <li><ShieldCheck aria-hidden="true" /> Recipient verification</li>
        <li><MapPin aria-hidden="true" /> Real-time tracking</li>
        <li><Wallet aria-hidden="true" /> Flexible payments</li>
      </Benefits>
    </Section>
  );
}

const Intro = styled.div`
  display: flex;
  align-items: end;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1.25rem;
  margin-bottom: 2rem;

  h2 { margin-bottom: 0; }
`;

const Grid = styled.div`
  display: grid;
  gap: 1.25rem;

  @media (min-width: 40rem) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 72rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;

const Benefits = styled.ul`
  list-style: none;
  display: grid;
  gap: 1.25rem;
  border-top: 1px solid var(--line);
  margin-top: 2rem;
  padding-top: 2rem;
  font-weight: 600;

  li { display: flex; align-items: center; gap: 0.7rem; }
  svg { flex: none; color: var(--accent); }

  @media (min-width: 36rem) { grid-template-columns: 1fr 1fr; }
  @media (min-width: 66rem) { grid-template-columns: repeat(4, 1fr); }
`;
