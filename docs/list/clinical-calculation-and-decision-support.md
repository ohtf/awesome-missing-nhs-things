---
summary: shared, assured calculators and guidance a computer can run.
---

# Clinical calculation and decision support

- `building` Clinically assured clinical calculation APIs: there are thousands of scores and calculations that clinicians use to make decisions, and every system implements them separately, repeatedly and at great expense. Published behind validated, openly licensed APIs, they become a library that developers can add to an application without repeating the clinical and technical assurance. (How many websites had maps before Google Maps? How easy is it to add a map now?) The eventual payer for health technology is the patient, as a taxpayer or directly, and doing this work once and sharing it is better value. Open projects: [`clincalc`](https://github.com/ohtf/clincalc), an OHTF Foundation Project with citation-backed calculators available as a CLI, API and MCP tool; the [RCPCH Digital Growth Charts API](https://growth.rcpch.ac.uk/); and [Digital PEWS](https://github.com/ohtf/digital-pews), also an OHTF Foundation Project.
- `restricted` Computable NICE guidance: the [NICE syndication API](https://www.nice.org.uk/reusing-our-content/nice-syndication-api) delivers guidance as licensed prose. NICE has explored computable guidance, but has not published guidance in a format a decision support system can run.
- `missing` National clinical decision support service: there is no national CDS service or CDS Hooks profile, so every EPR supplier builds or buys its own rules.
