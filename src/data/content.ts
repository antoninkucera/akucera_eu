export interface SpeakingItem {
  date: string;
  title: string;
  event: string;
  eventLink?: string;
  talkLink?: string;
  videoLink?: string;
  pdfLink?: string;
  additionalLinks?: Array<{ label: string; url: string }>;
  type?: 'conference' | 'podcast' | 'meetup';
}

export interface FocusArea {
  id: string;
  title: string;
  description: string;
}

export interface LinkItem {
  label: string;
  url?: string;
}

export interface Content {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    topics: string;
    writing: string;
    speaking: string;
    contact: string;
    langSwitchUrl: string;
    langSwitchLabel: string;
  };
  hero: {
    eyebrow: string;
    title1: string;
    title2: string;
    description: string;
    btnNewsletter: string;
    moreAbout: string;
  };
  stats: Array<{ value: string; label: string }>;
  topicsSection: {
    title: string;
    items: FocusArea[];
    alsoLabel: string;
    also: LinkItem[];
  };
  writing: {
    title: string;
    btnSubscribe: string;
    viewAll: string;
    dateLocale: string;
    // skrýt české články (feed nemá jazyk u článku, poznají se podle diakritiky v nadpisu)
    hideCzechPosts: boolean;
  };
  speaking: {
    title: string;
    subtitle: string;
    chartLabel: string;
    colDate: string;
    colTalk: string;
    colEvent: string;
    colMaterial: string;
    linkLabel: string;
    videoLabel: string;
    pdfLabel: string;
    items: SpeakingItem[];
  };
  contact: {
    title: string;
    subtitle: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    submitBtn: string;
    sending: string;
    sent: string;
    success: string;
    error: string;
    spamNote: string;
    mailSubject: string;
  };
  footer: {
    rights: string;
  };
}

const speakingItems: SpeakingItem[] = [
  {
    date: "26.11.2026",
    title: "Panel: AI už máme. A co teď?",
    event: "Primetime for Big Data 2026",
    eventLink: "https://www.primetimefor.cz",
    talkLink: "https://www.primetimefor.cz/program",
    type: "conference"
  },
  {
    date: "26.5.2026",
    title: "Panel: Technical Debt as a Strategic Lever",
    event: "IDC CIO Summit Czechia 2026",
    eventLink: "https://event.idc.com/event/cio-summit-czechia/",
    talkLink: "https://event.idc.com/event/cio-summit-czechia/agenda/",
    type: "conference"
  },
  {
    date: "27.11.2025",
    title: "BI leader: agent with a licence \"to change\"",
    event: "DataDay 2025",
    eventLink: "http://dataday.cz",
    pdfLink: "https://akucera.eu/wp-content/uploads/2025/12/dataday_2025_final_final.pdf",
    type: "conference"
  },
  {
    date: "17.3.2025",
    title: "IT Talks podcast interview",
    event: "IT Talks Podcast",
    videoLink: "https://www.youtube.com/watch?v=D3-n9W7-Mcg",
    type: "podcast"
  },
  {
    date: "20.11.2024",
    title: "Data Cleaning with SQL and ML",
    event: "DataDay 2024",
    eventLink: "http://dataday.cz",
    pdfLink: "https://akucera.eu/wp-content/uploads/2025/12/dataday_1124_final.pdf",
    type: "conference"
  },
  {
    date: "14.9.2024",
    title: "MeasureCamp Czechia 2023 / 2024",
    event: "MeasureCamp Czechia",
    talkLink: "https://czechia.measurecamp.org/2023/09/14/measurecamp-czechia-2023/",
    type: "conference"
  },
  {
    date: "25.5.2023",
    title: "Global Expansion based on Data",
    event: "BI Meetup",
    talkLink: "https://cz.linkedin.com/posts/antoninkucera_dostal-jsem-mo%C5%BEnost-promluvit-na-bi-networking-activity-7062419892796317696-kzQB",
    type: "meetup"
  },
  {
    date: "23.5.2023",
    title: "dCast - I see business intelligence as the brain of the company",
    event: "dCast Podcast",
    talkLink: "https://open.spotify.com/episode/3KPbPpOyFbZvxO5GQXOfvl?si=9J6vYAz5TGCK-brA823Snw",
    type: "podcast"
  },
  {
    date: "26.1.2023",
    title: "DataTalk podcast #23 - Head of BI at Livesport",
    event: "DataTalk Podcast",
    talkLink: "https://open.spotify.com/episode/4YYogcfxPUOQYBEgid4czi",
    additionalLinks: [
      { label: "Ceskepodcasty.cz", url: "https://ceskepodcasty.cz/podcast/data-talk/data-talk-23-antonin-kucera-livesport" },
      { label: "DataTalk.cz", url: "https://www.datatalk.cz/podcast/epizoda-23" }
    ],
    type: "podcast"
  },
  {
    date: "4.1.2023",
    title: "SharkTalk - Not all analysts are the same!",
    event: "SharkTalk",
    videoLink: "https://www.youtube.com/watch?v=13gLng75IgQ",
    type: "podcast"
  },
  {
    date: "10.6.2022",
    title: "Being data-informed, not data-driven",
    event: "WebExpo Conference 2022",
    talkLink: "https://webexpo.net/prague2022/talk/being-data-informed-not-data-driven-is-where-it-s-at.html",
    videoLink: "https://slideslive.com/38984439/being-datainformed-not-datadriven?ref=folder-104209",
    type: "conference"
  },
  {
    date: "21.10.2021",
    title: "Cookie bar optimization: Possible impact on data quality",
    event: "Data Restart 2021",
    talkLink: "https://www.datarestart.cz/2021",
    type: "conference"
  },
  {
    date: "4.9.2021",
    title: "Cookie bar optimization",
    event: "MeasureCamp Czechia 2021",
    type: "conference"
  },
  {
    date: "5.9.2020",
    title: "From raw data to User Journey",
    event: "MeasureCamp Czechia 2020",
    talkLink: "https://docs.google.com/presentation/d/1mRk4UIY0XuUFhj4dYue0_K3uYtA-e2GoJ60GkLnlvPs/edit#slide=id.g944c65bc40_0_19",
    eventLink: "https://czechia.measurecamp.org/",
    type: "conference"
  },
  {
    date: "21.11.2019",
    title: "Data analytics for 130+ applications",
    event: "Tech Event",
    videoLink: "https://www.youtube.com/watch?v=Des8UJYxdPE",
    type: "conference"
  }
];

export const contentEN: Content = {
  meta: {
    title: "Antonín Kučera — Data Strategist & Head of BI",
    description: "Data Strategist & Head of BI, Data Science & Ad Operations at Livesport. Focus on Sports Data, AI in Analytics, Data Strategy, and iGaming."
  },
  nav: {
    topics: "Focus",
    writing: "Writing",
    speaking: "Speaking",
    contact: "Contact",
    langSwitchUrl: "/cs/",
    langSwitchLabel: "Česká verze"
  },
  hero: {
    eyebrow: "Head of BI, Data Science & Ad Ops · Livesport",
    title1: "Being data-informed,",
    title2: "not data-driven.",
    description: "I build data cultures where insight actually changes decisions. 13+ years across digital consulting and business intelligence. Today I lead analysts, engineers and data scientists at Livesport, a sports data company serving 100M+ fans.",
    btnNewsletter: "Read the newsletter",
    moreAbout: "More about me"
  },
  stats: [
    { value: "13+", label: "years in data & BI" },
    { value: "100M+", label: "fans behind the data I work with" },
    { value: "{talks}", label: "talks & podcasts since {since}" },
    { value: "VŠE", label: "Ing., Information Management" }
  ],
  topicsSection: {
    title: "What I work on",
    items: [
      {
        id: "bi-ai",
        title: "BI & AI in analytics",
        description: "Generative AI and LLM agents inside BigQuery to clean data and surface insight, on a modern dbt and Looker stack."
      },
      {
        id: "strategy",
        title: "Data strategy & governance",
        description: "Roadmaps, data literacy programs and governance that turn raw metrics into decisions and sustainable revenue."
      },
      {
        id: "sports-data",
        title: "Sports data & iGaming",
        description: "Real-time match data, fan engagement, odds dynamics and data-driven ad operations at global scale."
      }
    ],
    alsoLabel: "Also",
    also: [
      { label: "mentoring at Dobrodata", url: "https://dobrodata.cz/mentori/antonin-kucera/" },
      { label: "open-source SQL & Python on GitHub", url: "https://github.com/antoninkucera" },
      { label: "AI & data job-market telemetry at Vector87", url: "https://vector87.com/" },
      { label: "open data & world statistics" }
    ]
  },
  writing: {
    title: "Writing",
    btnSubscribe: "Subscribe on Substack",
    viewAll: "All articles on Substack",
    dateLocale: "en-GB",
    hideCzechPosts: true
  },
  speaking: {
    title: "Speaking",
    subtitle: "Conferences, panels and podcasts on building data teams and data culture.",
    chartLabel: "Talks per year",
    colDate: "Date",
    colTalk: "Talk",
    colEvent: "Event",
    colMaterial: "Material",
    linkLabel: "Link",
    videoLabel: "Video",
    pdfLabel: "Slides",
    items: speakingItems
  },
  contact: {
    title: "Let's talk data.",
    subtitle: "Fellow data leader, analyst or event organizer? I'm happy to speak, mentor or compare notes.",
    nameLabel: "Name",
    emailLabel: "Email",
    messageLabel: "Message",
    submitBtn: "Send message",
    sending: "Sending...",
    sent: "Sent",
    success: "Thank you! Your message has been sent.",
    error: "Could not send the form directly. Opening your email client...",
    spamNote: "Protected against spam.",
    mailSubject: "Message from akucera.eu from"
  },
  footer: {
    rights: "All rights reserved."
  }
};

export const contentCS: Content = {
  meta: {
    title: "Antonín Kučera — Data Strategist & Head of BI",
    description: "Antonín Kučera je Head of BI v Livesportu a Data Strategist. Zaměření na sportovní data, AI v analytice, datové strategie a iGaming."
  },
  nav: {
    topics: "Témata",
    writing: "Články",
    speaking: "Přednášky",
    contact: "Kontakt",
    langSwitchUrl: "/",
    langSwitchLabel: "English version"
  },
  hero: {
    eyebrow: "Head of BI, Data Science & Ad Ops · Livesport",
    title1: "Být data-informed,",
    title2: "nejen data-driven.",
    description: "Stavím datovou kulturu, ve které data opravdu mění rozhodnutí. Přes 13 let v digitálním poradenství a Business Intelligence. V Livesportu vedu analytiky, datové inženýry a data scientisty pro produkt se 100M+ fanoušky.",
    btnNewsletter: "Číst newsletter",
    moreAbout: "Více o mně"
  },
  stats: [
    { value: "13+", label: "let v datech a BI" },
    { value: "100M+", label: "fanoušků v datech, se kterými pracuji" },
    { value: "{talks}", label: "přednášek a podcastů od roku {since}" },
    { value: "VŠE", label: "Ing., Informační management" }
  ],
  topicsSection: {
    title: "Čemu se věnuji",
    items: [
      {
        id: "bi-ai",
        title: "BI & AI v analytice",
        description: "Generativní AI a LLM agenti přímo v BigQuery pro čištění dat a hledání závěrů, nad moderním stackem s dbt a Lookerem."
      },
      {
        id: "strategy",
        title: "Datová strategie & governance",
        description: "Roadmapy, programy datové gramotnosti a governance, díky kterým se z čísel stávají rozhodnutí a udržitelné příjmy."
      },
      {
        id: "sports-data",
        title: "Sportovní data & iGaming",
        description: "Zápasová data v reálném čase, chování fanoušků, dynamika kurzů a datově řízené Ad Operations v globálním měřítku."
      }
    ],
    alsoLabel: "Dále",
    also: [
      { label: "mentoring v Dobrodata", url: "https://dobrodata.cz/mentori/antonin-kucera/" },
      { label: "open-source SQL a Python na GitHubu", url: "https://github.com/antoninkucera" },
      { label: "telemetrie trhu práce v AI a datech na Vector87", url: "https://vector87.com/" },
      { label: "open data a světová statistika" }
    ]
  },
  writing: {
    title: "Články",
    btnSubscribe: "Odebírat na Substacku",
    viewAll: "Všechny články na Substacku",
    dateLocale: "cs-CZ",
    hideCzechPosts: false
  },
  speaking: {
    title: "Přednášky",
    subtitle: "Konference, panely a podcasty o budování datových týmů a datové kultury.",
    chartLabel: "Počet vystoupení po letech",
    colDate: "Datum",
    colTalk: "Téma",
    colEvent: "Akce",
    colMaterial: "Materiály",
    linkLabel: "Odkaz",
    videoLabel: "Video",
    pdfLabel: "Slidy",
    items: speakingItems
  },
  contact: {
    title: "Napište mi",
    subtitle: "Chcete zprovoznit GCP datovou architekturu, zapojit AI do BI nebo mě pozvat na přednášku?",
    nameLabel: "Jméno",
    emailLabel: "E-mail",
    messageLabel: "Zpráva",
    submitBtn: "Odeslat zprávu",
    sending: "Odesílám...",
    sent: "Odesláno",
    success: "Děkuji! Zpráva byla v pořádku odeslána.",
    error: "Formulář nelze přímo odeslat. Otevírám e-mailový klient...",
    spamNote: "Chráněno proti spamu.",
    mailSubject: "Zpráva z webu od"
  },
  footer: {
    rights: "Všechna práva vyhrazena."
  }
};
