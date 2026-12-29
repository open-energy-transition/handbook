#!/bin/bash
# Fetch the team list for the globe on the Team page.
# Only the fields the globe shows are kept, so other personal data from the
# data bank (email addresses, social links, ...) never ends up in the site bundle.
set -euo pipefail

curl -fsSL https://raw.githubusercontent.com/open-energy-transition/oet-data-bank/master/team.json \
  | node -e '
const team = JSON.parse(require("fs").readFileSync(0, "utf8"));
const globe = team.map(({ name, country, image_link }) => ({ name, country, image_link }));
require("fs").writeFileSync("team.json", JSON.stringify(globe, null, 2) + "\n");
'
