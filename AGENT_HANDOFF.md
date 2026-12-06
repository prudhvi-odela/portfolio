# AntiGravity handoff

## Repository and preview

Work in [prudhvi-odela/portfolio](https://github.com/prudhvi-odela/portfolio) on the existing branch and confirm the target before publishing. The page is plain HTML, CSS, and JavaScript. Serve the repository root with any static HTTP server to preview. The runtime requires no packages, environment variables, or compilation.

- `index.html` contains the sections, links, and search and social metadata.
- `assets/site.css` contains design tokens, responsive layouts, diagram artwork, and motion preferences.
- `assets/site.js` controls theme selection. Content, navigation, and contact links work with JavaScript disabled.
- `assets/helix.js` projects two DNA strands from three dimensions onto a canvas. It renders a still pose, then redraws as a mouse moves across the hero when motion preferences allow it. Its fallback is the existing decorative WebP. The larger helix image is used for sharing previews.
- The two portrait WebPs are responsive versions of Prudhvi’s supplied mint-shirt photo. The hero frames the photo with CSS. The locally served fonts include their SIL Open Font Licenses.

## Evidence for future edits

- Use [Prudhvi’s LinkedIn profile](https://www.linkedin.com/in/prudhvi-teja-odela/) and [GitHub profile](https://github.com/prudhvi-odela) for academic and research context. Prudhvi announced the SWYNEX Technologies internship as completed on LinkedIn. The university documents his merit scholarship in its [public scholarship report](https://vignan.ac.in/iqac/3.2%20Scholarships%201.pdf#page=74).
- Use the [single-cell study](https://github.com/prudhvi-odela/scRNAseq-Periodontitis-GSE174609), [variant calling](https://github.com/prudhvi-odela/Cancer-Variant-Calling-CADD-Annotation), [bulk transcriptomics](https://github.com/prudhvi-odela/GSE318685-RNAseq), and [RNA-seq pipeline](https://github.com/prudhvi-odela/RNAseq-analysis-pipeline) repositories for project specifics. The variant repository documents SnpEff and bcftools. The single-sample pipeline ends at gene quantification.
- Prudhvi supplied his CV as an editorial source for the 2024 start date, 7.8 CGPA, VFSTR leadership, and language levels. The website publishes his approved contact channels. The supplied PDF stays outside the repository.
- The featured cards link to [DPYD splice-junction benchmarking](https://github.com/prudhvi-odela/DPYD-Splice-Junction-Benchmarking), the [internship isoform study](https://github.com/prudhvi-odela/SWYNEX-ImmuneIsoform-Analysis), and the [pearl millet audit](https://github.com/prudhvi-odela/pearl-millet-sv-dm-research). The pearl millet repository documents a completed feasibility audit. The broader research is ongoing and candidate disease associations remain inconclusive.
- Prudhvi confirmed video editing and promotional skills. His CV provides context for the event promotion, content, outreach, and public relations work listed under Skills.

## Release checks

1. Serve the root and check phone, tablet, and desktop widths in both themes. Verify the portrait crop, the pointer response of the helix, keyboard focus, the skip link, in-page navigation, theme persistence, reduced motion, and the static hero with JavaScript disabled.
2. Check the ten project links and all six contact destinations. Verify that featured projects appear first and the gallery follows a readable order across screen sizes. Check that the email and phone links use the approved contact details, and that the WhatsApp link uses the international number with digits only. Confirm all first-party assets return HTTP 200 and the page loads without browser errors.
3. Compare the live commit in the [portfolio’s Render deploy history](https://dashboard.render.com/static/srv-dcakk8nlk1mc73ak6vpg/deploys) with GitHub `main`. Smoke-test the homepage, portrait, and scripts at the [Render site](https://prudhvi-teja-odela.onrender.com/).
4. The [repository’s public homepage](https://prudhviteja-odela.vercel.app/) is the current canonical URL and social image origin. If Prudhvi selects the Render URL as primary, update the canonical link, Open Graph URLs, and ProfilePage URL together.

## Render settings

- Service type and name are Static Site and `prudhvi-teja-odela`.
- Source is the connected GitHub repository `prudhvi-odela/portfolio`, branch `main`. Auto-deploy is set to On Commit.
- Root Directory is blank. The Build Command is `mkdir -p public && cp index.html public/ && cp -R assets public/`. Publish Directory is `public`.
