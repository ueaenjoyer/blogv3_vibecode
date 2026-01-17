import { getAllPostIds, getPostData } from '@/lib/posts';
import styles from './page.module.css';

export async function generateStaticParams() {
    const paths = getAllPostIds();
    return paths;
}

export default async function Post({ params }) {
    const { id } = await params;
    const postData = await getPostData(id);

    return (
        <article className={styles.article}>
            <header className={styles.header}>
                <h1>{postData.title}</h1>
                <time>{postData.date}</time>
            </header>
            <div
                className={styles.content}
                dangerouslySetInnerHTML={{ __html: postData.contentHtml }}
            />
        </article>
    );
}
