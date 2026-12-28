import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PALETTE = {
  parchment: "#f6eed8",
  ink: "#2f2618",
  clay: "#8c3b1b",
  gold: "#a4761a",
  olive: "#5c5a2e",
};

/* ------------------------------ DATA ------------------------------ */

const DAYS = [
  {
    j: "Jour 1",
    titre: "Le serment",
    icone: "⚖️",
    resume: "Admission des athlètes et des chevaux, devant Zeus Horkios.",
    details: [
      "Dans le bouléutérion d'Olympie trône Zeus Horkios, une foudre dans chaque main : une statue faite, dit Pausanias, pour épouvanter les hommes injustes.",
      "Athlètes, pères, frères et entraîneurs jurent sur les entrailles d'un sanglier de ne commettre aucun méfait au concours, et d'avoir suivi dix mois d'entraînement.",
      "Concours des hérauts et des trompettistes : les voix qui serviront d'arbitres sonores aux épreuves.",
    ],
  },
  {
    j: "Jour 2",
    titre: "Chevaux et pentathlon",
    icone: "🐎",
    resume: "Épreuves hippiques, puis pentathlon, le matin pour éviter la chaleur.",
    details: [
      "Courses de chars (tethrippon, synoris) et cheval monté (keles) : le propriétaire remporte la couronne, pas le conducteur.",
      "Pentathlon : stade, saut avec haltères, disque, javelot et lutte. Selon la légende, c'est Jason qui l'inventa.",
      "Les épreuves équestres ont lieu avant le grand sacrifice : la piste est déjà un espace religieux.",
    ],
  },
  {
    j: "Jour 3",
    titre: "Le grand sacrifice",
    icone: "🔥",
    resume: "Rituels au premier rang desquels l'hécatombe pour Zeus Olympien.",
    details: [
      "Le cœur religieux de la fête : processions, sacrifices, offrandes dans l'Altis.",
      "La compétition ne se comprend pas sans le culte : c'est Zeus qui garantit l'eunomie, le bon ordre des concours.",
      "Les théores, ambassadeurs sacrés, ont annoncé la fête dans toutes les cités, jusqu'à Marseille, la Crimée et l'Égypte.",
    ],
  },
  {
    j: "Jour 4",
    titre: "Courses et combats",
    icone: "🤼",
    resume: "Courses, sports de combat, et pour finir la course en armes.",
    details: [
      "Avant chaque combat de lutte, boxe ou pancrace : le tirage au sort. Une urne d'argent, des jetons marqués de lettres grecques, et un porteur de fouet qui empêche chacun de lire son jeton (Lucien).",
      "Nombre impair ? Un jeton unique donne l'éphedros, l'athlète dispensé qui attend au frais pendant que les autres s'épuisent : une chance énorme.",
      "La course en armes, toujours réservée aux hommes, clôt la journée sur une image militaire.",
    ],
  },
  {
    j: "Jour 5",
    titre: "Le banquet",
    icone: "🏆",
    resume: "Festin en l'honneur des vainqueurs, couronnés par les hellanodikai.",
    details: [
      "La récompense des concours stéphanites est symbolique : couronne d'olivier à Olympie, de laurier à Delphes, bouquet de céleri à Némée.",
      "La vraie fortune se gagne au retour : honneurs civiques, rentes, entrées triomphales (surtout pour les concours isélastiques).",
      "Le prestige : le kleos, la gloire durable, célébrée en poésie et sculptée dans la pierre.",
    ],
  },
];

const EVENTS = [
  { nom: "Stade", emoji: "🏃", def: "La course reine : environ 192 m, du talus au talus.", fun: "Un stade de 20 couloirs environ : les courses se disputent en séries." },
  { nom: "Diaule", emoji: "🏃‍♂️", def: "Le double stade, environ 385 m.", fun: "Le demi-fond sprint de l'Antiquité." },
  { nom: "Dolichos", emoji: "💨", def: "La course de fond : de 4 à 24 stades.", fun: "Jusqu'à presque 5 km de pistes en terre, pieds nus." },
  { nom: "Course en armes", emoji: "🪖", def: "2 à 4 stades avec bouclier, casque et jambières.", fun: "Réservée aux hommes : elle rappelle que le sport prépare à la guerre." },
  { nom: "Pentathlon", emoji: "🥇", def: "Stade + saut (avec haltères) + disque + javelot + lutte.", fun: "Le disque pèse de 2 à 5 kg ; le javelot se lance en rythme, au son de l'aulos." },
  { nom: "Lutte", emoji: "🤼", def: "L'orthia palè : trois tombées debout pour gagner.", fun: "Interdit de frapper ; une tablette de bronze interdit même de casser les doigts de l'adversaire." },
  { nom: "Pugilat", emoji: "🥊", def: "La boxe, avec himantes : lanières de cuir, parfois lestées.", fun: "Les boxeurs ne peuvent pas saisir, les lutteurs ne peuvent pas frapper : deux mondes opposés." },
  { nom: "Pancrace", emoji: "💥", def: "Boxe + lutte : tout est permis, sauf mordre et crever les yeux (Pausanias 6.4.1).", fun: "L'épreuve la plus brutale du calendrier. Certaines fins de match sont funestes." },
  { nom: "Keles", emoji: "🐴", def: "Course de chevaux montés.", fun: "On court souvent au galop, presque sans selle : tombé, perdu." },
  { nom: "Synoris", emoji: "🛞", def: "Le bige : char attelé de deux chevaux.", fun: "À Xanthos, Peithô d'Éphèse a fait courir son bige de poulains : une femme propriétaire d'écurie." },
  { nom: "Tethrippon", emoji: "🏎️", def: "Le quadrige : quatre chevaux, l'épreuve la plus coûteuse.", fun: "À Xanthos, un tethrippon n'a trouvé aucun inscrit : trop cher, même pour les élites." },
  { nom: "Aulétie", emoji: "🎺", def: "Concours de musique : aulètes, citharistes, hérauts, trompettistes.", fun: "Les épreuves artistiques ouvrent souvent le programme : l'agôn dépasse le sport." },
];

const CASES = [
  {
    titre: "L'affaire Callippos",
    contexte:
      "Callippos d'Athènes achète ses adversaires au pentathlon. Les Éléens infligent une amende à lui et aux achetés. Athènes envoie Hypéride négocier : les Éléens refusent, les Athéniens boycottent les Jeux.",
    question: "Que font les Éléens et les dieux face au boycott athénien ?",
    options: [
      "Athènes gagne : l'amende est annulée par le conseil olympique.",
      "Delphes déclare qu'aucun oracle ne sera rendu aux Athéniens tant qu'ils n'auront pas payé.",
      "Les Jeux sont suspendus une olympiade entière.",
    ],
    bonne: 1,
    veredit:
      "Les Athéniens refusent de payer et boycottent les Jeux, jusqu'à ce que le dieu de Delphes menace de leur couper tout oracle. Ils paient. La fraude n'est pas un délit privé : c'est un sacrilège civique. (Pausanias V.21.5)",
  },
  {
    titre: "La fuite de Sarapiôn",
    contexte:
      "208e Olympiade. Sarapiôn d'Alexandrie, pancratiaste, s'aligne au départ... puis prend peur et s'enfuit avant de combattre.",
    question: "Quelle sanction pour la lâcheté ?",
    options: [
      "Aucune : on a le droit de renoncer avant le combat.",
      "Une simple amende payée à sa cité.",
      "Il devient le seul athlète d'Égypte condamné pour lâcheté.",
    ],
    bonne: 2,
    veredit:
      "Pausanias le note avec mépris : Sarapiôn est le seul Égyptien condamné pour lâcheté. Dans l'idéologie de l'excellence, il n'y a pas d'alternative honorable à la victoire. (Pausanias V.21.18)",
  },
  {
    titre: "Les vents d'Apollonios",
    contexte:
      "218e Olympiade. Le boxeur alexandrin Apollonios dit Rhantès se présente en retard. Il l'affirme : les vents contraires des Cyclades l'ont retenu. Un autre Alexandrin, Héracléidès, le contredit.",
    question: "Quelle est la vraie raison, selon Héracléidès ?",
    options: [
      "Il était retenu en Ionie à encaisser les prix d'autres concours.",
      "Il était malade et retardé par son entraîneur.",
      "Sa nef avait fait naufrage près de Délos.",
    ],
    bonne: 0,
    veredit:
      "Héracléidès soutient qu'Apollonios traînait pour récolter l'argent des concours d'Ionie. Les hellanodikai l'amendent : premier Égyptien frappé d'une amende, non pour de l'argent versé mais pour un mensonge de calendrier. Et Apollonios, furieux, court après Héracléidès. (Pausanias V.21.12)",
  },
  {
    titre: "Le père de Sosandros",
    contexte:
      "192e Olympiade. En lutte, les concurrents sont Polyctor, fils de Damonicos, et Sosandros. Damonicos achète le père de Sosandros pour que son fils l'emporte.",
    question: "Qui paie l'amende ?",
    options: [
      "Les deux lutteurs, qui auraient dû refuser.",
      "Les pères seuls : les enfants sont épargnés, et deux statues de Zeus sont dressées avec l'argent.",
      "Personne : le marchandage reste invisible.",
    ],
    bonne: 1,
    veredit:
      "Les amendes frappent les pères, pas les enfants. Avec cet argent, on érige des Zanes, statues de bronze de Zeus, le long de l'allée d'accès au stade : chaque tricheur finance sa propre condamnation sociale, sous les yeux de tous. (Pausanias V.21)",
  },
  {
    titre: "L'égalité de 396 av. J.-C.",
    contexte:
      "La course du stade se termine sur une égalité entre Léon d'Ambracie et Eupolemos d'Élis. Deux juges proclament Eupolemos vainqueur, le troisième vote pour Léon. Léon fait appel.",
    question: "Que décide le conseil olympique ?",
    options: [
      "Il annule la course et organise un nouveau départ.",
      "Il donne raison à Léon et annule la victoire d'Eupolemos.",
      "Il maintient Eupolemos vainqueur, mais inflige une amende aux deux juges fautifs.",
    ],
    bonne: 2,
    veredit:
      "Le conseil donne raison à Léon... et amende les deux hellanodikai qui avaient proclamé Eupolemos, sans annuler pour autant la victoire. Les juges aussi sont sanctionnables : l'eunomie s'applique à tous. (Pausanias 6.3.7)",
  },
  {
    titre: "Le coup fatal de Cléomédès",
    contexte:
      "Vers la 72e Olympiade. Cléomédès d'Astypalaia tue son adversaire Iccos d'Épidamne pendant le combat. Les hellanodikai le condamnent et annulent sa victoire.",
    question: "Que devient Cléomédès ?",
    options: [
      "Il paie l'amende et poursuit sa carrière.",
      "Il perd la raison, rentre chez lui, renverse le toit d'une école et se réfugie dans le sanctuaire d'Athéna.",
      "Il est exilé à vie du Péloponnèse.",
    ],
    bonne: 1,
    veredit:
      "Pausanias raconte la dérive : folie, école effondrée, refuge inviolable dans le sanctuaire d'Athéna. À Athènes, la constitution d'Aristote prévoit d'ailleurs un tribunal spécial au Delphinion pour l'homicide légalisé : tuer un adversaire dans les jeux peut être jugé non coupable. (Pausanias VI.9.6 ; Aristote, Constitution des Athéniens LVII.3)",
  },
  {
    titre: "La tablette de Marius Tyrannos",
    contexte:
      "À l'Isthme, époque romaine. On exhume une tablette de plomb : « Moi, Marius Tyrannos, je disqualifie Semakos » (ekkrinō). Ni malédiction, ni liste de vainqueurs.",
    question: "À quoi servait cette tablette ?",
    options: [
      "À un vote de disqualification lors de l'examen préliminaire d'admission des athlètes.",
      "À une malédiction contre un rival de boxe.",
      "À un ticket d'entrée payé au concours.",
    ],
    bonne: 0,
    veredit:
      "Le verbe ekkrinō est le contraire de krinō, « juger apte à concourir ». Marius Tyrannos était sans doute l'un des enkritai, et sa tablette un bulletin de vote secret, échappé par accident au brouillon du réservoir : une fenêtre unique sur les mécanismes du jugement préliminaire. (Isthmia inv. IM 3263)",
  },
];

const CHAMPIONS = [
  {
    nom: "Théogénès de Thasos",
    surnom: "L'invaincu devenu dieu guérisseur",
    emoji: "🦸",
    texte:
      "Ve siècle av. J.-C. Vainqueur au pugilat à Olympie en 480, au pancrace quatre ans plus tard, pugilat et pancrace le même jour aux Isthmia, et même une victoire au dolichos. Son épigramme de Delphes compte plus de 1 300 victoires et 22 ans d'invincibilité. Champion le plus titré de l'Antiquité, rapproché d'Héraclès, il reçoit après sa mort un culte héroïque à Thasos, où on le vénère comme dieu guérisseur.",
  },
  {
    nom: "Milon de Crotone",
    surnom: "Le symétrique d'Héraclès",
    emoji: "🐂",
    texte:
      "Lutteur du VIe siècle, actif une vingtaine d'années : 6 ou 7 victoires à Olympie, autant à Delphes, 9 à Némée, 10 à l'Isthme, plusieurs titres de periodonikès (vainqueur de tout le circuit). La légende : il portait chaque jour un veau jusqu'à sa maturité, symbole de surcharge progressive. Il mena la phalange de Crotone avec peau de lion et massue, les attributs d'Héraclès, épousa la fille de Pythagore et finit prêtre d'Héra.",
  },
  {
    nom: "Polydamas de Skotoussa",
    surnom: "Celui qui affronta un lion",
    emoji: "🦁",
    texte:
      "Pancratiaste de la fin du Ve siècle : pour « rivaliser avec les travaux d'Héraclès », il affronte un lion à mains nues sur le mont Olympe, reproduction du combat contre le lion de Némée. L'imitation héracléenne est un outil de légitimation : les doubles vainqueurs lutte + pancrace portent même le titre de « successeurs d'Héraclès » (oi aph' Hērakleous) dans les listes de vainqueurs.",
  },
  {
    nom: "Markos Aurélios Asklépiadès",
    surnom: "Le champion qui prit sa retraite par peur",
    emoji: "😐",
    texte:
      "Fin IIe siècle apr. J.-C. Son palmarès gravé à Rome dit tout : olympionique en 181, jamais sorti de l'aire de combat, 34 victoires dans les concours isélastiques... et une retraite à 25 ans, à cause des dangers encourus et des jalousies qu'il suscitait. Sa domination était telle que ses adversaires abandonnaient : preuve que la gloire athlétique avait aussi son revers, la peur et l'envie.",
  },
];

const ORACLES = [
  "« Vais-je remporter la victoire au concours ? »",
  "« Vaut-il mieux que je participe à ce concours ou que je l'évite ? »",
  "« À quels dieux dois-je sacrifier pour réussir ? »",
  "« Qui sera mon adversaire au premier tour ? »",
  "« Ne serai-je pas vainqueur sans combat (akoniti) à Olympie ? »",
];

const PEURS = [
  {
    titre: "Les trente jours d'Élis",
    emoji: "📅",
    texte:
      "Pour être admis, l'athlète doit se présenter en personne à Élis un mois à l'avance et s'entraîner sous le contrôle des autorités éléennes. Ne pas être appelé par le héraut vaut non-qualification : un moment si angoissant qu'il générait des cauchemars d'exclusion, chez les jeunes comme chez les anciens.",
  },
  {
    titre: "Abstinence obligatoire",
    emoji: "🚫",
    texte:
      "Interdiction de toute vie sexuelle avant les compétitions. Pythagore, interrogé sur le bon moment pour avoir des relations : « chaque fois que tu veux te rendre faible ». Galien, médecin du IIe siècle : la sexualité provoque « la dissolution de la force ». Un athlète qui rêva de s'être émasculé puis couronné gagna aux concours sacrés... et resta invincible tant qu'il demeura chaste (Artémidore).",
  },
  {
    titre: "Mourir pour une couronne",
    emoji: "⚰️",
    texte:
      "Philon d'Alexandrie raconte deux lutteurs d'un concours sacré qui échangèrent des coups de même force et n'abandonnèrent qu'en mourant l'un et l'autre. Des lutteurs jugent glorieux de mourir pour des couronnes d'olivier ou d'ache. La stèle du boxeur alexandrin Agathos Daimôn, mort au stade à 35 ans, invoque la couronne comme preuve ultime de courage.",
  },
  {
    titre: "Timanthès, trop vieux pour l'arc",
    emoji: "🔥",
    texte:
      "Vainqueur du pancrace chez les adultes, Timanthès se jette dans un feu vif parce qu'il n'est plus capable de tendre l'arc. Idéologie de l'excellence : la gloire et l'honneur passent avant la survie, et la cité attend de ses champions qu'ils restent à la hauteur.",
  },
  {
    titre: "Vingt porteurs de fouet",
    emoji: "🪢",
    texte:
      "À la panégyrie d'Oénoanda, en Lycie, sous Hadrien : vingt porteurs de fouet mandatés, équipés de fouets ET de boucliers, pour se protéger des projectiles d'un public survolté. La lettre d'Hadrien retrouvée à Alexandrie de Troade précise même la procédure : frapper par paires, tirées au sort, sur les jambes seulement, sans mutiler personne.",
  },
  {
    titre: "La trêve n'est pas la paix",
    emoji: "🕊️",
    texte:
      "Contrairement au cliché, il n'existait pas d'arrêt généralisé des guerres pendant les Jeux. L'ekecheiria garantissait surtout le sauf-conduit vers le lieu du concours. En 420 av. J.-C., Élis fouette des Spartiates pendant les Jeux, exclut Sparte : crise olympique qui exacerbe les tensions du Péloponnèse. Et pendant les Jeux de 428, Mytilène planifie sa sécession...",
  },
];

/* --------------------------- HELPERS --------------------------- */

const SectionTitle = ({ kicker, title, sub }) => (
  <div className="text-center mb-8">
    <div className="text-xs tracking-[0.3em] uppercase" style={{ color: PALETTE.gold }}>
      {kicker}
    </div>
    <h2 className="text-3xl md:text-4xl font-bold mt-2" style={{ color: PALETTE.ink }}>
      {title}
    </h2>
    {sub && <p className="mt-3 max-w-2xl mx-auto text-stone-600">{sub}</p>}
  </div>
);

const laurel = (
  <svg viewBox="0 0 100 40" className="w-24 h-10 mx-auto opacity-70">
    <path d="M10 35 Q30 5 50 20 Q70 5 90 35" fill="none" stroke={PALETTE.gold} strokeWidth="2" />
    {[...Array(7)].map((_, i) => (
      <ellipse key={i} cx={14 + i * 12} cy={30 - Math.abs(3 - i) * 6} rx="3.5" ry="7" fill={PALETTE.olive} opacity="0.55" transform={`rotate(${(i - 3) * 12} ${14 + i * 12} ${30 - Math.abs(3 - i) * 6})`} />
    ))}
  </svg>
);

/* --------------------------- SECTIONS --------------------------- */

function Hero({ go }) {
  return (
    <div className="text-center py-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        {laurel}
        <h1 className="text-4xl md:text-6xl font-black mt-4 leading-tight" style={{ color: PALETTE.ink }}>
          Les Jeux, les dieux
          <br />
          <span style={{ color: PALETTE.clay }}>et les tricheurs</span>
        </h1>
        <p className="mt-5 max-w-2xl mx-auto text-lg text-stone-700">
          Explorez de façon ludique un mémoire sur l'organisation des concours et les mentalités
          dans le sport grec antique : calendrier d'Olympie, épreuves, champions, serments,
          malédictions et faux pas historiques.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => go("calendrier")}
            className="px-6 py-3 rounded-full font-semibold text-white shadow hover:scale-105 transition-transform"
            style={{ background: PALETTE.clay }}
          >
            🏛️ Suivre les 5 jours d'Olympie
          </button>
          <button
            onClick={() => go("tribunal")}
            className="px-6 py-3 rounded-full font-semibold shadow hover:scale-105 transition-transform bg-white border-2"
            style={{ color: PALETTE.clay, borderColor: PALETTE.clay }}
          >
            ⚖️ Siéger au tribunal des hellanodikai
          </button>
          <button
            onClick={() => go("defixio")}
            className="px-6 py-3 rounded-full font-semibold shadow hover:scale-105 transition-transform bg-white border-2"
            style={{ color: "#4a3b66", borderColor: "#4a3b66" }}
          >
            🔮 Forger une malédiction
          </button>
        </div>
        <p className="mt-10 text-sm text-stone-500">
          D'après le mémoire de Jeanne Tersigni et ses sources épigraphiques et littéraires.
        </p>
      </motion.div>
    </div>
  );
}

function Calendrier() {
  const [open, setOpen] = useState(0);
  return (
    <div>
      <SectionTitle
        kicker="Le calendrier"
        title="Cinq jours à Olympie"
        sub="Le programme officiel des Jeux olympiques antiques, du serment sanglier au banquet des vainqueurs. Cliquez sur chaque journée."
      />
      <div className="grid gap-3">
        {DAYS.map((d, i) => (
          <motion.div
            key={d.j}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl border-2 overflow-hidden bg-white shadow-sm"
            style={{ borderColor: open === i ? PALETTE.gold : "#e7e0cc" }}
          >
            <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full text-left px-5 py-4 flex items-center gap-4 hover:bg-amber-50 transition-colors">
              <span className="text-3xl">{d.icone}</span>
              <div className="flex-1">
                <div className="font-bold text-lg" style={{ color: PALETTE.ink }}>
                  {d.j} : {d.titre}
                </div>
                <div className="text-sm text-stone-600">{d.resume}</div>
              </div>
              <span className="text-xl" style={{ color: PALETTE.gold }}>
                {open === i ? "−" : "+"}
              </span>
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-5 pb-5">
                  <ul className="list-disc pl-5 space-y-2 text-stone-700">
                    {d.details.map((t, k) => (
                      <li key={k}>{t}</li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
      <div className="mt-6 p-5 rounded-2xl border-2 bg-amber-50" style={{ borderColor: PALETTE.gold }}>
        <div className="font-bold mb-1" style={{ color: PALETTE.ink }}>
          🗓️ Le circuit panhellénique
        </div>
        <p className="text-stone-700">
          Olympie en juillet-août la première année, Némée puis l'Isthme la deuxième, Delphes (Pythia) la troisième : un
          cycle de quatre ans qui structure la carrière des professionnels itinérants.
        </p>
      </div>
    </div>
  );
}

function Epreuves() {
  const [open, setOpen] = useState(-1);
  return (
    <div>
      <SectionTitle
        kicker="Les épreuves"
        title="L'arsenal de l'athlète"
        sub="De la course reine au pancrace, chaque discipline a ses règles, ses gestes... et ses façons de tricher."
      />
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {EVENTS.map((e, i) => (
          <motion.button
            key={e.nom}
            onClick={() => setOpen(open === i ? -1 : i)}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.03 }}
            className="text-left rounded-2xl p-4 bg-white border-2 hover:shadow-md transition-shadow"
            style={{ borderColor: open === i ? PALETTE.clay : "#e7e0cc" }}
          >
            <div className="text-3xl">{e.emoji}</div>
            <div className="font-bold mt-1" style={{ color: PALETTE.ink }}>
              {e.nom}
            </div>
            <AnimatePresence>
              {open === i && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                  <div className="text-sm text-stone-700 mt-2">{e.def}</div>
                  <div className="text-xs mt-2 p-2 rounded-lg bg-amber-50" style={{ color: PALETTE.clay }}>
                    💡 {e.fun}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>
      <div className="mt-6 p-5 rounded-2xl text-white" style={{ background: PALETTE.olive }}>
        <div className="font-bold mb-1">👶 Paides, ageneioi, andres</div>
        <p className="text-amber-50">
          Les catégories d'âge sont vérifiées par les hellanodikai : puberté, voix, barbe (Pausanias 6.1.7-8). Deux
          catégories à Olympie, trois à Némée, jusqu'à cinq dans certains concours mineurs comme à Chios.
        </p>
      </div>
    </div>
  );
}

function Tribunal() {
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const c = CASES[idx];

  const choose = (i) => {
    if (answer !== null) return;
    setAnswer(i);
    if (i === c.bonne) setScore((s) => s + 1);
  };
  const next = () => {
    if (idx + 1 >= CASES.length) setDone(true);
    else {
      setIdx(idx + 1);
      setAnswer(null);
    }
  };
  const restart = () => {
    setIdx(0);
    setAnswer(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <div>
        <SectionTitle kicker="Le tribunal" title="Verdict final" sub="Les hellanodikai ont compté vos voix." />
        <div className="max-w-xl mx-auto text-center p-8 rounded-3xl bg-white border-2 shadow" style={{ borderColor: PALETTE.gold }}>
          <div className="text-6xl">{score >= 6 ? "🏆" : score >= 4 ? "🥈" : "🪨"}</div>
          <div className="text-3xl font-black mt-3" style={{ color: PALETTE.ink }}>
            {score} / {CASES.length}
          </div>
          <p className="mt-3 text-stone-700">
            {score >= 6
              ? "Zeus Horkios vous applaudit : vous seriez élu hellanodikas à Élis sans discussion."
              : score >= 4
              ? "Correct dans l'ensemble, mais quelques amendes à prévoir. Relisez Pausanias avant la prochaine olympiade."
              : "Retour au mois d'entraînement à Élis pour vous ! Le bon ordre des concours s'apprend."}
          </p>
          <button onClick={restart} className="mt-6 px-6 py-3 rounded-full font-semibold text-white" style={{ background: PALETTE.clay }}>
            Rejuger toutes les affaires
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <SectionTitle
        kicker="Le tribunal des hellanodikai"
        title="Rendez la justice olympique"
        sub="Sept affaires réelles, tirées des sources du mémoire. Devinez le verdict historique, puis découvrez ce que disent Pausanias et les inscriptions."
      />
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between text-sm mb-2" style={{ color: PALETTE.gold }}>
          <span>
            Affaire {idx + 1} / {CASES.length}
          </span>
          <span>Score : {score}</span>
        </div>
        <div className="h-2 rounded-full bg-stone-200 overflow-hidden mb-5">
          <motion.div className="h-full" animate={{ width: `${((idx + (answer !== null ? 1 : 0)) / CASES.length) * 100}%` }} style={{ background: PALETTE.gold }} />
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={idx} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="p-6 rounded-3xl bg-white border-2 shadow" style={{ borderColor: "#e7e0cc" }}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-bold px-3 py-1 rounded-full text-white" style={{ background: PALETTE.clay }}>
                ⚖️ {c.titre}
              </span>
            </div>
            <p className="text-stone-800">{c.contexte}</p>
            <p className="font-bold mt-4" style={{ color: PALETTE.ink }}>
              {c.question}
            </p>
            <div className="grid gap-2 mt-3">
              {c.options.map((o, i) => {
                let cls = "border-2 hover:border-amber-400 bg-amber-50/40";
                if (answer !== null) {
                  if (i === c.bonne) cls = "border-2 bg-green-100 border-green-500";
                  else if (i === answer) cls = "border-2 bg-red-100 border-red-400";
                  else cls = "border-2 opacity-50 border-stone-200";
                }
                return (
                  <button key={i} onClick={() => choose(i)} className={`text-left px-4 py-3 rounded-xl transition-colors ${cls}`}>
                    {o}
                  </button>
                );
              })}
            </div>
            <AnimatePresence>
              {answer !== null && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-5 p-4 rounded-2xl" style={{ background: PALETTE.parchment, border: `1px solid ${PALETTE.gold}` }}>
                  <div className="font-bold" style={{ color: PALETTE.clay }}>
                    {answer === c.bonne ? "✅ Verdict rendu comme dans l'Antiquité" : "📜 Le verdict historique"}
                  </div>
                  <p className="text-sm mt-2 text-stone-800">{c.veredit}</p>
                  <button onClick={next} className="mt-4 px-5 py-2 rounded-full font-semibold text-white" style={{ background: PALETTE.olive }}>
                    {idx + 1 >= CASES.length ? "Voir le verdict final →" : "Affaire suivante →"}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Defixio() {
  const [nom, setNom] = useState("");
  const [rival, setRival] = useState("");
  const [disc, setDisc] = useState("lutte");
  const [dieu, setDieu] = useState("Hermès, Hadès et Perséphone");
  const [cast, setCast] = useState(false);
  const [shown, setShown] = useState(0);

  const discLabel = { lutte: "lutteur", boxe: "boxeur", pancrace: "pancratiaste", course: "coureur" }[disc];

  const texte = useMemo(() => {
    const r = rival.trim() || "Eutychianos";
    return `« ${dieu}, je remets entre vos mains ${r}, ${discLabel} qui va combattre : refroidissez sa force, son esprit, sa ${disc}, son impulsion et sa science. Liez-le dans l'air ténébreux de l'oubli. Qu'il devienne sourd, muet, sans esprit, inoffensif, et qu'il ne puisse ${disc === "course" ? "courir" : "combattre"} contre personne. S'il l'emporte quand même, qu'il tombe et qu'il se couvre de honte. Que ${r} refroidisse comme se refroidissent ces noms. »`;
  }, [rival, disc, dieu, discLabel]);

  useEffect(() => {
    if (!cast) return;
    setShown(0);
    const t = setInterval(() => {
      setShown((s) => {
        if (s >= texte.length) {
          clearInterval(t);
          return s;
        }
        return s + 2;
      });
    }, 24);
    return () => clearInterval(t);
  }, [cast, texte]);

  return (
    <div>
      <SectionTitle
        kicker="Magica agonistica"
        title="L'atelier des malédictions"
        sub="Les defixiones : des tablettes de plomb pliées, clouées et déposées dans des tombes ou des puits pour « lier » un adversaire. Composez la vôtre, d'après de vraies formules athéniennes."
      />
      <div className="max-w-2xl mx-auto grid md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-white border-2 space-y-3" style={{ borderColor: "#e7e0cc" }}>
          <div>
            <label className="text-sm font-semibold" style={{ color: PALETTE.ink }}>
              Votre adversaire (le « maudit »)
            </label>
            <input value={rival} onChange={(e) => setRival(e.target.value)} placeholder="Eutychianos" className="mt-1 w-full px-3 py-2 rounded-xl border-2 border-stone-200 focus:border-amber-400 outline-none" />
          </div>
          <div>
            <label className="text-sm font-semibold" style={{ color: PALETTE.ink }}>
              Sa discipline
            </label>
            <div className="flex flex-wrap gap-2 mt-1">
              {Object.keys(discLabel).map((d) => (
                <button
                  key={d}
                  onClick={() => setDisc(d)}
                  className="px-4 py-1.5 rounded-full text-sm border-2 font-medium"
                  style={disc === d ? { background: PALETTE.clay, color: "white", borderColor: PALETTE.clay } : { borderColor: "#d6cfb8", color: PALETTE.ink }}
                >
                  {discLabel[d]}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm font-semibold" style={{ color: PALETTE.ink }}>
              Divinités à invoquer
            </label>
            <div className="flex flex-wrap gap-2 mt-1">
              {["Hermès, Hadès et Perséphone", "Typhon et Seth", "Hécate, Gê et Déméter"].map((g) => (
                <button
                  key={g}
                  onClick={() => setDieu(g)}
                  className="px-4 py-1.5 rounded-full text-sm border-2 font-medium"
                  style={dieu === g ? { background: "#4a3b66", color: "white", borderColor: "#4a3b66" } : { borderColor: "#d6cfb8", color: PALETTE.ink }}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => setCast(true)}
            className="w-full py-3 rounded-xl font-bold text-white shadow hover:scale-[1.02] transition-transform"
            style={{ background: "#4a3b66" }}
          >
            🔨 Graver et clouer la tablette
          </button>
          <p className="text-xs text-stone-500">
            Détail authentique : la tablette mentionne souvent le nom de la MÈRE du maudit (« qu'il soit refroidi, lui
            qu'a enfanté Eutychia »), un usage hérité des rites égyptiens, mater certa pater incertus.
          </p>
        </div>
        <div className="p-5 rounded-2xl border-2 relative overflow-hidden" style={{ background: "#3a3a3a", borderColor: "#5a5a5a", minHeight: 260 }}>
          <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "#c9b98a" }}>
            Tabletta plumbea
          </div>
          {cast ? (
            <p className="text-sm leading-relaxed" style={{ color: "#e8dfc8", fontFamily: "Georgia, serif", minHeight: 180 }}>
              {texte.slice(0, shown)}
              {shown < texte.length && <span className="animate-pulse">▌</span>}
            </p>
          ) : (
            <p className="text-sm" style={{ color: "#9a917c" }}>
              La tablette attend votre formule. Dans l'Antiquité, on la rédigeait à l'envers, on la pliait, on la
              transperçait d'un clou pour « lier » la victime, et on l'enfouissait avec des petits animaux dans une
              sépulture.
            </p>
          )}
        </div>
      </div>
      <div className="max-w-2xl mx-auto mt-5 p-5 rounded-2xl bg-white border-2" style={{ borderColor: "#e7e0cc" }}>
        <div className="font-bold" style={{ color: PALETTE.ink }}>
          🕵️ L'affaire Eutychianos
        </div>
        <p className="text-sm text-stone-700 mt-2">
          Le lutteur Eutychianos, élève d'Aithalès, est maudit sur au moins trois tablettes athéniennes (IG II/III³ 8,1,
          415, 416, 417), son nom répété jusqu'à cinq fois, parfois avec son entraîneur dans la liste des victimes. Il
          devait affronter Secundus, puis Hégouménos. La même main paraît sur plusieurs tablettes : des magiciens
          professionnels vendaient leurs services sur le marché athénien, dans les puits de l'agora.
        </p>
      </div>
    </div>
  );
}

function PeursEspoirs() {
  return (
    <div>
      <SectionTitle
        kicker="Mentalités en tension"
        title="Peurs, espoirs et marges"
        sub="Avant le combat : les oracles. Pendant : la violence assumée. Autour : la peur de l'échec et la magie. Cœur de la deuxième partie du mémoire."
      />
      <div className="p-5 rounded-2xl border-2 bg-white mb-6" style={{ borderColor: PALETTE.gold }}>
        <div className="font-bold mb-3" style={{ color: PALETTE.ink }}>
          🏺 Ce qu'on demandait à l'oracle de Dodone (VIe-IIe s. av. J.-C.)
        </div>
        <div className="grid md:grid-cols-2 gap-2">
          {ORACLES.map((q, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }} className="px-4 py-2.5 rounded-xl text-sm" style={{ background: PALETTE.parchment }}>
              {q}
            </motion.div>
          ))}
        </div>
        <p className="text-xs text-stone-500 mt-3">
          Questions réelles gravées sur des tablettes de plomb (DVC). La divination accompagne la guerre, la justice,
          la politique... et la carrière d'un athlète, qui choisit ses concours, calcule ses déplacements et ses risques.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {PEURS.map((p, i) => (
          <motion.div key={p.titre} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="p-5 rounded-2xl bg-white border-2" style={{ borderColor: "#e7e0cc" }}>
            <div className="text-2xl">{p.emoji}</div>
            <div className="font-bold mt-1" style={{ color: PALETTE.clay }}>
              {p.titre}
            </div>
            <p className="text-sm text-stone-700 mt-2">{p.texte}</p>
          </motion.div>
        ))}
      </div>
      <div className="mt-6 p-5 rounded-2xl text-white" style={{ background: PALETTE.clay }}>
        <div className="font-bold mb-1">🏛️ Gagner akoniti, « sans poussière »</div>
        <p className="text-amber-50">
          La victoire idéale : celle où l'adversaire ne fait même pas lever la poussière. Certains athlètes demandaient
          à l'oracle s'ils pourraient gagner ainsi. Le palmarès de Théogénès compte d'ailleurs plusieurs victoires
          akoniti. Quand la domination est totale, le concours peut même se retrouver sans inscrits : à Xanthos, un
          tethrippon n'a trouvé personne.
        </p>
      </div>
    </div>
  );
}

function Champions() {
  const [open, setOpen] = useState(0);
  return (
    <div>
      <SectionTitle
        kicker="Figures"
        title="Champions et héros"
        sub="Du professionnel itinérant au demi-dieu : quatre carrières qui résument la professionnalisation athlétique."
      />
      <div className="grid md:grid-cols-2 gap-4">
        {CHAMPIONS.map((c, i) => (
          <motion.button
            key={c.nom}
            onClick={() => setOpen(open === i ? -1 : i)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="text-left p-5 rounded-2xl bg-white border-2 hover:shadow-md transition-shadow"
            style={{ borderColor: open === i ? PALETTE.gold : "#e7e0cc" }}
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">{c.emoji}</span>
              <div>
                <div className="font-bold" style={{ color: PALETTE.ink }}>
                  {c.nom}
                </div>
                <div className="text-sm" style={{ color: PALETTE.gold }}>
                  {c.surnom}
                </div>
              </div>
            </div>
            <AnimatePresence>
              {open === i && (
                <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden text-sm text-stone-700 mt-3 border-t pt-3" style={{ borderColor: "#efe8d5" }}>
                  {c.texte}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>
      <div className="mt-6 p-5 rounded-2xl bg-white border-2" style={{ borderColor: "#e7e0cc" }}>
        <div className="font-bold" style={{ color: PALETTE.ink }}>
          🎓 Devenir athlète : une affaire de classe
        </div>
        <p className="text-sm text-stone-700 mt-2">
          Le sport est l'un des trois piliers de l'éducation masculine athénienne, avec la musique et les lettres. Mais
          la démocratie ne finance pas l'école : chaque famille décide, selon ses revenus. Gymnase, pédotribes, temps
          libre : l'accès à la compétition reste largement réservé aux familles aisées. Loi de Solon : 100 drachmes
          d'amende pour celui qui entre dans les concours de l'Isthme sans qualification, 500 pour Olympie, contre la
          domination de l'aristocratie. Les rares exceptions existent, comme Glaukos de Karystos, paysan devenu
          vainqueur olympique vers 520 av. J.-C.
        </p>
      </div>
    </div>
  );
}

function Sources() {
  const refs = [
    ["📘", "Mémoire principal (32 p.)", "Organisation des concours et mentalités en tension dans le sport grec antique : calendrier, épreuves, athlètes, règles, peurs, triche, violences et contraintes externes."],
    ["🏺", "Source épigraphique", "Tableau d'inscriptions : malédictions athéniennes (IG II/III³ 8,1 405-419), palmarès de Théogénès (Syll. 36A), listes de vainqueurs de Béotie et Thessalie, amendes d'Épidaure, base d'Éphèse du champion mort à 24 ans."],
    ["🏺", "Source littéraire", "Extraits de Pausanias et Philostrate : serment de Zeus Horkios, Zanes, anecdotes de champions, femmes aux Jeux."],
    ["🖼️", "Iconographie", "Amphore panathénaique B610 du British Museum ; lécythe du Peintre de Bowdoin (BnF, DR487) : athlète vainqueur paré de bandelettes ; amphore à figures noires : boxeur saignant du nez."],
  ];
  return (
    <div>
      <SectionTitle kicker="Méthode" title="Les sources du site" sub="Tout ce que vous venez de voir vient de documents réels : voici la panoplie de l'historien du sport grec." />
      <div className="grid md:grid-cols-2 gap-4">
        {refs.map(([e, t, d]) => (
          <div key={t} className="p-5 rounded-2xl bg-white border-2" style={{ borderColor: "#e7e0cc" }}>
            <div className="text-2xl">{e}</div>
            <div className="font-bold mt-1" style={{ color: PALETTE.ink }}>
              {t}
            </div>
            <p className="text-sm text-stone-700 mt-2">{d}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 p-5 rounded-2xl" style={{ background: PALETTE.parchment, border: `1px solid ${PALETTE.gold}` }}>
        <div className="font-bold" style={{ color: PALETTE.ink }}>
          📚 Auteurs et références mobilisés dans le mémoire
        </div>
        <p className="text-sm text-stone-700 mt-2">
          Pausanias (Périégèse), Lucien de Samosate (tirage au sort), Philostrate (Gymnastique, tétrades), Galien
          (Sur l'hygiène), Aristote (Constitution des Athéniens), Philon d'Alexandrie, Artémidore ; lettres d'Hadrien à
          Alexandrie de Troade (éd. J.-Y. Strasser) ; travaux de Z. Papakonstantinou, J.-M. Roubineau, D. M. Pritchard,
          L. Robert, M. Lammer, A. Paradiso, C. Bearzot.
        </p>
      </div>
      <div className="mt-6 text-center text-sm text-stone-500">
        {laurel}
        <p className="mt-2">Site interactif réalisé d'après le mémoire de Jeanne Tersigni. Kairos au service du kleos.</p>
      </div>
    </div>
  );
}

/* ----------------------------- APP ----------------------------- */

const TABS = [
  { id: "accueil", label: "Accueil", icone: "🏛️" },
  { id: "calendrier", label: "5 jours", icone: "📅" },
  { id: "epreuves", label: "Épreuves", icone: "🥇" },
  { id: "tribunal", label: "Tribunal", icone: "⚖️" },
  { id: "defixio", label: "Malédictions", icone: "🔮" },
  { id: "peurs", label: "Peurs & espoirs", icone: "🏺" },
  { id: "champions", label: "Champions", icone: "🦸" },
  { id: "sources", label: "Sources", icone: "📚" },
];

export default function App() {
  const [tab, setTab] = useState("accueil");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [tab]);

  return (
    <div className="min-h-screen" style={{ background: `linear-gradient(180deg, ${PALETTE.parchment}, #efe6cc)` }}>
      <div className="max-w-4xl mx-auto px-4 pb-16">
        <header className="py-5 flex flex-wrap items-center justify-between gap-3 border-b-2" style={{ borderColor: "#e0d6b8" }}>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🏛️</span>
            <span className="font-black text-lg" style={{ color: PALETTE.ink }}>
              OLYMPIA · Mémoire interactif
            </span>
          </div>
          <nav className="flex flex-wrap gap-1.5">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className="px-3 py-1.5 rounded-full text-sm font-semibold border-2 transition-colors"
                style={
                  tab === t.id
                    ? { background: PALETTE.ink, color: "#fff", borderColor: PALETTE.ink }
                    : { background: "transparent", color: PALETTE.ink, borderColor: "transparent" }
                }
              >
                <span className="mr-1">{t.icone}</span>
                {t.label}
              </button>
            ))}
          </nav>
        </header>

        <main className="pt-8">
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.25 }}>
              {tab === "accueil" && <Hero go={setTab} />}
              {tab === "calendrier" && <Calendrier />}
              {tab === "epreuves" && <Epreuves />}
              {tab === "tribunal" && <Tribunal />}
              {tab === "defixio" && <Defixio />}
              {tab === "peurs" && <PeursEspoirs />}
              {tab === "champions" && <Champions />}
              {tab === "sources" && <Sources />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}