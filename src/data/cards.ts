export type Category = 'klassiker' | 'danmark' | 'verden' | 'skoer' | 'absurd'
export type Likelihood = 'sikker' | 'mulig' | 'vild' | 'absurd'

export interface Card {
  id: string
  emoji: string
  label: string
  full: string
  category: Category
  likelihood: Likelihood
  hue: number
  pattern: number
}

export const CATEGORIES: { id: Category; name: string }[] = [
  { id: 'klassiker', name: '👑 Klassikere' },
  { id: 'danmark', name: '🇩🇰 Danmark' },
  { id: 'verden', name: '🌍 Verden' },
  { id: 'skoer', name: '🤪 Skøre' },
  { id: 'absurd', name: '🛸 Absurde' },
]

type Row = [id: string, emoji: string, label: string, full: string, likelihood: Likelihood]

// "|" marks where a long word may break on narrow phones.
const ROWS: Record<Category, Row[]> = {
  klassiker: [
    ['gud-bevare', '🙏', 'Gud bevare Danmark', 'Kongen slutter med “Gud bevare Danmark”', 'sikker'],
    ['dronning-mary', '👸', 'Dronning Mary', 'Kongen nævner Dronning Mary', 'sikker'],
    ['mary-og-jeg', '💑', '“Dronning Mary og jeg”', 'Kongen siger ordret “Dronning Mary og jeg”', 'sikker'],
    ['faeroeerne', '🇫🇴', 'Færøerne', 'Kongen nævner Færøerne', 'sikker'],
    ['groenland', '🇬🇱', 'Grønland', 'Kongen nævner Grønland', 'sikker'],
    ['sydslesvig', '🏡', 'Syd|slesvig', 'En hilsen til det danske mindretal i Sydslesvig', 'mulig'],
    ['udsendte', '🪖', 'De udsendte', 'En tak til danske udsendte og soldater', 'sikker'],
    ['politi', '🚓', 'Politiet', 'Politiet får en hilsen', 'sikker'],
    ['nytaarshilsen', '💌', 'Nytårs|hilsen', 'Kongen siger “nytårshilsen”', 'sikker'],
    ['godt-nytaar', '🥂', '“Godt nytår”', 'Kongen ønsker danskerne godt nytår', 'sikker'],
    ['sammen', '🤝', 'Sammen', 'Kongen siger “sammen”', 'sikker'],
    ['kronprinsen', '🤴', 'Kron|prinsen', 'Kronprins Christian bliver nævnt', 'sikker'],
    ['margrethe', '🌼', 'Dronning Margrethe', 'Dronning Margrethe bliver nævnt', 'mulig'],
    ['taknemmelig', '💛', 'Tak|nemmelig', 'Kongen er taknemmelig', 'sikker'],
    ['rigsfaellesskab', '🧩', 'Rigsfælles|skabet', 'Kongen siger “Rigsfællesskabet”', 'mulig'],
    ['stolt', '🦚', 'Stolt', 'Kongen er stolt af nogen eller noget', 'sikker'],
    ['haab', '🌅', 'Håb', 'Kongen taler om håb', 'mulig'],
    ['sorg-glaede', '🎭', 'Sorg og glæde', 'Sorg og glæde i samme åndedrag', 'mulig'],
    ['familie', '👨‍👩‍👧‍👦', 'Familien', 'Kongen taler om familie', 'sikker'],
    ['2027', '📅', '2027', 'Kongen siger årstallet 2027', 'mulig'],
  ],
  danmark: [
    ['royal-run', '🏃', 'Royal Run', 'Kongen får sneget Royal Run ind', 'mulig'],
    ['isabella', '🎓', 'Prinsesse Isabella', 'Prinsesse Isabella bliver nævnt', 'sikker'],
    ['josephine-vincent', '👯', 'Josephine og Vincent', 'Tvillingerne bliver nævnt', 'mulig'],
    ['joachim', '👨', 'Prins Joachim', 'Lillebror bliver nævnt', 'mulig'],
    ['vaernepligt', '🎖️', 'Værne|pligt', 'Værnepligt eller værnepligtige', 'sikker'],
    ['forsvaret', '🛡️', 'Forsvaret', 'Kongen nævner Forsvaret', 'sikker'],
    ['beredskab', '🚒', 'Bered|skabet', 'Beredskabet får en tak', 'sikker'],
    ['unge', '🧑‍🎤', 'De unge', 'Kongen taler om de unge', 'sikker'],
    ['mistrivsel', '🫂', 'Trivsel', 'Trivsel eller mistrivsel blandt unge', 'mulig'],
    ['foraeldre', '🍼', 'Forældre', 'Kongen taler om at være forælder', 'sikker'],
    ['frivillige', '🙋', 'Frivillige', 'De frivillige får en hilsen', 'mulig'],
    ['foreningsliv', '🏸', 'Forenings|liv', 'Foreningslivet bliver hyldet', 'mulig'],
    ['haandvaerk', '🔨', 'Håndværk', 'Håndværk eller lærlinge', 'mulig'],
    ['skaerm', '📱', 'Skærme', 'Skærme eller sociale medier', 'mulig'],
    ['hverdag', '☕', 'Hverdagen', 'Kongen siger “hverdag”', 'mulig'],
    ['dannebrog', '🇩🇰', 'Dannebrog', 'Flaget eller Kongeskibet Dannebrog', 'mulig'],
    ['sommer', '☀️', 'Sommeren', 'Kongen mindes sommeren', 'mulig'],
    ['37-grader', '🥵', '37 grader', 'Årets varmerekord på 37 grader', 'vild'],
    ['haandbold', '🤾', 'Håndbold', 'Håndbold eller EM-guldet', 'mulig'],
    ['vingegaard', '🚴', 'Vinge|gaard', 'Jonas Vingegaard bliver nævnt', 'vild'],
    ['hc-andersen', '🦢', 'H.C. Andersen', 'H.C. Andersen eller et af hans eventyr', 'mulig'],
    ['bornholm', '🐟', 'Bornholm', 'Solskinsøen bliver nævnt', 'vild'],
    ['folkeskole', '🏫', 'Skolen', 'Skolen eller lærerne bliver nævnt', 'mulig'],
  ],
  verden: [
    ['ukraine', '🇺🇦', 'Ukraine', 'Kongen nævner Ukraine', 'sikker'],
    ['zelenskyj', '🫡', 'Zelenskyj', 'Præsident Zelenskyj bliver nævnt', 'mulig'],
    ['fred', '🕊️', 'Fred', 'Kongen taler om fred', 'sikker'],
    ['frihed', '🗽', 'Frihed', 'Kongen taler om frihed', 'sikker'],
    ['europa', '🇪🇺', 'Europa', 'Kongen nævner Europa', 'sikker'],
    ['verden', '🌍', 'Verden', 'Kongen siger “verden”', 'sikker'],
    ['nato', '🧭', 'NATO', 'Kongen nævner NATO', 'mulig'],
    ['droner', '🛩️', 'Droner', 'Kongen nævner droner', 'mulig'],
    ['hybridkrig', '🕵️', 'Hybrid|krig', 'Hybridkrig eller hybridangreb', 'mulig'],
    ['cyber', '💻', 'Cyber|angreb', 'Cyberangreb eller hackere', 'mulig'],
    ['ai', '🤖', 'Kunstig intelligens', 'AI eller kunstig intelligens', 'sikker'],
    ['demokrati', '🗳️', 'Demokrati', 'Kongen taler om demokrati', 'mulig'],
    ['australien', '🦘', 'Australien', 'Turen til Marys hjemland', 'sikker'],
    ['arktis', '❄️', 'Arktis', 'Kongen nævner Arktis', 'mulig'],
    ['letland', '🇱🇻', 'Baltikum', 'Letland, Camp Valdemar eller Baltikum', 'mulig'],
    ['norden', '🌲', 'Norden', 'Norden eller et nordisk naboland', 'mulig'],
    ['klima', '🌡️', 'Klimaet', 'Kongen taler om klimaet', 'mulig'],
    ['usa', '🇺🇸', 'USA', 'Kongen siger “USA”', 'mulig'],
    ['trump', '🧢', 'Trump', 'Kongen siger ordet “Trump” højt', 'vild'],
    ['told', '📦', 'Told', 'Told eller toldkrig', 'vild'],
    ['maanen', '🌕', 'Månen', 'Månen, rummet eller Artemis', 'vild'],
    ['vm', '⚽', 'Fodbold-VM', 'Fodbold eller VM', 'vild'],
  ],
  skoer: [
    ['soeens-folk', '⚓', 'Søens folk', 'Den legendariske hilsen til “søens folk”', 'vild'],
    ['kondisko', '👟', 'Kondisko', 'Kongen nævner sine kondisko', 'vild'],
    ['vikingeskib', '🛶', 'Vikinger', 'Vikinger eller vikingeskibe', 'vild'],
    ['kaffemik', '🍰', 'Kaffemik', 'Kongen har været til kaffemik', 'vild'],
    ['kaededans', '💃', 'Kædedans', 'Færøsk kædedans vender tilbage', 'vild'],
    ['tommermaend', '🤕', 'Tømmer|mænd', 'Tømmermænd, i enhver betydning', 'vild'],
    ['fyrvaerkeri', '🎆', 'Fyrværkeri', 'Fyrværkeri eller beskyttelsesbriller', 'vild'],
    ['ulven', '🐺', 'Ulven', 'Ulven når helt til Amalienborg', 'vild'],
    ['mink', '🦦', 'Mink', 'Kongen siger “mink”', 'vild'],
    ['sommerhus', '🏖️', 'Sommer|hus', 'Kongen drømmer sig i sommerhus', 'vild'],
    ['hygge', '🕯️', 'Hygge', 'Kongen siger “hygge”', 'vild'],
    ['vinterbad', '🧊', 'Vinter|bad', 'Et koldt gys i Øresund', 'vild'],
    ['slaedehunde', '🎿', 'Slæde|hunde', 'Slædehunde eller Sirius', 'vild'],
    ['smukfest', '🎸', 'Festival', 'En dansk musikfestival bliver nævnt', 'vild'],
    ['tiktok', '🎵', 'TikTok', 'Kongen siger “TikTok”', 'vild'],
    ['preppe', '🥫', 'Preppe', 'Prepping, dåsemad eller hjemmeberedskab', 'vild'],
    ['benzin', '⛽', 'Benzin|priser', 'Kongen beklager sig over benzinen', 'vild'],
    ['femern', '🚇', 'Femern', 'Femern-forbindelsen bliver nævnt', 'vild'],
  ],
  absurd: [
    ['gta', '🎮', 'GTA VI', 'Kongen har spillet GTA VI', 'absurd'],
    ['six-seven', '🖐️', 'Six seven', 'Kongen siger “six seven”', 'absurd'],
    ['skibidi', '🚽', 'Skibidi', 'Kongen siger “skibidi”', 'absurd'],
    ['aura', '✨', 'Aura farming', 'Kongen aura-farmer', 'absurd'],
    ['daasemakrel', '🐠', 'Dåse|makrel', 'Kongen hylder dåsemakrellen', 'absurd'],
    ['badabing', '💥', 'Badabing', 'Kongen siger “badabing”', 'absurd'],
    ['soenderthon', '📺', 'Sønder|thon', 'Kongen nævner Sønderthon', 'absurd'],
    ['rasmus', '🫶', 'Alle elsker Rasmus', 'Kongen elsker også Rasmus', 'absurd'],
    ['ladeangst', '🔋', 'Lade|angst', 'Kongen har ladeangst i elbilen', 'absurd'],
    ['ufo', '🛸', 'UFO', 'Kongen har set noget på himlen', 'absurd'],
    ['krypto', '🪙', 'Krypto', 'Kongen anbefaler krypto', 'absurd'],
    ['kolonihave', '🧑‍🌾', 'Koloni|have', 'Kongen har købt kolonihave', 'absurd'],
    ['ramasjang', '🧸', 'Rama|sjang', 'Kongen hilser fra Ramasjang', 'absurd'],
    ['vabler', '🦶', 'Vabler', 'Kongen fortæller om sine vabler', 'absurd'],
    ['left-building', '🎤', 'Mic drop', '“The King has left the building”', 'absurd'],
    ['pokemon', '🃏', 'Pokémon', 'Kongen samler på Pokémonkort', 'absurd'],
    ['remoulade', '🌭', 'Remou|lade', 'Kongen tager stilling til remoulade', 'absurd'],
    ['cringe', '😬', 'Cringe', 'Kongen siger “cringe”', 'absurd'],
  ],
}

export const CARDS: Card[] = CATEGORIES.flatMap(({ id: category }) =>
  ROWS[category].map(([id, emoji, label, full, likelihood]) => ({ id, emoji, label, full, likelihood, category })),
).map((card, i) => ({
  ...card,
  label: card.label.replaceAll('|', '\u00AD'),
  hue: Math.round((i * 137.508) % 360),
  pattern: i % 6,
}))

export const CARD_BY_ID = new Map(CARDS.map((c) => [c.id, c]))
