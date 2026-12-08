import html from "../pages/blog-instructional-rounds.html?raw";
import { RedesignPage } from "../RedesignPage";
import "../student-ai-blog.css";
import "../instructional-rounds-blog.css";

export default function RBlogInstructionalRounds() {
  return (
    <RedesignPage
      html={html.replace("__IR_HERO__", "/redesign-assets/instructional-rounds-hero.jpg")}
      title="Beyond the Classroom Visit: The Power of Instructional Rounds"
      description="How ACES educators use Instructional Rounds to strengthen collective efficacy, develop a shared understanding of teaching and learning, and build coherent systems for continuous improvement."
      url="/blog/beyond-the-classroom-visit-instructional-rounds"
    />
  );
}
