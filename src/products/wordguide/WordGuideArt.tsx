import { siteAssetPath } from "../../lib/site";
import styles from "./wordguide.module.css";

export function WordGuideArt({ hero = false }: { hero?: boolean }) {
  return <div className={styles.stage} aria-hidden="true">
    <span className={styles.star}>✦</span>
    <img className={styles.phone} src={siteAssetPath("/wordguide/descobrir.webp")}
      width="640" height="1391" alt="" loading={hero ? "eager" : "lazy"} />
    <span className={styles.spark}>✦</span>
  </div>;
}
