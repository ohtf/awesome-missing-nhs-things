# Open medical device nomenclature

Status: `restricted`, listed under [Clinical safety and governance](../list/clinical-safety-and-governance.md). Researched in December 2026. Licence terms and prices change, so check the current terms before relying on anything below.

## The gap

Every kind of medical device needs a generic name, a definition and a code: "infusion pump, general purpose", rather than a brand. Regulators use the code to register devices and group incident reports. Hospitals use it for procurement, inventory and maintenance, and a patient record needs it to say which kind of device a patient has. If those groupings are not shared openly, the same device ends up described differently in every system, and safety signals are harder to see.

The UK registers devices against the Global Medical Device Nomenclature (GMDN). The [MHRA's registration service](https://assets.publishing.service.gov.uk/media/69cbb0018017673ffec0f306/Device_Registration_Reference_Guide_April_2026_Final_v1.0.pdf) asks for a GMDN code or term for each device, and the MHRA has described GMDN as [the best option for the UK system](https://assets.publishing.service.gov.uk/media/6143184be90e070446ce51e4/Chapter_4_-_Registration_and_UDI_PDF_version.pdf). GMDN is maintained by the GMDN Agency, a UK registered charity ([1154418](https://register-of-charities.charitycommission.gov.uk/en/charity-search/-/charity-details/5032026)), and has [more than 25,000 term names](https://www.gmdnagency.org/faqs/).

## What exists today

### GMDN

- Anyone can [register for free](https://www.gmdnagency.org/helpie_faq/who-can-access-and-use-the-gmdn/) to search term names and definitions. A free basic account can obtain [10 GMDN codes](https://www.gmdnagency.org/membership-type-comparison/). Regulators, healthcare providers and academic researchers can get the full set free. The US FDA has dropped its own preferred-term codes from its device database because, [in its words](https://www.fda.gov/medical-devices/unique-device-identification-system-udi-system/global-unique-device-identification-database-gudid), "anyone can now access and use GMDN Codes for free".
- Reuse is restricted. The [licence agreement](https://www.gmdnagency.org/licence-agreement/) forbids making the database accessible "in its or their entirety, or substantially in its or their entirety", and the basic and manufacturer licences do not allow the database to be downloaded or integrated into the licensee's own systems. Nobody can publish GMDN as open data, ship it inside an open-source product, or build a free public API over it.
- Asking for a new term, or a change to an existing one, goes through the Agency's enquiry service. Basic members pay [£105 per enquiry](https://www.gmdnagency.org/prices/). Paid manufacturer membership, which includes unlimited enquiries, [starts at £325 a year](https://www.gmdnagency.org/membership-type-comparison/) and rises with the size of the company. Membership fees are the Agency's main income.

### EMDN

- The EU's [European Medical Device Nomenclature](https://health.ec.europa.eu/medical-devices-topics-interest/european-medical-devices-nomenclature-emdn_en) is used for registering devices in EUDAMED. It is free, downloadable as a spreadsheet, and, in the Commission's [answers to a WHO survey](https://cdn.who.int/media/docs/default-source/medical-devices/nomenclature/survey_nomenclature_agencies_emdn.pdf?sfvrsn=a9376410_5), has no licence agreement, registration or fee.
- It is updated once a year. Proposals go through a [web submission platform](https://webgate.ec.europa.eu/dyna2/emdn/), are assessed under the Medical Device Coordination Group's procedure, and a new version is released at the end of each year. The published spreadsheet gives each code a term and its place in a seven-level hierarchy, but no definition.
- GMDN and EMDN do not map cleanly. A [GMDN Agency study](https://www.gmdnagency.org/wp-content/uploads/2024/08/GMDN-white-paper_Medical-Device-Nomenclature-GMDN-website-version.pdf) found that only 26% of GMDN terms corresponded to a specifically named EMDN term.

### WHO

WHO's stated aim is a medical device nomenclature that is "freely available and considered a global public good". At member states' request, rather than create a new one, WHO now [uses both EMDN and GMDN](https://www.who.int/teams/health-product-policy-and-standards/assistive-and-medical-technology/medical-devices/nomenclature) in its MeDevIS database, under an agreement with the GMDN Agency covering an initial 3,000 GMDN terms.

## What would close it

A nomenclature that is open in all three senses: free to read, free to reuse in any system or product, and open to change through a public process anyone can follow. It does not need a large organisation. On GMDN's [own figures](https://www.gmdnagency.org/helpie_faq/why-does-the-gmdn-change-so-frequently/), about 1.1% of terms are new each year, which for a nomenclature of 25,000 terms is under 300 new terms a year, or about six a week. That is a workload for a small editorial team working in public, with good tooling.

### How it would work

One public Git repository holds the whole nomenclature, its history and its process.

1. **Each term is a file.** A short YAML or JSON file per term holds the code, preferred name, definition, parent term, synonyms, status, and links to related codes in other nomenclatures such as EMDN. Codes are never reused. An obsolete term stays in the repository, pointing to its replacement. Git records who changed what, when and why, without anyone having to build an audit system.
2. **A request starts as an issue.** A manufacturer, regulator, clinician or anyone else opens an issue from a template: what the device is, its intended purpose, a link to its instructions for use, and a suggested name.
3. **An agent checks for an existing term first.** Within minutes, an automated assistant searches the existing terms and replies on the issue with the closest matches and why each does or does not fit. Most requests should end here, with the requester using an existing term. The agent only advises: it never merges anything or decides a disputed case.
4. **A genuinely new term becomes a pull request.** The requester, an editor or the agent drafts the new term file. Automated checks confirm the file is valid, the code is unique, the parent exists, the name follows the naming rules, and no existing term is too similar.
5. **People decide.** Two reviewers approve each new term: an editor who knows the nomenclature, and someone with clinical or engineering knowledge of the device type. Changes to widely used terms get a public comment period before merging. Urgent safety-related changes can be fast-tracked, with the reason recorded on the issue.
6. **Releases are frequent and boring.** Each merge, or a weekly batch, produces a tagged release with a changelog, published as CSV, JSON and a FHIR CodeSystem. Static files on a website are enough for an API. The content is published under an open licence such as CC BY 4.0 or CC0, so anyone can build it into any system.
7. **Governance is visible.** A small steering group, with seats for regulators, the NHS and industry, sets naming rules and settles disputes, and records its decisions in the repository. Reviewers declare conflicts of interest. Contributions are signed off under the Developer Certificate of Origin.

### Why it would cost little

The expensive parts of running a nomenclature today are the editorial judgement and the infrastructure around requests, payments, accounts and licensing. An open repository removes most of the second part: there are no accounts to manage, no licences to police, and no payments to take, and hosting, issue tracking, review and release are free or close to it for open projects. The agent handles the first pass of matching, which is most of the routine work. What remains is a few salaried editors and reviewers, which a regulator, a group of national health systems or a charitable funder could pay for directly, so that nobody pays per request and nobody needs a licence to use the result.

### Open questions

- **Which regulators would accept it.** The UK could only use it for registration if the MHRA did. EMDN shows that a regulator can run a free nomenclature, and an open one could start by mapping to EMDN.
- **Mapping to GMDN.** Publishing GMDN codes alongside open terms would need the GMDN Agency's agreement under its current licence.
- **Starting point.** Writing 25,000 definitions from nothing is a large job. Starting from EMDN's open hierarchy, and adding definitions as terms are used, would be faster.
