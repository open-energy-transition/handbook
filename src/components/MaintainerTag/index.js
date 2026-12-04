import React from "react";
import styles from "./styles.module.css";

// The handbook is public: list the responsible teams or roles, not individual people.
const MaintainerTag = ({ maintainerRoles = [] }) => {
  return (
    <div className={styles.tag_container}>
      <span className={styles.maintainer}>Maintainers -</span>
      <span>{maintainerRoles.join(", ")}</span>
    </div>
  );
};

export default MaintainerTag;
