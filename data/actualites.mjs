/*
 * Actualités de la paroisse.
 *
 * La section « Actualités » des pages d'accueil (index.html, ru.html, en.html)
 * et les pages actualites.html, novosti.html et news.html sont construites à
 * partir de ce fichier par `npm run build:home`.
 *
 * Ajouter une actualité : copier un bloc, le placer EN TÊTE de liste, remplir
 * la date (AAAA-MM-JJ) et les textes dans les trois langues, puis lancer
 * `npm run build:home` et committer les fichiers modifiés.
 *
 * - `text` : texte simple ; une ligne vide sépare deux paragraphes.
 * - `link` (facultatif) : un lien affiché sous le texte, { href, label }.
 * Les plus récentes apparaissent en premier ; l'accueil affiche les HOME_NEWS premières.
 */

/** Nombre d'actualités affichées sur la page d'accueil. */
export const HOME_NEWS = 3;

export const actualites = [
  {
    date: '2026-12-09',
    fr: {
      title: '9 décembre : fête de saint Georges le Victorieux',
      text: 'Le 9 décembre (26 novembre du calendrier julien), l’Église russe fête le saint grand-martyr Georges le Victorieux, en mémoire de la consécration de son église à Kiev par le prince Iaroslav le Sage, vers 1050. C’est la « Saint-Georges d’hiver ».\n\nOfficier de l’armée romaine, saint Georges a donné ses biens aux pauvres et confessé le Christ devant l’empereur Dioclétien, jusqu’au martyre en 303. Découvrez sa vie, son icône et sa place en Russie dans un nouvel article.',
      link: { href: 'saint-georges.html', label: 'Lire l’article sur saint Georges →' },
    },
    ru: {
      title: '9 декабря — память великомученика Георгия Победоносца',
      text: '9 декабря (26 ноября по старому стилю) Русская Церковь празднует память святого великомученика Георгия Победоносца — освящение его храма в Киеве князем Ярославом Мудрым около 1050 года. Это осенний Юрьев день.\n\nВоин римской армии, святой Георгий раздал имение нищим и исповедал Христа перед императором Диоклетианом, приняв мученическую кончину в 303 году. О его житии, иконе и почитании на Руси — в новой статье.',
      link: { href: 'georgij-pobedonosec.html', label: 'Читать о великомученике Георгии →' },
    },
    en: {
      title: '9 December: feast of Saint George the Victorious',
      text: 'On 9 December (26 November in the Julian calendar), the Russian Church celebrates the holy Great Martyr George the Victorious, in memory of the consecration of his church in Kiev by Prince Yaroslav the Wise around 1050. It is the “winter St George’s Day”.\n\nAn officer of the Roman army, Saint George gave his goods to the poor and confessed Christ before the Emperor Diocletian, unto martyrdom in 303. Discover his life, his icon and his place in Russia in a new article.',
      link: { href: 'saint-george.html', label: 'Read about Saint George →' },
    },
  },
  {
    date: '2026-11-26',
    fr: {
      title: 'Aujourd’hui, fête de saint Jean Chrysostome',
      text: 'Le 26 novembre (13 novembre du calendrier julien), l’Église fait mémoire de saint Jean Chrysostome, archevêque de Constantinople, mort en exil en 407 en disant : « Gloire à Dieu pour tout ! » Ses homélies lui ont valu le surnom de « Bouche d’or ».\n\nC’est sa Liturgie que nous célébrons presque chaque dimanche, et son homélie que nous lisons dans la nuit de Pâques. Découvrez sa vie et ses paroles dans un nouvel article.',
      link: { href: 'saint-jean-chrysostome.html', label: 'Lire l’article sur saint Jean Chrysostome →' },
    },
    ru: {
      title: 'Сегодня память святителя Иоанна Златоуста',
      text: '26 ноября (13 ноября по старому стилю) Церковь празднует память святителя Иоанна Златоуста, архиепископа Константинопольского, скончавшегося в изгнании в 407 году со словами: «Слава Богу за всё!» За дар слова его назвали Златоустом.\n\nЕго литургию мы служим почти каждое воскресенье, а его Огласительное слово читаем в пасхальную ночь. О житии и словах святителя — в новой статье.',
      link: { href: 'ioann-zlatoust.html', label: 'Читать о святителе Иоанне Златоусте →' },
    },
    en: {
      title: 'Today is the feast of Saint John Chrysostom',
      text: 'On 26 November (13 November in the Julian calendar), the Church commemorates Saint John Chrysostom, Archbishop of Constantinople, who died in exile in 407 saying: “Glory to God for all things!” His preaching earned him the name “Golden Mouth”.\n\nIt is his Liturgy that we celebrate almost every Sunday, and his homily that we read on Paschal night. Discover his life and words in a new article.',
      link: { href: 'john-chrysostom.html', label: 'Read about Saint John Chrysostom →' },
    },
  },
  {
    date: '2026-11-24',
    fr: {
      title: 'L’église rouvre le 6 décembre, en la fête de saint Alexandre Nevsky',
      text: 'Nous avons la joie d’annoncer la réouverture de notre église. La première Divine Liturgie sera célébrée le dimanche 6 décembre à 10h30, jour de la fête de saint Alexandre Nevsky, patron de notre église.\n\nTous sont les bienvenus, fidèles de longue date comme visiteurs venus pour la première fois. Adresse : 18 rue Jean-Réveil, 64000 Pau.',
      link: { href: 'premiere-visite.html', label: 'Préparer votre visite →' },
    },
    ru: {
      title: 'Храм открывается 6 декабря, в день памяти святого Александра Невского',
      text: 'С радостью сообщаем об открытии нашего храма. Первая Божественная литургия будет совершена в воскресенье 6 декабря в 10:30, в день памяти святого благоверного князя Александра Невского, небесного покровителя нашего храма.\n\nДобро пожаловать всем — и постоянным прихожанам, и тем, кто придёт впервые. Адрес: 18 rue Jean-Réveil, 64000 Pau.',
      link: { href: 'pervoe-poseshchenie.html', label: 'Впервые в храме? →' },
    },
    en: {
      title: 'The church reopens on 6 December, the feast of St Alexander Nevsky',
      text: 'We are delighted to announce the reopening of our church. The first Divine Liturgy will be celebrated on Sunday 6 December at 10:30, the feast of St Alexander Nevsky, patron saint of our church.\n\nAll are welcome, long-standing faithful and first-time visitors alike. Address: 18 rue Jean-Réveil, 64000 Pau.',
      link: { href: 'first-visit.html', label: 'Plan your visit →' },
    },
  },
  {
    date: '2026-11-22',
    fr: {
      title: 'Le jeûne de la Nativité commence le 28 novembre',
      text: 'Du 28 novembre au 6 janvier, l’Église nous invite à préparer la fête de la Nativité du Christ, que nous célébrons le 7 janvier, par quarante jours de jeûne, de prière et de partage.\n\nPour vous accompagner, trois nouveaux articles sont en ligne : le jeûne de la Nativité, Noël orthodoxe et un guide du jeûne orthodoxe.',
      link: { href: 'jeune-de-la-nativite.html', label: 'Lire l’article sur le jeûne de la Nativité →' },
    },
    ru: {
      title: 'Рождественский пост начинается 28 ноября',
      text: 'С 28 ноября по 6 января Церковь призывает нас приготовиться к празднику Рождества Христова, который мы празднуем 7 января, сорока днями поста, молитвы и милосердия.\n\nВ помощь — три новые статьи: о Рождественском посте, о Рождестве Христовом и о посте в православии.',
      link: { href: 'rozhdestvenskij-post.html', label: 'Читать о Рождественском посте →' },
    },
    en: {
      title: 'The Nativity Fast begins on 28 November',
      text: 'From 28 November to 6 January, the Church invites us to prepare for the feast of the Nativity of Christ, which we celebrate on 7 January, with forty days of fasting, prayer and generosity.\n\nTo help you, three new articles are online: the Nativity Fast, Orthodox Christmas and a guide to Orthodox fasting.',
      link: { href: 'nativity-fast.html', label: 'Read about the Nativity Fast →' },
    },
  },
  {
    date: '2026-11-21',
    fr: {
      title: 'Nouvelle page : l’archange Michel',
      text: 'À l’occasion de la Synaxe de l’archistratège Michel et des puissances célestes, le 21 novembre, découvrez une nouvelle page sur l’archange : le sens de son nom, l’Écriture, le miracle de Chones, ses icônes et une vidéo.',
      link: { href: 'archange-michel.html', label: 'Découvrir l’archange Michel →' },
    },
    ru: {
      title: 'Новая страница: Архангел Михаил',
      text: 'К празднику Собора Архистратига Михаила и прочих Небесных сил бесплотных, 21 ноября, — новая страница об Архангеле: значение имени, Священное Писание, чудо в Хонех, иконы и видео.',
      link: { href: 'arhangel-mihail.html', label: 'Об Архангеле Михаиле →' },
    },
    en: {
      title: 'New page: the Archangel Michael',
      text: 'For the Synaxis of the Archistrategos Michael and the Bodiless Powers on 21 November, discover a new page on the archangel: the meaning of his name, Scripture, the miracle at Chonae, his icons and a video.',
      link: { href: 'archangel-michael.html', label: 'Discover the Archangel Michael →' },
    },
  },
];
