---
summary: live A&E status, waiting times, referral criteria and costing.
---

# Operational and performance data

- `missing` Live A&E waits and escalation status as open data: [A&E statistics](https://www.england.nhs.uk/statistics/statistical-work-areas/ae-waiting-times-and-activity/) are published monthly, after the fact. OPEL escalation levels are defined in a [national framework](https://www.england.nhs.uk/publication/integrated-opel-framework/) but not published as a feed. Live waits are available only in some regions, through services such as [NHSquicker](https://nhsquicker.co.uk/).
- `partial` Machine-readable waiting times by provider: [My Planned Care](https://www.myplannedcare.nhs.uk/) is updated weekly for the public, but has no documented API or download.
- `restricted` Open referral criteria and service eligibility: referral criteria can only be seen inside the e-Referral Service, and an acceptable use policy limits who can use the [Directory of Services API](https://digital.nhs.uk/services/directory-of-services-dos/api-acceptable-use-policy).
- `restricted` Open-source HRG grouper: the [HRG4+ Local Payment Grouper](https://digital.nhs.uk/services/national-casemix-office/downloads-groupers-and-tools/payment-groupers) is free but closed source, and [NHS Payment Scheme prices](https://www.england.nhs.uk/publication/2026-27-nhs-payment-scheme/) come as spreadsheets. With an open reference grouper, anyone could reproduce a costing.
- `missing` NHS PC benchmarking: a downloadable open-source agent that reports a PC's operating system, patch level, hardware, installed software and network bandwidth to a central service, so national IT money can go where it is most needed. The [Data Security and Protection Toolkit](https://www.dsptoolkit.nhs.uk/) assesses organisations' security, but there is no open benchmarking dataset.
