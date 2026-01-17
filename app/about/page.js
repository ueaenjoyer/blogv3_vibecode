import styles from "./page.module.css";

export const metadata = {
    title: "About Me - Paul",
    description: "Learn more about Paul, a developer and creator.",
};

export default function About() {
    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <h1>About Me</h1>
            </header>
            <div className={styles.content}>
                <section className={styles.bio}>
                    <p>
                        Hello! I'm Paul, a passionate developer based in [Your Location]. I specialize in building
                        modern web applications that are fast, accessible, and visually appealing.
                    </p>
                    <p>
                        With a background in [Your Background], I bring a unique perspective to every project
                        I work on. When I'm not coding, you can find me [Your Hobbies].
                    </p>
                </section>

                <section className={styles.skills}>
                    <h2>Skills</h2>
                    <ul className={styles.skillList}>
                        <li>JavaScript (ES6+)</li>
                        <li>React & Next.js</li>
                        <li>Node.js</li>
                        <li>CSS & Design Systems</li>
                        <li>Linux/DevOps</li>
                    </ul>
                </section>
            </div>
        </div>
    );
}
