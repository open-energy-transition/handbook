import React from "react";
import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";
import DocsTable from "@site/src/components/DocsTable";
import teamPhoto from "@site/static/img/team.webp";
import styles from "./index.module.css";

const description =
  "Our company information, mindset and processes, open to everyone.";

export default function Home() {
  return (
    <Layout title="Open Energy Transition" description={description}>
      <header className={styles.hero}>
        <div className="container">
          <div className={styles.intro}>
            <h1>Open Energy Transition Handbook</h1>
            <p>{description}</p>
            <div className={styles.actions}>
              <Link className={styles.primary} to="/docs/Company/WelcomeToOET">
                New at OET? Start here
              </Link>
              <Link
                className={styles.secondary}
                to="/docs/Handbook/AboutTheHandbook"
              >
                About the handbook
              </Link>
            </div>
          </div>
        </div>
      </header>
      <main className="container">
        <DocsTable />
        <section className={styles.team}>
          <h2>Meet the team</h2>
          <Link to="/docs/Company/Team">See who works at OET</Link>
          <img
            src={teamPhoto}
            alt="OET team members smiling together outdoors, with mountains behind them"
            width="1600"
            height="651"
            loading="lazy"
          />
        </section>
      </main>
    </Layout>
  );
}
