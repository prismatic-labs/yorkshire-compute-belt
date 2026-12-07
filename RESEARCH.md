# Phase 0 research log

Public mirror: `/research` on the site.

§3 protocol status for seed sites on the map (Yorkshire, the Humber, and Teesside). Seed data in `data/sites.geojson` is **not** a complete regional census until checklist items below are closed and further sites are verified.

## Hard rule

No status above `proposed` without a `planning_ref.url` that opens the live application (not a search form).

## Site checklist

| Site | Portal ref | Live URL | Coords vs red-line | Power disagg. | Archives | ALC (if agri) | Notes |
|---|---|---|---|---|---|---|---|
| Skelton Grange | `25/06139/FU` | [Leeds register](https://publicaccess.leeds.gov.uk/online-applications/applicationDetails.do?activeTab=summary&keyVal=T4A09CJBGY100) | point only | all null (undisclosed) | pending | n/a brownfield | Resolution to grant 23 Apr 2026; register shows no decision (2026-12-07): `in_planning` |
| Eggborough | unknown | null | point only | all null | pending | n/a | Held at proposed |
| Drax | full ref TBD | null | point only | phase_1 100 MW stated | pending | n/a | Application not yet lodged; consultation closed 3 Dec 2026. Brookfield / Radiant partnership (3 Nov 2026): 500 MW and GW-scale ambitions logged as claims, not counted. AIGZ bid turned down Oct 2026 |
| Elsham Tech Park | `PA/2025/643` | [portal](https://apps.northlincs.gov.uk/application/pa-2025-643) | point only | 1 GW IT load from committee report | pending | **yes: grades 1–3a BMV** (sum 179.7 ha vs ~176 ha site: reconcile) | Minded to approve Mar 2026; register shows **no decision** (2026-12-07, after consultation reopened Sep 2026): held at `in_planning` |
| Humber Tech Park | `PA/2024/584` | [portal](https://apps.northlincs.gov.uk/application/pa-2024-584) | point only | 384 MW IT load (planning statement) | pending | confirm | Outline Aug 2024. A claim that it moved to the national infrastructure route is not on the Planning Inspectorate register (checked 2026-12-07) |
| Deep Green Bradford | unknown | null | point only | 5.6 MW stated | pending | n/a | Deep Green announced approval 14 May 2026; Bradford's register blocks automated search, reference still to find |
| Ferrybridge DC campus (Mountpark Zone A) | `23/00100/REM01` | [Wakefield register](https://planning.wakefield.gov.uk/online-applications/applicationDetails.do?activeTab=summary&keyVal=SLRJDFQQG9V00) | point only | all null | pending | n/a brownfield | Reserved matters approved 11 Jul 2025: four buildings on 16.2 ha. Operator undisclosed. `22/02485/HYB`, linked until Dec 2026, is a different site (Castleford) |
| Wilton International Phase 1 | `R/2026/0337/FFM` | [Redcar Display](https://planning.redcar-cleveland.gov.uk/Planning/Display/R/2026/0337/FFM) | point only | 280 MW stated Phase 1 (no MW in planning documents) | pending | n/a industrial | Sembcorp / Digital Reef; full permission 29 Oct 2026, up to 75,000 m² on 15.5 ha: `approved` |
| Teesworks DC campus | `R/2025/0382/ESM` | [Redcar Display](https://planning.redcar-cleveland.gov.uk/Planning/Display/R/2025/0382/ESM) | point only | all null (extent ~462,419 m² ≈ 115 acres; treat as site extent, not floorspace) | pending | n/a brownfield | Reserved matters approved Aug 2025; BP withdrew competing H2Teesside Dec 2025; National Grid 400 kV substation application R/2026/0711/OOM undecided |
| Latos Preston Farm (Stockton) | unknown | null | point only | 9.5 MW IT stated | pending | n/a industrial | Approval reported Sep 2025; `proposed` until Stockton Public Access URL |

## Not yet on the map

Known gaps for later dossiers (same evidentiary bar):

- **Conesby Data Centre Campus (North Lincolnshire)**: Rivington Energy, off Normanby Road north of Scunthorpe; pre-application consultation to 31 May 2026; no application or published size yet ([Rivington Energy](https://rivingtonenergy.co.uk/data-centres/)). Seed once a live planning page and stated size exist.
- **Stockton-on-Tees Technology Park (Tract)**: up to 13 data centre buildings on farmland off Darlington Back Lane and Yarm Back Lane; consultation 1 and 3 Dec 2026 ahead of an outline application; no application or MW figure yet ([Planning Geek](https://www.planninggeek.co.uk/2026/stockton-data-centre/)). Same bar.
- Redcar / Tees Valley: older smaller consented schemes (e.g. reported ~48 MW former chemicals-plant campus, 2023) if still live and distinct from Wilton / Teesworks / Latos.
- Other large schemes once they appear with a planning page and stated size.
- Existing smaller rented server halls and city hosting rooms across the region (often no public megawatt figure). Inventory separately; do not mix with hyperscale campus dossiers without clear labelling.

## Outstanding (blocks “Phase 0 acceptance”)

1. Snapshot every cited URL to archive.org at ingestion; store `archived` fields.
2. Replace Deep Green / Drax / Eggborough / Latos portal gaps with resolving URLs, then upgrade statuses.
3. Page-level citations inside planning PDFs (not only committee-report summaries).
4. Verify coordinates against red-line drawings.
5. Confirm Humber acreage and MW basis against PA/2024/584 documents (not press alone).
6. Ferrybridge: find the operator and whether any later application states megawatts.
7. Teesside: Wilton's planning documents give no MW (280 MW stays stated); seek MW for Teesworks in application pack if published; find lasting Stockton Public Access URL for Latos Preston Farm (then consider upgrading from `proposed`).

## Local consumption

`data/local_consumption.json` loaded from DESNZ `elec_LA_stacked_2005-2024.csv` (2024 rows) on 2026-07-15.

## Sample FOI / EIR letters

### Leeds City Council: Skelton Grange documents

Send via Leeds City Council’s published FOI/EIR channel.

```text
[Your name]
[Date]

Information Governance
Leeds City Council
[published FOI/EIR email or portal]

Dear Sir/Madam,

Freedom of Information Act 2000 / Environmental Information Regulations 2004

I request information about planning application 25/06139/FU (Microsoft / Skelton Grange data centre, Stourton).

Please provide:

1. The decision notice, committee report, and any officer report recommending grant or
   resolution-to-grant, with document titles and dates.

2. Any Environmental Statement chapters, energy statements, or utilities/infrastructure notes
   that state megawatt capacity, grid connection size, water demand, or cooling method for this
   development (or confirmation that no such figures appear in the application documents held).

3. If any item is already published, please give the direct document URL on Public Access rather
   than attaching duplicates.

I am happy to receive the response electronically. If the cost limit applies, please advise how
to refine the request. This is for a public-interest project assembling sourced environmental
figures for regional data centre proposals (The Yorkshire Compute Belt).

Yours faithfully,
[Name]
[Email]
```

See also the Yorkshire Water EIR sample in the project notes (water capacity / zero-water claims).
