import { ChevronDown } from "lucide-react";
import styled from "styled-components";
import ArticleTitle from "./ArticleTitle";
import ArticleContent from "./ArticleContent";

export default function Service({ image, title, icon: Icon, description, preparation }) {
  return (
    <Article>
      <img src={image} alt="" loading="lazy" />
      <div>
        <Icon className="service-icon" size={48} aria-hidden="true" />
        <ArticleTitle>{title}</ArticleTitle>
        <ArticleContent>{description}</ArticleContent>
      </div>
      <details>
        <summary aria-label={`What to prepare for ${title.toLowerCase()}`}>
          What to prepare <ChevronDown size={18} aria-hidden="true" />
        </summary>
        <p>{preparation}</p>
      </details>
    </Article>
  );
}

const Article = styled.article`
  --inset: clamp(1rem, 1.7vw, 1.5rem);
  background: white;
  border: 1px solid var(--line);
  border-radius: 1rem;
  overflow: hidden;
  display: flex;
  flex-direction: column;

  img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
  > div { padding: 0 var(--inset) 1.25rem; }

  .service-icon {
    position: relative;
    background: var(--dark);
    color: white;
    border-radius: 0.85rem;
    padding: 0.55rem;
    border: 3px solid white;
    margin: -1.5rem 0 1rem;
  }

  details {
    margin: auto var(--inset) 0;
    border-top: 1px solid var(--line);
  }

  summary {
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem 0;
    font-weight: 700;
    color: var(--accent);
  }

  summary::-webkit-details-marker { display: none; }
  summary:focus-visible { outline-offset: -3px; border-radius: 0.4rem; }
  summary:hover { text-decoration: underline; }
  details[open] svg { transform: rotate(180deg); }
  details p { color: var(--muted); padding-bottom: 1.25rem; }
`;
