import Image from "next/image";
import styles from "./page.module.css";
import CommunityPage from "./community/page";
export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
         <CommunityPage />
       </main>
     
    </div>
  );
}
