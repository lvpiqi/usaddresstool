import {
  buildCompactCountryAddresses,
  text,
  type CompactAddressTuple
} from "./generated-country-utils";
import type { RegionRecord } from "./countries";

export const inGeneratedRegions: RegionRecord[] = [
  { code: "MH", name: text("马哈拉施特拉邦", "Maharashtra", "Maharashtra") },
  { code: "DL", name: text("德里", "Delhi", "Delhi") },
  { code: "KA", name: text("卡纳塔克邦", "Karnataka", "Karnataka") },
  { code: "WB", name: text("西孟加拉邦", "West Bengal", "West Bengal") },
  { code: "TS", name: text("特伦甘纳邦", "Telangana", "Telangana") }
];

const inCompactTuples: readonly CompactAddressTuple[] = [
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Cafe Andora, St. Dominic Street",
    "400050",
    19.057344,
    72.827685
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Al Medica, Chapel Road",
    "400050",
    19.050864,
    72.827532
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Good Luck Restaurant, M Kahn Chowk",
    "400050",
    19.051757,
    72.824081
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "J Hearsch and Co, Hill Road",
    "400050",
    19.055169,
    72.82699
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Noble Plus, M Kahn Chowk",
    "400050",
    19.052058,
    72.823884
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Bademiya Seekh Kebab Stall, Tullock Road",
    "400005",
    18.92315,
    72.832511
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Our Lady of Dolours Church (Sonapur Church ), Dr Cawasji Hormusji Street",
    "400002",
    18.943915,
    72.825825
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Real Chemist, New Marine Lines",
    "400020",
    18.941363,
    72.827595
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "135, Marine Drive",
    "400020",
    18.935069,
    72.824284
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Otoki, Chhatrapati Shivaji Maharaj Road",
    "400001",
    18.923906,
    72.833292
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "60, Madame Cama Road",
    "400039",
    18.925409,
    72.8305
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "184, Dimtimkar Road",
    "400008",
    18.966769,
    72.829171
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "193, Backbay Reclamation, Nariman Point",
    "400021",
    18.925359,
    72.821247
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Olympia Coffee House, Shahid Bhagat Singh Marg",
    "400039",
    18.922605,
    72.831281
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "6, Koldongri 1",
    "400069",
    19.112219,
    72.850423
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Guru Nanak Petrol Pump, Mathuradas Vasanji Road",
    "400099",
    19.116142,
    72.856355
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "1st Floor, L.J. Road No.1",
    "400016",
    19.041965,
    72.842906
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Mahesh Lunch Home, Juhu Tara Road",
    "400049",
    19.103666,
    72.826663
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Mahesh Lunch Home, Andheri Kurla Road",
    "400072",
    19.107114,
    72.884323
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "ICICI Bank, Linking Road",
    "400054",
    19.075859,
    72.834475
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Bank of India, Hanuman Road,M.g. Road",
    "400057",
    19.103147,
    72.846788
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Hair Plus Saloon, Hanuman Road",
    "400057",
    19.102999,
    72.845144
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Superdoc Medical, Hanuman Road",
    "400057",
    19.103015,
    72.845331
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "G.B.E.S. Hall, Tilak Vidyalaya Road",
    "400057",
    19.103696,
    72.848889
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "133, Hill Road",
    "400050",
    19.055027,
    72.828382
  ],
  [
    "MH",
    "Mumbai",
    "Maharashtra",
    "Dr Maitreyee Parulekar, opp Sai Mandir Marg, Navpada, Vile Parle E",
    "400057",
    19.096288,
    72.84838
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Chembur Head Post Office, D K Sandu Marg",
    "400071",
    19.056708,
    72.898213
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "251, Sulochana Shetty Marg",
    "400022",
    19.035021,
    72.85946
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "25, Gulmohar Road",
    "400049",
    19.116234,
    72.833963
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Union Bank of India, Tejpal Scheme Road 3",
    "400057",
    19.108013,
    72.849784
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Britannia Cafe, 16 Sprott Road",
    "400038",
    18.932332,
    72.839824
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Cafe Madras, Bhau Daji Road",
    "400019",
    19.027673,
    72.855047
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Tote on the Turf, Rao Khadye Marg",
    "400034",
    18.981972,
    72.823205
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Fition Wines, New Link Road",
    "400053",
    19.117331,
    72.829458
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "210, Dr Dadabhai Naoroji Road",
    "400001",
    18.93697,
    72.833878
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "New Excelsior Cinema, Amit Keshav Nayak Marg",
    "400001",
    18.937673,
    72.833219
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Joseph's Cold Storage, St. John Street",
    "400050",
    19.061647,
    72.828994
  ],
  [
    "MH",
    "Mumbai",
    "Bandra",
    "Suzette, St. John Street",
    "400050",
    19.061651,
    72.829063
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "The Irish House, Dr Ambedkar Road, Bandra West",
    "400050",
    19.061675,
    72.829397
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Rewind The Salon, Dr Ambedkar Road, Bandra West",
    "400050",
    19.061853,
    72.829435
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Solanki Medical Shop, Dr B.R Ambedkar Road, Bandra West",
    "400050",
    19.06271,
    72.829225
  ],
  [
    "MH",
    "Mumbai",
    "Mumbai",
    "Sony Electrical and Hardware, Dr B.R Ambedkar Road, Bandra West",
    "400050",
    19.062364,
    72.829433
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "E-Square Multiplex, Ganeshkhind Road",
    "411016",
    18.537851,
    73.835574
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "Asia Kitchen, Boat Club Road",
    "411001",
    18.538908,
    73.875248
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "Thousand Oaks, East Street",
    "411001",
    18.510421,
    73.879916
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "11 East Street Cafe, East Street",
    "411001",
    18.519942,
    73.880446
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "Starbucks, North Main Road",
    "411001",
    18.539267,
    73.886694
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "Toit brewery and Resturant, East Avenue",
    "411006",
    18.554007,
    73.905144
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "Hutchings High School, Phayre Road",
    "411001",
    18.500656,
    73.881898
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "Atlantis, Vitthal Shivarkar Marg",
    "411013",
    18.490946,
    73.900206
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "Tarkeshwar Shiva Temple, Deccan College Road",
    "411006",
    18.545814,
    73.88207
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "759/60, Prabhat Road",
    "411004",
    18.514076,
    73.840918
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "International Book Service, Deccan",
    "411004",
    18.514957,
    73.842118
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "759/54, Fergusson College Road",
    "411004",
    18.515531,
    73.841835
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "Regal Bakery, Prabhat Road",
    "411004",
    18.514107,
    73.840768
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "ICICI Bank, Bhandarkar Path",
    "411004",
    18.51882,
    73.830977
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "The Four Fountains Spa, Bhandarkar Road",
    "411004",
    18.51677,
    73.836534
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "Kotak Mahindra Bank, Bhandarkar Road",
    "411004",
    18.517529,
    73.837562
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "Shubham Medical, Lane No. 5, Prabhat Road",
    "411004",
    18.513428,
    73.837634
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "Cafe Good Luck, Good Luck Chowk",
    "411004",
    18.5173,
    73.841459
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "Archie's Gallery, Deccan Gymkhana",
    "411004",
    18.517661,
    73.842022
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "IDBI Bank, Apte Road",
    "411004",
    18.517944,
    73.842496
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "Screen-Magic Mobile Media Pvt Ltd., Pashan Road",
    "411007",
    18.54053,
    73.819186
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "The Mobile Store, Paud Road",
    "411038",
    18.510104,
    73.817743
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "Aircel Gallery, Paud Road",
    "411038",
    18.510109,
    73.817813
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "College of Agriculture, Shivaji Nagar",
    "411005",
    18.53198,
    73.844666
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "Sicilia Italian Restaurant & Lounge, Boat Club Road",
    "411001",
    18.539333,
    73.87508
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "Kwality, Vitthal Shivarkar Marg",
    "411018",
    18.491772,
    73.900206
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "Diamond Bakery, Vitthal Rao Shivarkar Marg",
    "411040",
    18.504811,
    73.901192
  ],
  [
    "MH",
    "Pune",
    "Pune",
    "Bhairavnath Mandir, Solapur Road",
    "411040",
    18.506961,
    73.898773
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "19, Kalan Mahal Road",
    "110006",
    28.649429,
    77.233741
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "123, moti",
    "110001",
    28.616971,
    77.226736
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "5A / 7, Ansari Road",
    "110002",
    28.644783,
    77.24417
  ],
  [
    "DL",
    "New Delhi",
    "Connaught Place",
    "Indian Coffee House, Baba Kharak Singh Marg",
    "110001",
    28.630689,
    77.216051
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "Keshav Restaurant, Radial Road 6",
    "110001",
    28.63375,
    77.223083
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "1/8B, Asaf Ali Road",
    "110002",
    28.645436,
    77.225121
  ],
  [
    "DL",
    "New Delhi",
    "Connaught Place",
    "27, Inner Circle",
    "110001",
    28.633861,
    77.221482
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "B-23, Inner Circle",
    "110001",
    28.634263,
    77.21907
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "Kitchen Cafe Roof Top, Main Bazaar",
    "110055",
    28.640988,
    77.21289
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "26/28, Radial Road No.6",
    "110001",
    28.633766,
    77.221324
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "N-96, 2nd Floor, Munshi Lal Building, Connaught Place",
    "110001",
    28.630316,
    77.220653
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "9008, Deshbandhu Gupta Road",
    "110055",
    28.645693,
    77.210853
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "6, Bhagwan Das Road",
    "110001",
    28.622333,
    77.23615
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "5, Barakhamba Road",
    "110001",
    28.627101,
    77.228037
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "6, Pandara Road",
    "110003",
    28.60785,
    77.230067
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "Adyar Ananda Bhavan, Arya Samaj Road",
    "110005",
    28.646589,
    77.195766
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "33, Outer Circle",
    "110001",
    28.635406,
    77.220838
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "23-D, Maulana Azad Road",
    "110011",
    28.6114,
    77.217574
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "16, Pandara Road",
    "110003",
    28.607855,
    77.229619
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "22, Malcha Marg",
    "110021",
    28.602389,
    77.186886
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "23-24, Malcha Marg",
    "110021",
    28.602415,
    77.186845
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "K.D. Taxi Service, Dharam Marg",
    "110021",
    28.602535,
    77.186738
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "Dhanoa Tourist Taxi Service, Dharam Marg",
    "110021",
    28.60217,
    77.187141
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "Salaam Baalak Trust Office, Gali Chandi Wali",
    "110055",
    28.64189,
    77.21526
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "Fabindia, Radial Road 2",
    "110001",
    28.632172,
    77.21764
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "People's Publishing House, Indira Chowk",
    "110001",
    28.63328,
    77.216878
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "25/32, Middle Circle",
    "110001",
    28.633016,
    77.217392
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "Duli Chand's, Sansad Marg",
    "110001",
    28.629675,
    77.217112
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "Postal Directorate, Sansad Marg",
    "110001",
    28.622511,
    77.212884
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "Ministry of External Affairs, Rajpath",
    "110001",
    28.612928,
    77.205807
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "Ministry of Home Affairs, Rajpath",
    "110001",
    28.614771,
    77.206357
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "20, Ashoka Road",
    "110001",
    28.622039,
    77.21404
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "3, Jantar Mantar Road",
    "110001",
    28.622944,
    77.216637
  ],
  [
    "DL",
    "New Delhi",
    "Central Delhi",
    "Ministry of Housing and Urban Affairs, Maulana Azad Road",
    "110001",
    28.611164,
    77.214585
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "780, Major Somnath Marg",
    "110022",
    28.572677,
    77.173364
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "B-1/12, Safdarjung Enclave",
    "110029",
    28.564714,
    77.189328
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "Lama Kitchen Himalayan Cook House, Hauz Khas Village Road",
    "110017",
    28.553613,
    77.194228
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "48/1, August Kranti Marg",
    "110017",
    28.536615,
    77.21222
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "18, Amrita Shergil Marg",
    "110003",
    28.59318,
    77.21639
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "1, Amrita Shergil Lane",
    "110003",
    28.58997,
    77.215799
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "Newspaper and Magazine Shop, Jawaharlal Nehru University",
    "110067",
    28.549323,
    77.168219
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "Kalkaji, A Block",
    "110019",
    28.543523,
    77.247977
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "Adyar Ananda Bhavan, Green Park Main Market",
    "110016",
    28.557254,
    77.202393
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "Karim's Mughal Palace, Greater Kailash 2",
    "110048",
    28.541499,
    77.240145
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "Whipped, Greater Kailash 2",
    "110048",
    28.538842,
    77.240204
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "Aaga khan, Press Enclave Road",
    "110017",
    28.53027,
    77.222359
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "l-75, Shiv Mandir Marg",
    "110024",
    28.569665,
    77.247253
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "defense Bakery, ,34, Defence Colony Market",
    "110024",
    28.573407,
    77.230713
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "Deewan Bajaj, Green Park Extension",
    "110016",
    28.559756,
    77.206311
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "N.P. Co Education Senior Secondary School, F Mohan Senapati Marg",
    "110021",
    28.584158,
    77.175441
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "71, Khan Market",
    "110003",
    28.599927,
    77.226295
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "124, Benito Juarez Marg",
    "110021",
    28.588261,
    77.168559
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "BogoBazaar.com, Hans Raj Gupta Marg",
    "110048",
    28.548997,
    77.23574
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "The Pinnacle School, D Block, Panchsheel Enclave",
    "110017",
    28.544877,
    77.227959
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "Dr. Amit Mangla, Dr. Sheetal Mangla, Soami Nagar",
    "110017",
    28.543357,
    77.225578
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "Shree Radha Krishna Mandir, A Block Amar Colony",
    "110024",
    28.561387,
    77.240453
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "Indraprastha Gas Station, Tamil Sangam Marg",
    "110022",
    28.567528,
    77.175636
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "4/41, Lajpat Nagar 4",
    "110024",
    28.56392,
    77.241967
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "27, Kautilya Marg",
    "110021",
    28.598383,
    77.19839
  ],
  [
    "DL",
    "New Delhi",
    "South Delhi",
    "4, Tikendrajit Marg",
    "110021",
    28.58374,
    77.189189
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "419, 27th Main Road",
    "560034",
    12.918522,
    77.651842
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "ICICI Bank, Elephant Cave Road",
    "560011",
    12.933109,
    77.583519
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Spencers Express, 7th Cross Road",
    "560071",
    12.959181,
    77.638298
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "107, Kasturba Road",
    "560001",
    12.973754,
    77.595994
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Thom's Bakery, Wheeler Road",
    "560005",
    12.991547,
    77.614181
  ],
  [
    "KA",
    "Bengaluru",
    "Shanthala Nagar",
    "39, Saint Mark's Road",
    "560001",
    12.975632,
    77.601476
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Old Madras Baking Company, Saint Mark's Road",
    "560001",
    12.969738,
    77.600377
  ],
  [
    "KA",
    "Bengaluru",
    "Banglore urban",
    "255, Gubbi Veeranna Road",
    "560009",
    12.97794,
    77.575817
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "14, Lalbagh Road",
    "560027",
    12.955168,
    77.585522
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "KFC, Hosur Road",
    "560095",
    12.934367,
    77.610774
  ],
  [
    "KA",
    "Bengaluru",
    "Vasanth Nagar",
    "19/4, Cunningham Road",
    "560052",
    12.985238,
    77.596748
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "ICICI Bank, local_knowledge",
    "560003",
    12.996974,
    77.567863
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "504, Sampige Road",
    "560003",
    13.004552,
    77.571196
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "71, 11th Main Road, Opp Railway Station, Malleswaram",
    "560003",
    13.001128,
    77.563929
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Shiro, Vittal Mallaya Road",
    "560001",
    12.971852,
    77.596409
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "State Bank of India, Raj Bhavan Road",
    "560001",
    12.98194,
    77.595502
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Nisarga, Nrupathunga Road",
    "560001",
    12.970401,
    77.587425
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "IELTS Test Center, Kasturba Cross Road",
    "560001",
    12.974201,
    77.597045
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Namdhari Fresh, Frazer Town, Madhavaraya Mudaliar Road",
    "560005",
    13.000981,
    77.613895
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Mini Bazaar, Hutchins Main Road",
    "560084",
    13.006855,
    77.624165
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "55, Infantry Road",
    "560001",
    12.981505,
    77.601194
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "31/32, Crescent Rd,Nehru Nagar,Gandhi Nagar",
    "560001",
    12.985247,
    77.580385
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "J C Nagar Post Office, Jayamahal Road",
    "560005",
    13.006983,
    77.592825
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "716, Chinmaya Mission Hospital Road",
    "560038",
    12.978333,
    77.644369
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "ASM Technolgies Limited, Lusane Court, Richmond Road",
    "560025",
    12.965817,
    77.604851
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Sri Ganesh Medicals, 8th Main Road",
    "560055",
    13.007711,
    77.56404
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Shivakumar Medicals & General Store, 27th main",
    "560102",
    12.918083,
    77.651574
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Bangalore Institute of Technology, Krishna Rajendra Road",
    "560004",
    12.955126,
    77.574198
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Kempegowda Institute of Medical Sciences, Krishna Rajendra Road",
    "560004",
    12.956432,
    77.574119
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "MK Retail, Chinmaya Mission Hospital Road",
    "560038",
    12.978762,
    77.644643
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "15/39, Cambridge Road, Halasuru Police Station Road, Halasuru",
    "560008",
    12.969259,
    77.628691
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Total Superstore, 1st Main Road",
    "560010",
    12.982781,
    77.559204
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "143, 1st Cross, 5th Block, Koramangala, Near Nagarjuna Hotel",
    "560095",
    12.933927,
    77.616139
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Adyar Ananda Bhavan, 80 Feet Road, Koramangala",
    "560065",
    12.935803,
    77.614734
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Indian Oil, Rashtriya Vidyalaya Road",
    "560004",
    12.942028,
    77.580286
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "37, Castle Street",
    "560025",
    12.96714,
    77.609448
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Reebok, Hosur Road",
    "560095",
    12.934792,
    77.6113
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Addidas, 11th main road",
    "560011",
    12.932438,
    77.586254
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Forum Cars, Near Forum Mall, Koramangala",
    "560095",
    12.93425,
    77.609922
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Standard Chartered, Hosur Road, Koramangala",
    "560095",
    12.933384,
    77.613241
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Bluestar Infotech Pvt Ltd, 80 Feet Road, Opp Adyar Anand Bhavan, Koramangala",
    "560095",
    12.935412,
    77.614868
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Axis Bank, 80 Feet Road, Koramangala",
    "560095",
    12.93557,
    77.614241
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Sachin's Autoshop, Near BOSCH Back Gate, Koramangala",
    "560095",
    12.936516,
    77.613575
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "State Bank of India, KORAMANGALA BRANCH",
    "560095",
    12.935339,
    77.613838
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "More Supermarket, Adugodi main road",
    "560095",
    12.942315,
    77.615007
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Apollo Pharmacy, 17th b main, 6th block",
    "560095",
    12.937305,
    77.624451
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Namma MTR, K R Road",
    "560070",
    12.92845,
    77.573365
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Navya shree sarees, 17th C Main",
    "560095",
    12.937138,
    77.624139
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Grill and Hog, 27th Main",
    "560102",
    12.92159,
    77.651283
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "55, 6th block koramangala",
    "560095",
    12.936638,
    77.620652
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "100, 5th cross 5th block koramangala",
    "560095",
    12.936544,
    77.620577
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Forum bakery, Adugodi main road",
    "560095",
    12.941858,
    77.615996
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "115, 80 feet road",
    "560095",
    12.935193,
    77.613646
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "161, 3rd Block, T. R. Nagar, 6th Cross, 6th Main",
    "560028",
    12.933397,
    77.566004
  ],
  [
    "KA",
    "Bengaluru",
    "Bengaluru Urban",
    "Rakesh Medicals, 6th Main",
    "560028",
    12.933609,
    77.56614
  ],
  [
    "KA",
    "Mysuru",
    "Mysuru",
    "Hotel Mahesh Prasad, Kanthraj urs road",
    "570004",
    12.295549,
    76.641166
  ],
  [
    "KA",
    "Mysuru",
    "Mysuru",
    "3, Nazarabad Main Road",
    "570010",
    12.309104,
    76.662371
  ],
  [
    "KA",
    "Mysuru",
    "Mysuru",
    "73/1, Guest House Road",
    "570010",
    12.308547,
    76.660358
  ],
  [
    "KA",
    "Mysuru",
    "Mysuru",
    "URS Kars, Kanthraj urs road",
    "570001",
    12.295136,
    76.6415
  ],
  [
    "KA",
    "Mysuru",
    "Mysuru",
    "Saraswathi Bakery, Ambedkar Road",
    "570001",
    12.29696,
    76.642259
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "17, Park Street",
    "700016",
    22.553882,
    88.351821
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "1/1, Ashutosh Chowdhury Road",
    "700019",
    22.534767,
    88.365077
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "63, Rash Behari Avenue",
    "700026",
    22.516956,
    88.348945
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "235/2A, AJC Bose Road",
    "700020",
    22.540946,
    88.354092
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "10/3, Elgin Road",
    "700020",
    22.538062,
    88.351218
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "1A, Russel Street",
    "700071",
    22.55377,
    88.351111
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "1A, Russell Street",
    "700071",
    22.553827,
    88.351127
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "8, Elgin Road",
    "700020",
    22.537826,
    88.352504
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "37, Shyama Prasad Mukherjee Road",
    "700026",
    22.525269,
    88.346642
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "52/D, Radhanath Chowdhury Road",
    "700015",
    22.560363,
    88.379008
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "133/2, Surendra Nath Banerjee Road",
    "700013",
    22.562718,
    88.354114
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "8, Sudder Street",
    "700016",
    22.558151,
    88.35378
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "8, Nellie Sengupta Sarani",
    "700087",
    22.559229,
    88.353124
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "42A, Chittaranjan Avenue",
    "700012",
    22.569763,
    88.358079
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "30, Chittaranjan Avenue",
    "700012",
    22.568078,
    88.357065
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "21/1, Radhanath Chowdhury Road",
    "700015",
    22.557381,
    88.380608
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "52/2B, Hazra Road",
    "700019",
    22.526339,
    88.364159
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "100A, Motilal Nehru Road",
    "700029",
    22.522806,
    88.354456
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "54A, AJC Bose Road",
    "700016",
    22.553101,
    88.363662
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "198, Rajdanga Purbapara RB Connector",
    "700078",
    22.516739,
    88.388253
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "141, Rajdanga Gold Park",
    "700107",
    22.51596,
    88.389109
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "5/2, Seal Lane",
    "700015",
    22.553159,
    88.380201
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "Aqua Java Air, Lake Town Road",
    "700089",
    22.601263,
    88.407547
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "28/9, New Ballygunge Road",
    "700039",
    22.523775,
    88.378192
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "Kolkata Station Bus Terminal, Near Railway Station, Station Rd",
    "700004",
    22.601515,
    88.382206
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "2/2, Council House Street",
    "700001",
    22.569937,
    88.345921
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "10/3, Elgin Lane",
    "700020",
    22.538405,
    88.351314
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "47, Gora Chand Rd",
    "700014",
    22.547021,
    88.368046
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "2A, Suburban Hospital Road",
    "700020",
    22.539183,
    88.347101
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "2, Elgin Lane",
    "700020",
    22.536589,
    88.350951
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "15, Bankim Chatterjee Street",
    "700073",
    22.576097,
    88.363891
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "FabIndia, Allenby Lane",
    "700020",
    22.536083,
    88.351182
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "301, Acharya Jagadish Chandra Bose Road",
    "700009",
    22.572857,
    88.373007
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "10, Middleton Street",
    "700071",
    22.549422,
    88.350584
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "BA-41, 1st Avenue",
    "700064",
    22.59089,
    88.398923
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "18, Armenian Street",
    "700001",
    22.57881,
    88.355684
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "238, Satin Sen Sarani",
    "700054",
    22.581834,
    88.381679
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "11, Chowringhee Lane",
    "700016",
    22.55732,
    88.35338
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "10/B, Harish Mukherjee Road",
    "700025",
    22.537783,
    88.344129
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "17G, Mirza Ghalib Street",
    "700016",
    22.556929,
    88.354753
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "105, Topsia North Road",
    "700046",
    22.546521,
    88.387096
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "4, Lee ROad (OC Ganguly Street)",
    "700020",
    22.5404,
    88.349717
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "57, Park Street",
    "700016",
    22.552851,
    88.352857
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "Nature's Basket, Park St",
    "700016",
    22.552669,
    88.35262
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "75B, Rafi Ahmad Kidwai Road",
    "700016",
    22.55631,
    88.357294
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "Happy Tatto, Fenwick Bazar Street",
    "700087",
    22.559749,
    88.353341
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "4, Royd Street",
    "700016",
    22.552932,
    88.354247
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "4/1, Ho Chi Minh Sarani",
    "700071",
    22.547123,
    88.350839
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "8, Ho Chi Minh Sarani",
    "700071",
    22.547071,
    88.352605
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "41, Chowringhee Road",
    "700071",
    22.549835,
    88.349943
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "6/2, Sudder Street",
    "700016",
    22.556617,
    88.354998
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "1A, Kolkata",
    "700071",
    22.553648,
    88.351095
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "56C, Mirza Ghalib Street",
    "700016",
    22.555102,
    88.353976
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "46, Acharya Jagadish Chandra Bose Road",
    "700071",
    22.542041,
    88.347493
  ],
  [
    "WB",
    "Kolkata",
    "Kolkata",
    "Gariahat Sarbojanin Durgotsab, Ballygunge Gardens",
    "700019",
    22.517351,
    88.366752
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Sri Ramulu, Moosapet Road",
    "500018",
    17.467794,
    78.429381
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Chandrakala (Asian Lakshmikala), Moosapet Road",
    "500018",
    17.467508,
    78.428242
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Spenser's Supermarket, Ameerpet-Fateh Nagar Road",
    "500016",
    17.437656,
    78.448442
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Mythri Restaurant and Bar, Satyam Theatre Road",
    "500082",
    17.43705,
    78.444648
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Mugdha, Road No. 3",
    "500034",
    17.425171,
    78.433279
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "24-Letter-Mantra Organic Superstore, Road No. 12",
    "500034",
    17.410271,
    78.437336
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Plot no 1, Krishna Reddy Nagar",
    "500011",
    17.463489,
    78.473443
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Seven temples, Seven temples road",
    "500011",
    17.462706,
    78.475642
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Home Studio, Road No 14, Banjara Hills",
    "500034",
    17.421797,
    78.432135
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Kotak Bank, Cyber Towers - Madhapur Main Road",
    "500081",
    17.45009,
    78.382606
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Hindu Public School, Sanathnagar",
    "500038",
    17.453126,
    78.441027
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Klaxon IT Pvt Limited, Sbiicm road",
    "500034",
    17.406183,
    78.438809
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Asian Institute of Gastroenterology, Red rose restaurant lane",
    "500082",
    17.421137,
    78.456656
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "State Bank of India, banjara hills",
    "500034",
    17.407262,
    78.440587
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Subway, Sanjeeva Reddy Nagar Colony Main Road",
    "500038",
    17.440823,
    78.446606
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "South Indian Bank, Sri Rama Colony",
    "500081",
    17.440607,
    78.394279
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Himalaya Book World, Nagarjuna Circle Road",
    "500082",
    17.426246,
    78.451138
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "1-7-146, Musheerabad Main Road",
    "500020",
    17.41236,
    78.498461
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Hyderabad Restaurant, Yousufguda Basti",
    "500038",
    17.4363,
    78.432586
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Vijaya Bank, Fever Hospital Road",
    "500044",
    17.39717,
    78.504491
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "CivicCentre.in, ashok nagar",
    "500020",
    17.410178,
    78.489103
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Indian Overseas Bank, Groundfloor, Priya Colony, Gudimalkapur, Mehdipatnam",
    "500028",
    17.38579,
    78.44028
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Gudimalkapur Flower Market, Gudimalkapur Rd, Mehedipatnam",
    "500028",
    17.385336,
    78.434141
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Hanuman Temple, Karwan Rd, Gudimalkapur, Mehedipatnam",
    "500028",
    17.380814,
    78.440821
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "HP Gas Station (Petrol pump), Karwan Rd, Gudimalkapur, Mehedipatnam",
    "500028",
    17.381243,
    78.439194
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Amba Theater, Gudimalkapur Rd, Mehedipatnam",
    "500028",
    17.391644,
    78.441402
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Jaiswal Multi Speciality Hospitals, sriram nagar road",
    "500018",
    17.451097,
    78.422493
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Amazon, Raheja IT Park Road",
    "500081",
    17.441353,
    78.380977
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "ams Semiconductors India Pvt. Ltd., Hitec City, Cyber Pearl",
    "500081",
    17.445132,
    78.376107
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "State Bank of India, Opp Parda Gate King Koti Road",
    "500029",
    17.393727,
    78.481218
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Sanath Nagar Bus Depot, Sanath Nagar Main Road",
    "500018",
    17.45498,
    78.447872
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Airtel, Madhuranagar Main Road",
    "500038",
    17.439025,
    78.438487
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Geosys Enterprise Solutions Pvt. Ltd., Shanthi Nagar Colony",
    "500016",
    17.433363,
    78.448711
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "550, Road No-92",
    "500033",
    17.416032,
    78.416816
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "3, Road No 3",
    "500034",
    17.426312,
    78.438796
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Ratnadeep Supermarket, Raj Bhavan Road",
    "500082",
    17.425524,
    78.456892
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "HDFC Bank, Raj Bhavan Road",
    "500082",
    17.427668,
    78.456862
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "9-1-95/5, Sarojini Devi Road",
    "500003",
    17.440837,
    78.504136
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "194, old mumbai road",
    "500042",
    17.395515,
    78.432049
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Mahankali Police Station, Subash Road",
    "500003",
    17.436026,
    78.49096
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Spar, Greenlands Road",
    "500016",
    17.43038,
    78.45622
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "V M GARDEN, Golconda Road",
    "500028",
    17.379725,
    78.433198
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Zareen Sarees, Rikab Gung RD",
    "500002",
    17.367748,
    78.47421
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "406, Ameerpet Road - Panjagutta Main Road",
    "500016",
    17.43333,
    78.447114
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Chennai shopping mall, Ameerpet Road - Panjagutta Main Road",
    "500016",
    17.433302,
    78.446643
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Masjid e Hanifa, Bone Factory Road",
    "500027",
    17.39214,
    78.504608
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Aqua Cafe, Golnaka Road",
    "500027",
    17.38867,
    78.503685
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "6-3-655/12, Somajiguda Road - Panjagutta Main Road",
    "500082",
    17.420556,
    78.457722
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "HIJAB COLLECTIONS, BADDAM BALREDDY NAGAR",
    "500008",
    17.397971,
    78.416441
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "RELIEF HOSPITAL, BADDAM BALREDDY NAGAR",
    "500008",
    17.398382,
    78.416165
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "G4, Pupplaguda - Shaikpet Rd",
    "500008",
    17.402269,
    78.391838
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "10-2, vijaynagar colony road",
    "500057",
    17.39523,
    78.453825
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "State Bank of India, vijaynagar colony road",
    "500057",
    17.395326,
    78.45456
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "pensionlane, Bowenpally",
    "500011",
    17.462789,
    78.471351
  ],
  [
    "TS",
    "Hyderabad",
    "Hyderabad",
    "Absolute Barbecues (ABs), Jubilee Hills Road No 36",
    "500033",
    17.438357,
    78.397792
  ]
];

export const inGeneratedAddresses = buildCompactCountryAddresses(
  "in",
  inGeneratedRegions,
  inCompactTuples,
  {
    countryLabel: text("印度", "India", "India"),
    defaultPhone: "+91 22 2000 0000",
    format: "india"
  }
);
