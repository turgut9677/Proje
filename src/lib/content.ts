export const contentTypes = [
  "Ders",
  "Video",
  "PDF",
  "Sunum",
  "Çalışma kâğıdı",
  "Etkinlik",
] as const;

export type ContentType = (typeof contentTypes)[number];
export type ContentStatus = "draft" | "published";

export type LearningContent = {
  id: string;
  title: string;
  slug: string;
  description: string;
  body: string;
  type: ContentType;
  grade: string;
  unit: string;
  subject: string;
  cover: string;
  coverImage: string;
  youtubeUrl: string;
  fileUrl: string;
  fileType: string;
  fileSize: string;
  duration: string;
  featured: boolean;
  status: ContentStatus;
  publishedAt: string;
  tags: string[];
};

export const demoContent: LearningContent[] = [
  {
    id: "demo-1",
    title: "İnancın temel esasları",
    slug: "inancin-temel-esaslari",
    description:
      "İslam inancının altı esasını günlük yaşamdan örneklerle keşfedelim.",
    body: "İman; Allah'a, meleklere, kitaplara, peygamberlere, ahiret gününe ve kadere inanmayı kapsar. Bu derste her bir inanç esasını anlamı ve hayatımızdaki yeriyle birlikte ele alıyoruz.",
    type: "Ders",
    grade: "9. Sınıf",
    unit: "İnsan ve Din",
    subject: "İnanç",
    cover: "blue",
    coverImage: "",
    youtubeUrl: "",
    fileUrl: "",
    fileType: "",
    fileSize: "",
    duration: "12 dk okuma",
    featured: true,
    status: "published",
    publishedAt: "2026-12-12",
    tags: ["iman", "inanç", "İslam"],
  },
  {
    id: "demo-2",
    title: "Kur'an'dan mesajlar: sabır ve umut",
    slug: "kurandan-mesajlar-sabir-ve-umut",
    description:
      "Kur'an ayetlerinin rehberliğinde sabır ve umut kavramlarına yakından bakalım.",
    body: "Kur'an-ı Kerim insanın karşılaştığı zorluklarda sabrı, iyiliğe yönelişte ise umudu diri tutmayı öğütler. Ayetlerin anlamını ve günlük hayata yansımalarını birlikte inceleyelim.",
    type: "Ders",
    grade: "10. Sınıf",
    unit: "Kur'an'a Göre Hz. Muhammed",
    subject: "Kur'an",
    cover: "teal",
    coverImage: "",
    youtubeUrl: "",
    fileUrl: "",
    fileType: "",
    fileSize: "",
    duration: "9 dk okuma",
    featured: true,
    status: "published",
    publishedAt: "2026-12-10",
    tags: ["Kur'an", "sabır", "umut"],
  },
  {
    id: "demo-3",
    title: "İslam'da ibadet ve sorumluluk",
    slug: "islamda-ibadet-ve-sorumluluk",
    description:
      "İbadetin anlamını, bireysel ve toplumsal hayata katkılarıyla öğrenin.",
    body: "İbadet, insanın inancını davranışlarıyla ifade etmesidir. Namaz, oruç, zekât ve hac gibi ibadetler bireysel gelişime katkı sunarken paylaşma ve dayanışma bilincini de güçlendirir.",
    type: "Video",
    grade: "9. Sınıf",
    unit: "İslam ve İbadet",
    subject: "İbadet",
    cover: "violet",
    coverImage: "",
    youtubeUrl: "https://www.youtube.com/results?search_query=islamda+ibadet+ve+sorumluluk",
    fileUrl: "",
    fileType: "",
    fileSize: "",
    duration: "08:24",
    featured: true,
    status: "published",
    publishedAt: "2026-12-08",
    tags: ["ibadet", "sorumluluk"],
  },
  {
    id: "demo-4",
    title: "Ahlaki tutum ve davranışlar",
    slug: "ahlaki-tutum-ve-davranislar",
    description:
      "Doğruluk, adalet ve saygı değerlerini örnek olaylarla değerlendirin.",
    body: "Ahlaki değerler, insan ilişkilerinde güven ve huzurun temelidir. Bu konu anlatımında doğruluk, adalet, saygı ve sorumluluk değerlerini günlük hayattan örneklerle ele alıyoruz.",
    type: "PDF",
    grade: "11. Sınıf",
    unit: "Ahlak ve Değerler",
    subject: "Ahlak",
    cover: "amber",
    coverImage: "",
    youtubeUrl: "",
    fileUrl: "",
    fileType: "PDF",
    fileSize: "Demo kaynak",
    duration: "6 sayfa",
    featured: true,
    status: "published",
    publishedAt: "2026-12-05",
    tags: ["ahlak", "değerler", "adalet"],
  },
  {
    id: "demo-5",
    title: "Din, kültür ve medeniyet",
    slug: "din-kultur-ve-medeniyet",
    description:
      "Dinî değerlerin kültür ve medeniyetin oluşumundaki etkilerini inceleyin.",
    body: "Din, kültür ve medeniyet tarih boyunca birbirini etkilemiştir. Mimari, sanat, edebiyat ve sosyal yaşam üzerinden bu etkileşimin izlerini sürüyoruz.",
    type: "Sunum",
    grade: "12. Sınıf",
    unit: "Din, Kültür ve Medeniyet",
    subject: "Medeniyet",
    cover: "rose",
    coverImage: "",
    youtubeUrl: "",
    fileUrl: "",
    fileType: "PPTX",
    fileSize: "Demo kaynak",
    duration: "18 slayt",
    featured: false,
    status: "published",
    publishedAt: "2026-12-03",
    tags: ["kültür", "medeniyet"],
  },
  {
    id: "demo-6",
    title: "İslam düşüncesinde yorumlar",
    slug: "islam-dusuncesinde-yorumlar",
    description:
      "Farklı yorumların ortaya çıkışını ve ortak değerleri kavrayın.",
    body: "İslam düşüncesinde yorum farklılıkları tarihsel, kültürel ve coğrafi koşullarla şekillenmiştir. Bu farklılıkların düşünce zenginliğine katkısını ve ortak inanç zeminini keşfediyoruz.",
    type: "Ders",
    grade: "12. Sınıf",
    unit: "İslam Düşüncesinde Yorumlar",
    subject: "İslam düşüncesi",
    cover: "cyan",
    coverImage: "",
    youtubeUrl: "",
    fileUrl: "",
    fileType: "",
    fileSize: "",
    duration: "10 dk okuma",
    featured: false,
    status: "published",
    publishedAt: "2026-11-29",
    tags: ["yorum", "mezhep", "düşünce"],
  },
  {
    id: "demo-7",
    title: "İslam tarihinde bilim ve düşünce",
    slug: "islam-tarihinde-bilim-ve-dusunce",
    description:
      "Bilim, düşünce ve kültür alanlarında iz bırakan isimleri tanıyın.",
    body: "İslam medeniyetinde yetişen bilim insanları matematikten tıbba, astronomiden felsefeye pek çok alanda dünya birikimine katkı sağlamıştır.",
    type: "Video",
    grade: "10. Sınıf",
    unit: "İslam ve Bilim",
    subject: "İslam tarihi",
    cover: "blue",
    coverImage: "",
    youtubeUrl: "https://www.youtube.com/results?search_query=islam+tarihinde+bilim",
    fileUrl: "",
    fileType: "",
    fileSize: "",
    duration: "11:10",
    featured: false,
    status: "published",
    publishedAt: "2026-11-26",
    tags: ["tarih", "bilim", "medeniyet"],
  },
  {
    id: "demo-8",
    title: "Değerler eğitimi: paylaşma",
    slug: "degerler-egitimi-paylasma",
    description:
      "Paylaşma ve yardımlaşma konusunu pekiştiren kısa etkinlik sayfası.",
    body: "Paylaşma, toplumda sevgi ve dayanışmayı güçlendiren önemli bir değerdir. Bu etkinlikte günlük yaşamda paylaşabileceğimiz şeyleri ve bunun sonuçlarını düşünüyoruz.",
    type: "Çalışma kâğıdı",
    grade: "9. Sınıf",
    unit: "Ahlak ve Değerler",
    subject: "Etkinlik",
    cover: "teal",
    coverImage: "",
    youtubeUrl: "",
    fileUrl: "",
    fileType: "PDF",
    fileSize: "Demo kaynak",
    duration: "2 sayfa",
    featured: false,
    status: "published",
    publishedAt: "2026-11-22",
    tags: ["paylaşma", "yardımlaşma", "etkinlik"],
  },
];

export function getContentHref(item: Pick<LearningContent, "type" | "slug">) {
  const section =
    item.type === "Video"
      ? "videolar"
      : item.type === "Ders"
        ? "ders-icerikleri"
        : "materyaller";
  return `/${section}/${item.slug}`;
}

export function getPublishedContent(options: {
  featuredOnly?: boolean;
  type?: ContentType;
} = {}): LearningContent[] {
  return demoContent
    .filter((item) =>
      item.status === "published" &&
      (!options.featuredOnly || item.featured) &&
      (!options.type || item.type === options.type),
    )
    .sort((left, right) =>
      right.publishedAt.localeCompare(left.publishedAt) ||
      left.title.localeCompare(right.title, "tr"),
    );
}

export function findPublishedContentBySlug(slug: string): LearningContent | undefined {
  return getPublishedContent().find((item) => item.slug === slug);
}
