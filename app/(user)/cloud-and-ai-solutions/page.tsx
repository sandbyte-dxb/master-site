import Index from "../../components/CloudSolutions/Index";
import { cloudSolutionsMetadata } from "../../components/CloudSolutions/seo";

export const generateMetadata = cloudSolutionsMetadata;

const page = async () => {
    return <Index />;
};

export default page;
