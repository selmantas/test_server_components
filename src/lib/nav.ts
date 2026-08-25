import type { ComponentType, SVGProps } from "react";
import {
  ActivityIcon,
  BookOpenIcon,
  CodeIcon,
  CompassIcon,
  CopyIcon,
  CreditCardIcon,
  GlobeIcon,
  HomeIcon,
  KeyIcon,
  MailIcon,
  MonitorIcon,
  RefreshCwIcon,
  ServerIcon,
  SettingsIcon,
  ShieldIcon,
  TrendingUpIcon,
  UsersIcon,
} from "@/components/icons";

export type IconComponent = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;

export type SecondaryNavItem = {
  label: string;
  href: string;
  icon: IconComponent;
  /** Renders an external-link glyph and opens in a new tab. */
  external?: boolean;
  /** Collapsible children — the chevron toggles them open/closed. */
  children?: { label: string; href: string }[];
};

export type Section = {
  label: string;
  /** Landing route for the section. */
  href: string;
  /** Route prefix that marks the section active. */
  prefix: string;
  icon: IconComponent;
  /** Only Cloud is scoped to a single server. */
  serverScoped?: boolean;
  items: SecondaryNavItem[];
};

/** Cloud server menu — `sub-nav-list` (node 322:18353). */
const cloudItems: SecondaryNavItem[] = [
  {
    label: "Genel Bakış",
    href: "/cloud/genel-bakis",
    icon: HomeIcon,
    children: [
      { label: "Sunucu Bilgileri", href: "/cloud/genel-bakis/sunucu-bilgileri" },
      { label: "Kaynak Kullanımı", href: "/cloud/genel-bakis/kaynak-kullanimi" },
      { label: "Ağ Trafiği", href: "/cloud/genel-bakis/ag-trafigi" },
    ],
  },
  {
    label: "Ayarlar",
    href: "/cloud/ayarlar",
    icon: SettingsIcon,
    children: [
      { label: "Sunucu Adı", href: "/cloud/ayarlar/sunucu-adi" },
      { label: "Ters DNS", href: "/cloud/ayarlar/ters-dns" },
      { label: "Kurtarma Modu", href: "/cloud/ayarlar/kurtarma-modu" },
    ],
  },
  {
    label: "OS & Panel",
    href: "/cloud/os-panel",
    icon: MonitorIcon,
    children: [
      { label: "İşletim Sistemi", href: "/cloud/os-panel/isletim-sistemi" },
      { label: "Kontrol Paneli", href: "/cloud/os-panel/kontrol-paneli" },
      { label: "Yeniden Kurulum", href: "/cloud/os-panel/yeniden-kurulum" },
    ],
  },
  {
    label: "Yedekleme & İzleme",
    href: "/cloud/yedekleme-izleme",
    icon: RefreshCwIcon,
    children: [
      { label: "Anlık Görüntüler", href: "/cloud/yedekleme-izleme/anlik-goruntuler" },
      { label: "Otomatik Yedekleme", href: "/cloud/yedekleme-izleme/otomatik-yedekleme" },
      { label: "İzleme Uyarıları", href: "/cloud/yedekleme-izleme/izleme-uyarilari" },
    ],
  },
  {
    label: "Güvenlik",
    href: "/cloud/guvenlik",
    icon: ShieldIcon,
    children: [
      { label: "SSH Anahtarları", href: "/cloud/guvenlik/ssh-anahtarlari" },
      { label: "Güvenlik Duvarı", href: "/cloud/guvenlik/guvenlik-duvari" },
      { label: "Zararlı Yazılım Tarayıcı", href: "/cloud/guvenlik/zararli-yazilim-tarayici" },
    ],
  },
  { label: "API", href: "/cloud/api", icon: CodeIcon },
  { label: "Api Dökümantasyon", href: "/cloud/api-dokumantasyon", icon: BookOpenIcon, external: true },
  { label: "Network Yöneticisi", href: "/cloud/network-yoneticisi", icon: ActivityIcon },
  { label: "Eğiticiler", href: "/cloud/egiticiler", icon: BookOpenIcon, external: true },
];

/**
 * Every top-level module and the menu it owns.
 * Opt-1/Opt-2 show these as the left rail; Opt-3 (node 428:8321) shows them in the
 * section dropdown at the top of the single sidebar.
 */
export const sections: Section[] = [
  {
    label: "Ana Sayfa",
    href: "/ana-sayfa",
    prefix: "/ana-sayfa",
    icon: HomeIcon,
    items: [
      { label: "Panel Özeti", href: "/ana-sayfa/panel-ozeti", icon: HomeIcon },
      { label: "Hizmetlerim", href: "/ana-sayfa/hizmetlerim", icon: ServerIcon },
      { label: "Duyurular", href: "/ana-sayfa/duyurular", icon: MailIcon },
      { label: "Hesap Ayarları", href: "/ana-sayfa/hesap-ayarlari", icon: SettingsIcon },
    ],
  },
  {
    label: "Domainlerim",
    href: "/domainlerim",
    prefix: "/domainlerim",
    icon: GlobeIcon,
    items: [
      { label: "Domain Listesi", href: "/domainlerim/domain-listesi", icon: GlobeIcon },
      { label: "DNS Yönetimi", href: "/domainlerim/dns-yonetimi", icon: ActivityIcon },
      { label: "Transfer İşlemleri", href: "/domainlerim/transfer-islemleri", icon: RefreshCwIcon },
      { label: "Yenileme", href: "/domainlerim/yenileme", icon: CreditCardIcon },
      { label: "Domain Kayıt Rehberi", href: "/domainlerim/rehber", icon: BookOpenIcon, external: true },
    ],
  },
  {
    label: "Horizons",
    href: "/horizons",
    prefix: "/horizons",
    icon: CompassIcon,
    items: [
      { label: "Projelerim", href: "/horizons/projelerim", icon: CompassIcon },
      { label: "Şablonlar", href: "/horizons/sablonlar", icon: CopyIcon },
      { label: "Dağıtımlar", href: "/horizons/dagitimlar", icon: RefreshCwIcon },
      { label: "Ortam Değişkenleri", href: "/horizons/ortam-degiskenleri", icon: CodeIcon },
    ],
  },
  {
    label: "Destek Talepleri",
    href: "/destek-talepleri",
    prefix: "/destek-talepleri",
    icon: MailIcon,
    items: [
      { label: "Açık Talepler", href: "/destek-talepleri/acik-talepler", icon: MailIcon },
      { label: "Yeni Talep", href: "/destek-talepleri/yeni-talep", icon: CopyIcon },
      { label: "Kapanan Talepler", href: "/destek-talepleri/kapanan-talepler", icon: ShieldIcon },
      { label: "Bilgi Bankası", href: "/destek-talepleri/bilgi-bankasi", icon: BookOpenIcon, external: true },
    ],
  },
  {
    label: "Grafikler",
    href: "/grafikler",
    prefix: "/grafikler",
    icon: TrendingUpIcon,
    items: [
      { label: "Kullanım Grafikleri", href: "/grafikler/kullanim", icon: TrendingUpIcon },
      { label: "Trafik Analizi", href: "/grafikler/trafik", icon: ActivityIcon },
      { label: "Maliyet Analizi", href: "/grafikler/maliyet", icon: CreditCardIcon },
    ],
  },
  {
    label: "Cloud",
    href: "/cloud/genel-bakis",
    prefix: "/cloud",
    icon: ServerIcon,
    serverScoped: true,
    items: cloudItems,
  },
  {
    label: "Faturalar",
    href: "/faturalar",
    prefix: "/faturalar",
    icon: CreditCardIcon,
    items: [
      { label: "Faturalarım", href: "/faturalar/faturalarim", icon: CreditCardIcon },
      { label: "Ödeme Yöntemleri", href: "/faturalar/odeme-yontemleri", icon: KeyIcon },
      { label: "Bakiye & Kredi", href: "/faturalar/bakiye", icon: TrendingUpIcon },
      { label: "Fatura Bilgileri", href: "/faturalar/fatura-bilgileri", icon: SettingsIcon },
    ],
  },
  {
    label: "Hesap Paylaşımı",
    href: "/hesap-paylasimi",
    prefix: "/hesap-paylasimi",
    icon: UsersIcon,
    items: [
      { label: "Kullanıcılar", href: "/hesap-paylasimi/kullanicilar", icon: UsersIcon },
      { label: "Roller & Yetkiler", href: "/hesap-paylasimi/roller", icon: ShieldIcon },
      { label: "Davetler", href: "/hesap-paylasimi/davetler", icon: MailIcon },
    ],
  },
];

export type PrimaryNavItem = {
  label: string;
  href: string;
  icon: IconComponent;
};

/** Left rail — `sidebar-primary` (node 322:18307 / 428:8270). */
export const primaryNav: PrimaryNavItem[] = sections.map(({ label, href, icon }) => ({
  label,
  href,
  icon,
}));

/** Server rail contents for Opt-1 / Opt-2 — `sub-nav-list` (node 322:18353). */
export const secondaryNav = cloudItems;

export const cloudSection = sections.find((section) => section.prefix === "/cloud") as Section;

export function sectionForPath(pathname: string): Section {
  return (
    sections.find(
      (section) => pathname === section.prefix || pathname.startsWith(`${section.prefix}/`),
    ) ?? sections[5]
  );
}

/** Top bar links — `Frame 2` (node 356:4461). */
export const headerLinks = [
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "/solutions" },
  { label: "Cloud Sunucu", href: "/cloud-sunucu" },
  { label: "Hizmetler", href: "/hizmetler" },
];

/** `server-selector-container` (node 322:18347). */
export const servers = [
  "srv1173268.cloudx.cloud",
  "srv1188402.cloudx.cloud",
  "srv1204915.cloudx.cloud",
];

export const currencies = ["USD", "EUR", "TRY"];
