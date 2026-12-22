---
summary: organisation codes, care home data and health map layers.
---

# Organisations, locations and maps

- `solved` Organisation codes API: the [Organisation Data Service APIs](https://digital.nhs.uk/services/organisation-data-service/organisation-data-service-apis/choosing-an-organisation-data-service-api) (ORD and the Organisation Data Terminology FHIR API) cover NHS organisations, GP practices and pharmacies, and now include some geographic boundary and practitioner data. Before the national APIs, Matt Stibbs and Tony Yates built openODS, and [wardle/clods](https://github.com/wardle/clods) provides open tooling over organisational and geographic data.
- `partial` Care homes and independent providers register: CQC provides a [syndication API and a full care directory download](https://www.cqc.org.uk/about-us/transparency/using-cqc-data). There is still no open, current data on the type of care each home provides, its capacity, or whether it has beds available.
- `partial` Health 'MapIt': mySociety's [MapIt](https://mapit.mysociety.org/) makes administrative boundaries easy to use, and ONS publishes ICB boundaries through [Open Geography](https://geoportal.statistics.gov.uk/search?collection=dataset&tags=icb) (ICBs replaced CCGs in 2022, and some merged in April 2026). Nobody yet maintains easy-to-use map layers for GP practice catchments, urgent treatment centre locations, or open data on specific health conditions by area.
