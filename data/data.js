/**
 * Site içerik verisi — şimdilik statik.
 * Sonradan API / CMS ile dinamik hale getirilebilir.
 */

// Marka kimliği ve temel kurumsal bilgiler
export const brand = {
  name: "Korupark Taksi",
  tagline: "Taksi Durağı",
  legalName: "[Ticari unvan]",
  taxInfo: "[Vergi dairesi / no]",
  copyrightYear: 2026,
};

// SEO meta bilgileri (layout ve sayfa metadata için)
export const seo = {
  // Canlı site adresi (domain netleşince güncelle)
  siteUrl: "https://example.com",
  title: "Korupark Taksi | Güvenilir Taksi Durağı — Telefonla ve Çevrimiçi Çağrı",
  titleTemplate: "%s | Korupark Taksi",
  description:
    "Korupark Taksi Durağı (Osmangazi / Bursa): şehir içi yolculuk, randevulu taksi ve geniş araç filosu. 0224 241 77 23 numarasından telefonla veya çevrimiçi form ile taksi çağırın.",
  keywords: [
    "Korupark Taksi",
    "korupark taksi durağı",
    "taksi durağı",
    "taksi çağır",
    "Osmangazi taksi",
    "Bursa taksi",
    "şehir içi taksi",
    "randevulu taksi",
  ],
  locale: "tr_TR",
  ogImage: "/og-image.png",
};

// İletişim bilgileri
export const contact = {
  phones: [
    {
      id: "landline",
      label: "Sabit hat",
      display: "0224 241 77 23",
      href: "tel:02242417723",
    },
  ],
  address: "Geçit Mahallesi, Turgut Özal Caddesi No:1, 16150 Osmangazi / Bursa",
  workingHours: "[Çalışma saatleri]",
  email: "",
};

// Üst bilgi çubuğu metinleri
export const topBar = {
  feedbackLinkLabel: "Öneri & şikayet",
  feedbackHref: "#geri-bildirim",
};

// Ana menü bağlantıları
export const navigation = [
  { label: "Hizmetlerimiz", href: "#hizmetler" },
  { label: "Araçlarımız", href: "#araclar" },
  { label: "Taksi çağır", href: "#cagir" },
  { label: "Öneri & şikayet", href: "#geri-bildirim" },
  { label: "İletişim", href: "#iletisim" },
];

// Header CTA butonu
export const headerCta = {
  label: "Taksi çağır",
  href: "#cagir",
};

// Hero (karşılama) bölümü
export const hero = {
  eyebrow: "Korupark Taksi Durağı",
  title: "Güvenilir ulaşım, tek bir telefon uzağınızda.",
  description:
    "Korupark Taksi Durağı olarak Osmangazi'de, Korupark AVM çevresinde şehir içi yolculuklarınız için telefonla ve çevrimiçi taksi çağrı hizmeti sunuyoruz. Durağımıza ait tüm araçları plakalarıyla inceleyebilir, görüşlerinizi doğrudan yönetimimize iletebilirsiniz.",
  primaryCta: {
    label: "Taksi çağır",
    href: "#cagir",
  },
  secondaryCta: {
    label: "Araçlarımızı inceleyin",
    href: "#araclar",
  },
  callCard: {
    title: "Hızlı çağrı hattı",
    subtitle: "Aracınız için bizi arayın",
    onlineFormLabel: "Çevrimiçi talep formunu açın",
    onlineFormHref: "#cagir",
  },
  highlights: [
    {
      id: "verified",
      title: "Doğrulanabilir araçlar",
      text: "Plakasıyla listelenen, durağa kayıtlı araçlar.",
      icon: "shield",
    },
    {
      id: "instant",
      title: "Anında ve randevulu çağrı",
      text: "Telefonla veya çevrimiçi form ile.",
      icon: "clock",
    },
    {
      id: "feedback",
      title: "Açık geri bildirim kanalı",
      text: "Öneri ve şikayetler doğrudan yönetime ulaşır.",
      icon: "chat",
    },
  ],
};

// Hizmetler bölümü
export const services = {
  id: "hizmetler",
  eyebrow: "Hizmetlerimiz",
  title: "Her yolculuk için doğru araç, doğru hizmet.",
  items: [
    {
      id: "city",
      title: "Şehir içi yolculuk",
      description:
        "Korupark AVM ve çevresinde, adresten adrese konforlu ve hızlı ulaşım.",
      linkLabel: "Taksi çağır →",
      href: "#cagir",
      icon: "route",
    },
    {
      id: "scheduled",
      title: "Randevulu taksi",
      description:
        "Erken yolculuklarınız ve planlı randevularınız için saatinizi önceden belirleyin.",
      linkLabel: "Randevu oluştur →",
      href: "#cagir",
      icon: "calendar",
    },
    {
      id: "large",
      title: "Geniş ve çok kişilik araçlar",
      description:
        "Station ve minivan seçenekleriyle bagajlı ve kalabalık yolculuklara uygun filo.",
      linkLabel: "Araçları incele →",
      href: "#araclar",
      icon: "users",
    },
  ],
};

// Araç filosu bölümü
export const fleet = {
  id: "araclar",
  eyebrow: "Araçlarımız",
  title: "Durağımıza kayıtlı araçlar",
  description:
    "Her araç numarası ve plakasıyla listelenir. Binmeden önce plakayı karşılaştırarak aracın durağımıza ait olduğunu doğrulayabilirsiniz.",
  // Filtre chip etiketleri
  filters: [
    { key: "all", label: "Tümü" },
    { key: "sedan", label: "Sedan" },
    { key: "station", label: "Station" },
    { key: "minivan", label: "Minivan" },
  ],
  photoPlaceholder: "Araç fotoğrafı alanı",
  // Araç listesi — sonradan API'den gelecek
  vehicles: [
    {
      no: "01",
      type: "sedan",
      typeLabel: "Sedan",
      seats: "4 yolcu",
      plate: "00 T 000",
      driver: "[Sürücü adı]",
    },
    {
      no: "02",
      type: "sedan",
      typeLabel: "Sedan",
      seats: "4 yolcu",
      plate: "00 T 000",
      driver: "[Sürücü adı]",
    },
    {
      no: "03",
      type: "station",
      typeLabel: "Station",
      seats: "4 yolcu · geniş bagaj",
      plate: "00 T 000",
      driver: "[Sürücü adı]",
    },
    {
      no: "04",
      type: "sedan",
      typeLabel: "Sedan",
      seats: "4 yolcu",
      plate: "00 T 000",
      driver: "[Sürücü adı]",
    },
    {
      no: "05",
      type: "minivan",
      typeLabel: "Minivan",
      seats: "6 yolcu",
      plate: "00 T 000",
      driver: "[Sürücü adı]",
    },
    {
      no: "06",
      type: "station",
      typeLabel: "Station",
      seats: "4 yolcu · geniş bagaj",
      plate: "00 T 000",
      driver: "[Sürücü adı]",
    },
  ],
};

// Taksi çağır formu bölümü
export const callTaxi = {
  id: "cagir",
  eyebrow: "Taksi çağır",
  title: "Çevrimiçi taksi talebi oluşturun.",
  description:
    "Bilgilerinizi girin, talebiniz doğrudan durağımıza iletilsin. Beklemeden konuşmak isterseniz çağrı hattımızı arayabilirsiniz.",
  urgentNote: "Acil durumlarda formu doldurmadan doğrudan arayın.",
  form: {
    title: "Taksi talep formu",
    subtitle: "Tüm alanlar zorunludur; varış noktası hariç.",
    contactSection: "İletişim bilgileri",
    tripSection: "Yolculuk bilgileri",
    fields: {
      name: { label: "Ad soyad", placeholder: "Adınız soyadınız" },
      phone: { label: "Telefon", placeholder: "05__ ___ __ __" },
      pickup: {
        label: "Alış adresi",
        placeholder: "Mahalle, sokak, bina ve kapı no",
      },
      dropoff: {
        label: "Varış noktası",
        optional: "(isteğe bağlı)",
        placeholder: "Gideceğiniz yer",
      },
      passengers: "Yolcu sayısı",
      when: "Ne zaman?",
      time: "Saat",
      consent:
        "Kişisel verilerimin yalnızca taksi talebimin işlenmesi amacıyla kullanılmasını kabul ediyorum.",
    },
    whenOptions: [
      { key: "now", label: "Hemen" },
      { key: "later", label: "Randevulu" },
    ],
    submitLabel: "Talebi gönder",
    successTitle: "Talebiniz durağa iletildi",
    successText:
      "Durak yetkilisi talebinizi görüp sizinle iletişime geçecek. Telefonunuzun açık olduğundan emin olun. Acil ise 0224 241 77 23 numarasını arayın.",
    resetLabel: "Yeni talep oluştur",
    minPax: 1,
    maxPax: 8,
    defaultTime: "18:30",
  },
};

// Öneri & şikayet bölümü
export const feedback = {
  id: "geri-bildirim",
  eyebrow: "Öneri & şikayet",
  title: "Görüşleriniz hizmet kalitemizi belirler.",
  description:
    "Yolculuğunuzdan memnun kaldıysanız ya da bir sorun yaşadıysanız bize yazın. Mesajınız doğrudan durak yönetimine ulaşır.",
  steps: [
    {
      step: 1,
      title: "Mesajınızı iletin",
      text: "Konuyu, varsa araç numarasını ve notunuzu yazın.",
    },
    {
      step: 2,
      title: "Yönetim inceler",
      text: "Durak yönetimi mesajınızı değerlendirir.",
    },
    {
      step: 3,
      title: "Size dönüş yapılır",
      text: "İletişim bilgisi bıraktıysanız sizinle iletişime geçilir.",
    },
  ],
  form: {
    tabs: [
      { key: "oneri", label: "Öneri" },
      { key: "sikayet", label: "Şikayet" },
    ],
    hints: {
      oneri:
        "Hizmetimizi geliştirmemize yardım edecek her öneri bizim için değerlidir.",
      sikayet:
        "Yaşadığınız sorunu, mümkünse aracın numarasıyla birlikte anlatın. Her şikayet incelenir.",
    },
    subjects: [
      "Sürücü davranışı",
      "Araç temizliği",
      "Ücret",
      "Bekleme süresi",
      "Diğer",
    ],
    vehicleOptions: [
      "Bilmiyorum",
      "Araç 01",
      "Araç 02",
      "Araç 03",
      "Araç 04",
      "Araç 05",
      "Araç 06",
    ],
    fields: {
      subject: "Konu",
      vehicle: "Araç",
      message: { label: "Mesajınız", placeholder: "Ne olduğunu kısaca anlatın." },
      rating: "Genel memnuniyetiniz",
      contact: {
        label: "Telefon veya e-posta",
        optional: "(isteğe bağlı)",
        placeholder: "Size dönüş yapmamızı isterseniz yazın",
      },
    },
    buttons: {
      oneri: "Öneriyi gönder",
      sikayet: "Şikayeti gönder",
    },
    success: {
      oneri: "Öneriniz için teşekkür ederiz",
      sikayet: "Şikayetiniz kaydedildi",
      text: "Mesajınız durak yönetimine ulaştı. Dönüş istediyseniz bıraktığınız bilgiden sizinle iletişime geçilecek.",
      resetLabel: "Yeni mesaj yaz",
    },
  },
};

// Footer yasal bağlantılar
export const legalLinks = [
  { label: "KVKK aydınlatma metni", href: "#" },
  { label: "Gizlilik politikası", href: "#" },
  { label: "Çerez politikası", href: "#" },
];

// Footer kısa açıklama
export const footer = {
  blurb: "Şehir içi yolculuklarınız için telefonla ve çevrimiçi taksi çağrı hizmeti.",
  contactHeading: "İletişim",
  pagesHeading: "Sayfalar",
  legalHeading: "Yasal",
};

// JSON-LD LocalBusiness / TaxiService şeması için yapılandırılmış veri
export const structuredData = {
  "@context": "https://schema.org",
  "@type": "TaxiService",
  name: brand.name,
  description: seo.description,
  url: seo.siteUrl,
  telephone: contact.phones.map((p) => p.display),
  areaServed: {
    "@type": "Place",
    name: "Osmangazi / Bursa (Korupark çevresi)",
  },
  priceRange: "$$",
  openingHours: contact.workingHours,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Geçit Mahallesi, Turgut Özal Caddesi No:1",
    addressLocality: "Osmangazi",
    addressRegion: "Bursa",
    postalCode: "16150",
    addressCountry: "TR",
  },
};
