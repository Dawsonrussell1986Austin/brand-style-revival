import html from "../pages/index.html?raw";
import { run as pageInit } from "../scripts/index";
import { RedesignPage } from "../RedesignPage";
import heroAsset from "@/assets/instructional-rounds-hero.jpg.asset.json";

export default function RIndex() {
  return (
    <RedesignPage
      html={html.replace("__IR_HERO__", heroAsset.url)}
      url={"/"}
      pageInit={pageInit}
    />
  );
}
