import React, { useState } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";

import data from "../../../output.json";
import BusinessDevelopmentIcon from "./icons/briefcase.svg";
import CompanyIcon from "./icons/business.svg";
import EngineeringIcon from "./icons/code-slash.svg";
import FinanceIcon from "./icons/wallet.svg";
import HandbookIcon from "./icons/book.svg";
import MarketingIcon from "./icons/megaphone.svg";
import PeopleIcon from "./icons/people.svg";
import PoliciesIcon from "./icons/document-text.svg";
import ProcessesIcon from "./icons/git-compare.svg";
import ProductIcon from "./icons/cube.svg";
import SecurityIcon from "./icons/shield-checkmark.svg";
import FolderIcon from "./icons/folder.svg";
import styles from "./styles.module.css";

// Also the display order, chosen so the columns end at about the same height.
const icons = {
  Company: CompanyIcon,
  Engineering: EngineeringIcon,
  People: PeopleIcon,
  Handbook: HandbookIcon,
  Processes: ProcessesIcon,
  Policies: PoliciesIcon,
  BusinessDevelopment: BusinessDevelopmentIcon,
  Product: ProductIcon,
  Marketing: MarketingIcon,
  Finance: FinanceIcon,
  Security: SecurityIcon,
};

// New folders appear at the end until they get an icon here.
const folders = [...new Set([...Object.keys(icons), ...Object.keys(data)])];

const toTitle = (folder) => folder.replace(/([a-z])([A-Z])/g, "$1 $2");

function Category({ folder, pages }) {
  const [open, setOpen] = useState(false); // only matters on phones
  const Icon = icons[folder] ?? FolderIcon;
  const title = toTitle(folder);
  return (
    <section className={clsx(styles.box, open && styles.open)}>
      <div className={styles.head}>
        <Icon className={styles.icon} aria-hidden="true" />
        <h2>
          <Link to={`/docs/${folder}`}>{title}</Link>
        </h2>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-label={`${title} pages`}
          onClick={() => setOpen(!open)}
        />
      </div>
      <ul>
        {pages.map(({ link, nice_name }) => (
          <li key={link}>
            <Link to={`/docs/${folder}/${link}`}>{nice_name}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function DocsTable() {
  return (
    <div className={styles.grid}>
      {folders.map(
        (folder) =>
          data[folder] && (
            <Category key={folder} folder={folder} pages={data[folder]} />
          ),
      )}
    </div>
  );
}
