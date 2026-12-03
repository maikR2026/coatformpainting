/**
 * SERVICE AREA CONFIGURATION
 *
 * - `enabled: false`  → the area disappears from the site entirely (404, not in lists).
 * - `status: 'draft'` → the page exists for review but is noindex and left out of
 *                       the sitemap until someone has reviewed and expanded it.
 * - `factsReviewed`   → set to true after the owner has checked the local facts
 *                       on the page against an official source (municipal website).
 *
 * Coordinates are each municipality's commonly published centre point (decimal
 * degrees, WGS84), used only to centre the map. They do not mark an office.
 * We do not have staff or premises in these municipalities; appointment
 * availability and any travel charge are confirmed with each quote.
 */

export type Group = 'gta' | 'nearby';
export type Region =
  | 'City of Toronto'
  | 'Peel Region'
  | 'York Region'
  | 'Durham Region'
  | 'Halton Region'
  | 'Simcoe County area'
  | 'City of Hamilton';

export type Tag = 'condo' | 'older-homes' | 'lakeshore' | 'rural' | 'detached-buildings' | 'snow' | 'rentals';

export type Location = {
  slug: string;
  name: string;
  /** Official style of the municipality, e.g. "City of Mississauga". */
  officialName: string;
  kind: 'City' | 'Town' | 'Township' | 'Municipality';
  group: Group;
  region: Region;
  /** Plain statement of where this municipality sits administratively. */
  governance: string;
  lat: number;
  lng: number;
  zoom: number;
  communities: string[];
  intro: string;
  local: string[];
  tags: Tag[];
  extraFaqs?: { q: string; a: string }[];
  status: 'published' | 'draft';
  enabled: boolean;
  factsReviewed: boolean;
};

export const regionDescriptions: Record<Region, string> = {
  'City of Toronto': 'Ontario’s capital and a single-tier city. Since 1998 it has included the former municipalities of North York, Scarborough, Etobicoke, East York and York.',
  'Peel Region': 'A regional municipality west and northwest of Toronto made up of Mississauga, Brampton and Caledon.',
  'York Region': 'A regional municipality directly north of Toronto, stretching from the city’s northern boundary up to Lake Simcoe.',
  'Durham Region': 'A regional municipality east of Toronto, running from the Lake Ontario shoreline north to Lake Simcoe.',
  'Halton Region': 'A regional municipality west of Peel along Lake Ontario and the Niagara Escarpment.',
  'Simcoe County area': 'North of York Region, around Lake Simcoe. These communities are outside the Greater Toronto Area.',
  'City of Hamilton': 'A single-tier city at the western end of Lake Ontario. It is commonly grouped with the GTA as the “GTHA”, but it is not part of the GTA itself.',
};

export const locations: Location[] = [
  // ------------------------------------------------------------------ TORONTO
  {
    slug: 'toronto',
    name: 'Toronto',
    officialName: 'City of Toronto',
    kind: 'City',
    group: 'gta',
    region: 'City of Toronto',
    governance: 'Toronto is a single-tier city — it is not part of a regional municipality.',
    lat: 43.6532,
    lng: -79.3832,
    zoom: 10,
    communities: ['Old Toronto', 'North York', 'Scarborough', 'Etobicoke', 'East York', 'York'],
    intro:
      'We install battery cameras, wireless alarms and video doorbells for homeowners across the City of Toronto — from semi-detached houses in the core to bungalows in Scarborough and Etobicoke, and condo suites where building rules allow.',
    local: [
      'Toronto’s housing ranges from Victorian and Edwardian row houses to post-war bungalows, newer infill and high-rise condominiums, often on the same street. Because of that variety, we plan every installation around your actual walls, entrances and Wi-Fi rather than a fixed package.',
      'If you live in a condo or apartment, the building’s rules usually decide what can be mounted outside your unit door, on a balcony or on exterior walls. We can install inside your suite and help you work through what to ask property management before anything goes on a common element.',
    ],
    tags: ['condo', 'older-homes', 'rentals'],
    extraFaqs: [
      {
        q: 'Do you cover North York, Scarborough and Etobicoke?',
        a: 'Yes. Those are part of the City of Toronto, along with East York and York. When you request an estimate, include your postal code so we can confirm the appointment window and any travel charge in the quote.',
      },
      {
        q: 'Can you install a camera or doorbell in my condo?',
        a: 'Inside your suite, usually yes. Anything in a hallway, on a balcony or on an exterior wall is normally controlled by the condominium corporation or property manager, so we recommend getting written permission first. We won’t mount equipment on common elements without it.',
      },
    ],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  // --------------------------------------------------------------------- PEEL
  {
    slug: 'mississauga',
    name: 'Mississauga',
    officialName: 'City of Mississauga',
    kind: 'City',
    group: 'gta',
    region: 'Peel Region',
    governance: 'Mississauga is a city within the Regional Municipality of Peel.',
    lat: 43.589,
    lng: -79.6441,
    zoom: 11,
    communities: ['Port Credit', 'Streetsville', 'Meadowvale', 'Erin Mills', 'Clarkson', 'Malton', 'Cooksville'],
    intro:
      'Knock Twice installs and sets up home cameras, wireless alarms and video doorbells in Mississauga, from the Lake Ontario shoreline at Port Credit and Clarkson up to Meadowvale and Malton.',
    local: [
      'Mississauga has a large mix of detached and semi-detached homes, townhouse complexes and high-rise condominiums. Townhouse and condominium corporations often have rules about exterior devices, so it helps to check them before choosing camera locations.',
      'Many homeowners here already own a camera kit or alarm system bought online. Installing customer-owned equipment is one of our core services — we check compatibility first and then mount, connect and test it.',
    ],
    tags: ['condo', 'rentals', 'lakeshore'],
    extraFaqs: [
      {
        q: 'I live in a Mississauga townhouse complex. Can I put a camera on the front of my unit?',
        a: 'Often it depends on your condominium corporation’s rules, because exterior walls can be common elements. Check with your property manager first. Indoor cameras and alarm sensors inside your unit are usually your choice.',
      },
    ],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'brampton',
    name: 'Brampton',
    officialName: 'City of Brampton',
    kind: 'City',
    group: 'gta',
    region: 'Peel Region',
    governance: 'Brampton is a city within the Regional Municipality of Peel.',
    lat: 43.7315,
    lng: -79.7624,
    zoom: 11,
    communities: ['Bramalea', 'Heart Lake', 'Springdale', 'Castlemore', 'Mount Pleasant', 'Downtown Brampton'],
    intro:
      'We install battery cameras, wireless burglar alarms and video doorbells for Brampton homeowners in Bramalea, Springdale, Castlemore, Mount Pleasant and across the city.',
    local: [
      'If your home has a separately rented basement unit, plan the system with privacy in mind: cameras should cover your entrances and property without recording inside another household’s living space, and tenants should know where cameras are. We can help you think through placement.',
      'Larger detached homes often need more than one camera to cover a front entrance, driveway, side gate and back yard. We will suggest the fewest devices that cover what matters to you, not the most we can sell.',
    ],
    tags: ['rentals'],
    extraFaqs: [
      {
        q: 'Can I have a separate camera or alarm setup for a basement apartment?',
        a: 'Often, yes — many systems support multiple users or separate devices. The right answer depends on the brand you choose and how the entrances are laid out. Tell us about the property in your estimate request and we’ll explain the options.',
      },
    ],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'caledon',
    name: 'Caledon',
    officialName: 'Town of Caledon',
    kind: 'Town',
    group: 'gta',
    region: 'Peel Region',
    governance: 'Caledon is a town within the Regional Municipality of Peel, made up of a number of villages and hamlets.',
    lat: 43.8668,
    lng: -79.8577,
    zoom: 10,
    communities: ['Bolton', 'Caledon East', 'Caledon Village', 'Inglewood', 'Alton', 'Palgrave'],
    intro:
      'Caledon is the most rural part of Peel Region, and security installations here often look different from those in the city. We install battery cameras, wireless alarms and doorbells in Bolton, Caledon East and the villages and rural properties around them.',
    local: [
      'Caledon spans a large area that includes parts of the Oak Ridges Moraine and the Niagara Escarpment, with town neighbourhoods in Bolton alongside country properties.',
      'On larger lots, the main question is usually connectivity: whether your Wi-Fi reaches the driveway, a detached garage or a barn. We test signal at each proposed mounting spot before we install, and tell you honestly when a wireless camera is not the right tool.',
    ],
    tags: ['rural', 'detached-buildings', 'snow'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  // --------------------------------------------------------------------- YORK
  {
    slug: 'vaughan',
    name: 'Vaughan',
    officialName: 'City of Vaughan',
    kind: 'City',
    group: 'gta',
    region: 'York Region',
    governance: 'Vaughan is a city within the Regional Municipality of York.',
    lat: 43.8361,
    lng: -79.4983,
    zoom: 11,
    communities: ['Woodbridge', 'Maple', 'Kleinburg', 'Concord', 'Thornhill (Vaughan side)'],
    intro:
      'We install home security cameras, wireless alarms and video doorbells in Vaughan — Woodbridge, Maple, Kleinburg, Concord and the Vaughan side of Thornhill.',
    local: [
      'Many Vaughan homes have stone or brick façades. Mounting on masonry is very doable, but it takes the right anchors and a careful approach so the finish stays clean — we confirm the surface in your quote so there are no surprises.',
      'If you want cameras to cover a long or wide driveway, we look at camera field of view and Wi-Fi strength together, and explain where a single well-placed camera will do the job.',
    ],
    tags: ['older-homes', 'condo'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'markham',
    name: 'Markham',
    officialName: 'City of Markham',
    kind: 'City',
    group: 'gta',
    region: 'York Region',
    governance: 'Markham is a city within the Regional Municipality of York.',
    lat: 43.8561,
    lng: -79.337,
    zoom: 11,
    communities: ['Unionville', 'Markham Village', 'Cornell', 'Milliken', 'Berczy Village', 'Thornhill (Markham side)'],
    intro:
      'Knock Twice installs security cameras, wireless alarm systems and video doorbells in Markham, including Unionville, Cornell, Markham Village, Milliken and the Markham side of Thornhill.',
    local: [
      'Unionville and Markham Village include older and heritage-area homes alongside newer subdivisions such as Cornell. If you live in a heritage area, ask the City whether any exterior changes need approval before mounting devices on a front façade.',
      'Newer homes often have the router in a basement or utility room. Doorbells and front-of-house cameras are frequently the furthest devices from it, so we check signal strength at the door before mounting.',
    ],
    tags: ['older-homes', 'condo'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'richmond-hill',
    name: 'Richmond Hill',
    officialName: 'City of Richmond Hill',
    kind: 'City',
    group: 'gta',
    region: 'York Region',
    governance: 'Richmond Hill is a city within the Regional Municipality of York.',
    lat: 43.8828,
    lng: -79.4403,
    zoom: 11,
    communities: ['Oak Ridges', 'Mill Pond', 'Bayview Hill', 'Jefferson', 'Elgin Mills', 'Langstaff'],
    intro:
      'We install wireless security systems, battery cameras and video doorbells for homeowners in Richmond Hill, from Langstaff and Bayview Hill up to Oak Ridges.',
    local: [
      'Northern Richmond Hill, around Oak Ridges, sits on the Oak Ridges Moraine, with more wooded lots and lakes such as Lake Wilcox. Trees and long setbacks can affect both camera views and Wi-Fi reach, so we test before mounting.',
      'For homes with several entrances, an alarm with door contacts on each exterior door and a motion sensor in the main hallway is a common, sensible starting point. We help you decide what to cover first.',
    ],
    tags: ['condo'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'aurora',
    name: 'Aurora',
    officialName: 'Town of Aurora',
    kind: 'Town',
    group: 'gta',
    region: 'York Region',
    governance: 'Aurora is a town within the Regional Municipality of York.',
    lat: 44.0065,
    lng: -79.4504,
    zoom: 12,
    communities: ['Downtown Aurora (Yonge Street)', 'Aurora Highlands', 'Bayview Wellington', 'Hills of St Andrew'],
    intro:
      'Knock Twice installs battery cameras, wireless alarms and video doorbells for Aurora homeowners, with a careful setup and a walkthrough so the whole household knows how the system works.',
    local: [
      'Aurora mixes a historic downtown core along Yonge Street with established and newer residential neighbourhoods. Older homes may have plaster walls or brick that need different fasteners — we confirm this during the quote.',
      'Families often want different people to have different access: separate app users, keypad codes that only the household knows, and notifications that go to the right phones. We set this up with you on site — you choose and enter your own codes.',
    ],
    tags: ['older-homes'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'newmarket',
    name: 'Newmarket',
    officialName: 'Town of Newmarket',
    kind: 'Town',
    group: 'gta',
    region: 'York Region',
    governance: 'Newmarket is a town within the Regional Municipality of York and is the seat of York Region’s government.',
    lat: 44.0592,
    lng: -79.4613,
    zoom: 12,
    communities: ['Main Street / Downtown', 'Glenway', 'Stonehaven', 'Summerhill', 'Woodland Hill'],
    intro:
      'We install home security cameras, wireless alarm systems and video doorbells in Newmarket, and help homeowners get existing equipment working properly.',
    local: [
      'Newmarket has an older downtown around Main Street and many established neighbourhoods built from the 1970s onward. If you are replacing an old doorbell, we will check whether the new battery doorbell can sit where the old button was or needs a slightly different position.',
      'Troubleshooting is a common request: cameras that drop offline after a router change, or notifications that stopped arriving. We diagnose the cause and fix the setup rather than replace equipment unnecessarily.',
    ],
    tags: ['older-homes'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'king',
    name: 'King',
    officialName: 'Township of King',
    kind: 'Township',
    group: 'gta',
    region: 'York Region',
    governance: 'King is a township within the Regional Municipality of York.',
    lat: 43.9264,
    lng: -79.5276,
    zoom: 11,
    communities: ['King City', 'Nobleton', 'Schomberg', 'Kettleby', 'Ansnorveldt', 'Pottageville'],
    intro:
      'King Township combines village centres like King City, Nobleton and Schomberg with country properties and farmland. We install wireless cameras, alarms and doorbells planned around how far your property actually reaches.',
    local: [
      'Much of King lies on the Oak Ridges Moraine, and the Holland Marsh reaches the township’s northern edge. Rural lots can mean long distances between the house, outbuildings and the road.',
      'Wi-Fi rarely reaches a gate or barn by itself. Where it does not, we explain the realistic options — a mesh extender, a different device type, or not putting a camera there — before you spend money on equipment.',
    ],
    tags: ['rural', 'detached-buildings', 'snow'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'whitchurch-stouffville',
    name: 'Whitchurch-Stouffville',
    officialName: 'Town of Whitchurch-Stouffville',
    kind: 'Town',
    group: 'gta',
    region: 'York Region',
    governance: 'Whitchurch-Stouffville is a town within the Regional Municipality of York.',
    lat: 43.9716,
    lng: -79.2446,
    zoom: 11,
    communities: ['Stouffville', 'Ballantrae', 'Musselman’s Lake', 'Gormley', 'Vandorf', 'Bloomington'],
    intro:
      'We install battery cameras, wireless alarms and video doorbells in Whitchurch-Stouffville — in the Stouffville community itself and in Ballantrae, Musselman’s Lake, Gormley and the surrounding countryside.',
    local: [
      'The town includes the growing community of Stouffville and a large rural area that is partly on the Oak Ridges Moraine. Newer subdivision homes and rural properties call for quite different setups.',
      'For seasonal or lake-area homes, remote viewing depends on a reliable internet connection being left on while you are away. We will talk through what happens to recording and alerts if that connection or the power drops.',
    ],
    tags: ['rural', 'detached-buildings', 'snow'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'east-gwillimbury',
    name: 'East Gwillimbury',
    officialName: 'Town of East Gwillimbury',
    kind: 'Town',
    group: 'gta',
    region: 'York Region',
    governance: 'East Gwillimbury is a town within the Regional Municipality of York.',
    lat: 44.1,
    lng: -79.44,
    zoom: 11,
    communities: ['Holland Landing', 'Mount Albert', 'Queensville', 'Sharon'],
    intro:
      'We install home cameras, wireless alarms and video doorbells in East Gwillimbury’s communities of Holland Landing, Mount Albert, Queensville and Sharon.',
    local: [
      'East Gwillimbury combines established villages, newer subdivisions and rural properties. We plan each installation around your property’s layout and the reach of your Wi-Fi.',
    ],
    tags: ['rural', 'detached-buildings', 'snow'],
    status: 'draft',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'georgina',
    name: 'Georgina',
    officialName: 'Town of Georgina',
    kind: 'Town',
    group: 'gta',
    region: 'York Region',
    governance: 'Georgina is a town within the Regional Municipality of York, on the south shore of Lake Simcoe.',
    lat: 44.2964,
    lng: -79.4362,
    zoom: 11,
    communities: ['Keswick', 'Sutton', 'Jackson’s Point', 'Pefferlaw'],
    intro:
      'Georgina sits along the south shore of Lake Simcoe. We install battery cameras, wireless alarms and video doorbells for homes and cottages in Keswick, Sutton, Jackson’s Point and Pefferlaw.',
    local: [
      'Waterfront and near-shore homes can be exposed to strong wind, ice and blowing snow off the lake. Battery devices and mounts vary in their weather and temperature ratings, so we check the manufacturer’s specifications for each exposed location.',
      'If the property is a seasonal home, ask yourself what should happen while it is empty: who receives alerts, how batteries will be recharged, and whether the internet connection stays on over winter.',
    ],
    tags: ['lakeshore', 'snow', 'detached-buildings'],
    extraFaqs: [
      {
        q: 'Can I watch my Lake Simcoe cottage cameras from home?',
        a: 'Yes, if the cottage has an internet connection that stays on and the cameras have power. Battery cameras need recharging, and cold weather can shorten battery life, so we’ll talk through a realistic plan for unattended periods.',
      },
    ],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  // ------------------------------------------------------------------- DURHAM
  {
    slug: 'pickering',
    name: 'Pickering',
    officialName: 'City of Pickering',
    kind: 'City',
    group: 'gta',
    region: 'Durham Region',
    governance: 'Pickering is a city within the Regional Municipality of Durham.',
    lat: 43.8384,
    lng: -79.0868,
    zoom: 11,
    communities: ['Bay Ridges', 'Amberlea', 'Liverpool', 'Duffin Heights', 'Claremont', 'Brougham'],
    intro:
      'We install wireless home security in Pickering — battery cameras, burglar alarms and video doorbells — from Bay Ridges on the lake to Duffin Heights and the hamlets of Claremont and Brougham.',
    local: [
      'Pickering runs from the Frenchman’s Bay and Lake Ontario shoreline in the south to rural hamlets in the north. Homes near the water may face more wind and weather; rural properties face longer distances for Wi-Fi.',
      'Newer homes in north Pickering often have their router far from the front door. We check doorbell and camera signal before mounting rather than after.',
    ],
    tags: ['lakeshore', 'rural'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'ajax',
    name: 'Ajax',
    officialName: 'Town of Ajax',
    kind: 'Town',
    group: 'gta',
    region: 'Durham Region',
    governance: 'Ajax is a town within the Regional Municipality of Durham, on the Lake Ontario shoreline.',
    lat: 43.8509,
    lng: -79.0204,
    zoom: 12,
    communities: ['Pickering Village', 'South Ajax', 'Central Ajax', 'Northwest Ajax', 'Northeast Ajax'],
    intro:
      'Knock Twice installs battery security cameras, wireless alarms and video doorbells for homeowners throughout Ajax, from the waterfront to the newer northern neighbourhoods.',
    local: [
      'Ajax is largely residential, with many detached homes and townhouses. A front doorbell, one driveway camera and a basic alarm covering the exterior doors is a common starting point — but we will recommend only what fits your home.',
      'If you already bought a camera or doorbell kit, we can install it. We will check that it suits your door frame, siding and Wi-Fi before we begin.',
    ],
    tags: ['lakeshore'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'whitby',
    name: 'Whitby',
    officialName: 'Town of Whitby',
    kind: 'Town',
    group: 'gta',
    region: 'Durham Region',
    governance: 'Whitby is a town within the Regional Municipality of Durham and is the seat of Durham Region’s government.',
    lat: 43.8975,
    lng: -78.9429,
    zoom: 11,
    communities: ['Downtown Whitby', 'Brooklin', 'Port Whitby', 'Williamsburg', 'Taunton North'],
    intro:
      'We install home cameras, wireless burglar alarms and battery video doorbells in Whitby, including Brooklin, Port Whitby and the downtown area.',
    local: [
      'Whitby includes the historic downtown, the lakeside Port Whitby area and the community of Brooklin to the north. Older downtown homes and new Brooklin builds need different mounting approaches.',
      'We explain the difference between a self-monitored system (alerts go to your phone) and professional monitoring, so you can decide what you actually need before buying anything.',
    ],
    tags: ['older-homes', 'lakeshore'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'oshawa',
    name: 'Oshawa',
    officialName: 'City of Oshawa',
    kind: 'City',
    group: 'gta',
    region: 'Durham Region',
    governance: 'Oshawa is a city within the Regional Municipality of Durham.',
    lat: 43.8971,
    lng: -78.8658,
    zoom: 11,
    communities: ['Downtown Oshawa', 'Lakeview', 'Northglen', 'Taunton', 'Windfields', 'Kedron'],
    intro:
      'Knock Twice installs battery cameras, wireless alarm systems and video doorbells in Oshawa — older neighbourhoods near downtown and the lake as well as the newer homes in the north end.',
    local: [
      'Oshawa’s housing includes many older homes near downtown and Lakeview alongside newer subdivisions north of Taunton Road. Older homes may have brick, plaster or aluminum siding that call for specific anchors.',
      'If you rent out part of your home or own a rental property, we can help you plan camera placement that protects the property while respecting tenants’ privacy.',
    ],
    tags: ['older-homes', 'rentals', 'lakeshore'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'clarington',
    name: 'Clarington',
    officialName: 'Municipality of Clarington',
    kind: 'Municipality',
    group: 'gta',
    region: 'Durham Region',
    governance: 'Clarington is a municipality within the Regional Municipality of Durham.',
    lat: 43.935,
    lng: -78.6083,
    zoom: 10,
    communities: ['Bowmanville', 'Courtice', 'Newcastle', 'Orono', 'Newtonville', 'Hampton'],
    intro:
      'We install wireless home security in Clarington’s urban communities — Bowmanville, Courtice and Newcastle — and in Orono, Hampton and the surrounding rural area.',
    local: [
      'Clarington is the easternmost municipality in Durham Region and covers a wide area, so appointment windows and any travel charge are confirmed in your quote.',
      'Rural Clarington properties often have outbuildings and longer driveways. We will be honest about where battery cameras work well and where Wi-Fi coverage makes them a poor fit.',
    ],
    tags: ['rural', 'detached-buildings', 'lakeshore'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'scugog',
    name: 'Scugog',
    officialName: 'Township of Scugog',
    kind: 'Township',
    group: 'gta',
    region: 'Durham Region',
    governance: 'Scugog is a township within the Regional Municipality of Durham.',
    lat: 44.105,
    lng: -78.944,
    zoom: 11,
    communities: ['Port Perry', 'Caesarea', 'Blackstock', 'Seagrave', 'Greenbank'],
    intro:
      'We install battery cameras, wireless alarms and video doorbells in Scugog Township, including Port Perry and the communities around Lake Scugog.',
    local: [
      'Scugog surrounds Lake Scugog, with Port Perry as its main town. Lakeside and rural properties often need careful planning for Wi-Fi coverage and weather exposure.',
    ],
    tags: ['lakeshore', 'rural', 'detached-buildings', 'snow'],
    status: 'draft',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'uxbridge',
    name: 'Uxbridge',
    officialName: 'Township of Uxbridge',
    kind: 'Township',
    group: 'gta',
    region: 'Durham Region',
    governance: 'Uxbridge is a township within the Regional Municipality of Durham.',
    lat: 44.1088,
    lng: -79.121,
    zoom: 11,
    communities: ['Uxbridge', 'Goodwood', 'Leaskdale', 'Zephyr'],
    intro:
      'Knock Twice installs wireless cameras, alarms and video doorbells in Uxbridge Township — in the town of Uxbridge and in Goodwood, Leaskdale, Zephyr and rural properties nearby.',
    local: [
      'Uxbridge lies largely on the Oak Ridges Moraine, with a mix of in-town homes and rural acreage. For country properties, we start by asking what you most want to know about — a vehicle coming up the driveway, a door opening, or movement near a barn — and then check what your connection can support.',
      'Wireless alarm sensors communicate with the alarm panel, not your Wi-Fi, so they can sometimes cover an attached garage or workshop that Wi-Fi cameras cannot reach. Range depends on the system and building materials; we test before finalizing.',
    ],
    tags: ['rural', 'detached-buildings', 'snow'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'brock',
    name: 'Brock',
    officialName: 'Township of Brock',
    kind: 'Township',
    group: 'gta',
    region: 'Durham Region',
    governance: 'Brock is a township within the Regional Municipality of Durham — the northernmost part of Durham Region.',
    lat: 44.3486,
    lng: -79.0956,
    zoom: 10,
    communities: ['Beaverton', 'Cannington', 'Sunderland'],
    intro:
      'We install home security cameras, wireless alarms and doorbells in the Township of Brock, including Beaverton, Cannington and Sunderland.',
    local: [
      'Brock reaches the east shore of Lake Simcoe at Beaverton. Many properties are rural, so we plan around Wi-Fi coverage and the realities of winter weather.',
    ],
    tags: ['rural', 'detached-buildings', 'lakeshore', 'snow'],
    status: 'draft',
    enabled: true,
    factsReviewed: false,
  },
  // ------------------------------------------------------------------- HALTON
  {
    slug: 'oakville',
    name: 'Oakville',
    officialName: 'Town of Oakville',
    kind: 'Town',
    group: 'gta',
    region: 'Halton Region',
    governance: 'Oakville is a town within the Regional Municipality of Halton.',
    lat: 43.4675,
    lng: -79.6877,
    zoom: 11,
    communities: ['Old Oakville', 'Bronte', 'Glen Abbey', 'River Oaks', 'Joshua Creek', 'Clearview'],
    intro:
      'We install battery cameras, wireless alarm systems and video doorbells for Oakville homeowners in Old Oakville, Bronte, Glen Abbey, River Oaks, Joshua Creek and beyond.',
    local: [
      'Oakville includes heritage areas such as Old Oakville, where exterior changes to designated properties can require municipal approval. If your home is in a heritage district, check with the Town before mounting devices on the front façade.',
      'Larger homes often have a router far from the garage or back garden. We test Wi-Fi at each spot and suggest the simplest reliable fix if coverage is weak.',
    ],
    tags: ['older-homes', 'lakeshore'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'burlington',
    name: 'Burlington',
    officialName: 'City of Burlington',
    kind: 'City',
    group: 'gta',
    region: 'Halton Region',
    governance: 'Burlington is a city within the Regional Municipality of Halton.',
    lat: 43.3255,
    lng: -79.799,
    zoom: 11,
    communities: ['Downtown Burlington', 'Aldershot', 'Appleby', 'Millcroft', 'Alton Village', 'Tyandaga'],
    intro:
      'Knock Twice installs wireless security cameras, alarms and battery video doorbells in Burlington — Aldershot, Appleby, Millcroft, Alton Village, downtown and the rural north.',
    local: [
      'Burlington stretches from the Lake Ontario shoreline to rural land north of the Niagara Escarpment. In-town homes and escarpment-area properties tend to need different camera layouts.',
      'If you are thinking about professional monitoring, we explain how it differs from a self-monitored system first. We do not sell monitoring contracts, so the advice is about what fits your home.',
    ],
    tags: ['lakeshore', 'rural'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'milton',
    name: 'Milton',
    officialName: 'Town of Milton',
    kind: 'Town',
    group: 'gta',
    region: 'Halton Region',
    governance: 'Milton is a town within the Regional Municipality of Halton.',
    lat: 43.5183,
    lng: -79.8774,
    zoom: 11,
    communities: ['Old Milton', 'Dempsey', 'Beaty', 'Harrison', 'Willmott', 'Campbellville'],
    intro:
      'We install battery cameras, wireless alarms and video doorbells in Milton, from Old Milton and the newer neighbourhoods to Campbellville and rural properties along the escarpment.',
    local: [
      'Milton includes a historic downtown, large areas of newer homes and rural land along the Niagara Escarpment. Townhouses in newer areas are common; if yours is part of a condominium corporation, check its rules about exterior devices.',
      'Newer homes are a good fit for battery doorbells and cameras, but the front door is often the weakest Wi-Fi spot. We check it before mounting.',
    ],
    tags: ['condo', 'rural'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'halton-hills',
    name: 'Halton Hills',
    officialName: 'Town of Halton Hills',
    kind: 'Town',
    group: 'gta',
    region: 'Halton Region',
    governance: 'Halton Hills is a town within the Regional Municipality of Halton.',
    lat: 43.6297,
    lng: -79.9512,
    zoom: 11,
    communities: ['Georgetown', 'Acton', 'Glen Williams', 'Limehouse', 'Stewarttown'],
    intro:
      'Knock Twice installs home security cameras, wireless alarm systems and video doorbells in Halton Hills — Georgetown, Acton, Glen Williams and the rural communities in between.',
    local: [
      'Halton Hills is centred on the urban communities of Georgetown and Acton, with hamlets and countryside on and around the Niagara Escarpment.',
      'Older homes in Georgetown and Acton can have brick or stone exteriors and plaster interiors. We confirm the mounting surfaces in your quote and use the appropriate anchors.',
    ],
    tags: ['older-homes', 'rural', 'detached-buildings'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  // ------------------------------------------------------------ NEARBY (NOT GTA)
  {
    slug: 'barrie',
    name: 'Barrie',
    officialName: 'City of Barrie',
    kind: 'City',
    group: 'nearby',
    region: 'Simcoe County area',
    governance: 'Barrie is a single-tier city on Kempenfelt Bay of Lake Simcoe. It is geographically in Simcoe County but administratively separate from it, and it is not part of the GTA.',
    lat: 44.3894,
    lng: -79.6903,
    zoom: 11,
    communities: ['Allandale', 'Painswick', 'Holly', 'Ardagh', 'East End', 'Little Lake'],
    intro:
      'We install battery cameras, wireless burglar alarms and video doorbells for homeowners in Barrie, from Allandale and the waterfront to Painswick, Holly and Ardagh.',
    local: [
      'Barrie wraps around Kempenfelt Bay on Lake Simcoe and can get substantial winter snow. Battery-powered devices generally run for less time between charges in cold weather, and models differ in their rated temperature range — we check the specifications for anything mounted outdoors.',
      'Barrie is outside the Greater Toronto Area, so appointment availability and any travel charge are confirmed in your quote.',
    ],
    tags: ['snow', 'lakeshore', 'older-homes'],
    extraFaqs: [
      {
        q: 'Do battery cameras work through a Barrie winter?',
        a: 'Many do, but cold shortens battery life and every model has its own rated operating temperature. We check the manufacturer’s specifications for your devices, mount them where they are sheltered where possible, and show you how to check battery levels in the app.',
      },
    ],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'innisfil',
    name: 'Innisfil',
    officialName: 'Town of Innisfil',
    kind: 'Town',
    group: 'nearby',
    region: 'Simcoe County area',
    governance: 'Innisfil is a town in Simcoe County, on the western shore of Lake Simcoe directly south of Barrie. It is not part of the GTA.',
    lat: 44.3001,
    lng: -79.6114,
    zoom: 11,
    communities: ['Alcona', 'Lefroy', 'Stroud', 'Cookstown', 'Gilford', 'Sandy Cove'],
    intro:
      'Knock Twice installs wireless cameras, alarms and battery video doorbells in Innisfil — Alcona, Lefroy, Stroud, Cookstown and the Lake Simcoe shoreline communities.',
    local: [
      'Innisfil has a long Lake Simcoe shoreline with year-round and seasonal homes, plus inland villages and farmland. Shoreline properties can be exposed to wind and blowing snow, so we choose mounting spots and devices with that in mind.',
      'For properties left empty for part of the year, we help you set up alerts to the right people and explain what the system can and cannot do while the house is unattended.',
    ],
    tags: ['lakeshore', 'snow', 'rural', 'detached-buildings'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'bradford-west-gwillimbury',
    name: 'Bradford West Gwillimbury',
    officialName: 'Town of Bradford West Gwillimbury',
    kind: 'Town',
    group: 'nearby',
    region: 'Simcoe County area',
    governance: 'Bradford West Gwillimbury is a town in Simcoe County, just north of York Region. It is not part of the GTA.',
    lat: 44.1143,
    lng: -79.5656,
    zoom: 11,
    communities: ['Bradford', 'Bond Head', 'Newton Robinson', 'Coulson’s Hill'],
    intro:
      'We install battery cameras, wireless alarms and video doorbells in Bradford West Gwillimbury, including the community of Bradford and the village of Bond Head.',
    local: [
      'Bradford West Gwillimbury borders the Holland Marsh, and combines growing residential neighbourhoods in Bradford with farmland and rural properties.',
      'Many newer Bradford homes have similar layouts but different router locations and siding. We test Wi-Fi at the door and driveway before mounting, so the devices stay connected after we leave.',
    ],
    tags: ['rural', 'detached-buildings', 'snow'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'new-tecumseth',
    name: 'New Tecumseth',
    officialName: 'Town of New Tecumseth',
    kind: 'Town',
    group: 'nearby',
    region: 'Simcoe County area',
    governance: 'New Tecumseth is a town in Simcoe County. It is not part of the GTA.',
    lat: 44.0833,
    lng: -79.75,
    zoom: 11,
    communities: ['Alliston', 'Beeton', 'Tottenham'],
    intro:
      'We install wireless home security in New Tecumseth’s communities of Alliston, Beeton and Tottenham.',
    local: [
      'New Tecumseth includes three main communities surrounded by rural land. We plan rural installations around Wi-Fi reach and the buildings you actually want covered.',
    ],
    tags: ['rural', 'detached-buildings', 'snow'],
    status: 'draft',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'essa',
    name: 'Essa',
    officialName: 'Township of Essa',
    kind: 'Township',
    group: 'nearby',
    region: 'Simcoe County area',
    governance: 'Essa is a township in Simcoe County, southwest of Barrie. It is not part of the GTA.',
    lat: 44.2667,
    lng: -79.8,
    zoom: 11,
    communities: ['Angus', 'Baxter', 'Thornton'],
    intro: 'We install battery cameras, wireless alarms and video doorbells in Essa Township, including Angus, Baxter and Thornton.',
    local: ['Essa combines the community of Angus with smaller villages and rural properties southwest of Barrie.'],
    tags: ['rural', 'detached-buildings', 'snow'],
    status: 'draft',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'springwater',
    name: 'Springwater',
    officialName: 'Township of Springwater',
    kind: 'Township',
    group: 'nearby',
    region: 'Simcoe County area',
    governance: 'Springwater is a township in Simcoe County, north and west of Barrie. It is not part of the GTA.',
    lat: 44.4917,
    lng: -79.7542,
    zoom: 10,
    communities: ['Midhurst', 'Elmvale', 'Minesing', 'Anten Mills', 'Snow Valley'],
    intro: 'We install wireless security cameras, alarms and doorbells in Springwater Township, including Midhurst, Elmvale and Minesing.',
    local: ['Springwater includes residential communities like Midhurst and Elmvale and a large rural area north of Barrie.'],
    tags: ['rural', 'detached-buildings', 'snow'],
    status: 'draft',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'oro-medonte',
    name: 'Oro-Medonte',
    officialName: 'Township of Oro-Medonte',
    kind: 'Township',
    group: 'nearby',
    region: 'Simcoe County area',
    governance: 'Oro-Medonte is a township in Simcoe County, between Barrie and Orillia. It is not part of the GTA.',
    lat: 44.5333,
    lng: -79.55,
    zoom: 10,
    communities: ['Shanty Bay', 'Horseshoe Valley', 'Hawkestone', 'Moonstone', 'Warminster'],
    intro: 'We install battery cameras, wireless alarms and doorbells in Oro-Medonte, including Shanty Bay, Horseshoe Valley and Hawkestone.',
    local: ['Oro-Medonte runs along the north-west shore of Lake Simcoe between Barrie and Orillia, with lakeside, resort-area and rural properties.'],
    tags: ['rural', 'lakeshore', 'detached-buildings', 'snow'],
    status: 'draft',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'orillia',
    name: 'Orillia',
    officialName: 'City of Orillia',
    kind: 'City',
    group: 'nearby',
    region: 'Simcoe County area',
    governance: 'Orillia is a single-tier city between Lake Simcoe and Lake Couchiching. It is geographically in Simcoe County but administratively separate from it, and it is not part of the GTA.',
    lat: 44.6082,
    lng: -79.4197,
    zoom: 12,
    communities: ['Downtown Orillia', 'North Ward', 'South Ward', 'West Ridge'],
    intro:
      'Knock Twice installs battery security cameras, wireless alarm systems and video doorbells in Orillia, between Lake Simcoe and Lake Couchiching.',
    local: [
      'Orillia has an established downtown with older homes as well as newer neighbourhoods such as West Ridge. Older houses may need different fasteners for brick, plaster or older siding — we confirm this when quoting.',
      'Orillia is one of the furthest communities we serve, so appointment windows and any travel charge are always confirmed in your written quote before you commit.',
    ],
    tags: ['older-homes', 'lakeshore', 'snow'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
  {
    slug: 'hamilton',
    name: 'Hamilton',
    officialName: 'City of Hamilton',
    kind: 'City',
    group: 'nearby',
    region: 'City of Hamilton',
    governance: 'Hamilton is a single-tier city. Since 2001 it has included Ancaster, Dundas, Flamborough, Glanbrook and Stoney Creek. It is part of the GTHA (Greater Toronto and Hamilton Area), but it is not part of the GTA.',
    lat: 43.2557,
    lng: -79.8711,
    zoom: 10,
    communities: ['Lower City', 'Hamilton Mountain', 'Ancaster', 'Dundas', 'Stoney Creek', 'Waterdown (Flamborough)', 'Binbrook (Glanbrook)'],
    intro:
      'We install battery cameras, wireless alarms and video doorbells across Hamilton — the lower city, the Mountain, Ancaster, Dundas, Stoney Creek, Flamborough and Glanbrook.',
    local: [
      'The Niagara Escarpment — “the Mountain” — divides Hamilton’s lower city from the neighbourhoods above it. The lower city has many older brick homes, where mounting usually means masonry anchors and careful placement around trim and porches.',
      'Hamilton is outside the GTA, so appointment availability and any travel charge are confirmed in your written quote.',
    ],
    tags: ['older-homes', 'rentals', 'rural'],
    status: 'published',
    enabled: true,
    factsReviewed: false,
  },
];

/** Toronto’s former municipalities, shown as sections on the Toronto page. */
export const torontoCommunities = [
  {
    id: 'north-york',
    name: 'North York',
    body: 'North York covers the north-central part of the city, from neighbourhoods such as Willowdale, York Mills, Don Mills and Bayview Village to Downsview. Housing ranges from post-war bungalows and large detached homes to high-rise condominiums along Yonge Street.',
  },
  {
    id: 'scarborough',
    name: 'Scarborough',
    body: 'Scarborough forms the eastern part of Toronto, including Agincourt, Malvern, Guildwood, Cliffside and the neighbourhoods above the Scarborough Bluffs. Many homes are detached bungalows and two-storey houses well suited to battery doorbells and cameras.',
  },
  {
    id: 'etobicoke',
    name: 'Etobicoke',
    body: 'Etobicoke is Toronto’s western area, from lakeside Mimico and Long Branch to The Kingsway, Islington and Rexdale. Waterfront condos and inland detached homes call for quite different setups.',
  },
  {
    id: 'east-york',
    name: 'East York',
    body: 'East York includes Leaside, Thorncliffe Park and the neighbourhoods east of the Don Valley. Many homes are compact brick houses where careful placement matters more than the number of devices.',
  },
  {
    id: 'york',
    name: 'York',
    body: 'The former City of York includes Weston, Mount Dennis and the Oakwood–Vaughan area. Older brick houses and semi-detached homes are common, with mounting on masonry confirmed in each quote.',
  },
];

// ---------------------------------------------------------------- helpers
export const activeLocations = () => locations.filter((l) => l.enabled);
export const publishedLocations = () => activeLocations().filter((l) => l.status === 'published');
export const getLocation = (slug: string) => activeLocations().find((l) => l.slug === slug);
export const locationHref = (slug: string) => `/service-areas/${slug}`;
export const isIndexable = (l: Location) => l.enabled && l.status === 'published';

export const regionOrder: Region[] = [
  'City of Toronto',
  'Peel Region',
  'York Region',
  'Durham Region',
  'Halton Region',
  'Simcoe County area',
  'City of Hamilton',
];

/** Great-circle distance in km. */
export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Nearest other active service areas (by centre point). */
export function nearbyLocations(loc: Location, count = 5) {
  return activeLocations()
    .filter((l) => l.slug !== loc.slug)
    .map((l) => ({ l, d: distanceKm(loc, l) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, count)
    .map((x) => x.l);
}
