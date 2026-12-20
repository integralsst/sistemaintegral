"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, Settings2, ShieldCheck, X } from "lucide-react";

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
          initial={{ opacity: 0, y: 36, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.98 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-lg z-[140]"
        >
          <div className="rounded-3xl border border-gray-200/90 bg-white/95 backdrop-blur-2xl p-5 sm:p-6 shadow-[0_24px_60px_rgba(15,23,42,0.18)] text-gray-900">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-blue-50 text-[#080a9c] shrink-0">
                  <Cookie className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h2 className="text-sm sm:text-base font-bold text-gray-950 leading-tight">
                    Tu privacidad y uso de cookies
                  </h2>
                  <p className="text-[11px] font-medium text-gray-400">
                    SIS Sistema Integral · Ley 1581 de 2012
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => saveAndClose(false, false)}
                aria-label="Cerrar y usar solo cookies esenciales"
                className="p-1.5 rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-gray-600">
              Utilizamos cookies esenciales para el funcionamiento del sitio y, con tu autorización,
              cookies analíticas para mejorar tu experiencia. Consulta nuestra{" "}
              <Link
                href="/politica-privacidad"
                className="font-semibold text-[#080a9c] underline underline-offset-2 hover:text-[#2ab7f6]"
              >
                Política de Datos
              </Link>{" "}
              y{" "}
              <Link
                href="/terminos-condiciones"
                className="font-semibold text-[#080a9c] underline underline-offset-2 hover:text-[#2ab7f6]"
              >
                Términos y Condiciones
              </Link>
              .
            </p>

            {/* Panel desplegable de configuración */}
            <AnimatePresence initial={false}>
              {showSettings && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 space-y-2.5 border-t border-gray-100 pt-4">
                    <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#F5F5F7] px-3.5 py-2.5">
                      <div>
                        <p className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                          <ShieldCheck className="h-3.5 w-3.5 text-[#080a9c]" />
                          Cookies esenciales
                        </p>
                        <p className="text-[11px] text-gray-500">
                          Necesarias para seguridad, navegación y formularios.
                        </p>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2.5 py-0.5 shrink-0">
                        Siempre activas
                      </span>
                    </div>

                    <label className="flex items-center justify-between gap-3 rounded-2xl border border-gray-100 px-3.5 py-2.5 cursor-pointer hover:bg-gray-50 transition-colors">
                      <div>
                        <p className="text-xs font-bold text-gray-900">Cookies analíticas</p>
                        <p className="text-[11px] text-gray-500">
                          Nos permiten medir visitas y mejorar los contenidos del portal.
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={analytics}
                        onChange={(e) => setAnalytics(e.target.checked)}
                        className="h-4 w-4 accent-[#080a9c] rounded cursor-pointer"
                      />
                    </label>

                    <label className="flex items-center justify-between gap-3 rounded-2xl border border-gray-100 px-3.5 py-2.5 cursor-pointer hover:bg-gray-50 transition-colors">
                      <div>
                        <p className="text-xs font-bold text-gray-900">Cookies de marketing</p>
                        <p className="text-[11px] text-gray-500">
                          Ayudan a mostrar campañas y servicios relevantes de SG-SST.
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={marketing}
                        onChange={(e) => setMarketing(e.target.checked)}
                        className="h-4 w-4 accent-[#080a9c] rounded cursor-pointer"
                      />
                    </label>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Botones de acción */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => saveAndClose(true, true)}
                className="flex-1 min-w-[140px] rounded-full bg-[#0A0A0B] hover:bg-[#080a9c] px-4 py-2.5 text-xs font-bold text-white transition-colors cursor-pointer"
              >
                Aceptar todas
              </button>

              {showSettings ? (
                <button
                  type="button"
                  onClick={() => saveAndClose(analytics, marketing)}
                  className="flex-1 min-w-[140px] rounded-full border border-[#080a9c]/25 bg-blue-50/70 hover:bg-blue-100/70 px-4 py-2.5 text-xs font-bold text-[#080a9c] transition-colors cursor-pointer"
                >
                  Guardar selección
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => saveAndClose(false, false)}
                  className="flex-1 min-w-[130px] rounded-full border border-gray-200 bg-white hover:bg-gray-50 px-4 py-2.5 text-xs font-semibold text-gray-700 transition-colors cursor-pointer"
                >
                  Solo esenciales
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowSettings((prev) => !prev)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 hover:bg-gray-100 px-3.5 py-2.5 text-xs font-semibold text-gray-700 transition-colors cursor-pointer"
              >
                <Settings2 className="h-3.5 w-3.5" />
                {showSettings ? "Ocultar" : "Configurar"}
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
