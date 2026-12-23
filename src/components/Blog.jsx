import { Link } from "react-router-dom";

import ArticleImage from "./ArticleImage";
import ArticleTitle from "./ArticleTitle";
import ArticleContent from "./ArticleContent";

import { ArrowRightIcon } from "lucide-react";

import styled from "styled-components";

const Blog = ({ image, imageAlt, title, content, url }) => {
  return (
    <Article>
      <ArticleImage imgSrc={image} imgAlt={imageAlt} />
      <div className="article-body">
        <ArticleTitle>{title}</ArticleTitle>
        <ArticleContent>{content}</ArticleContent>

        <Link to={url}>
          Read More <ArrowRightIcon strokeWidth="1.2" size="22" />
        </Link>
      </div>
    </Article>
  );
};

export default Blog;

const Article = styled.article`
  display: flex;
  flex-direction: column;
  border-radius: 1rem;
  border: 1px solid var(--line);
  overflow: hidden;

  .article-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: clamp(1rem, 2vw, 1.75rem);
  }

  a {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--accent);
    margin-top: auto;
    padding-top: 1.25rem;
    font-weight: 700;
    &:hover { text-decoration: underline; }
  }
`;
