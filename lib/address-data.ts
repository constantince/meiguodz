export const US_STATES = [
  { value: "AL", label: "Alabama", labelZh: "阿拉巴马州" },
  { value: "AK", label: "Alaska", labelZh: "阿拉斯加州" },
  { value: "AZ", label: "Arizona", labelZh: "亚利桑那州" },
  { value: "AR", label: "Arkansas", labelZh: "阿肯色州" },
  { value: "CA", label: "California", labelZh: "加利福尼亚州" },
  { value: "CO", label: "Colorado", labelZh: "科罗拉多州" },
  { value: "CT", label: "Connecticut", labelZh: "康涅狄格州" },
  { value: "DE", label: "Delaware", labelZh: "特拉华州" },
  { value: "FL", label: "Florida", labelZh: "佛罗里达州" },
  { value: "GA", label: "Georgia", labelZh: "佐治亚州" },
  { value: "HI", label: "Hawaii", labelZh: "夏威夷州" },
  { value: "ID", label: "Idaho", labelZh: "爱达荷州" },
  { value: "IL", label: "Illinois", labelZh: "伊利诺伊州" },
  { value: "IN", label: "Indiana", labelZh: "印第安纳州" },
  { value: "IA", label: "Iowa", labelZh: "爱荷华州" },
  { value: "KS", label: "Kansas", labelZh: "堪萨斯州" },
  { value: "KY", label: "Kentucky", labelZh: "肯塔基州" },
  { value: "LA", label: "Louisiana", labelZh: "路易斯安那州" },
  { value: "ME", label: "Maine", labelZh: "缅因州" },
  { value: "MD", label: "Maryland", labelZh: "马里兰州" },
  { value: "MA", label: "Massachusetts", labelZh: "马萨诸塞州" },
  { value: "MI", label: "Michigan", labelZh: "密歇根州" },
  { value: "MN", label: "Minnesota", labelZh: "明尼苏达州" },
  { value: "MS", label: "Mississippi", labelZh: "密西西比州" },
  { value: "MO", label: "Missouri", labelZh: "密苏里州" },
  { value: "MT", label: "Montana", labelZh: "蒙大拿州" },
  { value: "NE", label: "Nebraska", labelZh: "内布拉斯加州" },
  { value: "NV", label: "Nevada", labelZh: "内华达州" },
  { value: "NH", label: "New Hampshire", labelZh: "新罕布什尔州" },
  { value: "NJ", label: "New Jersey", labelZh: "新泽西州" },
  { value: "NM", label: "New Mexico", labelZh: "新墨西哥州" },
  { value: "NY", label: "New York", labelZh: "纽约州" },
  { value: "NC", label: "North Carolina", labelZh: "北卡罗来纳州" },
  { value: "ND", label: "North Dakota", labelZh: "北达科他州" },
  { value: "OH", label: "Ohio", labelZh: "俄亥俄州" },
  { value: "OK", label: "Oklahoma", labelZh: "俄克拉荷马州" },
  { value: "OR", label: "Oregon", labelZh: "俄勒冈州" },
  { value: "PA", label: "Pennsylvania", labelZh: "宾夕法尼亚州" },
  { value: "RI", label: "Rhode Island", labelZh: "罗德岛州" },
  { value: "SC", label: "South Carolina", labelZh: "南卡罗来纳州" },
  { value: "SD", label: "South Dakota", labelZh: "南达科他州" },
  { value: "TN", label: "Tennessee", labelZh: "田纳西州" },
  { value: "TX", label: "Texas", labelZh: "得克萨斯州" },
  { value: "UT", label: "Utah", labelZh: "犹他州" },
  { value: "VT", label: "Vermont", labelZh: "佛蒙特州" },
  { value: "VA", label: "Virginia", labelZh: "弗吉尼亚州" },
  { value: "WA", label: "Washington", labelZh: "华盛顿州" },
  { value: "WV", label: "West Virginia", labelZh: "西弗吉尼亚州" },
  { value: "WI", label: "Wisconsin", labelZh: "威斯康星州" },
  { value: "WY", label: "Wyoming", labelZh: "怀俄明州" },
] as const

export type USState = (typeof US_STATES)[number]["value"]

// States with no state sales tax
export const TAX_FREE_STATES: USState[] = ["AK", "DE", "MT", "NH", "OR"]

export type AddressMode = "virtual" | "real"

export type AddressCountryCode =
  | "US"
  | "JP"
  | "GB"
  | "IT"
  | "RU"
  | "AR"
  | "TW"
  | "DE"
  | "ES"
  | "CN"
  | "TR"
  | "CA"
  | "KR"
  | "SG"
  | "NL"
  | "TH"
  | "VN"
  | "AU"
  | "HK"
  | "FR"
  | "MY"
  | "PH"

export interface GeneratedAddress {
  street: string
  city: string
  state: string
  stateCode: string
  zipCode: string
  fullAddress: string
  isReal: boolean
  /** 英国地址在 UI 上显示为郡/邮编等 */
  countryCode?: AddressCountryCode
  /** 非拉丁书写地区：字段对照与本地排版 */
  localeGuide?: import("./address-locale-guide").AddressLocaleGuide;
}

export type AddressRegion =
  | "us"
  | "jp"
  | "gb"
  | "it"
  | "ru"
  | "ar"
  | "tw"
  | "de"
  | "es"
  | "cn"
  | "tr"
  | "ca"
  | "kr"
  | "sg"
  | "nl"
  | "th"
  | "vn"
  | "au"
  | "hk"
  | "fr"
  | "my"
  | "ph"

// ---------- Virtual (fake) address data ----------

const STREET_NAMES = [
  "Main St", "Oak Ave", "Maple Dr", "Cedar Ln", "Pine St",
  "Elm St", "Washington Blvd", "Park Ave", "Lake Dr", "Hill Rd",
  "Forest Way", "River Rd", "Sunset Blvd", "Highland Ave", "Valley Rd",
  "Spring St", "Meadow Ln", "Church St", "Market St", "Walnut St",
  "Birch Dr", "Willow Ct", "Chestnut St", "Laurel Ave", "Magnolia Blvd",
  "Dogwood Ln", "Sycamore St", "Poplar Ave", "Aspen Ct", "Juniper Dr",
]

const STATE_CITIES: Record<string, string[]> = {
  AL: ["Birmingham", "Montgomery", "Huntsville", "Mobile", "Tuscaloosa"],
  AK: ["Anchorage", "Fairbanks", "Juneau", "Sitka", "Ketchikan"],
  AZ: ["Phoenix", "Tucson", "Mesa", "Chandler", "Scottsdale"],
  AR: ["Little Rock", "Fort Smith", "Fayetteville", "Springdale", "Jonesboro"],
  CA: ["Los Angeles", "San Francisco", "San Diego", "Sacramento", "San Jose"],
  CO: ["Denver", "Colorado Springs", "Aurora", "Fort Collins", "Boulder"],
  CT: ["Hartford", "New Haven", "Stamford", "Bridgeport", "Waterbury"],
  DE: ["Wilmington", "Dover", "Newark", "Middletown", "Bear"],
  FL: ["Miami", "Orlando", "Tampa", "Jacksonville", "St. Petersburg"],
  GA: ["Atlanta", "Savannah", "Augusta", "Columbus", "Macon"],
  HI: ["Honolulu", "Hilo", "Kailua", "Pearl City", "Waipahu"],
  ID: ["Boise", "Meridian", "Nampa", "Idaho Falls", "Pocatello"],
  IL: ["Chicago", "Aurora", "Naperville", "Rockford", "Springfield"],
  IN: ["Indianapolis", "Fort Wayne", "Evansville", "South Bend", "Carmel"],
  IA: ["Des Moines", "Cedar Rapids", "Davenport", "Sioux City", "Iowa City"],
  KS: ["Wichita", "Overland Park", "Kansas City", "Topeka", "Olathe"],
  KY: ["Louisville", "Lexington", "Bowling Green", "Owensboro", "Covington"],
  LA: ["New Orleans", "Baton Rouge", "Shreveport", "Lafayette", "Lake Charles"],
  ME: ["Portland", "Lewiston", "Bangor", "South Portland", "Auburn"],
  MD: ["Baltimore", "Columbia", "Germantown", "Silver Spring", "Waldorf"],
  MA: ["Boston", "Worcester", "Springfield", "Cambridge", "Lowell"],
  MI: ["Detroit", "Grand Rapids", "Warren", "Sterling Heights", "Ann Arbor"],
  MN: ["Minneapolis", "St. Paul", "Rochester", "Duluth", "Bloomington"],
  MS: ["Jackson", "Gulfport", "Southaven", "Hattiesburg", "Biloxi"],
  MO: ["Kansas City", "St. Louis", "Springfield", "Columbia", "Independence"],
  MT: ["Billings", "Missoula", "Great Falls", "Bozeman", "Helena"],
  NE: ["Omaha", "Lincoln", "Bellevue", "Grand Island", "Kearney"],
  NV: ["Las Vegas", "Henderson", "Reno", "North Las Vegas", "Sparks"],
  NH: ["Manchester", "Nashua", "Concord", "Derry", "Dover"],
  NJ: ["Newark", "Jersey City", "Paterson", "Elizabeth", "Edison"],
  NM: ["Albuquerque", "Las Cruces", "Rio Rancho", "Santa Fe", "Roswell"],
  NY: ["New York", "Buffalo", "Rochester", "Yonkers", "Syracuse"],
  NC: ["Charlotte", "Raleigh", "Greensboro", "Durham", "Winston-Salem"],
  ND: ["Fargo", "Bismarck", "Grand Forks", "Minot", "West Fargo"],
  OH: ["Columbus", "Cleveland", "Cincinnati", "Toledo", "Akron"],
  OK: ["Oklahoma City", "Tulsa", "Norman", "Broken Arrow", "Edmond"],
  OR: ["Portland", "Salem", "Eugene", "Gresham", "Hillsboro"],
  PA: ["Philadelphia", "Pittsburgh", "Allentown", "Erie", "Reading"],
  RI: ["Providence", "Warwick", "Cranston", "Pawtucket", "East Providence"],
  SC: ["Columbia", "Charleston", "North Charleston", "Mount Pleasant", "Rock Hill"],
  SD: ["Sioux Falls", "Rapid City", "Aberdeen", "Brookings", "Watertown"],
  TN: ["Nashville", "Memphis", "Knoxville", "Chattanooga", "Clarksville"],
  TX: ["Houston", "San Antonio", "Dallas", "Austin", "Fort Worth"],
  UT: ["Salt Lake City", "West Valley City", "Provo", "West Jordan", "Orem"],
  VT: ["Burlington", "South Burlington", "Rutland", "Barre", "Montpelier"],
  VA: ["Virginia Beach", "Norfolk", "Chesapeake", "Richmond", "Newport News"],
  WA: ["Seattle", "Spokane", "Tacoma", "Vancouver", "Bellevue"],
  WV: ["Charleston", "Huntington", "Morgantown", "Parkersburg", "Wheeling"],
  WI: ["Milwaukee", "Madison", "Green Bay", "Kenosha", "Racine"],
  WY: ["Cheyenne", "Casper", "Laramie", "Gillette", "Rock Springs"],
}

const STATE_ZIP_RANGES: Record<string, [number, number]> = {
  AL: [35004, 36925], AK: [99501, 99950], AZ: [85001, 86556],
  AR: [71601, 72959], CA: [90001, 96162], CO: [80001, 81658],
  CT: [6001, 6928], DE: [19701, 19980], FL: [32004, 34997],
  GA: [30002, 31999], HI: [96701, 96898], ID: [83201, 83876],
  IL: [60001, 62999], IN: [46001, 47997], IA: [50001, 52809],
  KS: [66002, 67954], KY: [40003, 42788], LA: [70001, 71497],
  ME: [3901, 4992], MD: [20601, 21930], MA: [1001, 2791],
  MI: [48001, 49971], MN: [55001, 56763], MS: [38601, 39776],
  MO: [63001, 65899], MT: [59001, 59937], NE: [68001, 69367],
  NV: [88901, 89883], NH: [3031, 3897], NJ: [7001, 8989],
  NM: [87001, 88439], NY: [10001, 14975], NC: [27006, 28909],
  ND: [58001, 58856], OH: [43001, 45999], OK: [73001, 74966],
  OR: [97001, 97920], PA: [15001, 19640], RI: [2801, 2940],
  SC: [29001, 29945], SD: [57001, 57799], TN: [37010, 38589],
  TX: [73301, 79999], UT: [84001, 84784], VT: [5001, 5907],
  VA: [22001, 24658], WA: [98001, 99403], WV: [24701, 26886],
  WI: [53001, 54990], WY: [82001, 83128],
}

// ---------- Real address data (public/commercial buildings, landmarks) ----------

interface RealAddress {
  street: string
  city: string
  stateCode: string
  zipCode: string
}

const REAL_ADDRESSES: Record<string, RealAddress[]> = {
  AL: [
    { street: "600 Dexter Ave", city: "Montgomery", stateCode: "AL", zipCode: "36130" },
    { street: "1 Tranquility Base", city: "Huntsville", stateCode: "AL", zipCode: "35805" },
    { street: "2101 Richard Arrington Jr Blvd N", city: "Birmingham", stateCode: "AL", zipCode: "35203" },
  ],
  AK: [
    { street: "120 4th St", city: "Juneau", stateCode: "AK", zipCode: "99801" },
    { street: "625 C St", city: "Anchorage", stateCode: "AK", zipCode: "99501" },
    { street: "100 Cushman St", city: "Fairbanks", stateCode: "AK", zipCode: "99701" },
  ],
  AZ: [
    { street: "1700 W Washington St", city: "Phoenix", stateCode: "AZ", zipCode: "85007" },
    { street: "845 N Park Ave", city: "Tucson", stateCode: "AZ", zipCode: "85721" },
    { street: "1 E Washington St", city: "Phoenix", stateCode: "AZ", zipCode: "85004" },
  ],
  AR: [
    { street: "500 President Clinton Ave", city: "Little Rock", stateCode: "AR", zipCode: "72201" },
    { street: "1 Capitol Mall", city: "Little Rock", stateCode: "AR", zipCode: "72201" },
    { street: "200 E 8th St", city: "Little Rock", stateCode: "AR", zipCode: "72201" },
  ],
  CA: [
    { street: "350 5th Ave", city: "San Diego", stateCode: "CA", zipCode: "92101" },
    { street: "1 Dr Carlton B Goodlett Pl", city: "San Francisco", stateCode: "CA", zipCode: "94102" },
    { street: "200 N Spring St", city: "Los Angeles", stateCode: "CA", zipCode: "90012" },
    { street: "1315 10th St", city: "Sacramento", stateCode: "CA", zipCode: "95814" },
    { street: "100 Larkin St", city: "San Francisco", stateCode: "CA", zipCode: "94102" },
  ],
  CO: [
    { street: "200 E Colfax Ave", city: "Denver", stateCode: "CO", zipCode: "80203" },
    { street: "100 W 14th Ave Pkwy", city: "Denver", stateCode: "CO", zipCode: "80204" },
    { street: "1 Olympic Plaza", city: "Colorado Springs", stateCode: "CO", zipCode: "80909" },
  ],
  CT: [
    { street: "210 Capitol Ave", city: "Hartford", stateCode: "CT", zipCode: "06106" },
    { street: "1 Landmark Sq", city: "Stamford", stateCode: "CT", zipCode: "06901" },
    { street: "149 Elm St", city: "New Haven", stateCode: "CT", zipCode: "06510" },
  ],
  DE: [
    { street: "411 Legislative Ave", city: "Dover", stateCode: "DE", zipCode: "19901" },
    { street: "800 N French St", city: "Wilmington", stateCode: "DE", zipCode: "19801" },
    { street: "100 W 10th St", city: "Wilmington", stateCode: "DE", zipCode: "19801" },
  ],
  FL: [
    { street: "400 S Orange Ave", city: "Orlando", stateCode: "FL", zipCode: "32801" },
    { street: "1700 Convention Center Dr", city: "Miami Beach", stateCode: "FL", zipCode: "33139" },
    { street: "315 E Robinson St", city: "Orlando", stateCode: "FL", zipCode: "32801" },
    { street: "306 SE 5th Ave", city: "Fort Lauderdale", stateCode: "FL", zipCode: "33301" },
  ],
  GA: [
    { street: "121 Baker St NW", city: "Atlanta", stateCode: "GA", zipCode: "30313" },
    { street: "206 Washington St SW", city: "Atlanta", stateCode: "GA", zipCode: "30334" },
    { street: "1 CNN Center", city: "Atlanta", stateCode: "GA", zipCode: "30303" },
  ],
  HI: [
    { street: "415 S Beretania St", city: "Honolulu", stateCode: "HI", zipCode: "96813" },
    { street: "1525 Bernice St", city: "Honolulu", stateCode: "HI", zipCode: "96817" },
    { street: "2500 Campus Rd", city: "Honolulu", stateCode: "HI", zipCode: "96822" },
  ],
  ID: [
    { street: "700 W State St", city: "Boise", stateCode: "ID", zipCode: "83702" },
    { street: "610 N Julia Davis Dr", city: "Boise", stateCode: "ID", zipCode: "83702" },
    { street: "150 Capitol Blvd", city: "Boise", stateCode: "ID", zipCode: "83702" },
  ],
  IL: [
    { street: "121 N LaSalle St", city: "Chicago", stateCode: "IL", zipCode: "60602" },
    { street: "111 S Michigan Ave", city: "Chicago", stateCode: "IL", zipCode: "60603" },
    { street: "1060 W Addison St", city: "Chicago", stateCode: "IL", zipCode: "60613" },
    { street: "233 S Wacker Dr", city: "Chicago", stateCode: "IL", zipCode: "60606" },
  ],
  IN: [
    { street: "200 E Washington St", city: "Indianapolis", stateCode: "IN", zipCode: "46204" },
    { street: "4790 W 16th St", city: "Indianapolis", stateCode: "IN", zipCode: "46222" },
    { street: "650 W Washington St", city: "Indianapolis", stateCode: "IN", zipCode: "46204" },
  ],
  IA: [
    { street: "1007 E Grand Ave", city: "Des Moines", stateCode: "IA", zipCode: "50319" },
    { street: "400 E Grand Ave", city: "Des Moines", stateCode: "IA", zipCode: "50309" },
    { street: "100 State Capitol", city: "Des Moines", stateCode: "IA", zipCode: "50319" },
  ],
  KS: [
    { street: "300 SW 10th Ave", city: "Topeka", stateCode: "KS", zipCode: "66612" },
    { street: "1 Arrowhead Dr", city: "Kansas City", stateCode: "KS", zipCode: "66111" },
    { street: "455 N Main St", city: "Wichita", stateCode: "KS", zipCode: "67202" },
  ],
  KY: [
    { street: "700 Capitol Ave", city: "Frankfort", stateCode: "KY", zipCode: "40601" },
    { street: "727 W Main St", city: "Louisville", stateCode: "KY", zipCode: "40202" },
    { street: "401 W Short St", city: "Lexington", stateCode: "KY", zipCode: "40507" },
  ],
  LA: [
    { street: "900 N Third St", city: "Baton Rouge", stateCode: "LA", zipCode: "70802" },
    { street: "1500 Sugar Bowl Dr", city: "New Orleans", stateCode: "LA", zipCode: "70112" },
    { street: "1 Galleria Blvd", city: "Metairie", stateCode: "LA", zipCode: "70001" },
  ],
  ME: [
    { street: "1 State House Station", city: "Augusta", stateCode: "ME", zipCode: "04330" },
    { street: "389 Congress St", city: "Portland", stateCode: "ME", zipCode: "04101" },
    { street: "5 Casco St", city: "Portland", stateCode: "ME", zipCode: "04101" },
  ],
  MD: [
    { street: "100 State Cir", city: "Annapolis", stateCode: "MD", zipCode: "21401" },
    { street: "601 Light St", city: "Baltimore", stateCode: "MD", zipCode: "21230" },
    { street: "1000 Hilltop Cir", city: "Baltimore", stateCode: "MD", zipCode: "21250" },
  ],
  MA: [
    { street: "24 Beacon St", city: "Boston", stateCode: "MA", zipCode: "02133" },
    { street: "4 Jersey St", city: "Boston", stateCode: "MA", zipCode: "02215" },
    { street: "206 Washington St", city: "Boston", stateCode: "MA", zipCode: "02109" },
  ],
  MI: [
    { street: "2648 Woodward Ave", city: "Detroit", stateCode: "MI", zipCode: "48201" },
    { street: "100 Civic Center Dr", city: "Detroit", stateCode: "MI", zipCode: "48226" },
    { street: "530 S State St", city: "Ann Arbor", stateCode: "MI", zipCode: "48109" },
  ],
  MN: [
    { street: "75 Rev Dr Martin Luther King Jr Blvd", city: "St. Paul", stateCode: "MN", zipCode: "55155" },
    { street: "1 Twins Way", city: "Minneapolis", stateCode: "MN", zipCode: "55403" },
    { street: "250 Marquette Ave", city: "Minneapolis", stateCode: "MN", zipCode: "55401" },
  ],
  MS: [
    { street: "400 High St", city: "Jackson", stateCode: "MS", zipCode: "39201" },
    { street: "201 E Pascagoula St", city: "Jackson", stateCode: "MS", zipCode: "39201" },
    { street: "1505 E Government St", city: "Brandon", stateCode: "MS", zipCode: "39042" },
  ],
  MO: [
    { street: "201 W Capitol Ave", city: "Jefferson City", stateCode: "MO", zipCode: "65101" },
    { street: "700 Clark Ave", city: "St. Louis", stateCode: "MO", zipCode: "63102" },
    { street: "1 Kauffman Stadium Dr", city: "Kansas City", stateCode: "MO", zipCode: "64129" },
  ],
  MT: [
    { street: "1301 E 6th Ave", city: "Helena", stateCode: "MT", zipCode: "59601" },
    { street: "2030 Rimtop Dr", city: "Billings", stateCode: "MT", zipCode: "59102" },
    { street: "35 N Pattee St", city: "Missoula", stateCode: "MT", zipCode: "59802" },
  ],
  NE: [
    { street: "1445 K St", city: "Lincoln", stateCode: "NE", zipCode: "68508" },
    { street: "1 Memorial Stadium Dr", city: "Lincoln", stateCode: "NE", zipCode: "68588" },
    { street: "455 N 10th St", city: "Omaha", stateCode: "NE", zipCode: "68102" },
  ],
  NV: [
    { street: "3131 Las Vegas Blvd S", city: "Las Vegas", stateCode: "NV", zipCode: "89109" },
    { street: "101 N Carson St", city: "Carson City", stateCode: "NV", zipCode: "89701" },
    { street: "495 S Main St", city: "Las Vegas", stateCode: "NV", zipCode: "89101" },
  ],
  NH: [
    { street: "107 N Main St", city: "Concord", stateCode: "NH", zipCode: "03301" },
    { street: "1 Elm St", city: "Manchester", stateCode: "NH", zipCode: "03101" },
    { street: "1 Market Sq", city: "Portsmouth", stateCode: "NH", zipCode: "03801" },
  ],
  NJ: [
    { street: "125 W State St", city: "Trenton", stateCode: "NJ", zipCode: "08608" },
    { street: "1 MetLife Stadium Dr", city: "East Rutherford", stateCode: "NJ", zipCode: "07073" },
    { street: "1000 Boardwalk", city: "Atlantic City", stateCode: "NJ", zipCode: "08401" },
  ],
  NM: [
    { street: "490 Old Santa Fe Trail", city: "Santa Fe", stateCode: "NM", zipCode: "87501" },
    { street: "1 University of New Mexico", city: "Albuquerque", stateCode: "NM", zipCode: "87131" },
    { street: "400 Marquette Ave NW", city: "Albuquerque", stateCode: "NM", zipCode: "87102" },
  ],
  NY: [
    { street: "350 5th Ave", city: "New York", stateCode: "NY", zipCode: "10118" },
    { street: "1 Times Sq", city: "New York", stateCode: "NY", zipCode: "10036" },
    { street: "30 Rockefeller Plaza", city: "New York", stateCode: "NY", zipCode: "10112" },
    { street: "1 E 161st St", city: "Bronx", stateCode: "NY", zipCode: "10451" },
    { street: "5th Ave", city: "New York", stateCode: "NY", zipCode: "10028" },
  ],
  NC: [
    { street: "1 Bank of America Stadium Dr", city: "Charlotte", stateCode: "NC", zipCode: "28202" },
    { street: "1 E Edenton St", city: "Raleigh", stateCode: "NC", zipCode: "27601" },
    { street: "500 S Salisbury St", city: "Raleigh", stateCode: "NC", zipCode: "27601" },
  ],
  ND: [
    { street: "600 E Boulevard Ave", city: "Bismarck", stateCode: "ND", zipCode: "58505" },
    { street: "1600 Main Ave", city: "Fargo", stateCode: "ND", zipCode: "58103" },
    { street: "215 N 3rd St", city: "Grand Forks", stateCode: "ND", zipCode: "58203" },
  ],
  OH: [
    { street: "1 Broad St", city: "Columbus", stateCode: "OH", zipCode: "43215" },
    { street: "2001 Ontario St", city: "Cleveland", stateCode: "OH", zipCode: "44115" },
    { street: "100 W Nationwide Blvd", city: "Columbus", stateCode: "OH", zipCode: "43215" },
  ],
  OK: [
    { street: "2300 N Lincoln Blvd", city: "Oklahoma City", stateCode: "OK", zipCode: "73105" },
    { street: "200 NW 4th St", city: "Oklahoma City", stateCode: "OK", zipCode: "73102" },
    { street: "100 S Boston Ave", city: "Tulsa", stateCode: "OK", zipCode: "74103" },
  ],
  OR: [
    { street: "900 Court St NE", city: "Salem", stateCode: "OR", zipCode: "97301" },
    { street: "1120 SW 5th Ave", city: "Portland", stateCode: "OR", zipCode: "97204" },
    { street: "1844 SW Morrison St", city: "Portland", stateCode: "OR", zipCode: "97205" },
  ],
  PA: [
    { street: "501 N 3rd St", city: "Harrisburg", stateCode: "PA", zipCode: "17120" },
    { street: "1 Citizens Bank Way", city: "Philadelphia", stateCode: "PA", zipCode: "19148" },
    { street: "600 Grant St", city: "Pittsburgh", stateCode: "PA", zipCode: "15219" },
  ],
  RI: [
    { street: "82 Smith St", city: "Providence", stateCode: "RI", zipCode: "02903" },
    { street: "1 Sabin St", city: "Providence", stateCode: "RI", zipCode: "02903" },
    { street: "20 S Main St", city: "Providence", stateCode: "RI", zipCode: "02903" },
  ],
  SC: [
    { street: "1100 Gervais St", city: "Columbia", stateCode: "SC", zipCode: "29201" },
    { street: "360 Concord St", city: "Charleston", stateCode: "SC", zipCode: "29401" },
    { street: "1 Riverbanks Zoo Ln", city: "Columbia", stateCode: "SC", zipCode: "29210" },
  ],
  SD: [
    { street: "500 E Capitol Ave", city: "Pierre", stateCode: "SD", zipCode: "57501" },
    { street: "13000 SD Hwy 244", city: "Keystone", stateCode: "SD", zipCode: "57751" },
    { street: "300 N Dakota Ave", city: "Sioux Falls", stateCode: "SD", zipCode: "57104" },
  ],
  TN: [
    { street: "600 Charlotte Ave", city: "Nashville", stateCode: "TN", zipCode: "37243" },
    { street: "191 Beale St", city: "Memphis", stateCode: "TN", zipCode: "38103" },
    { street: "1 Titans Way", city: "Nashville", stateCode: "TN", zipCode: "37213" },
  ],
  TX: [
    { street: "1100 Congress Ave", city: "Austin", stateCode: "TX", zipCode: "78701" },
    { street: "1 AT&T Way", city: "Arlington", stateCode: "TX", zipCode: "76011" },
    { street: "500 Fannin St", city: "Houston", stateCode: "TX", zipCode: "77002" },
    { street: "600 E Market St", city: "San Antonio", stateCode: "TX", zipCode: "78205" },
  ],
  UT: [
    { street: "350 N State St", city: "Salt Lake City", stateCode: "UT", zipCode: "84103" },
    { street: "50 W North Temple St", city: "Salt Lake City", stateCode: "UT", zipCode: "84150" },
    { street: "301 W South Temple", city: "Salt Lake City", stateCode: "UT", zipCode: "84101" },
  ],
  VT: [
    { street: "115 State St", city: "Montpelier", stateCode: "VT", zipCode: "05633" },
    { street: "1 Main St", city: "Burlington", stateCode: "VT", zipCode: "05401" },
    { street: "149 Church St", city: "Burlington", stateCode: "VT", zipCode: "05401" },
  ],
  VA: [
    { street: "1000 Bank St", city: "Richmond", stateCode: "VA", zipCode: "23219" },
    { street: "3200 Mount Vernon Memorial Hwy", city: "Mount Vernon", stateCode: "VA", zipCode: "22121" },
    { street: "1 Avenue of Champions", city: "Virginia Beach", stateCode: "VA", zipCode: "23462" },
  ],
  WA: [
    { street: "416 Sid Snyder Ave SW", city: "Olympia", stateCode: "WA", zipCode: "98504" },
    { street: "800 Occidental Ave S", city: "Seattle", stateCode: "WA", zipCode: "98134" },
    { street: "400 Broad St", city: "Seattle", stateCode: "WA", zipCode: "98109" },
  ],
  WV: [
    { street: "1900 Kanawha Blvd E", city: "Charleston", stateCode: "WV", zipCode: "25305" },
    { street: "300 Capitol St", city: "Charleston", stateCode: "WV", zipCode: "25301" },
    { street: "1 Waterfront Pl", city: "Morgantown", stateCode: "WV", zipCode: "26501" },
  ],
  WI: [
    { street: "2 E Main St", city: "Madison", stateCode: "WI", zipCode: "53703" },
    { street: "1 Lambeau Dr", city: "Green Bay", stateCode: "WI", zipCode: "54304" },
    { street: "500 W Kilbourn Ave", city: "Milwaukee", stateCode: "WI", zipCode: "53203" },
  ],
  WY: [
    { street: "200 W 24th St", city: "Cheyenne", stateCode: "WY", zipCode: "82001" },
    { street: "2301 Central Ave", city: "Cheyenne", stateCode: "WY", zipCode: "82001" },
    { street: "1 Old Faithful Loop Rd", city: "Yellowstone National Park", stateCode: "WY", zipCode: "82190" },
  ],
}

// ---------- Utilities ----------

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function randomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

// ---------- Generate virtual (fake) address ----------

export function generateVirtualAddress(stateCode?: string, taxFreeOnly?: boolean): GeneratedAddress {
  let pool = [...US_STATES]
  if (taxFreeOnly) pool = pool.filter((s) => TAX_FREE_STATES.includes(s.value))

  const selectedState = stateCode
    ? US_STATES.find((s) => s.value === stateCode)!
    : randomElement(pool)

  const code = selectedState.value
  const streetNumber = randomInt(100, 9999)
  const streetName = randomElement(STREET_NAMES)
  const city = randomElement(STATE_CITIES[code])
  const [zipMin, zipMax] = STATE_ZIP_RANGES[code]
  const zip = randomInt(zipMin, zipMax).toString().padStart(5, "0")

  const street = `${streetNumber} ${streetName}`
  const fullAddress = `${street}, ${city}, ${selectedState.label} ${zip}`

  return {
    street,
    city,
    state: selectedState.label,
    stateCode: code,
    zipCode: zip,
    fullAddress,
    isReal: false,
  }
}

// ---------- Generate real address ----------

export function generateRealAddress(stateCode?: string, taxFreeOnly?: boolean): GeneratedAddress {
  let pool = [...US_STATES]
  if (taxFreeOnly) pool = pool.filter((s) => TAX_FREE_STATES.includes(s.value))

  const code = stateCode || randomElement(pool).value
  const selectedState = US_STATES.find((s) => s.value === code)!
  const addr = randomElement(REAL_ADDRESSES[code])

  const fullAddress = `${addr.street}, ${addr.city}, ${selectedState.label} ${addr.zipCode}`

  return {
    street: addr.street,
    city: addr.city,
    state: selectedState.label,
    stateCode: code,
    zipCode: addr.zipCode,
    fullAddress,
    isReal: true,
  }
}

// ---------- Unified generator ----------

export function generateAddress(mode: AddressMode, stateCode?: string, taxFreeOnly?: boolean): GeneratedAddress {
  return mode === "real"
    ? generateRealAddress(stateCode, taxFreeOnly)
    : generateVirtualAddress(stateCode, taxFreeOnly)
}
