import styles from "./page.module.css";

export const metadata = {
    title: "Contact - Paul",
    description: "Get in touch with Paul.",
};

export default function Contact() {
    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <h1>Get in Touch</h1>
                <p>I'm always open to new opportunities and collaborations.</p>
            </header>

            <div className={styles.content}>
                <div className={styles.method}>
                    <h2>Email</h2>
                    <a href="mailto:contact@example.com" className={styles.link}>contact@example.com</a>
                </div>

                <div className={styles.method}>
                    <h2>Social</h2>
                    <div className={styles.socials}>
                        <a href="#" className={styles.link}>Twitter</a>
                        <a href="#" className={styles.link}>GitHub</a>
                        <a href="#" className={styles.link}>LinkedIn</a>
                    </div>
                </div>
            </div>
        </div>
    );
}
