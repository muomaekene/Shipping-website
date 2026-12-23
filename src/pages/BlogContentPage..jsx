import { useParams } from "react-router-dom";
import Layout from "../components/Layout";

const BlogContentPage = () => {
  const { id } = useParams();
  return <Layout title={`Read story ${id}`} />;
};

export default BlogContentPage;
