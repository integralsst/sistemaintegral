"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const STORAGE_KEY = "sis_cookie_consent_v1";
const COOKIE_NAME = "sis_cookie_consent";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 180; // 180 días

interface CookiePreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

function readStoredPreferences(): CookiePreferences | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    if (typeof parsed.analytics === "boolean" && typeof parsed.marketing === "boolean") {
      return {
        necessary: true,
        analytics: parsed.analytics,
        marketing: parsed.marketing,
        updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

function persistPreferences(prefs: CookiePreferences) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignorar errores de almacenamiento privado
  }
  const value = encodeURIComponent(
    JSON.stringify({ a: prefs.analytics ? 1 : 0, m: prefs.marketing ? 1 : 0 })
  );
  document.cookie = `${COOKIE_NAME}=${value}; Max-Age=${COOKIE_MAX_AGE}; Path=/; SameSite=Lax`;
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

    const existing = readStoredPreferences();
    if (!existing) {
      const timer = setTimeout(() => setVisible(true), 600);
      return () => clearTimeout(timer);
    }
  }, [isInternalRoute]);

  useEffect(() => {
    const openListener = () => {
      const saved = readStoredPreferences();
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

  const saveAndClose = (nextAnalytics: boolean, nextMarketing: boolean) => {
    persistPreferences({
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 left-4 right-4 sm:left-5 sm:right-auto sm:max-w-md z-[140]"
        >
          <div className="rounded-2xl border border-gray-200/90 bg-white/95 backdrop-blur-xl px-4 py-3.5 shadow-[0_12px_36px_rgba(15,23,42,0.12)] text-gray-900">
            <div className="flex items-start justify-between gap-3">
              <p className="text-xs leading-relaxed text-gray-600">
                Usamos cookies esenciales y analíticas para mejorar tu experiencia. Consulta nuestra{" "}
                <Link
                  href="/politica-privacidad"
                  className="font-semibold text-gray-950 underline underline-offset-2 hover:text-[#080a9c]"
                >
                  Política de Datos
                </Link>
                .
              </p>
              <button
                type="button"
                onClick={() => saveAndClose(false, false)}
                aria-label="Cerrar"
                className="p-1 rounded-full text-gray-400 hover:text-gray-700 transition-colors cursor-pointer shrink-0"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <AnimatePresence initial={false}>
              {showSettings && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 pt-3 border-t border-gray-100 space-y-2 text-xs">
                    <div className="flex items-center justify-between text-gray-500">
                      <span>Esenciales</span>
                      <span className="text-[11px] font-medium text-gray-400">Activas</span>
                    </div>
                    <label className="flex items-center justify-between cursor-pointer text-gray-700">
                      <span>Analíticas</span>
                      <input
                        type="checkbox"
                        checked={analytics}
                        onChange={(e) => setAnalytics(e.target.checked)}
                        className="h-3.5 w-3.5 accent-[#0A0A0B] cursor-pointer"
                      />
                    </label>
                    <label className="flex items-center justify-between cursor-pointer text-gray-700">
                      <span>Marketing</span>
                      <input
                        type="checkbox"
                        checked={marketing}
                        onChange={(e) => setMarketing(e.target.checked)}
                        className="h-3.5 w-3.5 accent-[#0A0A0B] cursor-pointer"
                      />
                    </label>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => saveAndClose(true, true)}
                className="rounded-full bg-[#0A0A0B] hover:bg-[#080a9c] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                Aceptar
              </button>

              {showSettings ? (
                <button
                  type="button"
                  onClick={() => saveAndClose(analytics, marketing)}
                  className="rounded-full border border-gray-200 hover:bg-gray-50 px-3.5 py-1.5 text-xs font-semibold text-gray-800 transition-colors cursor-pointer"
                >
                  Guardar
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => saveAndClose(false, false)}
                  className="rounded-full border border-gray-200 hover:bg-gray-50 px-3.5 py-1.5 text-xs font-medium text-gray-600 transition-colors cursor-pointer"
                >
                  Esenciales
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowSettings((prev) => !prev)}
                className="ml-auto text-[11px] font-medium text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
              >
                {showSettings ? "Ocultar" : "Configurar"}
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
