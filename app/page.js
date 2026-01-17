import styles from "./page.module.css";
import Link from 'next/link';

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero}>
          <h1>
            Hi, I'm Paul. <br />
            <span>Developer & Creator</span>
          </h1>
          <p className={styles.subtitle}>
            Building high-performance web applications and sharing my journey through code.
          </p>
          <div className={styles.cta}>
            <Link href="/blog" className={styles.primaryBtn}>Read my Blog</Link>
            <Link href="/about" className={styles.secondaryBtn}>More about me</Link>
          </div>
        </section>

        {/* We can add a "Latest Posts" or "Featured Projects" section here later */}
      </main>
    </div>
  );
}
