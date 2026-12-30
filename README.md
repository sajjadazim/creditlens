# CreditLens Norway 3.1 • GitHub Pages edition
Experimental financial research for Norwegian AS, ASA and SA entities. All scoring, peer analysis and PDFs run in the browser. No API keys, visitor accounts, application server or third-party scripts. Do not use for credit decisions or submit confidential information.

## Release 3.1
Standalone and consolidated grades are displayed together. The selected scope controls the report. No credit uplift is inferred from group membership. Coverage under 75% or missing core balance sheet and operating figures withholds the grade. Missing evidence earns no points. Only confirmed zero denominators are excluded. Heuristic ceilings limit ratings for missing finance costs, limited coverage and negative equity. These are screening policies, not empirical default rates.

The optional debt service scenario uses user-entered cash available for debt service divided by cash interest plus principal due. The downside deducts 25% of absolute cash flow. These inputs are local, included in the exported report, and cleared on a change of company or scope. They do not change the grade.

Peer matching prefers the same industry, reporting period, scope and currency with assets and revenue each within a factor of four. If fewer than five match, the report labels its broader industry comparison. The first 437-company snapshot generated 321 standalone grades. Five frozen issuer comparisons are a diagnostic only. No default backtest or nationwide coverage is claimed.

## Fast setup
Upload only the root index.html to a new GitHub repository. Under Settings → Pages select Deploy from a branch → main → / (root) → Save. This snapshot works without Actions and can also be opened locally. It stays fixed until replaced.

## Automatic updates
Create an empty GitHub repository named creditlens. In the extracted directory, including the hidden .github directory, run the following with GitHub authentication configured.

    git init -b main
    git add .
    git commit -m "CreditLens Pages"
    git remote add origin https://github.com/YOUR-USERNAME/creditlens.git
    git push -u origin main

Choose Settings → Pages → GitHub Actions. Under Actions → CreditLens Pages run the workflow manually after enabling Pages. The URL appears in the deployment. Every Monday at 04:21 UTC and on manual runs the workflow fetches public data, tests and publishes public/ only. Pushes deploy the checked-in snapshot immediately. Run manually after a push for fresh data. No secrets needed. If a scheduled build fails, the deployed site stays in place. Check Actions periodically, especially after long periods of repository inactivity.

## Coverage
The initial snapshot covers a selection of companies, not all of Norway. Browse coverage for exact records. The registry sample uses employee bands plus selected industry queries. Add nine-digit numbers to watchlist.txt, separated by whitespace, then run the workflow. Only add public identifiers you want visible in your repository. Refreshes start from the committed snapshot. Older records can remain on failed lookups. Each company shows its own retrieval date. A missing or unsuitable filing can mean NR. Snapshot searches may omit other matches, so verify the legal entity and group scope.

Unmatched searches send the search term to data.brreg.no for registry identity. When a company is outside the snapshot the app also attempts a direct public filing request by organisation number. Browser restrictions can block it. Select a company, expand Import or update accounts, save the official JSON and select it locally. Checks include organisation number and period format. Imports are unverified and remain in tab memory until removed or reloaded. Outside-snapshot companies may lack SSB coverage. Never use a private token in browser code.

## Rebuild with Node 24
Run node refresh.mjs for fresh data, then node build.mjs and node test.mjs. No npm dependencies required. The root file embeds the PDF library and all data. The public folder uses separate relative assets. The data refresh runs only during build. See src/model.js and src/industry.js for methodology. Sample percentiles require at least five valid peers and do not change grades. The five historical issuer comparisons are illustrative.

## Sources
Adapted from Brønnøysundregistrene (https://data.brreg.no/enhetsregisteret/api/ and https://data.brreg.no/regnskapsregisteret/) under NLOD 2.0 https://data.norge.no/nlod/no/2.0 and Statistics Norway StatBank tables 14792, 14728, 14966 and 13756 and SIC 2025 labels under CC BY 4.0 https://creativecommons.org/licenses/by/4.0/. Data were filtered, normalized and combined. No official endorsement. PDF-lib 1.17.1 MIT notice in public/pdf-lib-LICENSE.txt.
