/**
 * AI Growth Zone (AIGZ) bids across Yorkshire, the Humber and Teesside.
 *
 * IMPORTANT: none of these are designated. As of December 2026 the designated UK
 * AI Growth Zones are Oxfordshire, the North East, North Wales, South Wales and
 * Scotland; see https://www.gov.uk/government/collections/ai-growth-zones.
 * The bids below are live, drawn as indicative areas (a radius around each bid's
 * lead site), not official boundaries. Bids the government has turned down are
 * listed in AIGZ_NOT_SELECTED and are not drawn.
 */
export interface AigzZone {
  id: string;
  name: string;
  status: "bid";
  lead: string;
  centre: [number, number];
  radiusKm: number;
  note: string;
  source: { title: string; url: string };
}

export const AIGZ_ZONES: AigzZone[] = [
  {
    id: "south-yorkshire",
    name: "South Yorkshire",
    status: "bid",
    lead: "Doncaster / Gateway East (SYMCA)",
    centre: [-1.2, 53.5],
    radiusKm: 20,
    note: "Expression of interest from the South Yorkshire Mayoral Combined Authority, led by Doncaster and the Gateway East site.",
    source: {
      title: "Doncaster Chamber of Commerce",
      url: "https://www.doncaster-chamber.co.uk/2025/03/12/doncaster-artificial-intelligence-ai-growth-zone/",
    },
  },
  {
    id: "north-lincolnshire",
    name: "Northern Lincolnshire",
    status: "bid",
    lead: "Humber Tech Park, near Scunthorpe",
    centre: [-0.65, 53.59],
    radiusKm: 13,
    note: "North Lincolnshire Council bid for a multi-gigawatt zone anchored on the proposed Humber Tech Park.",
    source: {
      title: "North Lincolnshire Council",
      url: "https://www.northlincs.gov.uk/news/council-bids-to-bring-artificial-intelligence-growth-zone-to-northern-lincolnshire",
    },
  },
  {
    id: "teesside",
    name: "Teesside",
    status: "bid",
    lead: "Teesworks freeport, near Middlesbrough",
    centre: [-1.13, 54.58],
    radiusKm: 10,
    note: "Candidate championed by the Tees Valley Combined Authority, centred on a large data-centre proposal on the former Teesworks steelworks.",
    source: {
      title: "Place North East",
      url: "https://www.placenortheast.co.uk/teesside-tapped-for-ai-growth-zone/",
    },
  },
  {
    id: "hartlepool-darlington-hartlepool",
    name: "Hartlepool & Darlington (Hartlepool site)",
    status: "bid",
    lead: "Queens Meadow Business Park, Hartlepool",
    centre: [-1.231, 54.649],
    radiusKm: 4,
    note: "Bid from a partnership including Hellens Group, made in January 2026 and covering two sites; the second is drawn at Burtree Garden Village, Darlington. The bidders cite more than 450 MVA of secured power.",
    source: {
      title: "Bdaily",
      url: "https://bdaily.co.uk/articles/2026/01/06/local-mp-supports-ai-growth-zone-bid",
    },
  },
  {
    id: "hartlepool-darlington-darlington",
    name: "Hartlepool & Darlington (Darlington site)",
    status: "bid",
    lead: "Burtree Garden Village, Darlington",
    centre: [-1.57, 54.56],
    radiusKm: 4,
    note: "Second site of the same bid; land at the planned Burtree Garden Village on the north-west edge of Darlington.",
    source: {
      title: "Bdaily",
      url: "https://bdaily.co.uk/articles/2026/01/06/local-mp-supports-ai-growth-zone-bid",
    },
  },
];

/** Bids the government has turned down. Listed on the methodology page, not drawn. */
export interface AigzNotSelected {
  id: string;
  name: string;
  lead: string;
  note: string;
  source: { title: string; url: string };
}

export const AIGZ_NOT_SELECTED: AigzNotSelected[] = [
  {
    id: "york-north-yorkshire",
    name: "York & North Yorkshire",
    lead: "Centred on Drax power station, near Selby",
    note: "Bid led by the York & North Yorkshire Combined Authority around a proposed AI campus at Drax. The government turned it down in October 2026; Drax says its data centre plans never relied on it.",
    source: {
      title: "DCD",
      url: "https://www.datacenterdynamics.com/en/news/uk-govt-rejects-ai-growth-zone-bid-to-power-data-center-with-drax-biomass-plant-in-selby-north-yorkshire/",
    },
  },
];

/** No zone in this region is designated; these are bids. Shown when the layer is on. */
export const AIGZ_DESIGNATED_NOTE =
  "None is designated yet: these are live bids. The designated UK zones so far are Oxfordshire, the North East, North Wales, South Wales and Scotland.";
