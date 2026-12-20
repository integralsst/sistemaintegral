"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, SlidersHorizontal, X } from "lucide-react";
import { applyConsent, readStoredConsent, saveConsent } from "@/lib/cookie-consent";

function AppleToggle({
  checked,
  disabled,
  onChange,
  label,
}: {
  checked: boolean;
  disabled?: boolean;
  onChange?: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => !disabled && onChange?.(!checked)}
      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200 ${
        disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"
      } ${checked ? "bg-[#2ab7f6]" : "bg-white/15"}`}
    >
      <span
        className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform duration-200 ${
          checked ? "translate-x-[18px]" : "translate-x-[3px]"
        }`}
      />
    </button>
  );
}

export default function CookieBanner() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  const isInternalRoute =
    pathname?.startsWith("/dashboard") || pathname?.startsWith("/login");

  useEffect(() => {
    if (isInternalRoute) return;

    const existing = readStoredConsent();
    if (existing) {
      applyConsent(existing);
      return;
    }

    const timer = setTimeout(() => setVisible(true), 600);
    return () => clearTimeout(timer);
  }, [isInternalRoute]);

  useEffect(() => {
    const openListener = () => {
      const saved = readStoredConsent();
      if (saved) {
        setAnalytics(saved.analytics);
        setMarketing(saved.marketing);
      }
      setShowSettings(true);
      setVisible(true);
    };

    window.addEventListener("sis:open-cookie-settings", openListener);
    return () => window.removeEventListener("sis:open-cookie-settings", openListener);
  }, []);

  if (isInternalRoute) return null;

  const commit = (nextAnalytics: boolean, nextMarketing: boolean) => {
    saveConsent({
      necessary: true,
      analytics: nextAnalytics,
      marketing: nextMarketing,
      updatedAt: new Date().toISOString(),
    });
    setAnalytics(nextAnalytics);
    setMarketing(nextMarketing);
    setVisible(false);
    setShowSettings(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="dialog"
          aria-label="Preferencias de cookies"
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-[420px] z-[140]"
        >
          {/* Tarjeta isla oscura a juego con el Footer de SIS */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A0B]/95 backdrop-blur-2xl p-5 shadow-[0_24px_60px_rgba(0,0,0,0.35)] text-white">
            {/* Resplandor sutil en azul SIS */}
            <div className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full bg-[#2ab7f6]/20 blur-2xl" />

            <div className="relative z-10">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/8 border border-white/10 text-[#2ab7f6] shrink-0">
                    <Cookie className="h-4 w-4" />
                  </span>
                  <div>
                    <h2 className="text-sm font-bold tracking-tight text-white leading-tight">
                      Cookies y privacidad
                    </h2>
                    <p className="text-[11px] text-gray-400">
                      Tú eliges qué datos compartir
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => commit(false, false)}
                  aria-label="Cerrar y mantener solo cookies esenciales"
                  className="p-1.5 rounded-full text-gray-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-gray-300">
                Usamos cookies esenciales para operar el sitio y opcionales para analizar visitas.
                Lee nuestra{" "}
                <Link
                  href="/politica-privacidad"
                  className="font-semibold text-[#2ab7f6] hover:underline underline-offset-2"
                >
                  Política de Datos
                </Link>
                .
              </p>

              {/* Toggles estilo iOS */}
              <AnimatePresence initial={false}>
                {showSettings && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 pt-3.5 border-t border-white/10 space-y-3 text-xs">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-white">Esenciales</p>
                          <p className="text-[11px] text-gray-400">Seguridad y funcionamiento base</p>
                        </div>
                        <AppleToggle checked disabled label="Cookies esenciales" />
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-white">Analíticas</p>
                          <p className="text-[11px] text-gray-400">Medición de visitas (GA4)</p>
                        </div>
                        <AppleToggle
                          checked={analytics}
                          onChange={setAnalytics}
                          label="Cookies analíticas"
                        />
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-white">Marketing</p>
                          <p className="text-[11px] text-gray-400">Campañas y Meta Pixel</p>
                        </div>
                        <AppleToggle
                          checked={marketing}
                          onChange={setMarketing}
                          label="Cookies de marketing"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Acciones */}
              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => commit(true, true)}
                  className="flex-1 rounded-full bg-white hover:bg-[#2ab7f6] text-[#0A0A0B] px-4 py-2 text-xs font-bold transition-colors cursor-pointer"
                >
                  Aceptar todas
                </button>

                {showSettings ? (
                  <button
                    type="button"
                    onClick={() => commit(analytics, marketing)}
                    className="flex-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Guardar
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => commit(false, false)}
                    className="flex-1 rounded-full bg-white/8 hover:bg-white/15 border border-white/10 text-gray-200 px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Solo esenciales
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setShowSettings((prev) => !prev)}
                  aria-label="Configurar cookies"
                  title="Configurar cookies"
                  className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors cursor-pointer shrink-0 ${
                    showSettings
                      ? "border-[#2ab7f6]/50 bg-[#2ab7f6]/15 text-[#2ab7f6]"
                      : "border-white/10 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
