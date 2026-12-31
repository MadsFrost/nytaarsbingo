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
  move: number
}

type Row = [id: string, emoji: string, label: string, full: string, likelihood: Likelihood]

// "|" marks where a long word may break on narrow phones.
const ROWS: Record<Category, Row[]> = {
  klassiker: [
    ['gud-bevare', '🙏', 'Slutter med “Gud bevare Danmark”', 'Han siger “Gud bevare Danmark”', 'sikker'],
    ['dronning-mary', '👸', 'Nævner Dronning Mary', 'Han siger “Mary” eller “Dronning Mary”', 'sikker'],
    ['mary-og-jeg', '💑', 'Siger “Dronning Mary og jeg”', 'Han siger ordret “Dronning Mary og jeg”', 'sikker'],
    ['faeroeerne', '🇫🇴', 'Hilser til Færøerne', 'Han siger “Færøerne” eller “færøsk”', 'sikker'],
    ['groenland', '🇬🇱', 'Hilser til Grønland', 'Han siger “Grønland” eller “grønlandsk”', 'sikker'],
    ['sydslesvig', '🏡', 'Hilser til Syd|slesvig', 'Han siger “Sydslesvig” eller hilser det danske mindretal', 'mulig'],
    ['udsendte', '🪖', 'Takker sol|daterne', 'Han hilser eller takker udsendte soldater', 'sikker'],
    ['politi', '🚓', 'Takker politiet', 'Han siger “politi” eller “politiet”', 'sikker'],
    ['nytaarshilsen', '💌', 'Sender en nytårs|hilsen', 'Han siger “nytårshilsen”', 'sikker'],
    ['godt-nytaar', '🥂', 'Ønsker godt nytår', 'Han siger “godt nytår”, også “rigtig godt nytår”', 'sikker'],
    ['sammen', '🤝', 'Siger “sammen”', 'Han siger “sammen”. “Sammenhold” tæller ikke', 'sikker'],
    ['kronprinsen', '🤴', 'Nævner Kron|prinsen', 'Han siger “Kronprinsen” eller “Christian”', 'sikker'],
    ['margrethe', '🌼', 'Nævner sin mor', 'Han siger “Margrethe” eller “min mor”', 'mulig'],
    ['taknemmelig', '💛', 'Er tak|nemmelig', 'Han siger “taknemmelig” eller “taknemmelighed”', 'sikker'],
    ['rigsfaellesskab', '🧩', 'Siger “Rigsfæl|lesskabet”', 'Han siger “Rigsfællesskabet”', 'mulig'],
    ['stolt', '🦚', 'Er stolt', 'Han siger “stolt” eller “stolthed”', 'sikker'],
    ['haab', '🌅', 'Taler om håb', 'Han siger “håb” eller “håber”', 'mulig'],
    ['sorg-glaede', '🎭', 'Både sorg og glæde', 'Han nævner sorg og glæde i samme sætning', 'mulig'],
    ['familie', '👨‍👩‍👧‍👦', 'Taler om familie', 'Han siger “familie” eller “familier”', 'sikker'],
    ['2027', '🎊', 'Siger “2027”', 'Han siger årstallet 2027', 'mulig'],
  ],
  danmark: [
    ['royal-run', '🏃', 'Praler af Royal Run', 'Han siger “Royal Run”', 'mulig'],
    ['isabella', '🎓', 'Nævner Isabella', 'Han siger “Isabella”', 'sikker'],
    ['josephine-vincent', '👫', 'Nævner tvil|lingerne', 'Han nævner mindst én af tvillingerne', 'mulig'],
    ['joachim', '👨', 'Nævner sin bror', 'Han siger “Joachim” eller “min bror”', 'mulig'],
    ['vaernepligt', '🎖️', 'Hilser værne|pligtige', 'Han siger “værnepligt” eller “værnepligtige”', 'sikker'],
    ['forsvaret', '🛡️', 'Nævner Forsvaret', 'Han siger “Forsvaret”', 'sikker'],
    ['beredskab', '🚒', 'Takker bered|skabet', 'Han siger “beredskab” eller “beredskabet”', 'sikker'],
    ['unge', '🧑‍🎤', 'Taler til de unge', 'Han siger “unge” eller “ungdom”', 'sikker'],
    ['mistrivsel', '🫂', 'Bekymret for trivsel', 'Han siger “trivsel”, “trives” eller “mistrivsel”', 'mulig'],
    ['foraeldre', '🍼', 'Taler om forældre', 'Han siger “forældre”, “far” eller “mor”', 'sikker'],
    ['frivillige', '🙋', 'Takker de frivillige', 'Han siger “frivillig” eller “frivillige”', 'mulig'],
    ['foreningsliv', '🏸', 'Hylder forenings|livet', 'Han siger “forening” eller “foreningsliv”', 'mulig'],
    ['haandvaerk', '🔨', 'Hylder hånd|værkere', 'Han siger “håndværk”, “håndværker” eller “lærling”', 'mulig'],
    ['skaerm', '📱', 'Skælder ud på skærme', 'Han siger “skærm”, “telefon” eller “sociale medier”', 'mulig'],
    ['hverdag', '☕', 'Siger “hverdag”', 'Han siger “hverdag” eller “hverdagen”', 'mulig'],
    ['dannebrog', '🇩🇰', 'Siger “Danne|brog”', 'Han siger “Dannebrog”, flaget eller skibet', 'mulig'],
    ['sommer', '☀️', 'Mindes sommeren', 'Han siger “sommer” eller “sommeren”', 'mulig'],
    ['37-grader', '🥵', 'Husker hedebølgen', 'Han nævner sommerens hedebølge eller varmerekord', 'vild'],
    ['haandbold', '🤾', 'Jubler over håndbold', 'Han siger “håndbold” eller nævner EM-guldet', 'mulig'],
    ['vingegaard', '🚴', 'Nævner Vinge|gaard', 'Han siger “Vingegaard”', 'vild'],
    ['hc-andersen', '🦢', 'Nævner H.C. Andersen', 'Han siger “H.C. Andersen” eller nævner et af eventyrene', 'mulig'],
    ['bornholm', '🐟', 'Nævner Bornholm', 'Han siger “Bornholm”', 'vild'],
    ['folkeskole', '🏫', 'Taler om skolen', 'Han siger “skole”, “elev” eller “lærer”', 'mulig'],
  ],
  verden: [
    ['ukraine', '🇺🇦', 'Støtter Ukraine', 'Han siger “Ukraine” eller “ukrainsk”', 'sikker'],
    ['zelenskyj', '🫡', 'Nævner Zelenskyj', 'Han siger “Zelenskyj”', 'mulig'],
    ['fred', '🕊️', 'Ønsker fred', 'Han siger “fred” eller “fredelig”', 'sikker'],
    ['frihed', '🗽', 'Taler om frihed', 'Han siger “frihed” eller “fri”', 'sikker'],
    ['europa', '🇪🇺', 'Siger “Europa”', 'Han siger “Europa” eller “europæisk”', 'sikker'],
    ['verden', '🌍', 'Siger “verden”', 'Han siger “verden”', 'sikker'],
    ['nato', '🧭', 'Siger “NATO”', 'Han siger “NATO”', 'mulig'],
    ['droner', '🛩️', 'Advarer om droner', 'Han siger “drone” eller “droner”', 'mulig'],
    ['hybridkrig', '🕵️', 'Advarer om hybrid|krig', 'Han siger “hybrid”, fx “hybridkrig” eller “hybridangreb”', 'mulig'],
    ['cyber', '💻', 'Advarer om hackere', 'Han siger “cyber” eller “hacker”', 'mulig'],
    ['ai', '🤖', 'Taler om AI', 'Han siger “kunstig intelligens” eller “AI”', 'sikker'],
    ['demokrati', '🗳️', 'Forsvarer demo|kratiet', 'Han siger “demokrati” eller “demokratisk”', 'mulig'],
    ['australien', '🦘', 'Mindes Australien', 'Han siger “Australien” eller “australsk”', 'sikker'],
    ['arktis', '❄️', 'Siger “Arktis”', 'Han siger “Arktis” eller “arktisk”', 'mulig'],
    ['letland', '🇱🇻', 'Nævner Baltikum', 'Han nævner Baltikum, Estland, Letland eller Litauen', 'mulig'],
    ['norden', '🌲', 'Hylder Norden', 'Han siger “Norden” eller “nordisk”', 'mulig'],
    ['klima', '🌡️', 'Taler om klimaet', 'Han siger “klima”, også fx “klimaforandringer”', 'mulig'],
    ['usa', '🇺🇸', 'Siger “USA”', 'Han siger “USA” eller “amerikansk”', 'mulig'],
    ['trump', '🧢', 'Siger “Trump” højt', 'Han siger “Trump”. “Præsidenten” tæller ikke', 'vild'],
    ['told', '📦', 'Brokker sig over told', 'Han siger “told” eller “toldkrig”', 'vild'],
    ['maanen', '🌕', 'Taler om månen', 'Han siger “månen” eller “rummet”', 'vild'],
    ['vm', '⚽', 'Taler om fodbold', 'Han siger “fodbold” eller “VM”', 'vild'],
  ],
  skoer: [
    ['soeens-folk', '⚓', 'Hilser “søens folk”', 'Han siger ordret “søens folk”', 'vild'],
    ['kondisko', '👟', 'Siger “kondisko”', 'Han siger “kondisko” eller “løbesko”', 'vild'],
    ['vikingeskib', '🛶', 'Taler om vikinger', 'Han siger “viking” eller “vikingeskib”', 'vild'],
    ['kaffemik', '🍰', 'Var til kaffemik', 'Han siger “kaffemik”', 'vild'],
    ['kaededans', '💃', 'Dansede kædedans', 'Han siger “kædedans”', 'vild'],
    ['tommermaend', '🤕', 'Siger “tømmer|mænd”', 'Han siger “tømmermænd”', 'vild'],
    ['fyrvaerkeri', '🎆', 'Advarer om fyrværkeri', 'Han siger “fyrværkeri”, “raketter” eller “beskyttelsesbriller”', 'vild'],
    ['ulven', '🐺', 'Nævner ulven', 'Han siger “ulv” eller “ulven”', 'vild'],
    ['mink', '🦦', 'Siger “mink”', 'Han siger “mink”', 'vild'],
    ['sommerhus', '🏖️', 'Var i sommer|hus', 'Han siger “sommerhus”', 'vild'],
    ['hygge', '🕯️', 'Siger “hygge”', 'Han siger “hygge” eller “hyggelig”', 'vild'],
    ['vinterbad', '🧊', 'Har vinter|badet', 'Han siger “vinterbad” eller “vinterbadning”', 'vild'],
    ['slaedehunde', '🐕', 'Husker slæde|hundene', 'Han siger “slædehund”, “hundeslæde” eller “Sirius”', 'vild'],
    ['smukfest', '🎸', 'Var på festival', 'Han siger “festival” eller nævner en ved navn', 'vild'],
    ['tiktok', '🎵', 'Siger “TikTok”', 'Han siger “TikTok”', 'vild'],
    ['preppe', '🥫', 'Beder os preppe', 'Han siger “preppe” eller “hjemmeberedskab”', 'vild'],
    ['benzin', '⛽', 'Sukker over benzin', 'Han siger “benzin”', 'vild'],
    ['femern', '🚇', 'Nævner Femern', 'Han siger “Femern”', 'vild'],
  ],
  absurd: [
    ['gta', '🎮', 'Spiller GTA VI', 'Han siger “GTA” eller “Grand Theft Auto”', 'absurd'],
    ['six-seven', '🖐️', 'Siger “six seven”', 'Han siger “six seven” på engelsk', 'absurd'],
    ['skibidi', '🚽', 'Siger “skibidi”', 'Han siger “skibidi”', 'absurd'],
    ['aura', '✨', 'Praler af sin aura', 'Han siger “aura”', 'absurd'],
    ['daasemakrel', '🐠', 'Hylder makrel|len', 'Han siger “makrel”', 'absurd'],
    ['badabing', '💥', 'Siger “badabing”', 'Han siger “badabing”', 'absurd'],
    ['soenderthon', '📺', 'Nævner Sønder|thon', 'Han siger “Sønderthon”', 'absurd'],
    ['rasmus', '🫶', '“Alle elsker Rasmus”', 'Han siger “Alle elsker Rasmus”', 'absurd'],
    ['ladeangst', '🔋', 'Har lade|angst', 'Han siger “ladeangst” eller “elbil”', 'absurd'],
    ['ufo', '🛸', 'Har set en UFO', 'Han siger “UFO” eller “rumvæsen”', 'absurd'],
    ['krypto', '🪙', 'Køber krypto', 'Han siger “krypto” eller “bitcoin”', 'absurd'],
    ['kolonihave', '🧑‍🌾', 'Drømmer om koloni|have', 'Han siger “kolonihave”', 'absurd'],
    ['ramasjang', '🧸', 'Ser Rama|sjang', 'Han siger “Ramasjang”', 'absurd'],
    ['vabler', '🦶', 'Klager over vabler', 'Han siger “vabel” eller “vabler”', 'absurd'],
    ['left-building', '🎤', '“The King has left…”', 'Han slutter med “The King has left the building”', 'absurd'],
    ['pokemon', '🃏', 'Samler på Pokémon', 'Han siger “Pokémon”', 'absurd'],
    ['remoulade', '🌭', 'Vil have remou|lade', 'Han siger “remoulade”', 'absurd'],
    ['cringe', '😬', 'Siger “cringe”', 'Han siger “cringe”', 'absurd'],
  ],
}

export const CARDS: Card[] = (Object.keys(ROWS) as Category[]).flatMap((category) =>
  ROWS[category].map(([id, emoji, label, full, likelihood]) => ({ id, emoji, label, full, likelihood, category })),
).map((card, i) => ({
  ...card,
  label: card.label.replaceAll('|', '\u00AD'),
  hue: Math.round((i * 137.508) % 360),
  move: i % 6,
}))

export const CARD_BY_ID = new Map(CARDS.map((c) => [c.id, c]))
