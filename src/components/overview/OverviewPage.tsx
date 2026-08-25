"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  ChevronRightIcon,
  CodeBlockIcon,
  CopyIcon,
  ExternalLinkIcon,
  KeyIcon,
  PowerIcon,
  ServerIcon,
  ShieldIcon,
} from "@/components/icons";
import { useServer } from "@/components/layout/ServerContext";
import { Donut } from "@/components/ui/Donut";
import { Modal } from "@/components/ui/Modal";
import { Sparkline } from "@/components/ui/Sparkline";
import { Toast } from "@/components/ui/Toast";

const metricsRowOne = [
  { label: "CPU kullanımı", value: "1%", href: "/cloud/genel-bakis/kaynak-kullanimi", kind: "spark" as const },
  { label: "Bellek kullanımı", value: "6%", href: "/cloud/genel-bakis/kaynak-kullanimi", kind: "spark" as const },
  {
    label: "Disk kullanımı",
    value: "2 GB",
    sub: "/ 100 GB",
    href: "/cloud/genel-bakis/kaynak-kullanimi",
    kind: "donut" as const,
    percent: 2,
  },
];

const metricsRowTwo = [
  { label: "Gelen trafik", value: "46.2 MB", href: "/cloud/genel-bakis/ag-trafigi", kind: "spark" as const },
  { label: "Giden trafik", value: "0.3 MB", href: "/cloud/genel-bakis/ag-trafigi", kind: "spark" as const },
  {
    label: "Bant genişliği",
    value: "0.001 TB",
    sub: "/ 8 TB",
    href: "/cloud/genel-bakis/ag-trafigi",
    kind: "donut" as const,
    percent: 1.5,
  },
];

const statusDetails = [
  { label: "SSH anahtarı", value: "0", href: "/cloud/guvenlik/ssh-anahtarlari" },
  { label: "Güvenlik duvarı kuralları", value: "0", href: "/cloud/guvenlik/guvenlik-duvari" },
  { label: "Anlık görüntü ve yedekler", value: "0", href: "/cloud/yedekleme-izleme/anlik-goruntuler" },
  {
    label: "Zararlı yazılım tarayıcı",
    value: "Yüklü değil",
    href: "/cloud/guvenlik/zararli-yazilim-tarayici",
    // node 322:18544 is SemiBold while the numeric tiles are Bold.
    weight: "font-semibold" as const,
  },
];

const statusCards = [
  {
    title: "SSH\nanahtarı",
    value: "0",
    description: "Sunucunuza erişim için SSH anahtarlarınızı yönetin.",
    action: "Yönet",
    href: "/cloud/guvenlik/ssh-anahtarlari",
    iconBg: "bg-[#eef2ff]",
    iconColor: "text-[#00b393]",
    titleWidth: "w-[150px]",
    Icon: KeyIcon,
  },
  {
    title: "Güvenlik duvarı kuralları",
    value: "0",
    description: "Güvenlik duvarı kurallarınızı görüntüleyin ve yönetin.",
    action: "Yönet",
    href: "/cloud/guvenlik/guvenlik-duvari",
    iconBg: "bg-[#ecfdf5]",
    iconColor: "text-[#00b67a]",
    titleWidth: "w-[123px]",
    Icon: ShieldIcon,
  },
  {
    title: "Anlık görüntü ve yedekler",
    value: "0",
    description: "Anlık görüntü ve yedeklerinizi görüntüleyin ve yönetin.",
    action: "Yönet",
    href: "/cloud/yedekleme-izleme/anlik-goruntuler",
    iconBg: "bg-[#f5f3ff]",
    iconColor: "text-[#8b5cf6]",
    titleWidth: "w-[107px]",
    Icon: CopyIcon,
  },
  {
    title: "Hazır Yazılımlar",
    value: "Yüklü değil",
    description: "Sunucunuzu zararlı yazılımlara karşı tarayın ve koruyun.",
    action: "Yükle",
    href: "/cloud/hazir-yazilimlar",
    iconBg: "bg-[#fef2f2]",
    iconColor: "text-[#ef4444]",
    titleWidth: "w-[107px]",
    Icon: CodeBlockIcon,
  },
];

/** Cloud VDS Yönetim Opt-1 — main-content-panel (node 322:18407). */
export function OverviewPage() {
  const router = useRouter();
  const { server } = useServer();
  const [toast, setToast] = useState<string | null>(null);
  const [dialog, setDialog] = useState<"password" | "reboot" | "power" | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [running, setRunning] = useState(true);

  const notify = useCallback((message: string) => setToast(message), []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const copySshCommand = async () => {
    const command = "ssh root@31.220.21.120";
    try {
      await navigator.clipboard.writeText(command);
      notify("SSH komutu kopyalandı");
    } catch {
      notify("Kopyalanamadı — komutu elle seçin");
    }
  };

  return (
    <div className="flex w-full flex-1 flex-col gap-6 px-8 pt-8 pb-10">
      {/* content-header — node 322:18408 */}
      <div className="flex w-full shrink-0 items-center justify-between">
        <div className="flex flex-col gap-2.5">
          <nav aria-label="breadcrumb" className="flex items-center gap-2 text-[12px] whitespace-nowrap text-subtle">
            <Link href="/cloud/genel-bakis" className="hover:text-brand-accent hover:underline">
              VPS
            </Link>
            <span>/</span>
            <Link href="/cloud/genel-bakis" className="hover:text-brand-accent hover:underline">
              {server}
            </Link>
            <span>/</span>
            <span className="text-muted">Genel Bakış</span>
          </nav>
          <div className="flex items-center gap-2.5">
            <ServerIcon size={20} className="text-heading" />
            <h1 className="font-display text-[24px] font-semibold whitespace-nowrap text-heading">Genel Bakış</h1>
          </div>
        </div>

        <Link
          href="/cloud/terminal"
          target="_blank"
          rel="noreferrer"
          className="flex shrink-0 items-center gap-2 rounded-[19px] border border-stroke bg-white px-4 py-2.5 hover:border-brand-accent hover:bg-[#f2fdfa] active:bg-[#e6faf5]"
        >
          <span className="font-display text-[13px] font-semibold whitespace-nowrap text-brand-accent">Terminal</span>
          <ExternalLinkIcon size={14} className="text-brand-accent" />
        </Link>
      </div>

      {/* vps-spec-card — node 322:18424 */}
      <section className="flex w-full shrink-0 items-center justify-between rounded-2xl border border-hairline p-6 transition-shadow hover:shadow-[0_8px_24px_rgba(26,40,84,0.06)]">
        <div className="flex shrink-0 items-center gap-3">
          <div className="flex size-12 shrink-0 flex-col items-center justify-center rounded-xl bg-[#fdf2e9]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/figma/mdi-ubuntu.svg" alt="Ubuntu" width={30} height={30} className="size-[30px]" />
          </div>
          <div className="flex flex-col gap-1">
            <p className="font-display text-[16px] font-bold whitespace-nowrap text-ink">Ubuntu 24.04 LTS</p>
            <div className="flex items-center gap-2">
              <p className="text-[13px] whitespace-nowrap text-muted">Paket 2</p>
              <span
                className={`flex items-start rounded-md px-2 py-[3px] font-display text-[11px] font-semibold whitespace-nowrap ${
                  running ? "bg-success-soft text-success" : "bg-danger-soft text-[#ff4c4c]"
                }`}
              >
                {running ? "Çalışıyor" : "Kapalı"}
              </span>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-1.5">
          <p className="text-[12px] font-medium whitespace-nowrap text-muted">Root erişimi</p>
          <div className="flex items-center gap-2">
            <p className="font-display text-[14px] font-semibold whitespace-nowrap text-ink">ssh root@31.220.21.120</p>
            <button
              type="button"
              onClick={copySshCommand}
              aria-label="SSH komutunu kopyala"
              className="cursor-pointer rounded-md p-0.5 text-muted hover:text-brand-accent active:scale-90"
            >
              <CopyIcon size={16} />
            </button>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-1.5 whitespace-nowrap">
          <p className="text-[12px] font-medium text-muted">Root şifresi</p>
          <button
            type="button"
            onClick={() => setDialog("password")}
            className="cursor-pointer text-left font-display text-[14px] font-semibold text-brand-accent underline decoration-solid underline-offset-2 hover:text-[#009c80]"
          >
            Değiştir
          </button>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => setDialog("reboot")}
            className="cursor-pointer rounded-[22px] border border-stroke bg-white px-4 py-2.5 font-display text-[13px] font-semibold whitespace-nowrap text-brand-accent hover:border-brand-accent hover:bg-[#f2fdfa] active:bg-[#e6faf5]"
          >
            VDS&apos;i Yeniden Başlat
          </button>
          <button
            type="button"
            onClick={() => setDialog("power")}
            aria-label={running ? "Sunucuyu kapat" : "Sunucuyu başlat"}
            className="flex size-10 cursor-pointer items-center justify-center rounded-[22px] bg-danger-soft p-2.5 text-danger hover:bg-[rgba(255,76,76,0.25)] active:scale-95"
          >
            <PowerIcon size={17} />
          </button>
        </div>
      </section>

      {/* metrics-grid — node 322:18451 */}
      <section className="flex w-full shrink-0 flex-col items-start justify-center gap-4">
        {[metricsRowOne, metricsRowTwo].map((row, rowIndex) => (
          <div key={rowIndex} className="flex w-full items-center gap-4">
            {row.map((metric) => (
              <Link
                key={metric.label}
                href={metric.href}
                className="group flex h-[100px] min-w-px flex-1 items-center justify-between rounded-2xl border border-hairline p-[18px] hover:border-brand hover:shadow-[0_8px_24px_rgba(26,40,84,0.06)] active:bg-[#f7fefd]"
              >
                <div className="flex shrink-0 flex-col gap-2.5">
                  <div className="flex items-center gap-1">
                    <p className="text-[12px] font-medium whitespace-nowrap text-muted">{metric.label}</p>
                    <ChevronRightIcon
                      size={12}
                      className="text-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-brand-accent"
                    />
                  </div>
                  <div className="flex flex-col items-start gap-1 whitespace-nowrap">
                    <p className="font-display text-[18px] font-semibold text-ink">{metric.value}</p>
                    {metric.sub && <p className="text-[11px] text-subtle">{metric.sub}</p>}
                  </div>
                </div>
                {metric.kind === "spark" ? <Sparkline /> : <Donut value={metric.percent} />}
              </Link>
            ))}
          </div>
        ))}
      </section>

      {/* status-info-grid — node 322:18522 */}
      <section className="flex w-full shrink-0 items-center gap-4">
        {statusDetails.map((detail) => (
          <Link
            key={detail.label}
            href={detail.href}
            className="group flex h-[70px] min-w-px flex-1 items-center justify-between rounded-2xl border border-hairline p-[18px] hover:border-brand hover:shadow-[0_8px_24px_rgba(26,40,84,0.06)] active:bg-[#f7fefd]"
          >
            <div className="flex shrink-0 flex-col gap-1.5 whitespace-nowrap">
              <p className="text-[12px] font-medium text-muted">{detail.label}</p>
              <p className={`font-display text-[16px] text-ink ${"weight" in detail ? detail.weight : "font-bold"}`}>
                {detail.value}
              </p>
            </div>
            <ChevronRightIcon
              size={16}
              className="text-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-brand-accent"
            />
          </Link>
        ))}
      </section>

      {/* status-card row — node 322:18547 */}
      <section className="flex w-full flex-1 items-start gap-4">
        {statusCards.map((card) => (
          <article
            key={card.title}
            className="group flex min-w-px flex-1 flex-col items-start gap-4 rounded-2xl border border-hairline p-[18px] hover:border-brand hover:shadow-[0_8px_24px_rgba(26,40,84,0.06)]"
          >
            <div className="flex w-full items-center justify-between">
              <div className="flex shrink-0 items-center gap-3">
                <div className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${card.iconBg}`}>
                  <card.Icon size={card.Icon === CodeBlockIcon ? 22 : 18} className={card.iconColor} />
                </div>
                <p
                  className={`font-display text-[12px] font-semibold whitespace-pre-line text-card-title ${card.titleWidth}`}
                >
                  {card.title}
                </p>
              </div>
              <Link
                href={card.href}
                aria-label={`${card.title.replace("\n", " ")} detayları`}
                className="shrink-0 text-[#9ca3af] transition-transform hover:translate-x-0.5 hover:text-brand-accent"
              >
                <ChevronRightIcon size={16} />
              </Link>
            </div>

            <p className="w-[31px] text-center font-display text-[18px] font-semibold whitespace-nowrap text-card-title">
              {card.value}
            </p>

            <p className="h-10 w-full text-[12px] leading-[1.4] text-body">{card.description}</p>

            <button
              type="button"
              onClick={() => router.push(card.href)}
              className="flex cursor-pointer items-center font-display text-[13px] font-semibold whitespace-nowrap text-brand-accent hover:text-[#009c80] hover:underline underline-offset-4"
            >
              {card.action}
            </button>
          </article>
        ))}
      </section>

      <Modal
        open={dialog === "password"}
        title="Root şifresini değiştir"
        description="Yeni şifre sunucuya anında uygulanır. En az 12 karakter kullanın."
        confirmLabel="Şifreyi güncelle"
        onClose={() => {
          setDialog(null);
          setNewPassword("");
        }}
        onConfirm={() => {
          setDialog(null);
          setNewPassword("");
          notify("Root şifresi güncellendi");
        }}
      >
        <input
          type="password"
          value={newPassword}
          onChange={(event) => setNewPassword(event.target.value)}
          placeholder="Yeni root şifresi"
          className="w-full rounded-xl border border-stroke px-3.5 py-2.5 text-[13px] text-ink outline-none placeholder:text-subtle focus:border-brand-accent"
        />
      </Modal>

      <Modal
        open={dialog === "reboot"}
        title="VDS'i yeniden başlat"
        description={`${server} yeniden başlatılacak. Açık oturumlar kapanır.`}
        confirmLabel="Yeniden başlat"
        onClose={() => setDialog(null)}
        onConfirm={() => {
          setDialog(null);
          setRunning(true);
          notify("Sunucu yeniden başlatılıyor…");
        }}
      />

      <Modal
        open={dialog === "power"}
        tone="danger"
        title={running ? "Sunucuyu kapat" : "Sunucuyu başlat"}
        description={
          running
            ? `${server} kapatılacak. Kapalı sunucular üzerindeki servisler durur.`
            : `${server} yeniden çalıştırılacak.`
        }
        confirmLabel={running ? "Kapat" : "Başlat"}
        onClose={() => setDialog(null)}
        onConfirm={() => {
          setDialog(null);
          setRunning((value) => !value);
          notify(running ? "Sunucu kapatıldı" : "Sunucu başlatıldı");
        }}
      />

      <Toast message={toast} />
    </div>
  );
}
