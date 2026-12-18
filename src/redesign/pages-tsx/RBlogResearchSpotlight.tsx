import { Helmet } from "react-helmet-async";
import html from "../pages/blog-research-spotlight.html?raw";
import { RedesignPage } from "../RedesignPage";
import "../student-ai-blog.css";
import "../research-spotlight.css";

export default function RBlogResearchSpotlight() {
  return <>
    <Helmet><script type="application/ld+json">{JSON.stringify({
      "@context": "https://schema.org", "@type": "BlogPosting",
      headline: "What We Learned From 337,000 Teacher Conversations With AI",
      articleSection: "Research Spotlight",
      publisher: { "@type": "Organization", name: "ACES Center for Artificial Intelligence" },
      mainEntityOfPage: "https://www.acespdsi.org/blog/teacher-conversations-with-ai",
      description: "Research on teacher AI use, differentiation, professional judgment, and the development of ACES Curriculum Studio."
    })}</script></Helmet>
    <RedesignPage html={html}
      title="What We Learned From 337,000 Teacher Conversations With AI"
      description="An ACES Center for AI Research Spotlight on teacher AI use, differentiation, professional judgment, and ACES Curriculum Studio."
      url="/blog/teacher-conversations-with-ai" />
  </>;
}
