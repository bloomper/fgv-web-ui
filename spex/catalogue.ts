/**
 * The spex that have a theme: one entry each. This is the only place to add one; `npm run spex:build` makes the CSS and
 * the lists from it, and `npm run spex:status` tells which spex in Spexipedia have a poster but no entry here.
 *
 * How to make one is in the README, under "A theme for a new spex".
 */
import type { DrawingName } from "../src/shell/spex-drawings.tsx";
import type { SceneName } from "../src/shell/spex-scenes.ts";
import type { WorldName } from "./worlds.ts";

/** The spex categories, by the names they have in Spexipedia. */
export const CATEGORIES = {
  gamla: "Gamla Chalmersspexet",
  bob: "Bobspexet",
  vera: "Veraspexet",
  jubileum: "Jubileumsspex",
  nya: "Nya Chalmersspexet",
} as const;

export type SpexTheme = {
  /** The spex' slug in Spexipedia, an original's: its revivals share the theme. */
  id: string;
  title: string;
  category: keyof typeof CATEGORIES;
  world: WorldName;
  /**
   * From the poster: the page, the header, the sidebar, the trim (edges, drawings, what is chosen) and the buttons. The
   * build finds the text, link and card colours that can be read on them. A dark page makes a dark theme.
   */
  colours: readonly [page: string, bar: string, side: string, trim: string, action: string];
  /** Drawings (src/shell/spex-props.ts, or DOODLES in spex-doodles.tsx). The first is the spex' own mark, large in the corner and in the picker. */
  props: readonly [DrawingName, DrawingName, DrawingName, DrawingName];
  /** Instead of the world's. */
  scene?: SceneName | "none";
};

const spex = (
  id: string,
  title: string,
  category: SpexTheme["category"],
  world: WorldName,
  colours: string,
  props: string,
  scene?: SceneName | "none"
): SpexTheme => ({
  id,
  title,
  category,
  world,
  colours: colours.split(" ") as unknown as SpexTheme["colours"],
  props: props.split(" ") as unknown as SpexTheme["props"],
  scene,
});

// prettier-ignore
export const CATALOGUE: ReadonlyArray<SpexTheme> = [
  //                                                          page    header  sidebar trim    buttons
  spex("1948-bojan", "Bojan", "gamla", "print",                      "#f4ead6 #1f3f86 #16306a #c9a24a #1f3f86", "shark heart cards ring", "sea"),
  spex("1949-erik-xiv", "Erik XIV", "gamla", "court",                "#ece8dc #35353a #26262b #c23a34 #a82a26", "lute dog crown candle"),
  spex("1950-caesarion", "Cæsarion", "gamla", "antique",             "#14202a #0b141b #0e181f #b9c6cc #4d6876", "galea pyramid laurel serpent"),
  spex("1951-scheherazade", "Scheherazade", "gamla", "orient",       "#fbf0e0 #d9601a #5a2c16 #e8741f #b04710", "turban bottle crescent book"),
  spex("1952-anna", "Anna", "gamla", "court",                        "#cfe0d4 #24408a #1b306c #4c6fb5 #24408a", "rapier plumehat goblet snow"),
  spex("1953-caesarion", "Cæsarion", "gamla", "antique",             "#0c161c #c98d3a #081015 #d99c46 #8a5a1c", "laurel coins column pyramid"),
  spex("1954-henrik-8", "Henrik 8", "gamla", "court",                "#f6ecdc #2f4a8c #6d2f4a #a35a78 #7a3350", "axe crown ring cutlery"),
  spex("1955-gustaf-e-son-vasa", "Gustaf E:son Vasa", "gamla", "medieval", "#232c31 #171f23 #1a2226 #b9c0a8 #5d6f5c", "skis sheaf snow crown", "snow"),
  spex("1956-napoleon", "Napoleon", "gamla", "print",                "#f7efdf #1f3f87 #1b1b1d #1f3f87 #1f3f87", "bicorne dog cannon eagle"),
  spex("1957-statyerna", "Statyerna", "gamla", "antique",            "#fbeee2 #17140f #17140f #e2702a #b34e12", "statue column hammer amphora"),
  spex("1958-lucrezia", "Lucrezia", "gamla", "medieval",             "#f8f6f1 #131313 #131313 #e01f2a #c0141f", "vial arch goblet key"),
  spex("1959-katarina-ii", "Katarina II", "gamla", "russia",         "#fbefec #b8101f #1a1213 #d8303a #b8101f", "samovar tophat boot onion"),
  spex("1960-starke-august", "Starke August", "gamla", "court",      "#151213 #5e1417 #0d0b0b #d8c9b4 #8a1d22", "horseshoe wig goblet crown"),
  spex("1961-klodvig", "Klodvig", "gamla", "medieval",               "#101a17 #0a1210 #0b1412 #ee7a26 #b04e0e", "candle axe masks shield"),
  spex("1962-don-pedro", "Don Pedro", "gamla", "court",              "#f4f7fb #2b63c6 #161a22 #c2222e #2456b0", "rose candy guitar castle", "hills"),
  spex("1963-charles-ii", "Charles II", "gamla", "court",            "#f5f7fc #2a4bc0 #14204e #d8202c #2a4bc0", "apple cutlery crown magnifier"),
  spex("1964-nebukadnesar", "Nebukadnesar", "gamla", "orient",       "#0f2450 #0a1a3c #0b1c40 #58d3bd #1a7f78", "tower tablet crescent lion"),
  spex("1965-sven-duva", "Sven Duva", "gamla", "print",              "#fdf8cf #1c2f8c #16246c #f5df10 #1c2f8c", "musket dove ghost castle"),
  spex("1966-montezuma", "Montezuma", "gamla", "sun",                "#fdf0dc #d8431c #1f3f82 #f4c020 #b8340f", "sunface coins cactus feather"),
  spex("1967-alexander", "Alexander", "gamla", "antique",            "#fbeee4 #c9161c #571a35 #d8353a #b01018", "knot sword galea column"),
  spex("1968-richard-iii", "Richard III", "gamla", "medieval",       "#f3e2ee #7a3f86 #46205a #b573b4 #6d2f80", "throne rose peace crown"),
  spex("1969-margareta", "Margareta", "gamla", "medieval",           "#f3faf6 #1d1a16 #26211b #f09a28 #9a5406", "key crown shield sunface"),
  spex("1970-george-washington", "George Washington", "gamla", "print", "#f7efd9 #d95a1c #2f6da0 #ee7a30 #a83e0c", "cherries horse kite bell", "hills"),
  spex("1971-noak", "Noak", "gamla", "sea",                          "#eaf4fa #1272ae #0c4d78 #67b1da #0f669c", "ark dove giraffe umbrella"),
  spex("1972-turandot", "Turandot", "gamla", "east",                 "#15120d #0c0a07 #0f0d09 #c9a15a #7c5a1e", "fan lantern hourglass galleon"),
  spex("1973-25-arsjubileet", "25-årsjubileet", "jubileum", "stage",    "#f0dfbd #1b1712 #2a221a #bd9558 #7a5318", "cake champagne masks hat"),
  spex("1973-fredrik-den-store", "Fredrik den Store", "gamla", "court", "#f5ebf4 #4a1048 #350a35 #a869a6 #5c1a5a", "flute snuff wig eagle"),
  spex("1974-sherlock-holmes", "Sherlock Holmes", "gamla", "gothic", "#1c140a #ce7a08 #120d06 #f09a12 #9a5606", "magnifier pipe footprint violin"),
  spex("1975-lionardo-da-vinci", "Lionardo da Vinci", "gamla", "workshop", "#dff0fb #1378bc #0b3f66 #2f9be0 #0f669f", "bat leaningtower palette gear"),
  spex("1976-ludvig-xiv", "Ludvig XIV", "gamla", "court",            "#fffbd0 #15130c #15130c #f6dd0c #1f1b0d", "sunface wig crown fan"),
  spex("1977-nils-dacke", "Nils Dacke", "gamla", "nature",           "#f3f7ea #3e6b22 #28471a #82ab58 #3a6620", "pine axe crossbow torch"),
  spex("1978-dr-livingstone", "Dr. Livingstone", "gamla", "nature",  "#fdf6ee #1b1a18 #1b1a18 #ea4626 #bf2c10", "pith lion elephant compass", "jungle"),
  spex("1979-knappt-ett-chalmersspex", "Knappt ett Chalmersspex", "jubileum", "stage", "#fff4e2 #7b2a6e #4a2350 #f0a03a #a8321f", "button rainbow star masks", "none"),
  spex("1979-nero", "Nero", "gamla", "antique",                      "#fbeaf0 #5a4650 #40323a #dd8ba6 #8f3555", "flame lyre laurel galea"),
  spex("1980-tutankhamon", "Tutankhamon", "gamla", "egypt",          "#171309 #0c0a05 #100d06 #d9b22a #86690c", "nemes scarab ankh pyramid"),
  spex("1981-ludwig-van-beethoven", "Ludwig van Beethoven", "gamla", "stage", "#e6e7ea #17171a #17171a #8f949c #3a3d45", "ear notes quill candle"),
  spex("1982-john-ericsson", "John Ericsson", "gamla", "invention",  "#fbf3e0 #211d18 #211d18 #d8432a #b02a14", "locomotive propeller gear watch"),
  spex("1983-filip-ii", "Filip II", "gamla", "sea",                  "#eef3f9 #4a1a1c #361113 #a06a5a #6e2426", "galleon anchor spyglass cannon"),
  spex("1984-lasse-maja", "Lasse-Maja", "gamla", "print",            "#f8f7f4 #22201f #22201f #cf2a34 #b01c28", "bonnet padlock candle moneybag"),
  spex("1985-olof-skotkonung", "Olof Skötkonung", "gamla", "viking", "#def2fa #14191b #14191b #6cc21c #2a6a10", "viking spring roundshield axe", "hills"),
  spex("1986-victoria", "Victoria", "gamla", "orient",               "#fffcd2 #1d1c12 #1d1c12 #6cb81e #35700c", "umbrella elephant crown cup", "jungle"),
  spex("1987-montgomery", "Montgomery", "gamla", "print",            "#fdf3ea #cf2c14 #2a3390 #e2603a #b0220c", "beret tank fox compass", "dunes"),
  spex("1988-svartskagg", "Svartskägg", "gamla", "sea",              "#101416 #a5121e #0a0d0e #3f9a97 #a5121e", "parrot skull chest galleon"),
  spex("1989-christina", "Christina", "gamla", "court",              "#f7f6f4 #c4121e #5a0c14 #dd3a42 #b40e1a", "feather crown books seal"),
  spex("1990-klondike", "Klondike", "gamla", "western",              "#17121d #0e0b12 #110d16 #e6c02a #6f2d92", "moose pickaxe pine coins"),
  spex("1991-gutenberg", "Gutenberg", "gamla", "medieval",           "#f8f3e6 #6d1f14 #1b1613 #a8432e #7a2214", "press letterblock book bottle", "rooftops"),
  spex("1992-krosus", "Krösus", "gamla", "antique",                  "#e6f2fd #3f87d2 #1d4f8a #f0c030 #1f62a8", "lion coins moneybag column"),
  spex("1993-stradivarius", "Stradivarius", "gamla", "stage",        "#faeee6 #c41236 #2a1416 #c2a06a #b00e30", "violin notes scroll rapier"),
  spex("1994-ivan-den-forskracklige", "Ivan den förskräcklige", "gamla", "russia", "#e4ebf5 #1f3f8c #14295e #b0905a #1f3f8c", "onion axe bear crown"),
  spex("1995-snorre", "Snorre", "gamla", "viking",                   "#212a14 #151c0c #18200e #ecd24a #56660f", "runestone serpent quill book", "mountains"),
  spex("1996-nobel", "Nobel", "gamla", "invention",                  "#f6f1e2 #0a2fa3 #08247c #e0b52c #0a2fa3", "medal dynamite flask quill"),
  spex("1997-ali-baba", "Ali Baba", "gamla", "orient",               "#12305c #96150f #0c2348 #e8bf62 #a81c15", "camel cave amphora coins"),
  spex("1998-skona-helena", "Sköna Helena", "gamla", "antique",      "#f6f1e2 #2467b0 #174a82 #ecc438 #1f5ea4", "trojan lips apple column"),
  spex("1999-nostradamus", "Nostradamus", "gamla", "space",          "#17133f #0e0b2c #110d33 #a99be8 #51429e", "crystal hourglass moon telescope", "none"),
  spex("2000-mose", "Mose", "gamla", "egypt",                        "#4a120a #2e0a05 #380d07 #e0a850 #a8391a", "tablet basket flame ankh"),
  spex("2001-marco-polo", "Marco Polo", "gamla", "east",             "#e2f2ff #2f6fd8 #2a2a8c #ee8a2a #1f59b8", "dragon compass camel lantern"),
  spex("2002-dracula", "Dracula", "gamla", "gothic",                 "#0f0c0e #4a0c14 #0a0809 #e0d6b0 #9a1a26", "bat moon candle notes"),
  spex("2003-gagarin", "Gagarin", "bob", "space",                  "#182650 #101a3a #141f44 #d9b3d0 #7a3f7e", "rocket sputnik helmet star", "domes"),
  spex("2003-mata-hari", "Mata Hari", "vera", "jazz",               "#fdeae2 #c41c30 #1c1416 #f08a4a #b0162a", "eye fan envelope lips"),
  spex("2004-heliga-birgitta", "Heliga Birgitta", "bob", "medieval", "#fdf6e6 #d2341c #155f7c #5ab4cc #b8280f", "wheelcross seal book candle"),
  spex("2004-phileas-fogg", "Phileas Fogg", "vera", "invention",    "#f8f0cf #11587c #4a1420 #c2a43c #0f5478", "balloon watch tophat globe", "hills"),
  spex("2005-arthur", "Arthur", "vera", "medieval",                 "#f1f6f6 #45565c #2e3b40 #c9a63a #8f1a2a", "swordstone roundtable crown dragon"),
  spex("2005-gustav-ii-adolf", "Gustav II Adolf", "bob", "stage",  "#f7f3f1 #a81c34 #26282c #c84a60 #a01830", "galleon plumehat curtain spyglass", "sea"),
  spex("2006-amelia-earhart", "Amelia Earhart", "vera", "jazz",     "#e6f3fb #1c66a0 #123f66 #f0902c #1a5e94", "plane goggles cloud compass"),
  spex("2006-casanova", "Casanova", "bob", "stage",                "#eef8e6 #1f6e1c #154a16 #d02446 #a81434", "venetian rose gondola heart", "sea"),
  spex("2007-frankenstein", "Frankenstein", "vera", "gothic",       "#121a38 #0b1126 #0d142c #c2cdf0 #42589c", "bolt castle flask twinflower", "mountains"),
  spex("2007-hannibal", "Hannibal", "bob", "antique",              "#fdf0da #b8201c #5a1a12 #f0982c #a81a18", "elephant mountain galea roundshield", "mountains"),
  spex("2008-picasso", "Picasso", "bob", "stage",                  "#e2f4fd #1a1a1c #1a1a1c #e08a66 #b8264a", "palette tent tophat moustache"),
  spex("2008-wyatt-earp-doc-holliday", "Wyatt Earp & Doc Holliday", "vera", "western", "#f0e2c0 #4a2412 #33190d #a8632a #8a2a16", "sheriff tooth locomotive potato"),
  spex("2009-newton", "Newton", "bob", "space",                    "#0c1512 #07100c #08110d #d2b23c #1c6a4a", "apple prism telescope globe"),
  spex("2009-taj-mahal", "Taj Mahal", "vera", "orient",             "#fdeedd #a02a86 #6a1a5a #f0862c #96207c", "lotus elephant dome notes", "palace"),
  spex("2010-kristian-tyrann", "Kristian Tyrann", "bob", "medieval", "#fdf3bc #2a2e36 #2a2e36 #c43a22 #a82814", "castle axe crown shield"),
  spex("2010-lucia", "Lucia", "vera", "antique",                    "#efead0 #5e5a30 #3f3c1e #c8302a #ae1c18", "lightcrown candle laurel column"),
  spex("2011-karl-xii", "Karl XII", "vera", "court",                "#e8eef6 #22365e #16243f #d6b32c #22407c", "tricorn button potato sword", "mountains"),
  spex("2011-marie-curie", "Marie Curie", "bob", "invention",      "#e6fae8 #1c5a38 #123c26 #6cc47e #1c6a3e", "radiation eiffel atom flask", "rooftops"),
  spex("2012-broderna-lumiere", "Bröderna Lumière", "vera", "jazz", "#fdeae8 #2a2426 #2a2426 #e29a96 #a03444", "camera film locomotive dog", "rooftops"),
  spex("2012-christofer-columbus", "Christofer Columbus", "bob", "sea", "#2c1710 #1a0d08 #20110b #e8a860 #9a4a1c", "egg galleon compass candle"),
  spex("2013-bellman", "Bellman", "bob", "court",                  "#fbf6ee #b41c1c #14442a #2f8a50 #a81818", "grapes lute bottle goblet"),
  spex("2013-zheng", "Zheng", "vera", "east",                       "#eef7ea #b82a5c #2f5a2c #e8b62c #a02250", "wall teapot blossom dragon", "wall"),
  spex("2014-herakles", "Herakles", "bob", "antique",              "#fbeee6 #a8502e #2f4a92 #e8c638 #953f1e", "club lion serpent column"),
  spex("2014-jeanne-d-arc", "Jeanne d'Arc", "vera", "medieval",     "#fdf0d4 #a82c0a #3a1a0c #f0a01c #a02a08", "banner horse sword castle"),
  spex("2015-anne-bonny", "Anne Bonny", "vera", "sea",              "#f5f6f7 #17181a #17181a #c8242c #b01a24", "skull galleon chest rapier"),
  spex("2015-rasputin", "Rasputin", "bob", "russia",               "#241414 #7a1814 #180d0d #e0a83c #9a2018", "puppet onion eye samovar"),
  spex("2016-al-capone", "Al Capone", "vera", "jazz",               "#121c5c #0b123e #0e164a #7cc4f4 #2a5cc4", "fedora violincase searchlight skyscraper"),
  spex("2016-kleopatra", "Kleopatra", "bob", "egypt",              "#fbf2df #2c4696 #1f3270 #e8903a #a8480c", "serpent ankh nemes coins"),
  spex("2017-magnus-ladulas", "Magnus Ladulås", "bob", "medieval", "#e8f0e6 #3c4a42 #28332d #93aa94 #3f5c4a", "padlock crown key sheaf"),
  spex("2017-michelangelo", "Michelangelo", "vera", "workshop",     "#fbf1ea #4a4470 #302c4c #e08a4c #a04c18", "chisel figleaf cloud palette"),
  spex("2018-ada-lovelace", "Ada Lovelace", "vera", "invention",    "#fdf3d2 #6a5088 #47345e #c2668a #6a4a8a", "punchcard rose gear book"),
  spex("2018-geronimo", "Geronimo", "bob", "western",              "#f8ebb8 #3a3026 #3a3026 #c08a2c #8a4a14", "arrows hatchet feather horse"),
  spex("2019-karin-mansdotter", "Karin Månsdotter", "vera", "court", "#0f1f6a #0a154c #0c1958 #f0c878 #3a56c0", "nuts crescent star crown", "castle"),
  spex("2019-marie-antoinette", "Marie Antoinette", "bob", "court", "#fdeef4 #c4658c #7a3a58 #ec9cbc #a83a6c", "birdcage cake wig fan"),
  spex("2020-carl-von-linne", "Carl von Linné", "nya", "nature",   "#fdfbe8 #5f7a24 #3c4f18 #d8a63c #56701c", "twinflower potato magnifier book"),
  spex("2021-aristoteles", "Aristoteles", "nya", "antique",        "#e2f7f6 #137c84 #0d555b #e85a92 #0f6e76", "arch owl scroll blossom"),
  spex("2022-h-c-andersen", "H. C. Andersen", "nya", "nature",     "#0d3a24 #082818 #0a2f1d #dcb44c #2a7a4a", "duck books scissors crown"),
  spex("2023-elisabeth-i", "Elisabeth I", "nya", "court",          "#2c0f40 #1c082a #220b32 #dcb85c #7e2f9e", "ruff pearls curtain galleon", "stage"),
  spex("2024-gauss", "Gauss", "nya", "invention",                  "#fdeee0 #1f1a20 #1f1a20 #f08a1c #b83c08", "bellcurve pistol compass star", "hills"),
  spex("2025-ask-och-embla", "Ask och Embla", "nya", "viking",     "#dfe8d4 #12333a #0c242a #e09a4c #17565c", "tree raven viking serpent"),
];
