# CreditLens Norway 3.0 • GitHub Pages edition
Experimental financial research for Norwegian AS, ASA and SA entities. All scoring, peer analysis and PDFs run in the browser. No API keys, visitor accounts, application server or third-party scripts. Do not use for credit decisions or submit confidential information.

## Fast setup
Upload only the root index.html to a new GitHub repository. Under Settings → Pages select Deploy from a branch → main → / (root) → Save. This snapshot works without Actions and can also be opened locally. It stays fixed until replaced.

## Automatic updates
Create an empty GitHub repository named creditlens. In the extracted directory, including the hidden .github directory, run the following with GitHub authentication configured.

    git init -b main
    git add .
    git commit -m "CreditLens Pages"
    git remote add origin https://github.com/YOUR-ACCOUNT/creditlens.git
    git push -u origin main

Choose Settings → Pages → GitHub Actions. Under Actions → CreditLens Pages run the workflow manually after enabling Pages. The URL appears in the deployment. Every Monday at 04:21 UTC and on manual runs the workflow fetches public data, tests and publishes public/ only. Pushes deploy the checked-in snapshot immediately. Run manually after a push for fresh data. No secrets needed. If a scheduled build fails, the deployed site stays in place. Check Actions periodically, especially after long periods of repository inactivity.

## Coverage
The initial snapshot covers a selection of companies, not all of Norway. Browse coverage for exact records. The registry sample uses employee bands plus selected industry queries. Add nine-digit numbers to watchlist.txt, separated by whitespace, then run the workflow. Only add public identifiers you want visible in your repository. Refreshes start from the committed snapshot. Older records can remain on failed lookups. Each company shows its own retrieval date. A missing or unsuitable filing can mean NR. Snapshot searches may omit other matches, so verify the legal entity and group scope.

Unmatched searches send the search term to data.brreg.no for registry identity. Selecting an eligible external record requests its public accounts by organisation number without credentials. If blocked by browser policy or unavailable, expand Import or update accounts, save the official JSON and select it locally. Checks include organisation number and period format. Imports are unverified and remain in tab memory until removed or reloaded. Outside-snapshot companies may lack SSB coverage. Never use a private token in browser code.

## Reading the report
The three largest score gaps use (100 − measure points) × weight / covered weight before caps and notches. The stress controls change the exported scenario only. Stressed EBIT subtracts the selected fraction of absolute EBIT, including for losses. Finance costs increase independently. Neither the stress result nor the score gaps predict default.

## Rebuild with Node 24
Run node refresh.mjs for fresh data, then node build.mjs and node test.mjs. No npm dependencies required. The root file embeds the PDF library and all data. The public folder uses separate relative assets. The data refresh runs only during build. See src/model.js and src/industry.js for methodology. Sample percentiles require at least five valid peers and do not change grades. The three historical issuer comparisons are illustrative.

## Sources
Adapted from Brønnøysundregistrene (https://data.brreg.no/enhetsregisteret/api/ and https://data.brreg.no/regnskapsregisteret/) under NLOD 2.0 https://data.norge.no/nlod/no/2.0 and Statistics Norway StatBank tables 14792, 14728, 14966 and 13756 and SIC 2025 labels under CC BY 4.0 https://creativecommons.org/licenses/by/4.0/. Data were filtered, normalized and combined. No official endorsement. PDF-lib 1.17.1 MIT notice in public/pdf-lib-LICENSE.txt.
