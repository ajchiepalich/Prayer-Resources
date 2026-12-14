export type PrayerItem =
  | { kind: "bullet"; label?: string; text: string }
  | { kind: "pair"; place: string; person: string }
  | { kind: "vision"; title: string; context: string; prayer: string };

export type GuideSection = {
  id: string;
  shortLabel: string;
  title: string;
  intro: string;
  items: PrayerItem[];
};

export const brand = {
  name: "Church of the Highlands",
  guideTitle: "Leadership Prayer Guide",
  tagline: "Pray for the leaders who serve our country, our state, and our church.",
  sourcePdf: "https://assets.highlands.io/21days/leadership-prayer-guide.pdf",
};

export const sections: GuideSection[] = [
  {
    id: "country",
    shortLabel: "Country",
    title: "Leaders of Our Country",
    intro: "Lift up national leaders who shape laws, justice, and representation.",
    items: [
      {
        kind: "bullet",
        text: "President Donald Trump & Vice President JD Vance",
      },
      {
        kind: "bullet",
        label: "Supreme Court Justices",
        text: "John Roberts, Jr., Clarence Thomas, Samuel Alito, Jr., Sonia Sotomayor, Elena Kagan, Neil Gorsuch, Brett Kavanaugh, Amy Coney Barrett, Ketanji Brown Jackson",
      },
      {
        kind: "bullet",
        label: "U.S. Senators (AL)",
        text: "Katie Britt, Tommy Tuberville",
      },
      {
        kind: "bullet",
        label: "U.S. Senators (GA)",
        text: "John Ossoff, Raphael Warnock",
      },
      {
        kind: "bullet",
        label: "U.S. Representatives (AL)",
        text: "Robert Aderholt, Shomari Figures, Barry Moore, Gary Palmer, Mike Rogers, Terri Sewell, Dale Strong",
      },
      {
        kind: "bullet",
        label: "U.S. Representatives (GA)",
        text: 'Rick Allen, Sanford Bishop, Buddy Carter, Andrew Clyde, Mike Collins, Marjorie Greene, Brian Jack, Henry "Hank" Johnson, Barry Loudermilk, Lucy McBath, Rich McCormick, Austin Scott, David Scott, Nikema Williams',
      },
    ],
  },
  {
    id: "state",
    shortLabel: "State",
    title: "Leaders of Our State",
    intro: "Pray for governors, lieutenant governors, and mayors across Alabama and Georgia.",
    items: [
      {
        kind: "bullet",
        label: "Alabama",
        text: "Governor Kay Ivey & Lieutenant Governor Will Ainsworth",
      },
      {
        kind: "bullet",
        label: "Georgia",
        text: "Governor Brian Kemp & Lieutenant Governor Burt Jones",
      },
      { kind: "pair", place: "Alabaster", person: "Scott Brakefield" },
      { kind: "pair", place: "Anniston", person: "Ciara Smith" },
      { kind: "pair", place: "Auburn", person: "Ron Anders" },
      { kind: "pair", place: "Bessemer", person: "Kenneth Gulley" },
      { kind: "pair", place: "Birmingham", person: "Randall Woodfin" },
      { kind: "pair", place: "Columbus", person: "Skip Henderson" },
      { kind: "pair", place: "Daphne", person: "Robin LeJeune" },
      { kind: "pair", place: "Demopolis", person: "Woody Collins" },
      { kind: "pair", place: "Florence", person: "Ron Tyler" },
      { kind: "pair", place: "Fultondale", person: "Jim Lowery" },
      { kind: "pair", place: "Gadsden", person: "Craig Ford" },
      { kind: "pair", place: "Helena", person: "Billy Rosener" },
      { kind: "pair", place: "Hoover", person: "Nick Derzis" },
      { kind: "pair", place: "Huntsville", person: "Tommy Battle" },
      { kind: "pair", place: "Irondale", person: "James Stewart, Jr." },
      { kind: "pair", place: "Madison", person: "Ranae Bartlett" },
      { kind: "pair", place: "Mobile", person: "Spiro Cheriogotis" },
      { kind: "pair", place: "Montgomery", person: "Steven Reed" },
      { kind: "pair", place: "Muscle Shoals", person: "Billy Hudson" },
      { kind: "pair", place: "Newnan", person: "James Shepherd" },
      { kind: "pair", place: "Opelika", person: "Eddie Smith" },
      { kind: "pair", place: "Oxford", person: "Alton Craft" },
      { kind: "pair", place: "Peachtree City", person: "Kim Learnard" },
      { kind: "pair", place: "Pelham", person: "Rick Wash" },
      { kind: "pair", place: "Prattville", person: "Bill Gillespie, Jr." },
      { kind: "pair", place: "Sylacauga", person: "Matt Hubbard" },
      { kind: "pair", place: "Troy", person: "Jason Reeves" },
      { kind: "pair", place: "Tuscaloosa", person: "Walt Maddox" },
    ],
  },
  {
    id: "church",
    shortLabel: "Church",
    title: "Leaders of Our Church",
    intro: "Cover Highlands overseers, trustees, and elders in prayer.",
    items: [
      {
        kind: "bullet",
        label: "Overseers",
        text: "Rick Bezet, Rob Hoskins, Jim Laffoon, Tom Mullins, Larry Stockstill",
      },
      {
        kind: "bullet",
        label: "Trustees",
        text: "Barry Howton, Phillip Jauregui, Brant McDuffie, Ken Polk, Robert Sorrell, Johnny Walker, John Wright",
      },
      {
        kind: "bullet",
        label: "Elders",
        text: "Mark Pettus (Lead Pastor), Chris Hodges (Founding Pastor), Steve Blair, CJ Blount, Kellen Coldiron, Lee Domingue, Hamp Greene, Denny Hodges, John Larson, Blake Lindsey, Dino Rizzo, Layne Schranz",
      },
    ],
  },
  {
    id: "vision",
    shortLabel: "Vision",
    title: "Our Vision",
    intro: "Pray through the Highlands pathway — know God, find freedom, discover purpose, make a difference.",
    items: [
      {
        kind: "vision",
        title: "Know God",
        context: "Weekend Services",
        prayer: "Pray for the lost to be saved.",
      },
      {
        kind: "vision",
        title: "Find Freedom",
        context: "Small Groups",
        prayer:
          "Pray for group members to connect relationally and experience freedom.",
      },
      {
        kind: "vision",
        title: "Discover Purpose",
        context: "Growth Track",
        prayer:
          "Pray for people to discover their God-given purpose and be motivated to take their next step.",
      },
      {
        kind: "vision",
        title: "Make a Difference",
        context: "Dream Team",
        prayer: "Pray for all who serve others.",
      },
    ],
  },
  {
    id: "locations",
    shortLabel: "Locations",
    title: "Highlands Locations and Pastors",
    intro: "Pray by name for campus pastors across every Highlands location.",
    items: [
      { kind: "pair", place: "Alabaster", person: "Lee Martinez" },
      { kind: "pair", place: "Auburn", person: "Patrick Keim" },
      { kind: "pair", place: "Columbus", person: "Ryan Rogers" },
      { kind: "pair", place: "Daphne", person: "Matt LeBrun" },
      { kind: "pair", place: "Demopolis", person: "David Grizzard" },
      { kind: "pair", place: "Fultondale", person: "Seth Hand" },
      { kind: "pair", place: "Gadsden", person: "Colin Campbell" },
      { kind: "pair", place: "Grandview", person: "Matt Minor" },
      { kind: "pair", place: "Grants Mill", person: "Blake Lindsey" },
      { kind: "pair", place: "Greystone", person: "Zeke Walters" },
      { kind: "pair", place: "Highlands en Español", person: "Vidal Solito" },
      { kind: "pair", place: "Huntsville", person: "Allen Pedram" },
      { kind: "pair", place: "Madison", person: "Jason Morgan" },
      { kind: "pair", place: "Montgomery", person: "Connor Montgomery" },
      { kind: "pair", place: "Opelika", person: "Kevin Haefner" },
      { kind: "pair", place: "Oxford", person: "David Williams" },
      { kind: "pair", place: "Peachtree City", person: "Caleb Chambers" },
      { kind: "pair", place: "Prattville", person: "Chris Erwin" },
      { kind: "pair", place: "Riverchase", person: "Vidal Solito" },
      { kind: "pair", place: "Shoals", person: "Joe Collins" },
      { kind: "pair", place: "Southwest", person: "Hunter Lambert" },
      { kind: "pair", place: "Sylacauga", person: "Chapman Smith" },
      { kind: "pair", place: "Troy", person: "Austin Brauer" },
      { kind: "pair", place: "Tuscaloosa", person: "Bubba Massey" },
      { kind: "pair", place: "Woodlawn", person: "Jamil Gilleylen" },
    ],
  },
  {
    id: "ministries",
    shortLabel: "Ministries",
    title: "Ministry Focuses",
    intro: "Pray for ministry leaders serving children, students, worship, outreach, and more.",
    items: [
      { kind: "pair", place: "Children", person: "Beth Cunningham" },
      { kind: "pair", place: "College", person: "Bubba Massey" },
      {
        kind: "pair",
        place: "Highlands College",
        person: "Chancellor Chris Hodges",
      },
      { kind: "pair", place: "Students", person: "Sam Domingue" },
      { kind: "pair", place: "Worship", person: "Blake Lindsey" },
      {
        kind: "pair",
        place: "Dream Centers / Outreach",
        person: "Dino Rizzo",
      },
      {
        kind: "pair",
        place: "Christ Health Center",
        person: "Dr. Robert Record",
      },
      {
        kind: "pair",
        place: "Correctional Ministry",
        person: "Kevin George",
      },
    ],
  },
];
