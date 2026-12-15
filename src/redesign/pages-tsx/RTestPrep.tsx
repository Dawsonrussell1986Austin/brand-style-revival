import html from "../pages/test-prep.html?raw";
import { RedesignPage } from "../RedesignPage";

export default function RTestPrep() {
  return (
    <RedesignPage
      html={html}
      title="ACES Test Prep"
      description="ACES Test Prep gives current and future educators a short diagnostic, a personal study plan built around their test date, and lessons and practice for Praxis tests and the Connecticut Foundations of Reading test."
      url="/test-prep"
    />
  );
}
