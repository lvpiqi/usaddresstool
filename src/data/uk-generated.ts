import {
  buildCompactCountryAddresses,
  text,
  type CompactAddressTuple
} from "./generated-country-utils";
import type { RegionRecord } from "./countries";

export const ukGeneratedRegions: RegionRecord[] = [
  { code: "ENG", name: text("英格兰", "England", "England") },
  { code: "SCT", name: text("苏格兰", "Scotland", "Scotland") },
  { code: "WLS", name: text("威尔士", "Wales", "Wales") },
  { code: "NIR", name: text("北爱尔兰", "Northern Ireland", "Northern Ireland") }
];

const ukCompactTuples: readonly CompactAddressTuple[] = [
  [
    "ENG",
    "London",
    "",
    "95 Chancery Lane",
    "WC2A 1DT",
    51.515332,
    -0.111743
  ],
  [
    "ENG",
    "London",
    "",
    "12 Gate Street",
    "WC2A 3HP",
    51.517252,
    -0.119179
  ],
  [
    "ENG",
    "London",
    "",
    "6 Little Turnstile",
    "WC1V 7DX",
    51.517347,
    -0.118957
  ],
  [
    "ENG",
    "London",
    "",
    "58 Kingsway",
    "WC2B 6DX",
    51.516338,
    -0.119321
  ],
  [
    "ENG",
    "London",
    "",
    "17 Farringdon Street",
    "EC4A 4AB",
    51.515403,
    -0.104335
  ],
  [
    "ENG",
    "London",
    "",
    "1 Rose Steet",
    "EC4M 7DQ",
    51.515074,
    -0.099733
  ],
  [
    "ENG",
    "London",
    "",
    "39 Bow Street",
    "WC2E 7AU",
    51.512847,
    -0.121217
  ],
  [
    "ENG",
    "London",
    "",
    "26 Furnival Street",
    "EC4A 1JS",
    51.516714,
    -0.110364
  ],
  [
    "ENG",
    "London",
    "",
    "22-25 Bedford Street",
    "WC2E 9EQ",
    51.511122,
    -0.125165
  ],
  [
    "ENG",
    "London",
    "",
    "5-6 Leicester Square",
    "WC2H 7NA",
    51.510934,
    -0.130409
  ],
  [
    "ENG",
    "London",
    "",
    "3 Cranbourn Street",
    "WC2H 7AL",
    51.511245,
    -0.129368
  ],
  [
    "ENG",
    "London",
    "",
    "11-18 Panton Street",
    "SW1Y 4DP",
    51.509566,
    -0.131225
  ],
  [
    "ENG",
    "London",
    "",
    "99 Shaftesbury Avenue",
    "W1D 5DY",
    51.512658,
    -0.130608
  ],
  [
    "ENG",
    "London",
    "",
    "15 Craig's Court",
    "SW1A 2DD",
    51.506728,
    -0.126962
  ],
  [
    "ENG",
    "London",
    "",
    "7 Duncannon Street",
    "WC2N 4JF",
    51.508475,
    -0.126724
  ],
  [
    "ENG",
    "London",
    "",
    "6 Tooley Street",
    "SE1 2SX",
    51.506204,
    -0.087723
  ],
  [
    "ENG",
    "London",
    "",
    "3-4 London Bridge Walk",
    "SE1 9DA",
    51.506149,
    -0.08721
  ],
  [
    "ENG",
    "London",
    "",
    "30 New Bridge Street",
    "EC4V 6BJ",
    51.512429,
    -0.104016
  ],
  [
    "ENG",
    "London",
    "",
    "31 Portugal Street",
    "WC2A 2HF",
    51.514706,
    -0.116842
  ],
  [
    "ENG",
    "London",
    "",
    "69 Aldwych",
    "WC2B 4RR",
    51.513481,
    -0.116523
  ],
  [
    "ENG",
    "London",
    "",
    "124 High Holborn",
    "WC1V 6AN",
    51.517658,
    -0.121039
  ],
  [
    "ENG",
    "London",
    "",
    "129-133 Kingsway",
    "WC2B 6NH",
    51.517372,
    -0.120641
  ],
  [
    "ENG",
    "London",
    "",
    "112 High Holborn",
    "WC1V 6JS",
    51.517788,
    -0.119722
  ],
  [
    "ENG",
    "London",
    "",
    "15 Heddon Street",
    "W1B 4BF",
    51.510859,
    -0.139517
  ],
  [
    "ENG",
    "London",
    "",
    "6 Belgrave Mews West",
    "SW1X 8HT",
    51.498442,
    -0.155855
  ],
  [
    "ENG",
    "London",
    "",
    "19-21 Palace Street",
    "SW1E 5HS",
    51.498775,
    -0.141226
  ],
  [
    "ENG",
    "London",
    "",
    "39-41 Palace Street",
    "SW1E 5HN",
    51.49855,
    -0.140252
  ],
  [
    "ENG",
    "London",
    "",
    "314-316 Vauxhall Bridge Road",
    "SW1V 1AA",
    51.495729,
    -0.141934
  ],
  [
    "ENG",
    "London",
    "",
    "318 Vauxhall Bridge Road",
    "SW1V 1AA",
    51.495775,
    -0.141963
  ],
  [
    "ENG",
    "London",
    "",
    "10 Cardinal Walk, Cardinal Place",
    "SW1E 5JE",
    51.497613,
    -0.141007
  ],
  [
    "ENG",
    "London",
    "",
    "2 Shepherd Market",
    "W1J 7QA",
    51.506295,
    -0.146163
  ],
  [
    "ENG",
    "London",
    "",
    "6 Raphael Street",
    "SW7 1DL",
    51.500938,
    -0.162901
  ],
  [
    "ENG",
    "London",
    "",
    "1 Lower Belgrave Street",
    "SW1W 0NR",
    51.495629,
    -0.146035
  ],
  [
    "ENG",
    "London",
    "",
    "43 Buckingham Palace Road",
    "SW1W 0PP",
    51.498124,
    -0.143429
  ],
  [
    "ENG",
    "London",
    "",
    "38 Stratton Street",
    "W1J 8LT",
    51.507967,
    -0.143608
  ],
  [
    "ENG",
    "London",
    "",
    "1 Gillingham Street",
    "SW1V 1HN",
    51.494038,
    -0.140935
  ],
  [
    "ENG",
    "London",
    "",
    "15 Cardinal Walk",
    "SW1E 5JE",
    51.497441,
    -0.140767
  ],
  [
    "ENG",
    "London",
    "",
    "17 Cardinal Walk",
    "SW1E 5JE",
    51.497635,
    -0.140221
  ],
  [
    "ENG",
    "London",
    "",
    "25 Wilton Road",
    "SW1V 1LW",
    51.495038,
    -0.142477
  ],
  [
    "ENG",
    "London",
    "",
    "38 Buckingham Palace Road",
    "SW1W 0RE",
    51.49721,
    -0.144691
  ],
  [
    "ENG",
    "London",
    "",
    "50-52 Curzon Street",
    "W1J 7UP",
    51.507068,
    -0.145738
  ],
  [
    "ENG",
    "London",
    "",
    "98 Victoria Street",
    "SW1E 5JL",
    51.496857,
    -0.14112
  ],
  [
    "ENG",
    "Manchester",
    "",
    "106 Princess Street",
    "M1 6NG",
    53.474248,
    -2.23742
  ],
  [
    "ENG",
    "Manchester",
    "",
    "113 Deansgate",
    "M3 2BQ",
    53.480862,
    -2.24778
  ],
  [
    "ENG",
    "Manchester",
    "",
    "1-3 Campfield Avenue Arcade",
    "M3 4FH",
    53.476132,
    -2.251028
  ],
  [
    "ENG",
    "Manchester",
    "",
    "1-7 Princess Street",
    "M2 4DF",
    53.48011,
    -2.244787
  ],
  [
    "ENG",
    "Manchester",
    "",
    "90-92 Portland Street",
    "M1 4GX",
    53.477712,
    -2.240103
  ],
  [
    "ENG",
    "Manchester",
    "",
    "2 Oldham Road",
    "M4 5FE",
    53.484814,
    -2.232433
  ],
  [
    "ENG",
    "Manchester",
    "",
    "57 Hilton Street",
    "M1 2EJ",
    53.481122,
    -2.231494
  ],
  [
    "ENG",
    "Manchester",
    "",
    "253 Deansgate",
    "M3 4EN",
    53.476409,
    -2.249664
  ],
  [
    "ENG",
    "Manchester",
    "",
    "41 Hilton Street",
    "M1 2EE",
    53.481909,
    -2.232204
  ],
  [
    "ENG",
    "Manchester",
    "",
    "29 Bloom Street",
    "M1 3JE",
    53.477443,
    -2.237302
  ],
  [
    "ENG",
    "Manchester",
    "",
    "12 Gore Street",
    "M1 3AQ",
    53.479582,
    -2.233942
  ],
  [
    "ENG",
    "Manchester",
    "",
    "33-37 Swan Street",
    "M4 5JZ",
    53.485391,
    -2.234424
  ],
  [
    "ENG",
    "Manchester",
    "",
    "31 Swan Street",
    "M4 5JZ",
    53.485348,
    -2.234325
  ],
  [
    "ENG",
    "Manchester",
    "",
    "111 Portland Street",
    "M1 6DN",
    53.476981,
    -2.24079
  ],
  [
    "ENG",
    "Manchester",
    "",
    "11 Quay Street",
    "M3 3BB",
    53.4783,
    -2.250497
  ],
  [
    "ENG",
    "Manchester",
    "",
    "30 Cross Street",
    "M2 7AQ",
    53.481809,
    -2.24473
  ],
  [
    "ENG",
    "Manchester",
    "",
    "42 Cross Street",
    "M2 7AR",
    53.481519,
    -2.244841
  ],
  [
    "ENG",
    "Manchester",
    "",
    "11-12 Albert Square",
    "M2 5HD",
    53.479238,
    -2.246106
  ],
  [
    "ENG",
    "Birmingham",
    "",
    "125 Colmore Row",
    "B3 3AU",
    52.480435,
    -1.902178
  ],
  [
    "ENG",
    "Birmingham",
    "",
    "1 Newhall Street",
    "B3 3NH",
    52.481184,
    -1.901277
  ],
  [
    "ENG",
    "Birmingham",
    "",
    "34 Bennett's Hill",
    "B2 5SN",
    52.48043,
    -1.900345
  ],
  [
    "ENG",
    "Birmingham",
    "",
    "39-40 Temple Street",
    "B2 5DP",
    52.480121,
    -1.899062
  ],
  [
    "ENG",
    "Birmingham",
    "",
    "5A Ethel Street",
    "B2 4BG",
    52.479144,
    -1.901256
  ],
  [
    "ENG",
    "Birmingham",
    "",
    "133 Corporation Street",
    "B4 6PH",
    52.482501,
    -1.894413
  ],
  [
    "ENG",
    "Birmingham",
    "",
    "25 Martineau Place",
    "B2 4UH",
    52.480468,
    -1.895523
  ],
  [
    "ENG",
    "Birmingham",
    "",
    "33 Cannon Street",
    "B2 5EE",
    52.479801,
    -1.898228
  ],
  [
    "ENG",
    "Birmingham",
    "",
    "84 Hill Street",
    "B5 4AB",
    52.477528,
    -1.901332
  ],
  [
    "ENG",
    "Birmingham",
    "",
    "22 Holloway Circus Queensway",
    "B1 1EG",
    52.475023,
    -1.899592
  ],
  [
    "ENG",
    "Birmingham",
    "",
    "37-38 Horse Fair",
    "B1 1DA",
    52.475146,
    -1.89929
  ],
  [
    "ENG",
    "Birmingham",
    "",
    "1 Hinckley Street",
    "B5 4EB",
    52.476434,
    -1.898006
  ],
  [
    "ENG",
    "Birmingham",
    "",
    "1 Theatre Approach",
    "B5 4EJ",
    52.476347,
    -1.897912
  ],
  [
    "ENG",
    "Birmingham",
    "",
    "76 Smallbrook Queensway",
    "B5 4EG",
    52.47621,
    -1.897598
  ],
  [
    "ENG",
    "Birmingham",
    "",
    "80 Smallbrook Queensway",
    "B5 4LJ",
    52.476306,
    -1.897403
  ],
  [
    "ENG",
    "Birmingham",
    "",
    "21 Ladywell Walk",
    "B5 4ST",
    52.475051,
    -1.8967
  ],
  [
    "ENG",
    "Birmingham",
    "",
    "34 Ladywell Walk",
    "B5 4ST",
    52.475806,
    -1.89672
  ],
  [
    "ENG",
    "Birmingham",
    "",
    "2 Bath Passage",
    "B5 4SZ",
    52.475622,
    -1.896748
  ],
  [
    "ENG",
    "Bristol",
    "",
    "57 Queen Square",
    "BS1 4LF",
    51.450792,
    -2.595983
  ],
  [
    "ENG",
    "Bristol",
    "",
    "8B Park Street",
    "BS1 5HR",
    51.453481,
    -2.601185
  ],
  [
    "ENG",
    "Bristol",
    "",
    "6 Quakers Friars",
    "BS1 3BU",
    51.456892,
    -2.587582
  ],
  [
    "ENG",
    "Bristol",
    "",
    "5 Broadmead Gallery",
    "BS1 3XB",
    51.456773,
    -2.590227
  ],
  [
    "ENG",
    "Bristol",
    "",
    "25 Union Gallery",
    "BS1 3XD",
    51.456416,
    -2.589977
  ],
  [
    "ENG",
    "Bristol",
    "",
    "12 Castle Gallery",
    "BS1 3XD",
    51.456305,
    -2.590347
  ],
  [
    "ENG",
    "Bristol",
    "",
    "16 Castle Gallery",
    "BS1 3XE",
    51.456111,
    -2.590228
  ],
  [
    "ENG",
    "Bristol",
    "",
    "11 St Augustine's Parade",
    "BS1 4UT",
    51.453102,
    -2.598195
  ],
  [
    "ENG",
    "Bristol",
    "",
    "32 George White Street",
    "BS1 3BF",
    51.458535,
    -2.585123
  ],
  [
    "ENG",
    "Bristol",
    "",
    "47 High Street",
    "BS1 2AZ",
    51.454798,
    -2.592967
  ],
  [
    "ENG",
    "Bristol",
    "",
    "16-20 Corn Street",
    "BS1 1JX",
    51.454302,
    -2.592906
  ],
  [
    "ENG",
    "Bristol",
    "",
    "43-45 Corn Street",
    "BS1 1HT",
    51.454461,
    -2.594473
  ],
  [
    "ENG",
    "Bristol",
    "",
    "30 Clare Street",
    "BS1 1YH",
    51.454011,
    -2.595114
  ],
  [
    "ENG",
    "Bristol",
    "",
    "1-27 The Horsefair",
    "BS1 3BB",
    51.458498,
    -2.590917
  ],
  [
    "ENG",
    "Bristol",
    "",
    "51A The Circus",
    "BS1 3BD",
    51.458528,
    -2.584417
  ],
  [
    "ENG",
    "Bristol",
    "",
    "83A Glass House",
    "BS1 3BX",
    51.458172,
    -2.584585
  ],
  [
    "ENG",
    "Leeds",
    "",
    "46 New Briggate",
    "LS1 6NU",
    53.800073,
    -1.541087
  ],
  [
    "ENG",
    "Leeds",
    "",
    "2 Templar Street",
    "LS2 7NU",
    53.800074,
    -1.539273
  ],
  [
    "ENG",
    "Leeds",
    "",
    "3 Bishopgate Street",
    "LS1 5DY",
    53.795409,
    -1.546365
  ],
  [
    "ENG",
    "Leeds",
    "",
    "12 Mill Hill",
    "LS1 5DQ",
    53.795323,
    -1.545817
  ],
  [
    "ENG",
    "Leeds",
    "",
    "48 Albion Street",
    "LS1 6AB",
    53.797485,
    -1.544983
  ],
  [
    "ENG",
    "Leeds",
    "",
    "11 The Headrow",
    "LS1 6PU",
    53.798812,
    -1.540526
  ],
  [
    "ENG",
    "Leeds",
    "",
    "13 The Headrow",
    "LS1 6PU",
    53.798823,
    -1.5407
  ],
  [
    "ENG",
    "Leeds",
    "",
    "6-8 Turks Head Yard",
    "LS1 6HB",
    53.797165,
    -1.542882
  ],
  [
    "ENG",
    "Leeds",
    "",
    "15 South Parade",
    "LS1 5PQ",
    53.798929,
    -1.547618
  ],
  [
    "ENG",
    "Leeds",
    "",
    "28 Park Row",
    "LS1 5JD",
    53.798579,
    -1.547269
  ],
  [
    "ENG",
    "Leeds",
    "",
    "29-35 Great George Street",
    "LS2 3AG",
    53.800711,
    -1.547584
  ],
  [
    "ENG",
    "Leeds",
    "",
    "11 Lower Briggate",
    "LS1 6ER",
    53.795032,
    -1.542685
  ],
  [
    "ENG",
    "Leeds",
    "",
    "43 Merrion Centre",
    "LS2 8PL",
    53.802191,
    -1.544959
  ],
  [
    "ENG",
    "Leeds",
    "",
    "16-18 Woodhouse Lane",
    "LS2 8LX",
    53.801096,
    -1.544678
  ],
  [
    "ENG",
    "Leeds",
    "",
    "116 Albion Street",
    "LS2 8LP",
    53.800356,
    -1.544541
  ],
  [
    "ENG",
    "Leeds",
    "",
    "90 Merrion Street",
    "LS2 8LW",
    53.800952,
    -1.544496
  ],
  [
    "ENG",
    "Liverpool",
    "",
    "81-87 Victoria Street",
    "L1 6DG",
    53.408649,
    -2.983541
  ],
  [
    "ENG",
    "Liverpool",
    "",
    "2-8 James Street",
    "L2 7PQ",
    53.405153,
    -2.991103
  ],
  [
    "ENG",
    "Liverpool",
    "",
    "10 Cumberland Street",
    "L1 6BU",
    53.408081,
    -2.987246
  ],
  [
    "ENG",
    "Liverpool",
    "",
    "24 Stanley Street",
    "L1 6AF",
    53.40728,
    -2.987342
  ],
  [
    "ENG",
    "Liverpool",
    "",
    "27-29 Stanley Street",
    "L1 6AA",
    53.408458,
    -2.988725
  ],
  [
    "ENG",
    "Liverpool",
    "",
    "16 Newington",
    "L1 4ED",
    53.403932,
    -2.977544
  ],
  [
    "ENG",
    "Liverpool",
    "",
    "7 Lime Street",
    "L1 1RJ",
    53.408425,
    -2.978608
  ],
  [
    "ENG",
    "Liverpool",
    "",
    "1 Hanover Street",
    "L1 3DW",
    53.402829,
    -2.98552
  ],
  [
    "ENG",
    "Liverpool",
    "",
    "43-45 Fleet Street",
    "L1 4AR",
    53.402938,
    -2.979744
  ],
  [
    "ENG",
    "Liverpool",
    "",
    "85 Bold Street",
    "L1 4HF",
    53.402531,
    -2.976929
  ],
  [
    "ENG",
    "Liverpool",
    "",
    "18 Wood Street",
    "L1 4AQ",
    53.403717,
    -2.980767
  ],
  [
    "ENG",
    "Liverpool",
    "",
    "43 Bold Street",
    "L1 4EU",
    53.403259,
    -2.978417
  ],
  [
    "ENG",
    "Liverpool",
    "",
    "28 Mount Pleasant",
    "L3 5SA",
    53.40451,
    -2.976539
  ],
  [
    "ENG",
    "Liverpool",
    "",
    "29 North John Street",
    "L2 6RG",
    53.406432,
    -2.988523
  ],
  [
    "ENG",
    "Liverpool",
    "",
    "42 Whitechapel",
    "L1 6DZ",
    53.406895,
    -2.984871
  ],
  [
    "ENG",
    "Liverpool",
    "",
    "32 Seel Street",
    "L1 4BE",
    53.402863,
    -2.981807
  ],
  [
    "ENG",
    "Cambridge",
    "",
    "19 Bridge Street",
    "CB2 1UF",
    52.208916,
    0.118114
  ],
  [
    "ENG",
    "Cambridge",
    "",
    "17 Bridge Street",
    "CB2 1UF",
    52.208865,
    0.118205
  ],
  [
    "ENG",
    "Cambridge",
    "",
    "2 Quayside",
    "CB5 8AB",
    52.209973,
    0.117209
  ],
  [
    "ENG",
    "Cambridge",
    "",
    "57-58 St Andrew's Street",
    "CB2 3BZ",
    52.204389,
    0.122957
  ],
  [
    "ENG",
    "Cambridge",
    "",
    "68 King Street",
    "CB1 1LN",
    52.207306,
    0.12444
  ],
  [
    "ENG",
    "Cambridge",
    "",
    "37 St Andrew's Street",
    "CB2 3AR",
    52.203079,
    0.123733
  ],
  [
    "ENG",
    "Cambridge",
    "",
    "38-39 Saint Andrew's Street",
    "CB2 3AR",
    52.202878,
    0.123495
  ],
  [
    "ENG",
    "Cambridge",
    "",
    "2-4 King Street",
    "CB1 1LN",
    52.207231,
    0.1217
  ],
  [
    "ENG",
    "Cambridge",
    "",
    "12 Jesus Lane",
    "CB5 8BA",
    52.208365,
    0.120109
  ],
  [
    "ENG",
    "Cambridge",
    "",
    "3-8 Downing Street",
    "CB2 3DS",
    52.203369,
    0.123156
  ],
  [
    "ENG",
    "Cambridge",
    "",
    "10 Guildhall Street",
    "CB2 3NH",
    52.204532,
    0.119923
  ],
  [
    "ENG",
    "Cambridge",
    "",
    "1 Guildhall Place",
    "CB2 3AE",
    52.204403,
    0.120112
  ],
  [
    "ENG",
    "Cambridge",
    "",
    "71 Trumpington Street",
    "CB2 1RJ",
    52.202448,
    0.117608
  ],
  [
    "ENG",
    "Cambridge",
    "",
    "68 Trumpington Street",
    "CB2 1RG",
    52.202651,
    0.117539
  ],
  [
    "ENG",
    "Oxford",
    "",
    "102-104 St Aldate's",
    "OX1 1ZZ",
    51.75101,
    -1.257363
  ],
  [
    "ENG",
    "Oxford",
    "",
    "40 Holywell Street",
    "OX1 3SP",
    51.75508,
    -1.254321
  ],
  [
    "ENG",
    "Oxford",
    "",
    "52 Broad Street",
    "OX1 3BB",
    51.754595,
    -1.255663
  ],
  [
    "ENG",
    "Oxford",
    "",
    "3A St Michael's Street",
    "OX1 2DR",
    51.753402,
    -1.25917
  ],
  [
    "ENG",
    "Oxford",
    "",
    "29-31 George Street",
    "OX1 2AY",
    51.753617,
    -1.260351
  ],
  [
    "ENG",
    "Oxford",
    "",
    "100-101 Gloucester Green",
    "OX1 2DF",
    51.754311,
    -1.261451
  ],
  [
    "ENG",
    "Oxford",
    "",
    "28-32 St Michael's Street",
    "OX1 2EB",
    51.753268,
    -1.260381
  ],
  [
    "ENG",
    "Oxford",
    "",
    "77-79 George Street",
    "OX1 2BQ",
    51.753451,
    -1.26333
  ],
  [
    "ENG",
    "Oxford",
    "",
    "129 High Street",
    "OX1 4DF",
    51.75174,
    -1.256298
  ],
  [
    "ENG",
    "Oxford",
    "",
    "48-51 Broad Street",
    "OX1 3BQ",
    51.754633,
    -1.255509
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "50 Lothian Road",
    "EH3 9BY",
    55.947497,
    -3.206585
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "88 Lothian Road",
    "EH3 9BZ",
    55.946456,
    -3.20616
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "1-3 West Register Street",
    "EH2 2AA",
    55.953673,
    -3.190194
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "202 Rose Street",
    "EH2 4AZ",
    55.951301,
    -3.205196
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "167 Rose Street",
    "EH2 4LS",
    55.951451,
    -3.205314
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "64 South Bridge",
    "EH1 1LS",
    55.947449,
    -3.185966
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "121 Hanover Street",
    "EH2 1DJ",
    55.954778,
    -3.197613
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "31 Jeffrey Street",
    "EH1 1DH",
    55.951207,
    -3.185087
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "19 West Register Street",
    "EH2 2AA",
    55.953795,
    -3.190484
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "46 St Mary's Street",
    "EH1 1SX",
    55.949706,
    -3.183345
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "61 Leith Street",
    "EH1 3AU",
    55.956262,
    -3.185901
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "82 High Street",
    "EH1 1LL",
    55.950041,
    -3.187301
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "1 Infirmary Street",
    "EH1 1LT",
    55.948068,
    -3.186197
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "549 Castlehill",
    "EH1 2ND",
    55.949029,
    -3.195604
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "2-4 St Stephen Street",
    "EH3 5AL",
    55.957476,
    -3.207121
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "20 Young Street",
    "EH2 4JB",
    55.952743,
    -3.206009
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "8 Young Street",
    "EH2 4JB",
    55.952964,
    -3.204715
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "2 Nicolson Street",
    "EH8 9DH",
    55.947135,
    -3.185794
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "39 Thistle Street",
    "EH2 1DY",
    55.954118,
    -3.198982
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "54 South Bridge",
    "EH1 1YS",
    55.947893,
    -3.185915
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "71 Cowgate",
    "EH1 1JW",
    55.948183,
    -3.191584
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "73 Cowgate",
    "EH1 1JW",
    55.948171,
    -3.191479
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "3-5 Infirmary Street",
    "EH1 1LT",
    55.948098,
    -3.186
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "10 Drummond Street",
    "EH8 9TU",
    55.947212,
    -3.185499
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "6A Nicolson Street",
    "EH8 9DH",
    55.947071,
    -3.185744
  ],
  [
    "SCT",
    "Edinburgh",
    "",
    "7 Nicolson Square",
    "EH8 9BH",
    55.946161,
    -3.185979
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "393 Sauchiehall Street",
    "G2 3HU",
    55.865837,
    -4.26794
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "2 St Vincent Place",
    "G1 2DH",
    55.861065,
    -4.251762
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "30 Renfrew Street",
    "G2 3BW",
    55.865297,
    -4.255093
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "38 Sauchiehall Street",
    "G2 3AH",
    55.864467,
    -4.254306
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "97 Hope Street",
    "G2 6LL",
    55.860488,
    -4.259029
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "17 Hope Street",
    "G2 6AB",
    55.858964,
    -4.259444
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "260-292 Argyle Street",
    "G2 8QW",
    55.858805,
    -4.259932
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "188-190 Argyle Street",
    "G2 8HA",
    55.858493,
    -4.257334
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "22-28 Renfield Lane",
    "G2 6PH",
    55.861134,
    -4.258026
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "9 Gordon Street",
    "G1 3PL",
    55.860284,
    -4.25479
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "147 Buchanan Street",
    "G1 2JX",
    55.86139,
    -4.254026
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "93 St Vincent Street",
    "G2 5TF",
    55.86137,
    -4.25649
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "58 Dundas Street",
    "G1 2AQ",
    55.863209,
    -4.251652
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "6 North Court",
    "G1 2DP",
    55.860765,
    -4.252512
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "36 Bell Street",
    "G1 1LG",
    55.85793,
    -4.244748
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "71-73 Albion Street",
    "G1 1NY",
    55.858162,
    -4.244658
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "57 Cochrane Street",
    "G1 1HL",
    55.86047,
    -4.249004
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "13 George Square",
    "G2 1DY",
    55.86077,
    -4.251372
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "116 Ingram Street",
    "G1 1EJ",
    55.85969,
    -4.246148
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "9 Dundas Street",
    "G1 2AH",
    55.862228,
    -4.2525
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "44 Candleriggs",
    "G1 1LD",
    55.858069,
    -4.245688
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "80 Glassford Street",
    "G1 1UR",
    55.859389,
    -4.248468
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "76 Glassford Street",
    "G1 1UP",
    55.859142,
    -4.248607
  ],
  [
    "SCT",
    "Glasgow",
    "",
    "83 Hutcheson Street",
    "G1 1SH",
    55.85913,
    -4.2481
  ],
  [
    "SCT",
    "Aberdeen",
    "",
    "13 Hadden Street",
    "AB11 6NU",
    57.145968,
    -2.0978
  ],
  [
    "SCT",
    "Aberdeen",
    "",
    "61 The Green",
    "AB11 6NY",
    57.14584,
    -2.099409
  ],
  [
    "SCT",
    "Aberdeen",
    "",
    "167 Union Street",
    "AB11 6BB",
    57.145384,
    -2.102268
  ],
  [
    "SCT",
    "Aberdeen",
    "",
    "367 Union Street",
    "AB11 6BT",
    57.143828,
    -2.10789
  ],
  [
    "SCT",
    "Aberdeen",
    "",
    "53 Belmont Street",
    "AB10 1JS",
    57.147432,
    -2.102148
  ],
  [
    "SCT",
    "Aberdeen",
    "",
    "1 Belmont Street",
    "AB10 1JR",
    57.146269,
    -2.100966
  ],
  [
    "SCT",
    "Aberdeen",
    "",
    "36-40 Market Street",
    "AB11 5PL",
    57.145878,
    -2.096469
  ],
  [
    "SCT",
    "Aberdeen",
    "",
    "77-79 Skene Street",
    "AB10 1QD",
    57.147516,
    -2.108224
  ],
  [
    "SCT",
    "Aberdeen",
    "",
    "67-69 Rosemount Viaduct",
    "AB25 1NR",
    57.148273,
    -2.109264
  ],
  [
    "SCT",
    "Aberdeen",
    "",
    "2-4 Upperkirkgate",
    "AB10 1BA",
    57.149153,
    -2.097843
  ],
  [
    "SCT",
    "Aberdeen",
    "",
    "31 Jopp's Lane",
    "AB25 1BX",
    57.151709,
    -2.102155
  ],
  [
    "SCT",
    "Aberdeen",
    "",
    "43-49 John Street",
    "AB25 1LN",
    57.150878,
    -2.103103
  ],
  [
    "SCT",
    "Aberdeen",
    "",
    "28-32 John Street",
    "AB25 1BT",
    57.151389,
    -2.102307
  ],
  [
    "SCT",
    "Aberdeen",
    "",
    "9 Little Belmont Street",
    "AB10 1JG",
    57.14683,
    -2.100655
  ],
  [
    "SCT",
    "Dundee",
    "",
    "9 Seagate",
    "DD1 2EG",
    56.461848,
    -2.967613
  ],
  [
    "SCT",
    "Dundee",
    "",
    "16 Commercial Street",
    "DD1 3EJ",
    56.460945,
    -2.966845
  ],
  [
    "SCT",
    "Dundee",
    "",
    "73-75 Seagate",
    "DD1 2EH",
    56.462153,
    -2.967459
  ],
  [
    "SCT",
    "Dundee",
    "",
    "34-36 Whitehall Crescent",
    "DD1 4AY",
    56.458943,
    -2.969855
  ],
  [
    "SCT",
    "Dundee",
    "",
    "15 Whitehall Street",
    "DD1 4AA",
    56.459209,
    -2.970168
  ],
  [
    "SCT",
    "Dundee",
    "",
    "40 Nethergate",
    "DD1 4ET",
    56.459425,
    -2.971407
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "10-12 Quay Street",
    "CF10 1EA",
    51.479998,
    -3.18096
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "25 Caroline Street",
    "CF10 1FF",
    51.478133,
    -3.175864
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "85-87 Saint Mary Street",
    "CF10 1DW",
    51.477851,
    -3.17804
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "12-14 Queen Street",
    "CF10 2BU",
    51.48151,
    -3.178209
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "33 High Street",
    "CF10 1PU",
    51.480978,
    -3.180593
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "50 Saint Mary Street",
    "CF10 1AD",
    51.477663,
    -3.177234
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "9 Queen Street;The Friary",
    "CF10 2AQ",
    51.482362,
    -3.177903
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "129-139 Queen Street",
    "CF10 2BJ",
    51.483177,
    -3.171874
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "11 Womanby Street",
    "CF10 1BR",
    51.480524,
    -3.181523
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "15 Castle Street",
    "CF10 1BS",
    51.480991,
    -3.181649
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "45 Caroline Street",
    "CF10 1FF",
    51.477634,
    -3.176898
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "54 Tudor Street",
    "CF11 6AJ",
    51.476775,
    -3.186987
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "59-61 Tudor Street",
    "CF11 6AD",
    51.476407,
    -3.186145
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "5 St. John Street",
    "CF10 1GJ",
    51.481229,
    -3.178503
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "8 Duke Street",
    "CF10 1AY",
    51.48128,
    -3.179798
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "4 St. John's Street",
    "CF10 1GJ",
    51.481265,
    -3.178569
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "18-19 Church Street",
    "CF10 1BG",
    51.480319,
    -3.179334
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "38-46 Royal Arcade",
    "CF10 1AE",
    51.478736,
    -3.176177
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "3 Churchill Way",
    "CF10 2DX",
    51.482165,
    -3.172804
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "39-43 Castle Arcade",
    "CF10 1BW",
    51.480882,
    -3.181121
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "6 David Street",
    "CF10 2EH",
    51.479762,
    -3.172347
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "3 Churchill Way",
    "CF10 2HD",
    51.482198,
    -3.172851
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "14 Mill Lane",
    "CF10 1FL",
    51.477814,
    -3.175589
  ],
  [
    "WLS",
    "Cardiff",
    "",
    "19 The Hayes",
    "CF10 1GA",
    51.479309,
    -3.176106
  ],
  [
    "WLS",
    "Swansea",
    "",
    "24-25 Oxford Street",
    "SA1 3AQ",
    51.619024,
    -3.947697
  ],
  [
    "WLS",
    "Swansea",
    "",
    "43 The Kingsway",
    "SA1 5HG",
    51.621147,
    -3.94415
  ],
  [
    "WLS",
    "Swansea",
    "",
    "26 High Street",
    "SA1 1LG",
    51.623119,
    -3.942369
  ],
  [
    "WLS",
    "Swansea",
    "",
    "22-23 Union Street",
    "SA1 5TX",
    51.620268,
    -3.94676
  ],
  [
    "WLS",
    "Swansea",
    "",
    "13 St Helens Road",
    "SA1 4AW",
    51.618725,
    -3.951386
  ],
  [
    "WLS",
    "Swansea",
    "",
    "39-40 Wind Street",
    "SA1 1EE",
    51.618958,
    -3.938649
  ],
  [
    "WLS",
    "Swansea",
    "",
    "9 Caer Street",
    "SA1 3PP",
    51.619827,
    -3.942151
  ],
  [
    "WLS",
    "Swansea",
    "",
    "21 Union Street",
    "SA1 3EH",
    51.620212,
    -3.946573
  ],
  [
    "WLS",
    "Swansea",
    "",
    "11 Portland Street",
    "SA1 3DH",
    51.620482,
    -3.945164
  ],
  [
    "WLS",
    "Swansea",
    "",
    "37 The Quadrant Shopping Centre",
    "SA1 3QW",
    51.618647,
    -3.9456
  ],
  [
    "WLS",
    "Swansea",
    "",
    "2 The Kingsway",
    "SA1 5JQ",
    51.619388,
    -3.950521
  ],
  [
    "WLS",
    "Swansea",
    "",
    "4 St Helen's Road",
    "SA1 4AN",
    51.619125,
    -3.950427
  ],
  [
    "WLS",
    "Swansea",
    "",
    "5 Portland Street",
    "SA1 3DH",
    51.62013,
    -3.945281
  ],
  [
    "WLS",
    "Swansea",
    "",
    "165 St Helen's Road",
    "SA1 4DQ",
    51.619081,
    -3.951445
  ],
  [
    "WLS",
    "Newport",
    "",
    "35 High Street",
    "NP20 1GF",
    51.588249,
    -2.997055
  ],
  [
    "WLS",
    "Newport",
    "",
    "53 High Street",
    "NP20 1GA",
    51.589343,
    -2.997345
  ],
  [
    "WLS",
    "Newport",
    "",
    "10-12 Cambrian Road",
    "NP20 4AD",
    51.588945,
    -2.998077
  ],
  [
    "WLS",
    "Newport",
    "",
    "42 Commercial Street",
    "NP20 1WX",
    51.585755,
    -2.994569
  ],
  [
    "WLS",
    "Newport",
    "",
    "149-151 Commercial Street",
    "NP20 1TS",
    51.585869,
    -2.994954
  ],
  [
    "WLS",
    "Newport",
    "",
    "1 Bridge Street",
    "NP20 4UT",
    51.587867,
    -2.996933
  ],
  [
    "WLS",
    "Newport",
    "",
    "63 Clarence Place",
    "NP19 7AB",
    51.590865,
    -2.992867
  ],
  [
    "NIR",
    "Belfast",
    "",
    "2 Donegall Square West",
    "BT1 6JA",
    54.59697,
    -5.931746
  ],
  [
    "NIR",
    "Belfast",
    "",
    "12-14 Church Lane",
    "BT1 4QN",
    54.600085,
    -5.925373
  ],
  [
    "NIR",
    "Belfast",
    "",
    "10 Donegall Square South",
    "BT1 5JD",
    54.595875,
    -5.930599
  ],
  [
    "NIR",
    "Belfast",
    "",
    "17 Ormeau Avenue",
    "BT2 8HD",
    54.592915,
    -5.92896
  ],
  [
    "NIR",
    "Belfast",
    "",
    "17-19 Pottingers Entry",
    "BT1 4DT",
    54.59942,
    -5.926277
  ],
  [
    "NIR",
    "Belfast",
    "",
    "2 Castle Lane",
    "BT1 5DA",
    54.598594,
    -5.928027
  ],
  [
    "NIR",
    "Belfast",
    "",
    "2 Wellington Street",
    "BT1 6HT",
    54.596459,
    -5.932535
  ],
  [
    "NIR",
    "Belfast",
    "",
    "5-6 Donegall Square West",
    "BT1 6JA",
    54.596855,
    -5.931728
  ],
  [
    "NIR",
    "Belfast",
    "",
    "91-93 Royal Avenue",
    "BT1 1FE",
    54.60181,
    -5.931227
  ],
  [
    "NIR",
    "Belfast",
    "",
    "40-46 Donegall Place",
    "BT1 5BB",
    54.598101,
    -5.929977
  ],
  [
    "NIR",
    "Belfast",
    "",
    "48-52 Great Victoria Street",
    "BT12 5AH",
    54.594335,
    -5.935618
  ],
  [
    "NIR",
    "Belfast",
    "",
    "15-21 Howard Street",
    "BT1 6NB",
    54.595938,
    -5.932435
  ],
  [
    "NIR",
    "Belfast",
    "",
    "68 Upper Church Lane",
    "BT1 4QL",
    54.59879,
    -5.924358
  ],
  [
    "NIR",
    "Belfast",
    "",
    "12-16 Bridge Street",
    "BT1 1LS",
    54.600171,
    -5.927392
  ],
  [
    "NIR",
    "Belfast",
    "",
    "64 Ann Street",
    "BT1 4EH",
    54.599411,
    -5.925078
  ],
  [
    "NIR",
    "Belfast",
    "",
    "10 Ann Street",
    "BT1 4EF",
    54.59896,
    -5.927131
  ],
  [
    "NIR",
    "Belfast",
    "",
    "38-42 Upper Arthur Street",
    "BT1 4GH",
    54.597114,
    -5.927533
  ],
  [
    "NIR",
    "Belfast",
    "",
    "34-36 Bedford Street",
    "BT2 7FF",
    54.59445,
    -5.931011
  ],
  [
    "NIR",
    "Belfast",
    "",
    "16 Skipper Street",
    "BT1 2DZ",
    54.600609,
    -5.92566
  ],
  [
    "NIR",
    "Belfast",
    "",
    "62-68 High Street",
    "BT1 2BE",
    54.600409,
    -5.925916
  ],
  [
    "NIR",
    "Belfast",
    "",
    "46 Church Lane",
    "BT1 4QN",
    54.599449,
    -5.924907
  ],
  [
    "NIR",
    "Belfast",
    "",
    "30-42 Waring Street",
    "BT1 2ED",
    54.601608,
    -5.925858
  ],
  [
    "NIR",
    "Belfast",
    "",
    "35-39 Waring Street",
    "BT1 2DY",
    54.601253,
    -5.925593
  ],
  [
    "NIR",
    "Belfast",
    "",
    "2-10 Bridge Street",
    "BT1 1LU",
    54.60059,
    -5.927776
  ],
  [
    "NIR",
    "Belfast",
    "",
    "2-4 Winecellar Entry",
    "BT1 1QN",
    54.600079,
    -5.928416
  ],
  [
    "NIR",
    "Belfast",
    "",
    "3-11 High Street",
    "BT1 2AA",
    54.599328,
    -5.928247
  ],
  [
    "NIR",
    "Derry",
    "",
    "7-9 Abbey Street",
    "BT48 9DN",
    54.998154,
    -7.326323
  ],
  [
    "NIR",
    "Derry",
    "",
    "42 Strand Road",
    "BT48 7PX",
    55.000517,
    -7.321642
  ],
  [
    "NIR",
    "Derry",
    "",
    "33 Shipquay Street",
    "BT48 6DL",
    54.996751,
    -7.320063
  ],
  [
    "NIR",
    "Derry",
    "",
    "10 Magazine Street",
    "BT48 6HH",
    54.996617,
    -7.321885
  ],
  [
    "NIR",
    "Derry",
    "",
    "23 The Diamond",
    "BT48 6HP",
    54.995396,
    -7.322474
  ],
  [
    "NIR",
    "Derry",
    "",
    "1 Water Street",
    "BT48 6BQ",
    54.996188,
    -7.317653
  ],
  [
    "NIR",
    "Londonderry",
    "",
    "2-3 Shipquay Place",
    "BT48 6DH",
    54.996206,
    -7.318795
  ],
  [
    "NIR",
    "Londonderry",
    "",
    "35 Francis Street",
    "BT48 7DT",
    55.000338,
    -7.327059
  ],
  [
    "NIR",
    "Derry",
    "",
    "48 Waterloo Street",
    "BT48 6HF",
    54.997622,
    -7.321795
  ]
];

export const ukGeneratedAddresses = buildCompactCountryAddresses(
  "uk",
  ukGeneratedRegions,
  ukCompactTuples,
  {
    countryLabel: text("英国", "United Kingdom", "United Kingdom"),
    defaultPhone: "+44 20 7000 0000",
    format: "uk"
  }
);
