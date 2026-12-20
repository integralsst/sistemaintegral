import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Lock, FileCheck2 } from "lucide-react";
import { SIS_LEGAL } from "@/lib/legal-config";

export const metadata: Metadata = {
  title: "Política de Tratamiento de Datos Personales | SIS Sistema Integral",
  description:
    "Política de Tratamiento de Datos Personales de SIS Sistema Integral en Riesgos Laborales conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013.",
};

const SECTIONS = [
  { id: "identificacion", title: "1. Identificación del Responsable" },
  { id: "objetivo", title: "2. Objetivo y Alcance" },
  { id: "definiciones", title: "3. Definiciones" },
  { id: "principios", title: "4. Principios del Tratamiento" },
  { id: "deberes-responsable", title: "5. Deberes como Responsable" },
  { id: "deberes-encargado", title: "6. Deberes como Encargado" },
  { id: "destinatarios", title: "7. Destinatarios y Marco Normativo" },
  { id: "finalidades", title: "8. Finalidades del Tratamiento" },
  { id: "tipos-datos", title: "9. Tipos de Datos y Recolección" },
  { id: "derechos", title: "10. Derechos de los Titulares" },
  { id: "autorizacion", title: "11. Autorización, Sensibles y NNA" },
  { id: "transferencias", title: "12. Transferencias y Transmisiones" },
  { id: "procedimiento", title: "13. Procedimiento Habeas Data" },
  { id: "seguridad", title: "14. Seguridad e Incidentes" },
  { id: "vigencia", title: "15. Disposiciones Finales y Vigencia" },
];

const DEFINICIONES = [
  [
    "Autorización",
    "Consentimiento previo, expreso e informado del Titular del dato para llevar a cabo el Tratamiento. Puede ser escrita, verbal o mediante conductas inequívocas que permitan concluir razonablemente que el Titular aceptó el Tratamiento.",
  ],
  [
    "Base de Datos",
    "Conjunto organizado de Datos Personales objeto de Tratamiento, electrónico o físico, cualquiera que fuere la modalidad de su formación, almacenamiento, organización y acceso.",
  ],
  [
    "Consulta",
    "Solicitud del Titular del Dato Personal, de las personas autorizadas por este o por la ley, para conocer la información que reposa sobre él en las Bases de Datos de la empresa.",
  ],
  [
    "Dato Personal",
    "Cualquier información vinculada o que pueda asociarse a una o varias personas naturales, determinadas o determinables.",
  ],
  [
    "Dato Personal Privado",
    "Dato que por su naturaleza íntima o reservada solo es relevante para el Titular.",
  ],
  [
    "Dato Personal Público",
    "Dato calificado como tal según la ley o la Constitución Política y todos aquellos que no sean semiprivados, privados o sensibles (por ejemplo, datos en registros públicos, estado civil, profesión u oficio y registro mercantil).",
  ],
  [
    "Dato Personal Semiprivado",
    "Dato que no tiene naturaleza íntima, reservada ni pública, cuyo conocimiento o divulgación puede interesar no solo a su Titular sino a cierto sector o grupo de personas, como el cumplimiento de obligaciones financieras o relaciones con entidades de seguridad social.",
  ],
  [
    "Dato Personal Sensible",
    "Dato que afecta la intimidad de la persona o cuyo uso indebido puede generar discriminación: origen racial o étnico, orientación política, convicciones religiosas o filosóficas, pertenencia a sindicatos u organizaciones sociales, datos relativos a la salud, vida sexual y datos biométricos.",
  ],
  [
    "Encargado",
    "Persona natural o jurídica que realiza el Tratamiento de datos por cuenta del Responsable del Tratamiento.",
  ],
  [
    "Reclamo",
    "Solicitud del Titular o personas autorizadas para corregir, actualizar o suprimir sus Datos Personales o cuando adviertan un presunto incumplimiento del régimen de protección de datos (artículo 15 de la Ley 1581 de 2012).",
  ],
  [
    "Responsable",
    "Persona natural o jurídica, pública o privada, que por sí misma o en asocio con otros decide sobre la base de datos y/o el Tratamiento de los datos.",
  ],
  [
    "Titular del dato",
    "Persona natural cuyos datos personales sean objeto de Tratamiento.",
  ],
  [
    "Tratamiento",
    "Cualquier operación o conjunto de operaciones sobre Datos Personales, tales como recolección, almacenamiento, uso, circulación, transferencia, transmisión, actualización o supresión.",
  ],
  [
    "Transmisión",
    "Comunicación de datos personales dentro o fuera de Colombia cuando tenga por objeto la realización de un Tratamiento por el Encargado por cuenta del Responsable.",
  ],
  [
    "Transferencia",
    "Envío de Datos Personales por parte del Responsable y/o Encargado a un receptor que a su vez es Responsable del Tratamiento, dentro o fuera del país.",
  ],
  [
    "Requisito de procedibilidad",
    "Paso previo que debe surtir el Titular antes de interponer una queja ante la Superintendencia de Industria y Comercio, consistente en la reclamación directa al Responsable o Encargado.",
  ],
  [
    "Incidente de seguridad",
    "Acceso, intento de acceso, uso, divulgación, modificación o destrucción no autorizada de información, o violación a la Política de Seguridad de la Información.",
  ],
] as const;

export default function PoliticaPrivacidadPage() {
  return (
    <div className="min-h-screen bg-[#F5F5F7] text-gray-900">
      {/* Header oscuro compacto */}
      <section className="relative overflow-hidden bg-[#0A0A0B] pt-36 pb-16 px-4 sm:px-6 lg:px-8 text-white">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-64 w-[520px] rounded-full bg-[#2ab7f6]/15 blur-[110px]" />
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-[#2ab7f6] mb-5">
            <Shield className="h-3.5 w-3.5" />
            Ley 1581 de 2012 · Decreto 1377 de 2013
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl">
            Política de Tratamiento de Datos Personales
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-gray-400 leading-relaxed">
            Lineamientos, finalidades, medidas de seguridad y mecanismos de Habeas Data bajo los cuales{" "}
            <span className="text-white font-medium">{SIS_LEGAL.razonSocial}</span> realiza el
            tratamiento de la información personal.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-gray-400">
            <span className="rounded-full bg-white/5 border border-white/10 px-3 py-1">
              Vigencia: {SIS_LEGAL.fechaActualizacion}
            </span>
            <Link
              href="/pqr"
              className="rounded-full bg-[#2ab7f6]/15 border border-[#2ab7f6]/30 px-3.5 py-1 font-semibold text-[#2ab7f6] hover:bg-[#2ab7f6]/25 transition-colors"
            >
              Radicar solicitud Habeas Data / PQRSF →
            </Link>
            <Link
              href="/terminos-condiciones"
              className="rounded-full bg-white/5 border border-white/10 px-3.5 py-1 font-semibold text-gray-200 hover:bg-white/10 transition-colors"
            >
              Ver Términos y Condiciones
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Índice sticky */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-28">
            <div className="rounded-3xl border border-gray-200/80 bg-white p-6 shadow-sm max-h-[calc(100vh-8rem)] overflow-y-auto">
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-gray-400 mb-4">
                Contenido
              </h2>
              <nav className="space-y-1">
                {SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block rounded-xl px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-[#F5F5F7] hover:text-[#080a9c] transition-colors"
                  >
                    {sec.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Contenido completo */}
          <div className="lg:col-span-9 space-y-8">
            <article className="rounded-3xl border border-gray-200/80 bg-white p-6 sm:p-10 shadow-sm space-y-8 text-sm sm:text-[15px] leading-relaxed text-gray-700">
              {/* 1. Identificación */}
              <section id="identificacion" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl font-bold text-gray-950">
                  1. Identificación del Responsable del Tratamiento
                </h2>
                <p>
                  <strong>{SIS_LEGAL.razonSocial}</strong> (en adelante &ldquo;La empresa&rdquo;) está
                  comprometida con el cumplimiento de la regulación en materia de protección de Datos
                  Personales y con el respeto de los derechos de los Titulares de la información. Esta
                  Política es de obligatoria aplicación en todas las actividades que involucren
                  Tratamiento de Datos Personales por parte de La empresa, sus administradores,
                  colaboradores y terceros vinculados contractual o comercialmente.
                </p>
                <div className="rounded-2xl border border-gray-200 bg-[#F5F5F7]/70 p-5">
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Razón social
                      </dt>
                      <dd className="font-semibold text-gray-900 mt-0.5">{SIS_LEGAL.razonSocial}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                        NIT
                      </dt>
                      <dd className="font-semibold text-gray-900 mt-0.5">{SIS_LEGAL.nit}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Portal web
                      </dt>
                      <dd className="font-semibold text-gray-900 mt-0.5">{SIS_LEGAL.portalWeb}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Correo electrónico
                      </dt>
                      <dd className="font-semibold text-[#080a9c] mt-0.5">
                        <a href={`mailto:${SIS_LEGAL.correoPqrsf}`} className="hover:underline">
                          {SIS_LEGAL.correoPqrsf}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Línea de atención
                      </dt>
                      <dd className="font-semibold text-gray-900 mt-0.5">{SIS_LEGAL.telefono}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Horario de atención
                      </dt>
                      <dd className="font-medium text-gray-800 mt-0.5">{SIS_LEGAL.horarioAtencion}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Domicilio principal y dirección de notificación
                      </dt>
                      <dd className="font-semibold text-gray-900 mt-0.5">{SIS_LEGAL.direccion}</dd>
                    </div>
                  </dl>
                </div>
              </section>

              {/* 2. Objetivo y alcance */}
              <section id="objetivo" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">2. Objetivo y Alcance de la Política</h2>
                <p>
                  La presente Política de Tratamiento de Datos Personales tiene como propósito
                  establecer los criterios bajo los cuales se realiza el tratamiento de la información
                  personal que reposa en las bases de datos y en archivos físicos y electrónicos de{" "}
                  <strong>{SIS_LEGAL.razonSocial}</strong>, los mecanismos para el ejercicio del derecho
                  de hábeas data, así como las finalidades, medidas de seguridad y demás aspectos
                  relacionados con la protección de la información personal.
                </p>
              </section>

              {/* 3. Definiciones */}
              <section id="definiciones" className="scroll-mt-28 space-y-4 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">3. Definiciones</h2>
                <div className="space-y-2.5">
                  {DEFINICIONES.map(([term, desc]) => (
                    <div
                      key={term}
                      className="rounded-2xl border border-gray-100 bg-gray-50/70 px-4 py-3 text-sm"
                    >
                      <strong className="text-gray-950">{term}:</strong> {desc}
                    </div>
                  ))}
                </div>
              </section>

              {/* 4. Principios */}
              <section id="principios" className="scroll-mt-28 space-y-4 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  4. Principios para el Tratamiento de Datos Personales
                </h2>
                <div className="space-y-3">
                  <p>
                    <strong>4.1 Recolección:</strong> <em>Principio de Libertad</em> (solo con
                    autorización previa, expresa e informada del Titular o mandato legal/judicial) y{" "}
                    <em>Principio de Limitación de la Recolección</em> (solo datos adecuados,
                    pertinentes y estrictamente necesarios para la finalidad prevista).
                  </p>
                  <p>
                    <strong>4.2 Uso:</strong> <em>Principio de Finalidad</em> (finalidad legítima
                    informada previamente al Titular) y <em>Principio de Temporalidad</em> (conservación
                    únicamente por el tiempo razonable y necesario para cumplir la finalidad y las
                    obligaciones legales, contables, fiscales o contractuales).
                  </p>
                  <p>
                    <strong>4.3 Calidad de la Información:</strong> <em>Principio de Veracidad o Calidad</em>{" "}
                    (información veraz, completa, exacta, actualizada, comprobable y comprensible; se
                    prohíbe el tratamiento de datos parciales o que induzcan a error).
                  </p>
                  <p>
                    <strong>4.4 Protección, Acceso y Circulación:</strong> <em>Principio de Seguridad</em>{" "}
                    (medidas técnicas, humanas y administrativas contra adulteración, pérdida o acceso
                    no autorizado), <em>Principio de Transparencia</em> (derecho del Titular a conocer
                    en cualquier momento la existencia de sus datos),{" "}
                    <em>Principio de Acceso y Circulación Restringida</em> (solo Titular, autorizados y
                    autoridades competentes) y <em>Principio de Confidencialidad</em> (reserva de la
                    información incluso finalizada la relación laboral o contractual).
                  </p>
                </div>
              </section>

              {/* 5. Deberes Responsable */}
              <section id="deberes-responsable" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  5. Deberes de la Empresa cuando obra como Responsable
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    Garantizar al Titular, en todo tiempo, el pleno y efectivo ejercicio del derecho de
                    hábeas data.
                  </li>
                  <li>
                    Observar los principios de veracidad, calidad, seguridad y confidencialidad,
                    conservando la información bajo condiciones de seguridad idóneas y actualizándola o
                    rectificándola cuando proceda.
                  </li>
                  <li>
                    Respecto de Encargados del Tratamiento: suministrar únicamente datos previamente
                    autorizados, veraces y actualizados; comunicar novedades y rectificaciones; exigir
                    el respeto de la seguridad y privacidad; e informar cuando un dato se encuentre en
                    discusión.
                  </li>
                  <li>
                    Respecto de la Superintendencia de Industria y Comercio (SIC): informar violaciones
                    a los códigos de seguridad cuando existan riesgos en la administración de los datos
                    y cumplir sus instrucciones y requerimientos.
                  </li>
                </ul>
              </section>

              {/* 6. Deberes Encargado */}
              <section id="deberes-encargado" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  6. Deberes de la Empresa cuando obra como Encargado
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Garantizar al Titular el pleno ejercicio del derecho de hábeas data.</li>
                  <li>
                    Conservar la información bajo condiciones de seguridad que impidan adulteración,
                    pérdida, consulta, uso o acceso no autorizado o fraudulento.
                  </li>
                  <li>
                    Realizar oportunamente la actualización, rectificación o supresión de los datos y
                    actualizar la información reportada por los Responsables dentro de los cinco (5)
                    días hábiles siguientes a su recibo.
                  </li>
                  <li>
                    Tramitar consultas y reclamos en los términos de esta Política y abstenerse de
                    circular información controvertida cuyo bloqueo haya sido ordenado por la SIC.
                  </li>
                  <li>
                    Permitir acceso únicamente a personas autorizadas e informar a la SIC sobre
                    incidentes de seguridad con riesgo para los Titulares.
                  </li>
                </ul>
              </section>

              {/* 7. Terceros y Marco Normativo */}
              <section id="destinatarios" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  7. Destinatarios y Cumplimiento Normativo
                </h2>
                <p>
                  Esta Política está dirigida a clientes y usuarios de los servicios de{" "}
                  <strong>{SIS_LEGAL.razonSocial}</strong>, colaboradores, candidatos a vacantes,
                  contratistas, proveedores, aliados comerciales, encargados de la información y
                  cualquier titular vinculado con ocasión de nuestras actividades.
                </p>
                <p>
                  Da cumplimiento al Régimen de Protección de Datos Personales en Colombia: artículos 15
                  y 20 de la Constitución Política, Ley 1581 de 2012, Decreto 1377 de 2013, Capítulo 25
                  del Decreto 1074 de 2015, Sentencia C-748 de 2011 y Circulares de la Superintendencia
                  de Industria y Comercio.
                </p>
              </section>

              {/* 8. Finalidades */}
              <section id="finalidades" className="scroll-mt-28 space-y-4 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  8. Tratamiento y Finalidades de los Datos Personales
                </h2>
                <p>
                  El Tratamiento de los Datos Personales se realiza mediante medios físicos,
                  automatizados o digitales para el cumplimiento de las actividades propias de nuestro
                  objeto social en Seguridad y Salud en el Trabajo (SG-SST):
                </p>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-bold text-gray-950 mb-1.5">
                      8.1 Gestión de proveedores, clientes corporativos y aliados
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5">
                      <li>
                        Gestión financiera, comercial, contable, de facturación, tesorería, contratistas
                        e histórico de relaciones comerciales.
                      </li>
                      <li>
                        Verificación de cumplimiento contractual, auditorías a proveedores y atención de
                        requerimientos de organismos de control.
                      </li>
                      <li>
                        Cumplimiento de obligaciones legales en prevención de lavado de activos,
                        financiación del terrorismo y operaciones sospechosas.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-950 mb-1.5">
                      8.2 Gestión de clientes y usuarios
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5">
                      <li>
                        Contactar a clientes y prospectos para brindar información, diagnósticos y
                        cotizaciones sobre nuestros servicios de SG-SST y riesgos laborales.
                      </li>
                      <li>
                        Prestación y mejora continua de servicios técnicos, atención de solicitudes
                        específicas, encuestas de satisfacción y comunicaciones informativas.
                      </li>
                      <li>
                        Análisis de navegación y uso del portal web (incluyendo cookies) para optimizar
                        la experiencia del usuario y la relevancia de los contenidos.
                      </li>
                      <li>
                        Difusión de eventos, capacitaciones y actividades institucionales en redes
                        sociales y plataformas administradas por la empresa, sujeto a las autorizaciones
                        aplicables.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-950 mb-1.5">
                      8.3 Finalidades comunes a todos los titulares
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5">
                      <li>
                        Gestión de estadísticas internas, atención al cliente (gestión de PQRSF),
                        fidelización y envío de comunicaciones operativas.
                      </li>
                      <li>
                        Administración de sistemas de información, control de usuarios, seguridad de
                        activos y control de ingreso y salida en instalaciones (incluyendo videovigilancia
                        en zonas comunes con aviso visible).
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-950 mb-1.5">
                      8.4 Colaboradores, excolaboradores y candidatos a vacantes
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5">
                      <li>
                        Reclutamiento, evaluación de hojas de vida, verificación académica/laboral y
                        gestión de procesos de selección de talento humano.
                      </li>
                      <li>
                        Afiliación y aportes a EPS, ARL, fondos de pensiones, cesantías y cajas de
                        compensación; contabilización y pago de nómina y obligaciones laborales.
                      </li>
                      <li>
                        Ejecución de programas de Seguridad y Salud en el Trabajo (SG-SST), exámenes
                        médicos ocupacionales, capacitaciones, auditorías y verificaciones legales
                        pertinentes (incluyendo Ley 1918 de 2018 cuando aplique).
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* 9. Tipos de datos y recolección */}
              <section id="tipos-datos" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  9. Tipos de Datos Recolectados y Medios de Recolección
                </h2>
                <p>
                  De acuerdo con el Registro Nacional de Bases de Datos, recolectamos datos públicos,
                  semiprivados, privados y sensibles (cuando sea estrictamente necesario y con
                  autorización explícita): datos generales y específicos de identificación, ubicación
                  comercial y privada, datos académicos y laborales, afiliación al sistema de seguridad
                  social, datos financieros/tributarios, datos de salud en el marco del SG-SST y datos
                  de acceso a sistemas de información.
                </p>
                <p>
                  La recolección se efectúa mediante formularios web, formularios físicos, correos
                  electrónicos, página web, atención telefónica, canales de mensajería, PQRSF, procesos
                  de selección de talento y registros de seguridad física, incorporando siempre la
                  autorización correspondiente.
                </p>
              </section>

              {/* 10. Derechos */}
              <section id="derechos" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">10. Derechos de los Titulares</h2>
                <ol className="list-decimal pl-5 space-y-2">
                  <li>
                    Conocer, actualizar y rectificar sus Datos Personales frente al Responsable o
                    Encargado, previa acreditación de identidad.
                  </li>
                  <li>
                    Solicitar prueba de la autorización otorgada, salvo en los casos exceptuados por el
                    artículo 10 de la Ley 1581 de 2012.
                  </li>
                  <li>
                    Ser informado, previa solicitud, respecto del uso que se ha dado a sus Datos
                    Personales.
                  </li>
                  <li>
                    Presentar ante la Superintendencia de Industria y Comercio quejas por infracciones a
                    la ley de protección de datos.
                  </li>
                  <li>
                    Revocar la autorización y/o solicitar la supresión del dato cuando no se respeten
                    los principios, derechos y garantías legales, salvo que exista un deber legal o
                    contractual de permanecer en la base de datos.
                  </li>
                  <li>
                    Acceder en forma gratuita a sus Datos Personales que hayan sido objeto de
                    Tratamiento.
                  </li>
                </ol>
                <p className="text-xs sm:text-sm text-gray-600">
                  Conforme al artículo 20 del Decreto 1377 de 2013, estos derechos pueden ser ejercidos
                  por el Titular, sus causahabientes, su representante o apoderado, por estipulación a
                  favor de otro, o por los representantes legales tratándose de niños, niñas o
                  adolescentes.
                </p>
              </section>

              {/* 11. Autorización */}
              <section id="autorizacion" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  11. Autorización, Datos Sensibles y Niños, Niñas y Adolescentes (NNA)
                </h2>
                <p>
                  Salvo datos públicos o excepciones legales, toda recolección requiere autorización
                  previa, expresa e informada del Titular, indicando la finalidad del tratamiento, el
                  carácter facultativo de las respuestas sobre datos sensibles o de NNA, los derechos
                  del artículo 8 de la Ley 1581 de 2012 y los canales de contacto de la empresa.
                </p>
                <p>
                  Tratándose de <strong>datos sensibles</strong>, la autorización será explícita e
                  informará claramente qué datos tienen esa calidad y que el Titular no está obligado a
                  autorizarlos. Respecto de <strong>NNA</strong>, su tratamiento respetará su interés
                  superior y derechos fundamentales, requiriendo autorización previa de su representante
                  legal.
                </p>
              </section>

              {/* 12. Transferencias y transmisiones */}
              <section id="transferencias" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  12. Transferencias y Transmisiones Nacionales o Internacionales
                </h2>
                <p>
                  La empresa podrá realizar <strong>transferencias</strong> de datos a otros
                  Responsables cuando cuente con autorización del Titular, por mandato legal o orden
                  administrativa o judicial. Asimismo, podrá realizar <strong>transmisiones</strong> a
                  Encargados dentro o fuera de Colombia cuando cuente con autorización del Titular o
                  medie un contrato de transmisión de datos personales en los términos de ley.
                </p>
              </section>

              {/* 13. Procedimiento Habeas Data */}
              <section id="procedimiento" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  13. Procedimiento para Ejercer Derechos (Habeas Data) y Oficial de Protección de Datos
                </h2>
                <p>
                  Para consultas, reclamos, actualizaciones o solicitudes de supresión de datos, el
                  Titular o la persona legitimada puede escribir al Oficial de Protección de Datos al
                  correo{" "}
                  <a
                    href={`mailto:${SIS_LEGAL.correoPqrsf}`}
                    className="font-semibold text-[#080a9c] underline underline-offset-2"
                  >
                    {SIS_LEGAL.correoPqrsf}
                  </a>{" "}
                  o radicar su solicitud en línea a través de nuestro{" "}
                  <Link
                    href="/pqr"
                    className="font-semibold text-[#080a9c] underline underline-offset-2"
                  >
                    Formulario PQRSF
                  </Link>
                  .
                </p>
                <p>Toda solicitud o reclamo debe contener como mínimo:</p>
                <ol className="list-decimal pl-5 space-y-1.5">
                  <li>Nombre e identificación del Titular del dato o persona legitimada.</li>
                  <li>Descripción precisa y completa de los hechos que dan lugar a la consulta o reclamo.</li>
                  <li>Dirección física o correo electrónico para remitir la respuesta y seguimiento.</li>
                  <li>Documentos o soportes pertinentes que desee hacer valer.</li>
                </ol>
                <p>
                  Las <strong>consultas</strong> se responderán en un término máximo de diez (10) días
                  hábiles desde su recepción (prorrogables hasta por cinco (5) días hábiles adicionales
                  informando los motivos de la demora). Los <strong>reclamos</strong> incompletos
                  permitirán requerir al interesado para subsanar dentro de los términos legales de la
                  Ley 1581 de 2012, y se resolverán dentro de los quince (15) días hábiles siguientes a
                  su recepción completa.
                </p>
              </section>

              {/* 14. Seguridad e Incidentes */}
              <section id="seguridad" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  14. Seguridad de la Información y Respuesta a Incidentes
                </h2>
                <p>
                  <strong>{SIS_LEGAL.razonSocial}</strong> adopta medidas técnicas, administrativas y
                  humanas para proteger la confidencialidad, integridad y disponibilidad de los Datos
                  Personales. Ante un eventual incidente de seguridad, la empresa ejecutará su protocolo
                  de respuesta:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Contención inmediata del incidente y evaluación preliminar de la falla.</li>
                  <li>
                    Evaluación del nivel de severidad y riesgo (Bajo, Medio, Alto o Grave) e
                    identificación de posibles impactos para los Titulares.
                  </li>
                  <li>
                    Notificación a la Superintendencia de Industria y Comercio (SIC) sin dilación
                    indebida y a más tardar dentro de los <strong>quince (15) días hábiles</strong>{" "}
                    siguientes a su detección, conforme al RNBD.
                  </li>
                  <li>
                    Comunicación oportuna a los Titulares afectados y definición de un plan de
                    prevención para evitar la recurrencia.
                  </li>
                </ul>
              </section>

              {/* 15. Vigencia */}
              <section id="vigencia" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  15. Disposiciones Finales y Entrada en Vigencia
                </h2>
                <p>
                  <strong>{SIS_LEGAL.razonSocial}</strong> verificará permanentemente sus procesos y
                  protocolos para garantizar el derecho de hábeas data y se reserva la facultad de
                  modificar esta Política en cualquier momento, informando oportunamente los cambios a
                  través de <strong>{SIS_LEGAL.portalWeb}</strong>.
                </p>
                <div className="rounded-2xl border border-gray-200 bg-[#F5F5F7]/70 p-4 text-xs sm:text-sm text-gray-700">
                  <p>
                    <strong>Fecha de actualización y vigencia:</strong> {SIS_LEGAL.fechaActualizacion}
                  </p>
                  <p className="mt-1">
                    <strong>Aprobado por:</strong> {SIS_LEGAL.representanteLegal}
                  </p>
                </div>
              </section>
            </article>

            {/* Enlaces rápidos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/pqr"
                className="flex items-center gap-3 rounded-3xl border border-gray-200/80 bg-white p-5 shadow-sm hover:border-[#080a9c]/40 transition-colors"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-[#080a9c] shrink-0">
                  <Lock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-950">Ejercer Habeas Data / PQRSF</p>
                  <p className="text-xs text-gray-500">Radicar consulta, reclamo o actualización</p>
                </div>
              </Link>

              <Link
                href="/terminos-condiciones"
                className="flex items-center gap-3 rounded-3xl border border-gray-200/80 bg-white p-5 shadow-sm hover:border-[#080a9c]/40 transition-colors"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-[#080a9c] shrink-0">
                  <FileCheck2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-950">Términos y Condiciones Web</p>
                  <p className="text-xs text-gray-500">Condiciones generales de uso del portal</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
