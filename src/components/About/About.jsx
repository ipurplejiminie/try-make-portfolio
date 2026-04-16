import React from "react";

import styles from "./About.module.css";
import { getImageUrl } from "../../utils";

export const About = () => {
  return (
    <section className={styles.container} id="about">
      <h2 className={styles.title}>About</h2>
      <div className={styles.content}>
        <img
          src={getImageUrl("about/aboutImage.png")}
          alt="Me sitting with a laptop"
          className={styles.aboutImage}
        />
        <ul className={styles.aboutItems}>
          <li className={styles.aboutItem}>
            <img className={styles.aboutItemSize}src={getImageUrl("history/filmora.png")} alt="Cursor icon" />
            <div className={styles.aboutItemText}>
              <h3>Editor</h3>
              <p>
              I'm a video editor with experience 
in building an association video promotion
              </p>
            </div>
          </li>
          <li className={styles.aboutItem}>
            <img className={styles.aboutImages}src={getImageUrl("skills/react.png")} alt="Server icon" />
            <div className={styles.aboutItemText}>
              <h3>Frontend Developer</h3>
              <p>
              I'm as beginner for using React to
build a website application
              </p>
            </div>
          </li>
          <li className={styles.aboutItem}>
            <img className={styles.aboutImages} src={getImageUrl("skills/figma.png")} alt="UI icon" />
            <div className={styles.aboutItemText}>
              <h3>Figma Designer</h3>
              <p>
              I'm as a beginner have designed 
an website landing page as well
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};
