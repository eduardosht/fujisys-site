import { siteAssetPath } from "../../lib/site";
import styles from "./wordly.module.css";

export function WordlyArt({ hero = false }: { hero?: boolean }) {
  return <div className={styles.stage} aria-hidden="true">
    <span className={styles.star}>✦</span>
    <img className={styles.phone} src={siteAssetPath("/wordly/descobrir.webp")}
      width="640" height="1391" alt="" loading={hero ? "eager" : "lazy"} />
    <span className={styles.spark}>✦</span>
  </div>;
}
