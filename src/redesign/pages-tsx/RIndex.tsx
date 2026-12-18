import html from "../pages/index.html?raw";
import { run as pageInit } from "../scripts/index";
import { RedesignPage } from "../RedesignPage";
import "../research-spotlight.css";

export default function RIndex() {
  return (
    <RedesignPage
      html={html.replace("__IR_HERO__", "/redesign-assets/instructional-rounds-hero.jpg")}
      url={"/"}
      pageInit={pageInit}
    />
  );
}
