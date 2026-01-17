import Link from 'next/link';
import { getSortedPostsData } from '@/lib/posts';
import styles from './page.module.css';

export default function Blog() {
    const allPostsData = getSortedPostsData();
    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <h1>Blog</h1>
                <p>Thoughts, tutorials, and updates.</p>
            </header>
            <div className={styles.grid}>
                {allPostsData.map(({ id, date, title, excerpt }) => (
                    <article key={id} className={styles.card}>
                        <Link href={`/blog/${id}`} className={styles.cardLink}>
                            <h2>{title}</h2>
                            <time className={styles.date}>{date}</time>
                            <p>{excerpt}</p>
                        </Link>
                    </article>
                ))}
            </div>
        </div>
    );
}
