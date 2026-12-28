import {
  buildCompactCountryAddresses,
  text,
  type CompactAddressTuple
} from "./generated-country-utils";
import type { RegionRecord } from "./countries";

export const caGeneratedRegions: RegionRecord[] = [
  { code: "ON", name: text("安大略省", "Ontario", "Ontario") },
  { code: "BC", name: text("不列颠哥伦比亚省", "British Columbia", "British Columbia") },
  { code: "QC", name: text("魁北克省", "Quebec", "Quebec") },
  { code: "AB", name: text("阿尔伯塔省", "Alberta", "Alberta") }
];

const caCompactTuples: readonly CompactAddressTuple[] = [
  [
    "ON",
    "Toronto",
    "",
    "109 McCaul Street",
    "M5T 3K5",
    43.653695,
    -79.390979
  ],
  [
    "ON",
    "Toronto",
    "",
    "443 University Avenue",
    "M5G 2H6",
    43.654686,
    -79.387788
  ],
  [
    "ON",
    "Toronto",
    "",
    "460 University Avenue",
    "M5G 1V1",
    43.654879,
    -79.388826
  ],
  [
    "ON",
    "Toronto",
    "",
    "260 College Street",
    "M5T 1R7",
    43.658123,
    -79.399796
  ],
  [
    "ON",
    "Toronto",
    "",
    "259 Richmond Street West",
    "M5V 3M6",
    43.648587,
    -79.391373
  ],
  [
    "ON",
    "Toronto",
    "",
    "800 Bay Street",
    "M5S 3A9",
    43.660939,
    -79.386115
  ],
  [
    "ON",
    "Toronto",
    "",
    "40 Larch Street",
    "M5T 1G8",
    43.652842,
    -79.396879
  ],
  [
    "ON",
    "Toronto",
    "",
    "458 Queen Street West",
    "M5V 2B4",
    43.648206,
    -79.399558
  ],
  [
    "ON",
    "Toronto",
    "",
    "388 King Street West",
    "M5V 1K2",
    43.646119,
    -79.392514
  ],
  [
    "ON",
    "Toronto",
    "",
    "10 Dundas Street East",
    "M5B 2G9",
    43.656672,
    -79.380474
  ],
  [
    "ON",
    "Toronto",
    "",
    "214 College Street",
    "M5T 3A1",
    43.658824,
    -79.39696
  ],
  [
    "ON",
    "Toronto",
    "",
    "700 Bay Street",
    "M5G 1Z6",
    43.658308,
    -79.385009
  ],
  [
    "ON",
    "Toronto",
    "",
    "20 Dundas Street West",
    "M5G 2C2",
    43.656166,
    -79.383636
  ],
  [
    "ON",
    "Toronto",
    "",
    "20 Queen Street West",
    "M5H 3R3",
    43.652477,
    -79.380628
  ],
  [
    "ON",
    "Toronto",
    "",
    "69 Yonge Street",
    "M5E 1K3",
    43.649079,
    -79.377666
  ],
  [
    "ON",
    "Toronto",
    "",
    "65 Front Street East",
    "M5E 1B5",
    43.648375,
    -79.373563
  ],
  [
    "ON",
    "Toronto",
    "",
    "80 Front Street East",
    "M5E 1T4",
    43.649024,
    -79.37316
  ],
  [
    "ON",
    "Toronto",
    "",
    "470 Yonge Street",
    "M4Y 1X5",
    43.662202,
    -79.383587
  ],
  [
    "ON",
    "Toronto",
    "",
    "195 Carlton Street",
    "M5A 2K7",
    43.663556,
    -79.370603
  ],
  [
    "ON",
    "Toronto",
    "",
    "186 Carlton Street",
    "M5A 2K3",
    43.663483,
    -79.372308
  ],
  [
    "ON",
    "Toronto",
    "",
    "75 Victoria Street",
    "M5C 2B1",
    43.651513,
    -79.377343
  ],
  [
    "ON",
    "Toronto",
    "",
    "31 Adelaide Street East",
    "M5C 2J0",
    43.650555,
    -79.377042
  ],
  [
    "ON",
    "Toronto",
    "",
    "20 Adelaide Street East",
    "M5C 2T6",
    43.65076,
    -79.377489
  ],
  [
    "ON",
    "Toronto",
    "",
    "143 Dundas Street West",
    "M5G 1C5",
    43.65527,
    -79.385313
  ],
  [
    "ON",
    "Toronto",
    "",
    "119 Spadina Avenue",
    "M5V 2L0",
    43.646932,
    -79.395299
  ],
  [
    "ON",
    "Toronto",
    "",
    "268 Dundas Street East",
    "M5A 1Z9",
    43.658338,
    -79.372247
  ],
  [
    "ON",
    "Toronto",
    "",
    "475 Church Street",
    "M4Y 2C5",
    43.664582,
    -79.38028
  ],
  [
    "ON",
    "Toronto",
    "",
    "546 Church Street",
    "M4Y 2E1",
    43.665371,
    -79.380933
  ],
  [
    "ON",
    "Toronto",
    "",
    "466 Sherbourne Street",
    "M4X 1K2",
    43.666549,
    -79.374622
  ],
  [
    "ON",
    "Toronto",
    "",
    "236 Sherbourne Street",
    "M5A 1Z9",
    43.6581,
    -79.371229
  ],
  [
    "ON",
    "Toronto",
    "",
    "79 Queen Street East",
    "M5C 1R8",
    43.653027,
    -79.375859
  ],
  [
    "ON",
    "Toronto",
    "",
    "7 Hart House Circle",
    "M5S 3H3",
    43.66371,
    -79.394342
  ],
  [
    "ON",
    "Toronto",
    "",
    "56 Wellesley Street West",
    "M5S 2S3",
    43.664621,
    -79.387496
  ],
  [
    "ON",
    "Toronto",
    "",
    "30 Bond Street",
    "M5B 1W8",
    43.652978,
    -79.377579
  ],
  [
    "ON",
    "Ottawa",
    "",
    "120 Metcalfe Street",
    "K1P 5M2",
    45.420291,
    -75.695443
  ],
  [
    "ON",
    "Ottawa",
    "",
    "146 Rideau Street",
    "K1N 5X6",
    45.426685,
    -75.690134
  ],
  [
    "ON",
    "Ottawa",
    "",
    "298 Dalhousie Street",
    "K1N 7E7",
    45.429399,
    -75.691788
  ],
  [
    "ON",
    "Ottawa",
    "",
    "33 York Street",
    "K1N 5S7",
    45.427989,
    -75.693853
  ],
  [
    "ON",
    "Ottawa",
    "",
    "115 Rideau Street",
    "K1N 5X1",
    45.426572,
    -75.691353
  ],
  [
    "ON",
    "Ottawa",
    "",
    "45 Clarence Street",
    "K1N 5P4",
    45.428802,
    -75.694068
  ],
  [
    "ON",
    "Ottawa",
    "",
    "73 York Street",
    "K1N 5T2",
    45.428837,
    -75.692227
  ],
  [
    "ON",
    "Ottawa",
    "",
    "55 ByWard Market Square",
    "K1N 9C3",
    45.42802,
    -75.692707
  ],
  [
    "ON",
    "Ottawa",
    "",
    "226 Bank Street",
    "K2P 1X1",
    45.4169,
    -75.697848
  ],
  [
    "ON",
    "Ottawa",
    "",
    "222 Bank Street",
    "K2P 1X1",
    45.41702,
    -75.697934
  ],
  [
    "ON",
    "Ottawa",
    "",
    "264 Elgin Street",
    "K2P 1M2",
    45.417704,
    -75.690402
  ],
  [
    "ON",
    "Ottawa",
    "",
    "258A Elgin Street",
    "K2P 1L9",
    45.418017,
    -75.690692
  ],
  [
    "ON",
    "Ottawa",
    "",
    "71 Sparks Street",
    "K1P 5A5",
    45.423287,
    -75.696703
  ],
  [
    "ON",
    "Ottawa",
    "",
    "99 Metcalfe Street",
    "K1P 6L7",
    45.420991,
    -75.695521
  ],
  [
    "ON",
    "Ottawa",
    "",
    "344 Slater Street",
    "K1R 7Y3",
    45.417943,
    -75.702542
  ],
  [
    "ON",
    "Ottawa",
    "",
    "215 Slater Street",
    "K1P 5G6",
    45.41953,
    -75.699699
  ],
  [
    "ON",
    "Ottawa",
    "",
    "33 George Street",
    "K1N 8W5",
    45.426841,
    -75.693222
  ],
  [
    "ON",
    "Ottawa",
    "",
    "69 George Street",
    "K1N 1K1",
    45.427359,
    -75.69169
  ],
  [
    "ON",
    "Ottawa",
    "",
    "152 Sparks Street",
    "K1P 5M4",
    45.421987,
    -75.69913
  ],
  [
    "ON",
    "Ottawa",
    "",
    "45 O'Connor Street",
    "K1P 1A4",
    45.421737,
    -75.697778
  ],
  [
    "ON",
    "Ottawa",
    "",
    "111 Albert Street",
    "K1P 1A5",
    45.421541,
    -75.697091
  ],
  [
    "ON",
    "Ottawa",
    "",
    "36 ByWard Market Square",
    "K1N 7A2",
    45.427618,
    -75.69291
  ],
  [
    "ON",
    "Ottawa",
    "",
    "429 MacLaren Street",
    "K2P 0M7",
    45.414187,
    -75.69748
  ],
  [
    "ON",
    "Ottawa",
    "",
    "115 Parent Avenue",
    "K1N 7B5",
    45.429382,
    -75.693754
  ],
  [
    "ON",
    "Hamilton",
    "",
    "79 James Street South",
    "L8P 2Z1",
    43.254123,
    -79.869539
  ],
  [
    "ON",
    "Hamilton",
    "",
    "1 King Street West",
    "L8P 1A4",
    43.256454,
    -79.869436
  ],
  [
    "ON",
    "Hamilton",
    "",
    "126 Main Street East",
    "L8N 3W7",
    43.253835,
    -79.864413
  ],
  [
    "ON",
    "Hamilton",
    "",
    "55 Cannon Street East",
    "L8L 1Z7",
    43.260319,
    -79.864965
  ],
  [
    "ON",
    "Hamilton",
    "",
    "190 King William Street",
    "L8R 1A8",
    43.255265,
    -79.861731
  ],
  [
    "ON",
    "Hamilton",
    "",
    "160 John Street South",
    "L8N 2C4",
    43.252115,
    -79.868403
  ],
  [
    "ON",
    "Hamilton",
    "",
    "174 John Street South",
    "L8N 2C6",
    43.251486,
    -79.868562
  ],
  [
    "ON",
    "Hamilton",
    "",
    "61 Young Street",
    "L8N 1V1",
    43.250816,
    -79.868731
  ],
  [
    "ON",
    "Hamilton",
    "",
    "7 King Street East",
    "L8N 1A1",
    43.256727,
    -79.868707
  ],
  [
    "ON",
    "Hamilton",
    "",
    "21 King Street West",
    "L4P 4W7",
    43.256852,
    -79.870204
  ],
  [
    "ON",
    "Hamilton",
    "",
    "55 York Boulevard",
    "L8N 4E4",
    43.25901,
    -79.870596
  ],
  [
    "ON",
    "Hamilton",
    "",
    "25 Augusta Street",
    "L8N 1P6",
    43.252083,
    -79.869949
  ],
  [
    "ON",
    "Hamilton",
    "",
    "17 Augusta Street",
    "L8N 1P6",
    43.25217,
    -79.870274
  ],
  [
    "ON",
    "Hamilton",
    "",
    "35 King Street East",
    "L8N 4A9",
    43.25644,
    -79.867833
  ],
  [
    "ON",
    "Hamilton",
    "",
    "18 Hess Street South",
    "L8P 3M8",
    43.25854,
    -79.877713
  ],
  [
    "ON",
    "Hamilton",
    "",
    "15 Cannon Street East",
    "L8L 1Z6",
    43.260796,
    -79.866747
  ],
  [
    "ON",
    "London",
    "",
    "251 Dundas Street",
    "N6A 6H9",
    42.98417,
    -81.24636
  ],
  [
    "ON",
    "London",
    "",
    "484 Richmond Street",
    "N6A 3E6",
    42.986298,
    -81.250332
  ],
  [
    "ON",
    "London",
    "",
    "166 Dundas Street",
    "N6A 1G4",
    42.983868,
    -81.249594
  ],
  [
    "ON",
    "London",
    "",
    "551 Richmond Street",
    "N6A 3E9",
    42.988997,
    -81.251127
  ],
  [
    "ON",
    "London",
    "",
    "428 Clarence Street",
    "N6A 3M8",
    42.984806,
    -81.247642
  ],
  [
    "ON",
    "London",
    "",
    "580 Talbot Street",
    "N6A 2T3",
    42.988458,
    -81.254332
  ],
  [
    "ON",
    "London",
    "",
    "122 Carling Street",
    "N6A 1H6",
    42.984037,
    -81.251568
  ],
  [
    "ON",
    "London",
    "",
    "130 King Street",
    "N6A 1C5",
    42.982837,
    -81.250332
  ],
  [
    "ON",
    "London",
    "",
    "359 Talbot Street",
    "N6A 2R5",
    42.981625,
    -81.251292
  ],
  [
    "ON",
    "London",
    "",
    "355 Wellington Street",
    "N6A 3N7",
    42.982534,
    -81.244694
  ],
  [
    "ON",
    "London",
    "",
    "190 Central Avenue",
    "N6A 1M6",
    42.990376,
    -81.252202
  ],
  [
    "ON",
    "London",
    "",
    "255 Queens Avenue",
    "N6A 5R8",
    42.985677,
    -81.246589
  ],
  [
    "ON",
    "London",
    "",
    "103 King Street",
    "N6A 6K1",
    42.981721,
    -81.251547
  ],
  [
    "ON",
    "London",
    "",
    "623 Richmond St",
    "N6A 3G5",
    42.991393,
    -81.251254
  ],
  [
    "ON",
    "London",
    "",
    "458 Queens Avenue",
    "N6B 1X9",
    42.988481,
    -81.238282
  ],
  [
    "ON",
    "London",
    "",
    "209 John Street",
    "N6A 1M6",
    42.991606,
    -81.251651
  ],
  [
    "ON",
    "Waterloo",
    "",
    "6 Princess Street West",
    "N2L 2X8",
    43.466876,
    -80.523377
  ],
  [
    "ON",
    "Waterloo",
    "",
    "133 Weber Street North",
    "N2J 3G9",
    43.471944,
    -80.515218
  ],
  [
    "ON",
    "Waterloo",
    "",
    "115 King Street South",
    "N2J 5A3",
    43.462036,
    -80.521784
  ],
  [
    "ON",
    "Waterloo",
    "",
    "75 King Street South",
    "N2J 1P2",
    43.463721,
    -80.522762
  ],
  [
    "ON",
    "Waterloo",
    "",
    "51 King Street North",
    "N2J 2W9",
    43.466597,
    -80.522951
  ],
  [
    "ON",
    "Waterloo",
    "",
    "4 King Street North",
    "N2J 2W7",
    43.465311,
    -80.522184
  ],
  [
    "ON",
    "Waterloo",
    "",
    "70 Bridgeport Road East",
    "N2J 2J9",
    43.470127,
    -80.516148
  ],
  [
    "ON",
    "Waterloo",
    "",
    "66 Bridgeport Road East",
    "N2J 2J9",
    43.46902,
    -80.516398
  ],
  [
    "ON",
    "Waterloo",
    "",
    "8 Erb Street West",
    "N2L 1S7",
    43.465239,
    -80.522833
  ],
  [
    "ON",
    "Waterloo",
    "",
    "8 William Street East",
    "N2J 1K9",
    43.462237,
    -80.52104
  ],
  [
    "BC",
    "Vancouver",
    "",
    "900 Burrard Street",
    "V6Z 3G5",
    49.281998,
    -123.124346
  ],
  [
    "BC",
    "Vancouver",
    "",
    "375 Water Street",
    "V6B 1B8",
    49.284869,
    -123.110987
  ],
  [
    "BC",
    "Vancouver",
    "",
    "710 Granville Street",
    "V6Z 1E4",
    49.282114,
    -123.118165
  ],
  [
    "BC",
    "Vancouver",
    "",
    "990 Seymour Street",
    "V6B 3L9",
    49.278642,
    -123.12169
  ],
  [
    "BC",
    "Vancouver",
    "",
    "489 Robson Street",
    "V6B 6L9",
    49.280079,
    -123.117461
  ],
  [
    "BC",
    "Vancouver",
    "",
    "1006 Homer Street",
    "V6B 2W9",
    49.277078,
    -123.120121
  ],
  [
    "BC",
    "Vancouver",
    "",
    "1131 Howe Street",
    "V6Z 2L7",
    49.278669,
    -123.12646
  ],
  [
    "BC",
    "Vancouver",
    "",
    "900 Howe Street",
    "V6Z 2M4",
    49.280724,
    -123.122489
  ],
  [
    "BC",
    "Vancouver",
    "",
    "800 Granville Street",
    "V6Z 1K3",
    49.281145,
    -123.119819
  ],
  [
    "BC",
    "Vancouver",
    "",
    "1625 Hornby Street",
    "V6Z 2M2",
    49.275078,
    -123.133506
  ],
  [
    "BC",
    "Vancouver",
    "",
    "338 Helmcken Street",
    "V6B 6C5",
    49.275786,
    -123.121109
  ],
  [
    "BC",
    "Vancouver",
    "",
    "1011 Mainland Street",
    "V6B 5P9",
    49.276562,
    -123.119369
  ],
  [
    "BC",
    "Vancouver",
    "",
    "354 Water Street",
    "V6B 1B6",
    49.284484,
    -123.11021
  ],
  [
    "BC",
    "Vancouver",
    "",
    "1205 Robson Street",
    "V6E 1C2",
    49.286273,
    -123.127097
  ],
  [
    "BC",
    "Vancouver",
    "",
    "1031 Davie Street",
    "V6E 1M5",
    49.279771,
    -123.129926
  ],
  [
    "BC",
    "Vancouver",
    "",
    "1030 Davie Street",
    "V6E 1N2",
    49.279519,
    -123.130102
  ],
  [
    "BC",
    "Vancouver",
    "",
    "1202 Richards Street",
    "V6B 3G2",
    49.275731,
    -123.124231
  ],
  [
    "BC",
    "Vancouver",
    "",
    "1075 Hornby Street",
    "V6Z 2R9",
    49.280033,
    -123.126018
  ],
  [
    "BC",
    "Vancouver",
    "",
    "909 Burrard Street",
    "V6Z 2N2",
    49.282214,
    -123.124929
  ],
  [
    "BC",
    "Vancouver",
    "",
    "580 Bute Street",
    "V6E 3M1",
    49.287845,
    -123.123865
  ],
  [
    "BC",
    "Vancouver",
    "",
    "1123 Mainland Street",
    "V6B 5P2",
    49.275382,
    -123.121136
  ],
  [
    "BC",
    "Vancouver",
    "",
    "1205 Pacific Boulevard",
    "V6Z 2R6",
    49.2741,
    -123.121957
  ],
  [
    "BC",
    "Vancouver",
    "",
    "1088 Cambie Street",
    "V6B 6J5",
    49.274953,
    -123.118655
  ],
  [
    "BC",
    "Vancouver",
    "",
    "701 West Georgia Street",
    "V7Y 1E4",
    49.284072,
    -123.117383
  ],
  [
    "BC",
    "Vancouver",
    "",
    "700 West Pender Street",
    "V6C 1G8",
    49.284654,
    -123.115283
  ],
  [
    "BC",
    "Vancouver",
    "",
    "698 West Hastings Street",
    "V6B 1P1",
    49.285035,
    -123.113829
  ],
  [
    "BC",
    "Vancouver",
    "",
    "1096 Homer Street",
    "V6B 2W9",
    49.276298,
    -123.121429
  ],
  [
    "BC",
    "Vancouver",
    "",
    "179 Keefer Place",
    "V6B 6C1",
    49.279936,
    -123.108137
  ],
  [
    "BC",
    "Vancouver",
    "",
    "663 Abbott Street",
    "V6B 0J4",
    49.27935,
    -123.107835
  ],
  [
    "BC",
    "Vancouver",
    "",
    "830 Thurlow Street",
    "V6E 1W2",
    49.284095,
    -123.125343
  ],
  [
    "BC",
    "Victoria",
    "",
    "735 Broughton Street",
    "V8W 3H2",
    48.423047,
    -123.364187
  ],
  [
    "BC",
    "Victoria",
    "",
    "1199 Government Street",
    "V8W 1T3",
    48.425571,
    -123.367493
  ],
  [
    "BC",
    "Victoria",
    "",
    "1950 Government Street",
    "V8T 4N8",
    48.431393,
    -123.367596
  ],
  [
    "BC",
    "Victoria",
    "",
    "703 Douglas Street",
    "V8W 2B4",
    48.420385,
    -123.365962
  ],
  [
    "BC",
    "Victoria",
    "",
    "1307 Broad Street",
    "V8W 2A8",
    48.426824,
    -123.365943
  ],
  [
    "BC",
    "Victoria",
    "",
    "1420 Quadra Street",
    "V8W 2L1",
    48.427073,
    -123.359109
  ],
  [
    "BC",
    "Victoria",
    "",
    "808 Yates Street",
    "V8W 3S2",
    48.426145,
    -123.361655
  ],
  [
    "BC",
    "Victoria",
    "",
    "685 Humboldt Street",
    "V1W 1A6",
    48.422136,
    -123.366379
  ],
  [
    "BC",
    "Victoria",
    "",
    "1105 Caledonia Avenue",
    "V8T 1E9",
    48.430347,
    -123.352676
  ],
  [
    "BC",
    "Victoria",
    "",
    "1235 Broad Street",
    "V8W 2A4",
    48.426204,
    -123.366101
  ],
  [
    "BC",
    "Victoria",
    "",
    "760 Broughton Street",
    "V8W 1E1",
    48.423664,
    -123.363074
  ],
  [
    "BC",
    "Victoria",
    "",
    "556 Pandora Avenue",
    "V8W 1N7",
    48.428631,
    -123.367568
  ],
  [
    "BC",
    "Victoria",
    "",
    "768 Yates Street",
    "V8W 1L4",
    48.426229,
    -123.362826
  ],
  [
    "BC",
    "Victoria",
    "",
    "533 Fisgard Street",
    "V8W 1R3",
    48.429237,
    -123.368469
  ],
  [
    "BC",
    "Victoria",
    "",
    "1252 Wharf Street",
    "V8W 1T8",
    48.426876,
    -123.370527
  ],
  [
    "BC",
    "Victoria",
    "",
    "818 Douglas Street",
    "V8W 2B6",
    48.422768,
    -123.366126
  ],
  [
    "BC",
    "Victoria",
    "",
    "1117 Wharf Street",
    "V8W 1T7",
    48.42554,
    -123.369693
  ],
  [
    "BC",
    "Victoria",
    "",
    "1015 Balmoral Road",
    "V8T 1A3",
    48.4285,
    -123.355158
  ],
  [
    "BC",
    "Victoria",
    "",
    "810 Humboldt Street",
    "V8V 5B1",
    48.420071,
    -123.362886
  ],
  [
    "BC",
    "Victoria",
    "",
    "512 Fort Street",
    "V8W 1E6",
    48.425118,
    -123.369012
  ],
  [
    "BC",
    "Burnaby",
    "",
    "4827 Kingsway",
    "V5H 4T6",
    49.227544,
    -122.996012
  ],
  [
    "BC",
    "Burnaby",
    "",
    "5172 Kingsway",
    "V5H 2E8",
    49.224889,
    -122.989234
  ],
  [
    "BC",
    "Burnaby",
    "",
    "6515 Bonsor Avenue",
    "V5H 3E8",
    49.225102,
    -122.997148
  ],
  [
    "BC",
    "Burnaby",
    "",
    "6514 Royal Oak Avenue",
    "V5H 3P2",
    49.224395,
    -122.988696
  ],
  [
    "BC",
    "Burnaby",
    "",
    "6200 McKay Avenue",
    "V5H 4L7",
    49.226816,
    -123.003381
  ],
  [
    "BC",
    "Burnaby",
    "",
    "4501 Kingsborough Street",
    "V5H 4V3",
    49.228851,
    -123.005864
  ],
  [
    "BC",
    "Burnaby",
    "",
    "6200 McKay Avenue",
    "V5H 4L8",
    49.226387,
    -123.004237
  ],
  [
    "BC",
    "Burnaby",
    "",
    "4575 Central Boulevard",
    "V5H 4J5",
    49.224201,
    -122.999661
  ],
  [
    "BC",
    "Burnaby",
    "",
    "4464 Beresford Street",
    "V5H 2Y8",
    49.225254,
    -123.003947
  ],
  [
    "BC",
    "Burnaby",
    "",
    "4545 Central Boulevard",
    "V5H 4J1",
    49.225164,
    -122.999822
  ],
  [
    "BC",
    "Burnaby",
    "",
    "6070 Silver Drive",
    "V5H 4J3",
    49.228015,
    -123.002893
  ],
  [
    "BC",
    "Burnaby",
    "",
    "6078 Silver Drive",
    "V5H 0H5",
    49.227856,
    -123.003073
  ],
  [
    "BC",
    "Burnaby",
    "",
    "6125 Sussex Avenue",
    "V5H 4G1",
    49.229128,
    -122.999118
  ],
  [
    "BC",
    "Burnaby",
    "",
    "4460 Beresford Street",
    "V5H 0B8",
    49.225354,
    -123.004168
  ],
  [
    "BC",
    "Richmond",
    "",
    "8111 Ackroyd Road",
    "V6X 3J9",
    49.172269,
    -123.136106
  ],
  [
    "BC",
    "Richmond",
    "",
    "6780 Number 3 Road",
    "V6Y 2C4",
    49.164514,
    -123.136119
  ],
  [
    "BC",
    "Richmond",
    "",
    "5951 Number 3 Road",
    "V6X 2E3",
    49.170848,
    -123.136936
  ],
  [
    "BC",
    "Richmond",
    "",
    "7700 Minoru Gate",
    "V6Y 1R8",
    49.164076,
    -123.141337
  ],
  [
    "BC",
    "Richmond",
    "",
    "7971 Alderbridge Way",
    "V6X 2A4",
    49.177536,
    -123.138348
  ],
  [
    "BC",
    "Richmond",
    "",
    "5668 Hollybridge Way",
    "V7C 4N3",
    49.173552,
    -123.147381
  ],
  [
    "QC",
    "Montreal",
    "",
    "977 rue Sainte-Catherine Ouest",
    "H3B 4W3",
    45.500999,
    -73.572308
  ],
  [
    "QC",
    "Montreal",
    "",
    "3575 Avenue du Parc",
    "H2X 3P9",
    45.510465,
    -73.575004
  ],
  [
    "QC",
    "Montreal",
    "",
    "1356 Rue Sainte-Catherine Ouest",
    "H3G 1P6",
    45.497185,
    -73.57549
  ],
  [
    "QC",
    "Montreal",
    "",
    "5 Complexe Desjardins",
    "H5B 1B4",
    45.507449,
    -73.563516
  ],
  [
    "QC",
    "Montreal",
    "",
    "3515 Boulevard Saint-Laurent",
    "H2X 2T6",
    45.513442,
    -73.571211
  ],
  [
    "QC",
    "Montreal",
    "",
    "402 Rue Saint-Jacques",
    "H2Y 1S1",
    45.501814,
    -73.559815
  ],
  [
    "QC",
    "Montreal",
    "",
    "410 Rue Saint-Jacques",
    "H2Y 1S1",
    45.501649,
    -73.559933
  ],
  [
    "QC",
    "Montreal",
    "",
    "1218 Rue Notre-Dame Ouest",
    "H3C 1K5",
    45.49401,
    -73.563701
  ],
  [
    "QC",
    "Montreal",
    "",
    "100 Rue Sherbrooke Ouest",
    "H2X 1C3",
    45.51342,
    -73.568559
  ],
  [
    "QC",
    "Montreal",
    "",
    "3415 Rue Saint-Urbain",
    "H2X 2N2",
    45.511541,
    -73.570479
  ],
  [
    "QC",
    "Montreal",
    "",
    "1250 Boulevard René-Lévesque Ouest",
    "H3B 4W8",
    45.497405,
    -73.571068
  ],
  [
    "QC",
    "Montreal",
    "",
    "527 Rue Sherbrooke Ouest",
    "H3A 1E3",
    45.506277,
    -73.573065
  ],
  [
    "QC",
    "Montreal",
    "",
    "200 Rue Saint-Paul Ouest",
    "H2Y 1Z9",
    45.502639,
    -73.555217
  ],
  [
    "QC",
    "Montreal",
    "",
    "100 Rue Saint-Paul Ouest",
    "H2Y 1Z5",
    45.504219,
    -73.554387
  ],
  [
    "QC",
    "Montreal",
    "",
    "1501 Avenue McGill College",
    "H3A 3M8",
    45.502386,
    -73.571359
  ],
  [
    "QC",
    "Montreal",
    "",
    "405 Rue Saint-Antoine Ouest",
    "H2Z 2A3",
    45.502592,
    -73.561159
  ],
  [
    "QC",
    "Montreal",
    "",
    "1270 Rue Saint-Alexandre",
    "H3B 3H5",
    45.505201,
    -73.567675
  ],
  [
    "QC",
    "Montreal",
    "",
    "360 Rue Sainte-Catherine Est",
    "H2X 1L7",
    45.513556,
    -73.560408
  ],
  [
    "QC",
    "Montreal",
    "",
    "2002 Rue Mackay",
    "H3G 2J1",
    45.496617,
    -73.578992
  ],
  [
    "QC",
    "Montreal",
    "",
    "1450 Rue Mackay",
    "H3G 2H7",
    45.496365,
    -73.578384
  ],
  [
    "QC",
    "Montreal",
    "",
    "2010 Rue Crescent",
    "H3G 2B8",
    45.497936,
    -73.577798
  ],
  [
    "QC",
    "Montreal",
    "",
    "2020A Rue Crescent",
    "H3G 2B8",
    45.498055,
    -73.57784
  ],
  [
    "QC",
    "Montreal",
    "",
    "1333 Boulevard De Maisonneuve Ouest",
    "H3G 2R9",
    45.498415,
    -73.577399
  ],
  [
    "QC",
    "Montreal",
    "",
    "1201 Boulevard De Maisonneuve Ouest",
    "H3A 1N6",
    45.499997,
    -73.57589
  ],
  [
    "QC",
    "Montreal",
    "",
    "636 Cathcart",
    "H3B 3C4",
    45.502982,
    -73.568648
  ],
  [
    "QC",
    "Montreal",
    "",
    "1412 Rue Sainte-Élisabeth",
    "H2X 1L2",
    45.512313,
    -73.562291
  ],
  [
    "QC",
    "Montreal",
    "",
    "1241 Avenue McGill-College",
    "H3B 5K4",
    45.501726,
    -73.570212
  ],
  [
    "QC",
    "Montreal",
    "",
    "1200 Avenue McGill College",
    "H3B 4G7",
    45.501554,
    -73.570788
  ],
  [
    "QC",
    "Montreal",
    "",
    "1485 Rue Jeanne-Mance",
    "H2X 1Z9",
    45.507945,
    -73.567699
  ],
  [
    "QC",
    "Montreal",
    "",
    "1249 Rue Metcalfe",
    "H3B 2V5",
    45.500546,
    -73.571638
  ],
  [
    "QC",
    "Montreal",
    "",
    "5 Place Ville Marie",
    "H3B 2G2",
    45.50053,
    -73.568973
  ],
  [
    "QC",
    "Montreal",
    "",
    "424 Rue Sainte-Hélène",
    "H2Y 2H1",
    45.500944,
    -73.557725
  ],
  [
    "QC",
    "Montreal",
    "",
    "59 Rue Sainte-Catherine E",
    "H2X 1K5",
    45.51061,
    -73.563396
  ],
  [
    "QC",
    "Montreal",
    "",
    "300 Boulevard De Maisonneuve Est",
    "H2X 3X6",
    45.513642,
    -73.562263
  ],
  [
    "QC",
    "Quebec City",
    "",
    "140 Rue Saint-Jean",
    "G1R 1N7",
    46.807835,
    -71.226281
  ],
  [
    "QC",
    "Quebec City",
    "",
    "145 Rue Saint-Jean",
    "G1R 1N4",
    46.80767,
    -71.225834
  ],
  [
    "QC",
    "Quebec City",
    "",
    "800 Rue d'Youville",
    "G1R 3P4",
    46.812231,
    -71.214755
  ],
  [
    "QC",
    "Quebec City",
    "",
    "905 Rue des Prairies",
    "G1K 3M5",
    46.815384,
    -71.215553
  ],
  [
    "QC",
    "Quebec City",
    "",
    "20 Côte de la Fabrique",
    "G1R 3V9",
    46.814302,
    -71.207288
  ],
  [
    "QC",
    "Quebec City",
    "",
    "810 Avenue Honoré-Mercier",
    "G1R 5N4",
    46.811782,
    -71.215707
  ],
  [
    "QC",
    "Quebec City",
    "",
    "824 Boulevard Charest Est",
    "G1K 8H8",
    46.816002,
    -71.218712
  ],
  [
    "QC",
    "Quebec City",
    "",
    "810 Boulevard Charest Est",
    "G1K 8H8",
    46.815962,
    -71.218842
  ],
  [
    "QC",
    "Quebec City",
    "",
    "300 Rue Saint-Paul",
    "G1K 7R1",
    46.817074,
    -71.211646
  ],
  [
    "QC",
    "Quebec City",
    "",
    "348 Rue Dorchester",
    "G1K 6A2",
    46.814249,
    -71.227397
  ],
  [
    "QC",
    "Quebec City",
    "",
    "850 Rue d'Youville",
    "G1R 3P6",
    46.811927,
    -71.214384
  ],
  [
    "QC",
    "Quebec City",
    "",
    "775 Avenue Honoré-Mercier",
    "G1R 3P4",
    46.812431,
    -71.214946
  ],
  [
    "QC",
    "Quebec City",
    "",
    "432 Rue du Parvis",
    "G1K 6H8",
    46.813637,
    -71.224842
  ],
  [
    "QC",
    "Quebec City",
    "",
    "320 Rue Saint-Joseph Est",
    "G1K 8G5",
    46.81381,
    -71.226353
  ],
  [
    "QC",
    "Quebec City",
    "",
    "296 Rue Saint-Joseph Est",
    "G1K 3B1",
    46.813658,
    -71.226749
  ],
  [
    "QC",
    "Quebec City",
    "",
    "380 Rue Dorchester",
    "G1K 9J9",
    46.813801,
    -71.226946
  ],
  [
    "QC",
    "Quebec City",
    "",
    "265 Rue de la Couronne",
    "G1K 6E1",
    46.816353,
    -71.226023
  ],
  [
    "QC",
    "Quebec City",
    "",
    "1180 Rue D'Artigny",
    "G1R 3N8",
    46.807146,
    -71.215835
  ],
  [
    "QC",
    "Quebec City",
    "",
    "310 Rue Saint-Roch",
    "G1K 6S2",
    46.817896,
    -71.218128
  ],
  [
    "QC",
    "Quebec City",
    "",
    "475 Rue du Parvis",
    "G1K 9H7",
    46.813419,
    -71.222294
  ],
  [
    "QC",
    "Quebec City",
    "",
    "838 Saint-Joachim",
    "G1R 1X1",
    46.811091,
    -71.216493
  ],
  [
    "QC",
    "Quebec City",
    "",
    "655 Grande Allée Est",
    "G1R 2K4",
    46.806387,
    -71.216054
  ],
  [
    "QC",
    "Quebec City",
    "",
    "249 Rue Saint-Paul",
    "G1K 3W5",
    46.816902,
    -71.209731
  ],
  [
    "QC",
    "Quebec City",
    "",
    "815 Rue Saint-Augustin",
    "G1R 3N4",
    46.811073,
    -71.216908
  ],
  [
    "QC",
    "Gatineau",
    "",
    "69 Rue Laurier",
    "J8X 3V7",
    45.43037,
    -75.710305
  ],
  [
    "QC",
    "Gatineau",
    "",
    "9 Rue Laurier",
    "J8X 3X0",
    45.424986,
    -75.715667
  ],
  [
    "QC",
    "Gatineau",
    "",
    "102 Rue Eddy",
    "J8X 2W4",
    45.428134,
    -75.71993
  ],
  [
    "QC",
    "Gatineau",
    "",
    "104 Rue Eddy",
    "J8X 2W5",
    45.428375,
    -75.719951
  ],
  [
    "QC",
    "Gatineau",
    "",
    "106 Rue de l'Hôtel-de-Ville",
    "J8X 4H7",
    45.427455,
    -75.714831
  ],
  [
    "QC",
    "Gatineau",
    "",
    "112 Promenade du Portage",
    "J8X 2K1",
    45.425228,
    -75.717279
  ],
  [
    "QC",
    "Gatineau",
    "",
    "113 Rue de Carillon",
    "J8X 2N4",
    45.433154,
    -75.72408
  ],
  [
    "QC",
    "Gatineau",
    "",
    "114 Promenade du Portage",
    "J8X 2K1",
    45.425247,
    -75.717191
  ],
  [
    "QC",
    "Gatineau",
    "",
    "133 Rue de Notre-Dame-de-l'Île",
    "J8X 3T2",
    45.429895,
    -75.711289
  ],
  [
    "QC",
    "Gatineau",
    "",
    "146 Rue Leduc",
    "J8X 3B1",
    45.430771,
    -75.718396
  ],
  [
    "QC",
    "Gatineau",
    "",
    "152 Rue Montcalm",
    "J8X 2M2",
    45.429356,
    -75.725892
  ],
  [
    "QC",
    "Gatineau",
    "",
    "163 Rue Laval",
    "J8P 5E5",
    45.433652,
    -75.715273
  ],
  [
    "AB",
    "Calgary",
    "",
    "106 3 Avenue SE",
    "T2G 0B6",
    51.050383,
    -114.062281
  ],
  [
    "AB",
    "Calgary",
    "",
    "100 3 Avenue SE",
    "T2G 0B7",
    51.05037,
    -114.062423
  ],
  [
    "AB",
    "Calgary",
    "",
    "1126 Kensington Road NW",
    "T2N 3P3",
    51.052622,
    -114.087784
  ],
  [
    "AB",
    "Calgary",
    "",
    "444 5 Avenue SW",
    "T2P 2T8",
    51.048766,
    -114.071324
  ],
  [
    "AB",
    "Calgary",
    "",
    "555 5 Street SW",
    "T2R 0C8",
    51.042353,
    -114.07385
  ],
  [
    "AB",
    "Calgary",
    "",
    "1016 8 Street SW",
    "T2R 1K2",
    51.043505,
    -114.081239
  ],
  [
    "AB",
    "Calgary",
    "",
    "1210 8 Street SW",
    "T2R 1L3",
    51.041799,
    -114.081274
  ],
  [
    "AB",
    "Calgary",
    "",
    "827 10 Avenue SW",
    "T2R 0B4",
    51.043698,
    -114.080791
  ],
  [
    "AB",
    "Calgary",
    "",
    "320 4 Avenue SW",
    "T2P 2S6",
    51.049735,
    -114.06896
  ],
  [
    "AB",
    "Calgary",
    "",
    "1201 5 Street SW",
    "T2R 0Y6",
    51.041602,
    -114.074406
  ],
  [
    "AB",
    "Calgary",
    "",
    "606 4 Street SW",
    "T2P 1T1",
    51.047465,
    -114.071289
  ],
  [
    "AB",
    "Calgary",
    "",
    "503 4 Avenue SW",
    "T2P 0J7",
    51.049461,
    -114.071738
  ],
  [
    "AB",
    "Calgary",
    "",
    "555 11 Avenue SW",
    "T2R 1P6",
    51.042508,
    -114.073224
  ],
  [
    "AB",
    "Calgary",
    "",
    "237 8 Avenue SE",
    "T2G 5C3",
    51.045282,
    -114.058336
  ],
  [
    "AB",
    "Calgary",
    "",
    "400 5 Avenue SW",
    "T2P 0L6",
    51.048783,
    -114.070776
  ],
  [
    "AB",
    "Calgary",
    "",
    "1111 6 Avenue SW",
    "T2P 5M5",
    51.047894,
    -114.086273
  ],
  [
    "AB",
    "Calgary",
    "",
    "535 10 Street SW",
    "T2P 2B8",
    51.048347,
    -114.086202
  ],
  [
    "AB",
    "Calgary",
    "",
    "935 6 Avenue SW",
    "T2P 1A4",
    51.04786,
    -114.082697
  ],
  [
    "AB",
    "Calgary",
    "",
    "1000 9 Avenue SW",
    "T2P 2Y6",
    51.045333,
    -114.084098
  ],
  [
    "AB",
    "Calgary",
    "",
    "320 11 Avenue SW",
    "T2R 0C5",
    51.042652,
    -114.068473
  ],
  [
    "AB",
    "Calgary",
    "",
    "505 3 Street SW",
    "T2P 3E6",
    51.048313,
    -114.070442
  ],
  [
    "AB",
    "Calgary",
    "",
    "219 6 Avenue SE",
    "T2G 0G4",
    51.047191,
    -114.059078
  ],
  [
    "AB",
    "Calgary",
    "",
    "225 Barclay Parade SW",
    "T2P 5C2",
    51.05214,
    -114.070286
  ],
  [
    "AB",
    "Calgary",
    "",
    "115 9 Avenue SE",
    "T2G 0P5",
    51.044274,
    -114.062813
  ],
  [
    "AB",
    "Calgary",
    "",
    "420 2 Street SW",
    "T2P 3K4",
    51.048898,
    -114.066765
  ],
  [
    "AB",
    "Calgary",
    "",
    "831 10 Avenue SW",
    "T2R 0B4",
    51.043704,
    -114.080892
  ],
  [
    "AB",
    "Calgary",
    "",
    "1107 Kensington Road NW",
    "T2N 3P2",
    51.052402,
    -114.086274
  ],
  [
    "AB",
    "Calgary",
    "",
    "107 8 Avenue SE",
    "T2G 0K4",
    51.045386,
    -114.06274
  ],
  [
    "AB",
    "Calgary",
    "",
    "112 8 Avenue SW",
    "T2P 1B3",
    51.045709,
    -114.063821
  ],
  [
    "AB",
    "Calgary",
    "",
    "118 8 Avenue SW",
    "T2P 1B3",
    51.045703,
    -114.064102
  ],
  [
    "AB",
    "Calgary",
    "",
    "222 8 Avenue SW;Stephen Avenue",
    "T2P 1B5",
    51.045774,
    -114.066764
  ],
  [
    "AB",
    "Calgary",
    "",
    "888 7 Avenue SW",
    "T2P 3J3",
    51.047141,
    -114.080657
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10702 Jasper Avenue NW",
    "T5J 3J5",
    53.541086,
    -113.504961
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10217 107 Street NW",
    "T5J 1K1",
    53.543551,
    -113.504244
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10125 109 Street NW",
    "T5J 3P2",
    53.541713,
    -113.508071
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10404 Jasper Avenue NW",
    "T5J 4R5",
    53.541094,
    -113.499498
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10257 105 Street NW",
    "T5J 1E3",
    53.544247,
    -113.500712
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10010 104 Street NW",
    "T5J 0Z1",
    53.539436,
    -113.499476
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10115 104 Street",
    "T5J 0Z9",
    53.541414,
    -113.498998
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10150 104 Street",
    "T5J 1A7",
    53.542034,
    -113.499462
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10164 109 Street NW",
    "T5J 1M7",
    53.541697,
    -113.509861
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10200 102 Avenue NW",
    "T5J 4B7",
    53.543666,
    -113.495028
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10235 101 Street NW",
    "T5J 3E8",
    53.545258,
    -113.493077
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10156 104 Street NW",
    "T5J 1A7",
    53.542269,
    -113.499448
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10266 103 Street NW",
    "T5J 0Y8",
    53.544451,
    -113.497674
  ],
  [
    "AB",
    "Edmonton",
    "",
    "9816 44 Ave",
    "T6E 5E5",
    53.538651,
    -113.497757
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10665 First Edmonton Place, 14th Floor, Jasper Avenue",
    "T5J 3S9",
    53.540584,
    -113.50395
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10104 103 Avenue NW",
    "T5J 0H8",
    53.544989,
    -113.494492
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10155 105 Street NW",
    "T5J 1E2",
    53.542032,
    -113.500786
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10155 102 Street NW",
    "T5J 4G8",
    53.541957,
    -113.494641
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10041 106 Street NW",
    "T5J 1G3",
    53.539948,
    -113.502717
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10505 107 Street NW",
    "T5H 2Y5",
    53.547967,
    -113.504266
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10062 102 Avenue NW",
    "T5J 2Y8",
    53.543692,
    -113.491131
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10111 104 Avenue NW",
    "T5J 4X1",
    53.545505,
    -113.494002
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10132 100 Street NW",
    "T5J 0N8",
    53.541947,
    -113.4907
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10163 109 Street",
    "T5J 3P1",
    53.542426,
    -113.508098
  ],
  [
    "AB",
    "Edmonton",
    "",
    "9749 111 Street NW",
    "T5K 1J7",
    53.535488,
    -113.511884
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10175 101 Street NW",
    "T5J 0H3",
    53.542374,
    -113.493161
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10251 106 Street NW",
    "T5J 1H5",
    53.544145,
    -113.502627
  ],
  [
    "AB",
    "Edmonton",
    "",
    "10515 103 Avenue NW",
    "T5J 4P7",
    53.544306,
    -113.502185
  ]
];

export const caGeneratedAddresses = buildCompactCountryAddresses(
  "ca",
  caGeneratedRegions,
  caCompactTuples,
  {
    countryLabel: text("加拿大", "Canada", "Canada"),
    defaultPhone: "+1 416-555-0100",
    format: "default"
  }
);
