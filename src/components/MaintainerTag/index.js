import React from "react";
import Link from "@docusaurus/Link";
import styles from "./styles.module.css";
import people from "./people";

// The handbook is public: show the responsible teams and the page owners by name,
// linked to their GitHub profile. Never show email addresses.
const MaintainerTag = ({ maintainerRoles = [], maintainers = [] }) => {
  const owners = [...new Set(maintainers)];

  // Stop the build on unknown handles, so typos and people who left don't go unnoticed.
  const unknown = owners.filter((handle) => !people[handle]);
  if (unknown.length > 0) {
    throw new Error(
      `Unknown page owner: ${unknown.join(", ")}. Add the handle to src/components/MaintainerTag/people.js or change it on this page.`
    );
  }

  return (
    <div className={styles.tag_container}>
      <span className={styles.maintainer}>Maintainers -</span>
      <span className={styles.owners}>
        {maintainerRoles.join(", ")}
        {owners.length > 0 && " ("}
        {owners.map((handle, index) => (
          <React.Fragment key={handle}>
            {index > 0 && ", "}
            <Link to={`https://github.com/${handle}`}>{people[handle]}</Link>
          </React.Fragment>
        ))}
        {owners.length > 0 && ")"}
      </span>
    </div>
  );
};

export default MaintainerTag;
