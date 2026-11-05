"use client";
import { useState, useEffect } from "react";
import styles from "./Navigation.module.css";
import Link from "next/link";

function Navigation() {
  const [activeState, setActiveState] = useState("about");

  // Check the current section
  // Then depending on the current section change the current section to the correct state
  // some infromation has to passed from the main page such as the current active section
  useEffect(() => {});
  const getNavigationStyle = (sectionId: string): string => {
    return `${styles.sideNav} ${sectionId === activeState ? styles.active : ""}`.trim();
  };

  return (
    <div className={styles.sideNav}>
      <Link href={"#about"} className={getNavigationStyle("about")}>
        <span className={styles.bar}></span>
        <span className={styles.text}> About</span>
      </Link>
      <Link href={"#project"} className={getNavigationStyle("about")}>
        <span className={styles.bar}></span>
        <span className={styles.text}> Project</span>
      </Link>
    </div>
  );
}

export default Navigation;
