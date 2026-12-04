import styles from "./Principles.module.css";

const principles = [
  {
    title: "Mechanics first",
    text: "Every game starts with how it plays. The rules are the heart of it, and everything else serves them.",
  },
  {
    title: "Designed, then refined",
    text: "We test, tune and rewrite until each rule earns its place. Nothing stays in just for show.",
  },
];

/**
 * The studio's two principles (docs/brand.md section 7), one block each. The parent
 * lays them out and supplies the "How we work" heading. Used on / and /about.
 */
export function Principles() {
  return (
    <>
      {principles.map((principle) => (
        <div key={principle.title}>
          <h3 className={styles.title}>{principle.title}</h3>
          <p className={styles.text}>{principle.text}</p>
        </div>
      ))}
    </>
  );
}
