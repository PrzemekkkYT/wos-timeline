import { useState } from "preact/hooks";
import { useTranslation } from "react-i18next";
import { apiData } from "@/utils/stateApi";
import { rtlLanguages } from "@/utils/i18n";

export function NoticePrompt() {
  const [isOpen, setIsOpen] = useState(true);
  const { t, i18n } = useTranslation();

  const authorName = apiData.value?.setting.authorName ?? "[ONE]Przemekkk";
  const isRtl = rtlLanguages.includes(i18n.language);

  const positionClass = isRtl
    ? "top-6 right-5 md:top-7 md:right-12"
    : "top-6 left-5 md:top-7 md:left-12";

  if (!isOpen) {
    return (
      <div class={`fixed ${positionClass} z-50 animate-fade-down`}>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          class="group flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-sky-500/30 hover:border-sky-400/60 text-xs sm:text-sm text-slate-200 shadow-lg shadow-sky-950/40 backdrop-blur-md transition-all duration-200 cursor-pointer"
          title={t("notice_title")}
          aria-label={t("notice_title")}
        >
          <span class="relative flex size-2.5">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span class="relative inline-flex rounded-full size-2.5 bg-amber-500" />
          </span>
          <span class="font-medium text-sky-300 group-hover:text-white transition-colors">
            {t("notice_pill")}
          </span>
          <svg
            class="size-4 text-slate-400 group-hover:text-slate-200 transition-colors"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
        </button>
      </div>
    );
  }

  return (
    <aside
      role="region"
      aria-label={t("notice_title")}
      class={`fixed ${positionClass} z-50 max-w-[calc(100vw-4.5rem)] sm:max-w-md w-full animate-fade-down`}
    >
      <div class="relative overflow-hidden rounded-2xl bg-slate-900/95 border border-sky-500/30 p-4.5 sm:p-5 shadow-2xl shadow-sky-950/60 backdrop-blur-md">
        {/* Frost and ice glow effects */}
        <div
          class={`pointer-events-none absolute -top-12 ${isRtl ? "-right-12" : "-left-12"} size-32 rounded-full bg-sky-500/15 blur-2xl`}
        />
        <div class="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-sky-400/50 to-transparent" />
        <div class="pointer-events-none absolute inset-0 bg-linear-to-br from-sky-500/5 via-transparent to-slate-950/40" />

        <div class="relative z-10 flex flex-col gap-3">
          {/* Header */}
          <div class="flex items-center justify-between gap-2.5">
            <div class="flex items-center gap-3">
              <div class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sky-500/20 text-sky-400 border border-sky-400/30 shadow-xs">
                <svg
                  class="size-4.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="16" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
              </div>
              <div class="flex flex-col">
                <span class="text-sm sm:text-base font-bold tracking-wide text-white">
                  {t("notice_title")}
                </span>
                <span class="text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">
                  {t("notice_badge")}
                </span>
              </div>
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors cursor-pointer"
              title={t("notice_dismiss")}
              aria-label={t("notice_dismiss")}
            >
              <svg
                class="size-4.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Body message */}
          <p class="text-sm sm:text-base leading-relaxed text-slate-200 text-pretty">
            {t("notice_message")}
          </p>

          {/* Footer */}
          <div class="mt-1 pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs sm:text-[13px] text-slate-400">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="inline-block size-2 rounded-full bg-amber-400 animate-pulse" />
              <span>{t("notice_status")}</span>
              <span class="text-slate-600 hidden xs:inline">•</span>
              <span class="text-slate-400 truncate max-w-32 sm:max-w-44">
                {authorName}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              class="px-3 py-1.5 rounded-md bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/30 text-sky-300 hover:text-sky-200 text-xs sm:text-sm font-medium transition-colors cursor-pointer shrink-0"
            >
              {t("notice_dismiss")}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
