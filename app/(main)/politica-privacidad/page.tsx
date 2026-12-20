import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Lock, FileCheck2 } from "lucide-react";
import { SIS_LEGAL } from "@/lib/legal-config";

export const metadata: Metadata = {
  title: "Política de Tratamiento de Datos Personales | SIS Sistema Integral",
  description:
    "Política de Tratamiento de Datos Personales (Versión 2.0) de SIS Sistema Integral en Riesgos Laborales S.A.S. conforme a la Ley 1581 de 2012 y Decreto 1074 de 2015.",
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
  { id: "tipos-datos", title: "9. Tipos de Datos y Reserva SST" },
  { id: "derechos", title: "10. Derechos de los Titulares" },
  { id: "autorizacion", title: "11. Autorización, Sensibles y NNA" },
  { id: "transferencias", title: "12. Transferencias y Transmisiones" },
  { id: "procedimiento", title: "13. Ejercicio de Derechos (Hábeas Data)" },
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
    "Conjunto organizado de Datos Personales que sean objeto de Tratamiento, electrónico o físico, cualquiera que fuere la modalidad de su formación, almacenamiento, organización y acceso.",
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
    "Dato calificado como tal según los mandatos de la ley o la Constitución Política y todos aquellos que no sean semiprivados, privados o sensibles (por ejemplo, datos contenidos en documentos públicos, registros públicos, estado civil, profesión u oficio y registro mercantil).",
  ],
  [
    "Dato Personal Semiprivado",
    "Dato que no tiene naturaleza íntima, reservada ni pública y cuyo conocimiento o divulgación puede interesar no solo a su Titular sino a cierto sector o grupo de personas, como el cumplimiento de obligaciones financieras o las relaciones con entidades de la seguridad social.",
  ],
  [
    "Dato Personal Sensible",
    "Dato que afecta la intimidad de la persona o cuyo uso indebido puede generar discriminación: origen racial o étnico, orientación política, convicciones religiosas o filosóficas, pertenencia a sindicatos, organizaciones sociales o de derechos humanos, datos relativos a la salud, vida sexual y datos biométricos.",
  ],
  [
    "Encargado",
    "Persona natural o jurídica que realiza el Tratamiento de datos por cuenta del Responsable del Tratamiento.",
  ],
  [
    "Reclamo",
    "Solicitud del Titular del dato o de las personas autorizadas por este o por la ley para corregir, actualizar o suprimir sus Datos Personales o cuando adviertan un presunto incumplimiento del régimen de protección de datos (artículo 15 de la Ley 1581 de 2012).",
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
    "Cualquier operación o conjunto de operaciones sobre Datos Personales, tales como la recolección, el almacenamiento, el uso, la circulación, transferencia, transmisión, actualización o supresión.",
  ],
  [
    "Transmisión",
    "Comunicación de datos personales dentro o fuera del territorio de la República de Colombia cuando tenga por objeto la realización de un Tratamiento por el Encargado por cuenta del Responsable.",
  ],
  [
    "Transferencia",
    "Envío de Datos Personales por parte del Responsable y/o Encargado a un receptor que a su vez es Responsable del Tratamiento, dentro o fuera del país.",
  ],
  [
    "Requisito de procedibilidad",
    "Paso previo que debe surtir el Titular antes de interponer queja ante la SIC: agotar el trámite de consulta o reclamo ante el Responsable o Encargado.",
  ],
  [
    "Incidente de seguridad",
    "Acceso, intento de acceso, uso, divulgación, modificación o destrucción no autorizada de información, o violación a la Política de Seguridad de la Información de la empresa.",
  ],
  [
    "Aviso de privacidad",
    "Comunicación que informa al Titular sobre la existencia de la Política, la forma de consultarla y las finalidades del Tratamiento, cuando no sea posible poner la Política a su disposición.",
  ],
  [
    "Usuario autorizado",
    "Persona facultada para acceder o tratar datos personales en el marco de sus funciones, bajo instrucciones y compromisos de confidencialidad.",
  ],
  [
    "Anonimización",
    "Proceso que impide identificar o volver a identificar razonablemente a una persona a partir de la información tratada.",
  ],
] as const;

export default function PoliticaPrivacidadPage() {
  return (
    <div className="min-h-screen bg-[#F5F5F7] text-gray-900 font-sans">
      {/* Header oscuro compacto */}
      <section className="relative overflow-hidden bg-[#0A0A0B] pt-36 pb-16 px-4 sm:px-6 lg:px-8 text-white">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-64 w-[520px] rounded-full bg-[#2ab7f6]/15 blur-[110px]" />
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-[#2ab7f6] mb-5">
            <Shield className="h-3.5 w-3.5" />
            Ley 1581 de 2012 y Decreto 1074 de 2015 · {SIS_LEGAL.version}
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tighter text-white max-w-3xl">
            Política de Tratamiento de Datos Personales
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-gray-400 leading-relaxed">
            Lineamientos, finalidades, medidas de seguridad y mecanismos de Hábeas Data de{" "}
            <span className="text-white font-medium">{SIS_LEGAL.razonSocial}</span>.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-gray-400">
            <span className="rounded-full bg-white/5 border border-white/10 px-3 py-1">
              Aprobada: {SIS_LEGAL.fechaActualizacion}
            </span>
            <Link
              href="/pqr"
              className="rounded-full bg-[#2ab7f6]/15 border border-[#2ab7f6]/30 px-3.5 py-1 font-semibold text-[#2ab7f6] hover:bg-[#2ab7f6]/25 transition-colors"
            >
              Radicar solicitud Hábeas Data / PQRSF →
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
                    className="block rounded-xl px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-[#F5F5F7] hover:text-blue-600 transition-colors"
                  >
                    {sec.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Contenido completo Versión 2.0 */}
          <div className="lg:col-span-9 space-y-8">
            <article className="rounded-3xl border border-gray-200/80 bg-white p-6 sm:p-10 shadow-sm space-y-8 text-sm sm:text-[15px] leading-relaxed text-gray-700">
              {/* 1. Identificación */}
              <section id="identificacion" className="scroll-mt-28 space-y-4">
                <h2 className="text-xl font-bold text-gray-950">
                  1. IDENTIFICACIÓN DEL RESPONSABLE DEL TRATAMIENTO DE DATOS PERSONALES
                </h2>
                <p>
                  <strong>{SIS_LEGAL.razonSocial}</strong> (en adelante &ldquo;La empresa&rdquo;)
                  está comprometida con el cumplimiento de la regulación en materia de protección de
                  Datos Personales y con el respeto de los derechos de los Titulares de la
                  información. Por esta razón, adopta la presente Política de Tratamiento de Datos
                  Personales (en adelante, &ldquo;La Política&rdquo;) de obligatoria aplicación en
                  todas las actividades que involucren Tratamiento de Datos Personales y de
                  obligatorio cumplimiento por parte de La empresa, sus administradores,
                  colaboradores y los terceros con quienes se relacione contractual o
                  comercialmente.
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
                        Correos electrónicos
                      </dt>
                      <dd className="font-semibold text-blue-600 mt-0.5 flex flex-col gap-0.5">
                        <a href={`mailto:${SIS_LEGAL.correoPqrsf}`} className="hover:underline">
                          {SIS_LEGAL.correoPqrsf}
                        </a>
                        <a href={`mailto:${SIS_LEGAL.correoGerencia}`} className="hover:underline">
                          {SIS_LEGAL.correoGerencia}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Líneas de atención
                      </dt>
                      <dd className="font-semibold text-gray-900 mt-0.5">{SIS_LEGAL.telefono}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Horario de atención
                      </dt>
                      <dd className="font-medium text-gray-800 mt-0.5">
                        {SIS_LEGAL.horarioAtencion}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Domicilio principal y dirección de notificación judicial
                      </dt>
                      <dd className="font-semibold text-gray-900 mt-0.5">{SIS_LEGAL.direccion}</dd>
                    </div>
                  </dl>
                </div>
              </section>

              {/* 2. Objetivo y alcance */}
              <section id="objetivo" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  2. OBJETIVO Y ALCANCE DE LA POLÍTICA
                </h2>
                <p>
                  La presente Política de Tratamiento de Datos Personales tiene como propósito
                  establecer los criterios bajo los cuales se realiza el tratamiento de la
                  información personal que reposa en las bases de datos y en archivos físicos y
                  electrónicos de <strong>{SIS_LEGAL.razonSocial}</strong>. Asimismo, establece los
                  lineamientos para el tratamiento de los datos personales, los mecanismos para el
                  ejercicio del derecho de hábeas data, las finalidades, las medidas de seguridad y
                  demás aspectos relacionados con la protección de la información personal.
                </p>
                <p>
                  Esta Política incluye el tratamiento de datos personales para la gestión comercial,
                  administrativa y contractual, la prestación de servicios de SG-SST, el
                  funcionamiento del portal web y la seguridad de las instalaciones.
                </p>
              </section>

              {/* 3. Definiciones */}
              <section id="definiciones" className="scroll-mt-28 space-y-4 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">3. DEFINICIONES</h2>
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
                  4. PRINCIPIOS PARA EL TRATAMIENTO DE DATOS PERSONALES
                </h2>
                <div className="space-y-3">
                  <div>
                    <p className="font-bold text-gray-950">Relacionados con la Recolección:</p>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li>
                        <em>Principio de Legalidad:</em> El Tratamiento se sujetará a la
                        Constitución, la Ley 1581 de 2012 y las demás disposiciones aplicables.
                      </li>
                      <li>
                        <em>Principio de Libertad:</em> La recolección requiere autorización previa,
                        expresa e informada del Titular, salvo las excepciones legales.
                      </li>
                      <li>
                        <em>Principio de Limitación de la Recolección:</em> Solo se recolectarán
                        datos adecuados, pertinentes y estrictamente necesarios para la finalidad
                        prevista.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <p className="font-bold text-gray-950">Relacionados con el Uso:</p>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li>
                        <em>Principio de Finalidad:</em> El Tratamiento debe obedecer a una finalidad
                        legítima informada previa y claramente al Titular.
                      </li>
                      <li>
                        <em>Principio de Temporalidad:</em> Los datos se conservarán únicamente por
                        el tiempo razonable y necesario para cumplir la finalidad y las exigencias
                        legales, contables, fiscales, jurídicas o contractuales.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <p className="font-bold text-gray-950">
                      Relacionados con la Calidad de la Información:
                    </p>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li>
                        <em>Principio de Veracidad o Calidad:</em> La información debe ser veraz,
                        completa, exacta, actualizada, comprobable y comprensible.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <p className="font-bold text-gray-950">
                      Relacionados con la Protección, Acceso y Circulación:
                    </p>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li>
                        <em>Principio de Seguridad:</em> Adopción de medidas técnicas, humanas y
                        administrativas para evitar adulteración, pérdida, consulta, uso o acceso no
                        autorizado o fraudulento.
                      </li>
                      <li>
                        <em>Principio de Transparencia:</em> Garantía del derecho del Titular a
                        obtener en cualquier momento información acerca de la existencia de datos que
                        le conciernan.
                      </li>
                      <li>
                        <em>Principio de Acceso y Circulación Restringida:</em> Acceso permitido
                        únicamente al Titular, personas autorizadas y autoridades facultadas por ley
                        u orden judicial.
                      </li>
                      <li>
                        <em>Principio de Confidencialidad:</em> Obligación de garantizar la reserva
                        de la información incluso después de finalizada la relación con la empresa.
                      </li>
                    </ul>
                  </div>

                  <p>
                    <strong>Responsabilidad demostrada y privacidad desde el diseño:</strong> la
                    empresa establecerá medidas proporcionales a los riesgos y conservará evidencias
                    de su aplicación. Antes de iniciar nuevos proyectos o adoptar tecnologías que
                    impliquen datos personales, el representante legal evaluará el tratamiento, sus
                    finalidades y controles.
                  </p>
                </div>
              </section>

              {/* 5. Deberes Responsable */}
              <section id="deberes-responsable" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  5. DEBERES DE LA EMPRESA CUANDO OBRA COMO RESPONSABLE
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    Garantizar al Titular, en todo tiempo, el pleno y efectivo ejercicio del derecho
                    de hábeas data.
                  </li>
                  <li>
                    Observar los principios de veracidad, calidad, seguridad y confidencialidad,
                    conservando la información bajo condiciones de seguridad idóneas y actualizándola
                    o rectificándola cuando proceda.
                  </li>
                  <li>
                    Respecto del Tratamiento a través de un Encargado: suministrar únicamente datos
                    cuyo tratamiento esté autorizado o legalmente permitido, veraces y actualizados;
                    comunicar novedades y rectificaciones; exigir el respeto a las condiciones de
                    seguridad y privacidad; e informar cuando la información esté en discusión por
                    reclamación del Titular.
                  </li>
                  <li>
                    Respecto de la Superintendencia de Industria y Comercio (SIC): informar cuando se
                    presenten violaciones a los códigos de seguridad y existan riesgos en la
                    administración de la información, y cumplir las instrucciones y requerimientos
                    que imparta la entidad.
                  </li>
                  <li>
                    Solicitar y conservar prueba de la autorización cuando sea exigible, informar las
                    finalidades y los derechos de los Titulares, y facilitar el acceso a dicha
                    prueba.
                  </li>
                  <li>
                    Atender consultas y reclamos en los términos de ley; adoptar y mantener un manual
                    interno de políticas y procedimientos; comunicar los datos objeto de reclamación
                    al Encargado.
                  </li>
                </ul>
                <p>
                  SIS actúa como Responsable cuando determina las finalidades y condiciones del
                  tratamiento de datos de su propia gestión comercial, administrativa y laboral, del
                  portal web y de la videovigilancia de sus instalaciones.
                </p>
              </section>

              {/* 6. Deberes Encargado */}
              <section id="deberes-encargado" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  6. DEBERES DE LA EMPRESA CUANDO OBRA COMO ENCARGADO
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    Garantizar al Titular, en todo tiempo, el pleno y efectivo ejercicio del derecho
                    de hábeas data.
                  </li>
                  <li>
                    Conservar la información bajo las condiciones de seguridad necesarias para
                    impedir su adulteración, pérdida, consulta, uso o acceso no autorizado o
                    fraudulento.
                  </li>
                  <li>
                    Realizar oportunamente la actualización, rectificación o supresión de los datos,
                    y actualizar la información reportada por los Responsables dentro de los cinco
                    (5) días hábiles siguientes a su recibo.
                  </li>
                  <li>
                    Tramitar las consultas y reclamos formulados por los Titulares y abstenerse de
                    circular información controvertida cuyo bloqueo haya sido ordenado por la SIC.
                  </li>
                  <li>
                    Permitir el acceso únicamente a las personas autorizadas e informar a la SIC
                    sobre incidentes de seguridad con riesgo para los Titulares.
                  </li>
                  <li>
                    Adoptar un manual interno de políticas y procedimientos, registrar las leyendas
                    de reclamo en trámite e información en discusión judicial cuando proceda, y
                    cumplir las instrucciones y requerimientos de la SIC.
                  </li>
                  <li>
                    Ejecutar el Tratamiento por cuenta del Responsable dentro de las instrucciones,
                    finalidades y condiciones autorizadas, sin utilizar los datos de las empresas
                    clientes para finalidades propias no autorizadas. Informar oportunamente al
                    Responsable sobre solicitudes e incidentes.
                  </li>
                </ul>
                <p>
                  SIS actúa como Encargado cuando trata datos de los trabajadores de una empresa
                  cliente por cuenta e instrucciones de esta. La determinación de su rol se hará
                  según las circunstancias reales de cada tratamiento.
                </p>
              </section>

              {/* 7. Destinatarios y Marco Normativo */}
              <section id="destinatarios" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  7. DESTINATARIOS Y CUMPLIMIENTO NORMATIVO
                </h2>
                <p>
                  Esta Política está dirigida a clientes y usuarios de los servicios de{" "}
                  <strong>{SIS_LEGAL.razonSocial}</strong>, colaboradores, excolaboradores,
                  candidatos a vacantes, contratistas, proveedores, aliados comerciales, trabajadores
                  de las empresas asesoradas, visitantes de las instalaciones, usuarios del portal
                  web, encargados de la información y cualquier otro titular vinculado con ocasión de
                  nuestras actividades.
                </p>
                <p>
                  La presente Política se fundamenta en los artículos 15 y 20 de la Constitución
                  Política, la Ley 1581 de 2012, el Decreto 1377 de 2013 compilado en el Capítulo 25
                  del Decreto 1074 de 2015, el Decreto 1072 de 2015 en materia de SG-SST, la
                  Resolución 1843 de 2025 en lo pertinente a información ocupacional, la Sentencia
                  C-748 de 2011 y las instrucciones vigentes de la Superintendencia de Industria y
                  Comercio (SIC).
                </p>
                <p>
                  De acuerdo con las condiciones actuales de la sociedad, SIS no está obligada a
                  inscribir sus bases de datos en el Registro Nacional de Bases de Datos (RNBD). Esta
                  condición no la exime de cumplir las demás obligaciones de protección de datos
                  personales. La empresa verificará periódicamente los requisitos de inscripción y
                  sus cambios.
                </p>
              </section>

              {/* 8. Finalidades */}
              <section id="finalidades" className="scroll-mt-28 space-y-4 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  8. TRATAMIENTO Y FINALIDADES DE LOS DATOS PERSONALES
                </h2>
                <p>
                  La empresa realizará el Tratamiento de los Datos Personales a través de medios
                  físicos, automatizados o digitales para el cumplimiento de las actividades propias
                  de su objeto social en Seguridad y Salud en el Trabajo (SST):
                </p>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-bold text-gray-950 mb-1.5">
                      8.1 Gestión de proveedores, clientes corporativos y aliados
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5">
                      <li>
                        Gestión financiera, comercial, contable, de facturación, tesorería,
                        contratistas e histórico de relaciones comerciales.
                      </li>
                      <li>
                        Comunicaciones físicas y digitales para verificación de cumplimiento
                        contractual, auditorías a proveedores y atención de requerimientos de
                        organismos de control.
                      </li>
                      <li>
                        Cumplimiento de las obligaciones legales y contractuales que resulten
                        aplicables a SIS, incluidas las relativas a la prevención de riesgos de
                        operaciones ilícitas cuando corresponda.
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
                        cotizaciones sobre nuestros servicios en seguridad y salud en el trabajo.
                      </li>
                      <li>
                        Prestación y mejora continua de servicios técnicos, atención de solicitudes
                        específicas, encuestas de satisfacción y comunicaciones informativas.
                      </li>
                      <li>
                        Gestión del portal web y atención de las solicitudes recibidas por este
                        medio. Si se utilizan cookies u otras tecnologías que traten datos
                        personales, se informarán sus finalidades y se obtendrá la autorización
                        cuando sea exigible.
                      </li>
                      <li>
                        Difusión de eventos, capacitaciones y actividades institucionales, con
                        autorización específica cuando se utilicen imágenes o grabaciones
                        identificables para fines de divulgación o publicidad.
                      </li>
                      <li>
                        Envío de comunicaciones comerciales de acuerdo con las autorizaciones
                        aplicables y respeto de las solicitudes de exclusión o revocación para estas
                        finalidades.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-950 mb-1.5">
                      8.3 Finalidades comunes a todos los titulares
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5">
                      <li>
                        Gestión de estadísticas internas, atención al usuario/cliente (Gestión
                        PQRSF), fidelización y envío de comunicaciones operativas.
                      </li>
                      <li>
                        Procedimientos administrativos, gestión de usuarios y seguridad física de las
                        instalaciones, conforme a las condiciones del apartado específico de
                        videovigilancia.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-950 mb-1.5">
                      8.4 Colaboradores, excolaboradores y candidatos a vacantes
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5">
                      <li>
                        Reclutamiento, evaluación de hojas de vida, verificación académica y laboral,
                        y gestión de procesos de selección de talento humano.
                      </li>
                      <li>
                        Afiliación y aportes a EPS, ARL, fondos de pensiones y cesantías y cajas de
                        compensación; contabilización y pago de nómina y cumplimiento de obligaciones
                        laborales.
                      </li>
                      <li>
                        Ejecución del SG-SST de SIS, coordinación de evaluaciones médicas
                        ocupacionales, gestión de conceptos y recomendaciones autorizados,
                        capacitación, auditoría y verificaciones legales pertinentes, sin recaudar ni
                        custodiar historias clínicas ocupacionales.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-950 mb-1.5">
                      8.5 Trabajadores y demás participantes de empresas asesoradas
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5">
                      <li>
                        Diseñar, implementar, administrar, asesorar y hacer seguimiento al Sistema de
                        Gestión de Seguridad y Salud en el Trabajo (SG-SST), según el alcance
                        contractual.
                      </li>
                      <li>
                        Elaborar perfiles sociodemográficos, informes, estadísticas e indicadores, y
                        apoyar la identificación de peligros, evaluación y control de riesgos
                        laborales.
                      </li>
                      <li>
                        Investigar accidentes de trabajo e incidentes, realizar inspecciones y
                        auditorías y apoyar el seguimiento de acciones preventivas y correctivas.
                      </li>
                      <li>
                        Gestionar registros de capacitación, inducción, reinducción, entrenamiento y
                        evaluación; apoyar la gestión de los comités y actividades del SG-SST.
                      </li>
                      <li>
                        Apoyar el seguimiento de ausentismo, recomendaciones, restricciones
                        médico-laborales y actividades de vigilancia epidemiológica, limitándose a la
                        información necesaria y legalmente habilitada.
                      </li>
                      <li>
                        Atender requerimientos de clientes y autoridades competentes y elaborar
                        evidencias e informes técnicos en el marco de los servicios contratados.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-950 mb-1.5">8.6 Videovigilancia</h3>
                    <p>
                      SIS utiliza cámaras de videovigilancia en sus instalaciones con fines de
                      seguridad y protección de las personas, los bienes y las instalaciones.
                      Informará sobre la existencia del sistema mediante avisos visibles que permitan
                      conocer la finalidad, el Responsable y el acceso a esta Política.
                    </p>
                    <p className="mt-2">
                      Las imágenes serán consultadas únicamente por personal autorizado o entregadas
                      a quienes cuenten con legitimación legal. Se conservarán durante el tiempo
                      estrictamente necesario para la finalidad de seguridad o para atender un
                      requerimiento legal, incidente o investigación. No serán divulgadas con
                      finalidades diferentes sin una habilitación válida; se evitará la captación en
                      espacios de especial privacidad.
                    </p>
                  </div>
                </div>
              </section>

              {/* 9. Tipos de datos y reserva SST */}
              <section id="tipos-datos" className="scroll-mt-28 space-y-4 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  9. TIPOS DE DATOS RECOLECTADOS Y MEDIOS DE RECOLECCIÓN
                </h2>
                <p>
                  La empresa trata las categorías de datos personales que sean necesarias para las
                  finalidades de esta Política: datos de identificación y contacto, datos
                  comerciales, contractuales, contables y tributarios pertinentes, datos laborales y
                  académicos, registros de capacitación y de gestión del SG-SST, y aquellos derivados
                  de la videovigilancia de sus instalaciones. Podrá tratar información sensible
                  relacionada con la salud laboral únicamente en la medida en que sea necesaria y
                  esté legalmente habilitada, sin recolectar ni custodiar historias clínicas
                  ocupacionales.
                </p>
                <p>
                  La información se recolecta directamente, mediante documentos físicos, correos
                  electrónicos, formularios, el portal web y su canal PQRSF, así como mediante la
                  videovigilancia; también podrá recibirse de las empresas clientes en el desarrollo
                  de los servicios contratados. Cuando la información provenga de terceros, se
                  verificará que la entrega y el tratamiento cuenten con autorización o fundamento
                  jurídico aplicable y se ajusten a las finalidades acordadas.
                </p>
                <div className="space-y-3">
                  <h3 className="font-bold text-gray-950">
                    9.1 Reserva de la información de seguridad y salud en el trabajo
                  </h3>
                  <p>
                    SIS no solicita, recolecta, almacena ni custodia historias clínicas
                    ocupacionales. Podrá tratar, cuando proceda, conceptos de aptitud,
                    recomendaciones y restricciones laborales, incapacidades, información necesaria
                    de accidentes de trabajo y datos de seguimiento del SG-SST, con acceso
                    restringido y sin exceder la finalidad ni la habilitación legal. La custodia y
                    reserva clínica corresponde a los prestadores y profesionales facultados,
                    conforme a la Resolución 1843 de 2025, artículos 30 y 31.
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-bold text-gray-950">
                    9.2 Vigencia, conservación y supresión
                  </h3>
                  <p>
                    Las bases de datos tendrán vigencia durante el tiempo razonable y necesario para
                    cumplir sus finalidades, sin perjuicio de los plazos legales y contractuales de
                    conservación. La empresa documentará los criterios aplicables a cada categoría,
                    restringirá el acceso a los registros que deban mantenerse por obligación legal y
                    realizará su supresión segura o anonimización cuando proceda. En el SG-SST se
                    respetarán los plazos de conservación que correspondan, incluidos los del
                    artículo 2.2.4.6.13 del Decreto 1072 de 2015 para los registros allí previstos;
                    no se aplicará automáticamente el plazo de veinte años a todas las bases de
                    datos.
                  </p>
                </div>
              </section>

              {/* 10. Derechos */}
              <section id="derechos" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  10. DERECHOS DE LOS TITULARES DE LOS DATOS
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    Conocer, actualizar y rectificar sus Datos Personales frente al Responsable o
                    Encargado del Tratamiento, previa acreditación de identidad.
                  </li>
                  <li>
                    Solicitar prueba de la autorización otorgada a la empresa, salvo en los casos
                    exceptuados en el artículo 10 de la Ley 1581 de 2012.
                  </li>
                  <li>
                    Ser informado por la empresa, previa solicitud, respecto del uso que le ha dado a
                    sus Datos Personales.
                  </li>
                  <li>
                    Presentar ante la Superintendencia de Industria y Comercio quejas por
                    infracciones a la normativa de protección de datos, una vez agotado el trámite
                    ante el Responsable o Encargado.
                  </li>
                  <li>
                    Revocar la autorización y/o solicitar la supresión de datos en los casos
                    procedentes. No procederá cuando exista una obligación legal o contractual de
                    permanecer en la base de datos.
                  </li>
                  <li>
                    Acceder en forma gratuita a sus Datos Personales que hayan sido objeto de
                    Tratamiento.
                  </li>
                </ul>
                <p>
                  De conformidad con el artículo 20 del Decreto 1377 de 2013, estos derechos podrán
                  ejercerse por el Titular, sus causahabientes, su representante o apoderado, por
                  estipulación a favor de otro, o por los representantes legales tratándose de niños,
                  niñas o adolescentes.
                </p>
              </section>

              {/* 11. Autorización */}
              <section id="autorizacion" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  11. AUTORIZACIÓN, DATOS SENSIBLES Y NIÑOS, NIÑAS Y ADOLESCENTES (NNA)
                </h2>
                <p>
                  Salvo las excepciones legales, la empresa solicitará autorización previa, expresa e
                  informada. Informará al Titular las finalidades, los derechos que le asisten, los
                  datos de contacto del Responsable y el carácter facultativo de las respuestas sobre
                  datos sensibles o de niños, niñas y adolescentes.
                </p>
                <p>
                  <strong>Datos sensibles.</strong> Su tratamiento solo procederá en los casos
                  permitidos por el artículo 6 de la Ley 1581 de 2012. Cuando se requiera
                  autorización, será explícita; se informarán los datos sensibles y su finalidad, y
                  que el Titular no está obligado a autorizarlos. Ninguna actividad podrá
                  condicionarse al suministro de datos personales sensibles.
                </p>
                <p>
                  La autorización se obtendrá por escrito, por medios electrónicos, verbalmente o
                  mediante conductas inequívocas, según corresponda y de manera que pueda ser
                  consultada y demostrada posteriormente. El silencio no equivale a autorización. La
                  empresa conservará evidencia del consentimiento y de la información suministrada al
                  Titular.
                </p>
                <p>
                  El tratamiento de datos de niños, niñas y adolescentes se sujetará a las
                  condiciones excepcionales previstas en la normativa y la jurisprudencia: respeto de
                  su interés superior y de sus derechos fundamentales, autorización del representante
                  legal cuando corresponda y garantía del derecho del menor a ser escuchado,
                  considerando su madurez y capacidad. No se recolectarán estos datos sin una
                  finalidad necesaria y legítima.
                </p>
                <p>
                  Cuando no sea posible poner a disposición del Titular esta Política al momento de
                  la recolección, SIS suministrará el aviso de privacidad conforme al Decreto 1074 de
                  2015. La consulta de la página web no constituye por sí sola autorización para
                  cualquier tratamiento.
                </p>
              </section>

              {/* 12. Transferencias y transmisiones */}
              <section id="transferencias" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  12. TRANSFERENCIAS Y TRANSMISIONES NACIONALES O INTERNACIONALES
                </h2>
                <p>
                  La empresa podrá realizar transferencias nacionales o internacionales a otros
                  Responsables únicamente cuando exista una habilitación jurídica válida. En
                  transferencias internacionales observará las condiciones del artículo 26 de la Ley
                  1581 de 2012, incluidos los niveles adecuados de protección, sus excepciones y las
                  demás exigencias aplicables.
                </p>
                <p>
                  Las transmisiones a Encargados se limitarán a las finalidades e instrucciones del
                  Responsable. Cuando se requiera contrato de transmisión, se establecerán el alcance
                  del tratamiento, las obligaciones de las partes, seguridad, confidencialidad,
                  atención de derechos e incidentes y devolución o supresión de la información según
                  corresponda. En las transmisiones internacionales se observarán los artículos
                  2.2.2.25.5.1 y 2.2.2.25.5.2 del Decreto 1074 de 2015.
                </p>
              </section>

              {/* 13. Procedimiento Hábeas Data */}
              <section id="procedimiento" className="scroll-mt-28 space-y-4 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  13. EJERCICIO DE DERECHOS (HÁBEAS DATA) Y RESPONSABLE DE PROTECCIÓN DE DATOS
                </h2>
                <p>
                  El representante legal de SIS S.A.S. es la persona designada para velar por la
                  protección de datos personales, gestionar las solicitudes y coordinar la aplicación
                  de esta Política. Los Titulares podrán ejercer sus derechos mediante el correo{" "}
                  <a
                    href={`mailto:${SIS_LEGAL.correoGerencia}`}
                    className="font-semibold text-blue-600 underline underline-offset-2"
                  >
                    {SIS_LEGAL.correoGerencia}
                  </a>{" "}
                  y el{" "}
                  <Link
                    href="/pqr"
                    className="font-semibold text-blue-600 underline underline-offset-2"
                  >
                    canal PQRSF
                  </Link>{" "}
                  habilitado en el portal <strong>{SIS_LEGAL.portalWeb}</strong>.
                </p>
                <p>
                  Las solicitudes deben permitir identificar al Titular o a quien esté legitimado y
                  establecer un canal de respuesta. Para los reclamos se solicitará:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Nombre e identificación del Titular del dato o de la persona legitimada.</li>
                  <li>Descripción precisa y completa de los hechos que dan lugar al reclamo.</li>
                  <li>
                    Dirección física o correo electrónico para remitir la respuesta e informar sobre
                    el estado del trámite.
                  </li>
                  <li>Documentos y demás pruebas pertinentes que quiera hacer valer.</li>
                </ul>
                <p>
                  Las <strong>consultas</strong> serán atendidas dentro de diez (10) días hábiles
                  desde su recepción. Si no fuera posible, se informará el motivo de la demora y la
                  nueva fecha de respuesta, que no superará cinco (5) días hábiles adicionales.
                </p>

                <div className="space-y-2">
                  <h3 className="font-bold text-gray-950">13.1 Trámite de reclamos</h3>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>
                      Si el reclamo está incompleto, se requerirá al interesado dentro de los cinco
                      (5) días siguientes a su recepción para subsanarlo. Si transcurren dos (2)
                      meses desde el requerimiento sin recibir la información solicitada, se
                      entenderá desistido.
                    </li>
                    <li>
                      Cuando la persona o área que recibe el reclamo no sea competente, lo trasladará
                      a quien corresponda en máximo dos (2) días hábiles e informará al interesado.
                    </li>
                    <li>
                      Recibido el reclamo completo, se incluirá en la base de datos la leyenda
                      &ldquo;reclamo en trámite&rdquo; y su motivo dentro de dos (2) días hábiles; se
                      mantendrá hasta decidirlo.
                    </li>
                    <li>
                      El reclamo se resolverá en máximo quince (15) días hábiles contados desde el
                      día siguiente a su recepción. Si no es posible, se informarán los motivos y la
                      fecha de respuesta, que no excederá ocho (8) días hábiles adicionales.
                    </li>
                    <li>
                      El representante legal verificará la legitimación del solicitante de manera
                      proporcionada, conservará evidencia del trámite y comunicará la respuesta por
                      el canal indicado. En caso de supresión o revocatoria, informará las razones de
                      una eventual negativa y las obligaciones de conservación aplicables.
                    </li>
                  </ul>
                </div>

                <p>
                  El procedimiento se rige por los artículos 14, 15 y 16 de la Ley 1581 de 2012. El
                  Titular o causahabiente podrá presentar queja ante la SIC una vez agotado el
                  trámite previo de consulta o reclamo.
                </p>
              </section>

              {/* 14. Seguridad e Incidentes */}
              <section id="seguridad" className="scroll-mt-28 space-y-4 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  14. SEGURIDAD DE LA INFORMACIÓN Y RESPUESTA A INCIDENTES
                </h2>
                <p>
                  <strong>{SIS_LEGAL.razonSocial}</strong> establecerá medidas técnicas,
                  administrativas y humanas proporcionales a los riesgos para proteger la
                  confidencialidad, integridad y disponibilidad de los datos personales. Se
                  contemplarán controles de acceso según funciones, gestión de credenciales,
                  conservación segura, copias de respaldo cuando apliquen, confidencialidad del
                  personal, revisión de acceso a documentos de clientes y eliminación segura.
                </p>
                <div className="space-y-2">
                  <h3 className="font-bold text-gray-950">14.1 Respuesta a incidentes</h3>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>
                      Contener el incidente, preservar las evidencias y evaluar preliminarmente el
                      alcance; comunicarlo al representante legal y, si SIS actúa como Encargado, al
                      Responsable correspondiente.
                    </li>
                    <li>
                      Evaluar la severidad (baja, media, alta o grave), la probabilidad y el impacto
                      en los titulares, considerando divulgación de datos de salud, suplantación de
                      identidad, discriminación, pérdida de información u otras afectaciones.
                    </li>
                    <li>
                      Reportar los incidentes de seguridad sujetos a reporte ante la SIC mediante el
                      aplicativo o los canales habilitados para Encargados y Responsables no
                      obligados al RNBD, a más tardar dentro de los quince (15) días hábiles desde
                      que sean detectados y puestos en conocimiento de la persona encargada de
                      atenderlos, conforme a las instrucciones de la SIC.
                    </li>
                    <li>
                      Valorar la necesidad de comunicar oportunamente a los Titulares afectados,
                      indicar las posibles consecuencias y medidas de protección cuando corresponda,
                      documentar las acciones correctivas y efectuar seguimiento para prevenir nuevos
                      incidentes.
                    </li>
                  </ul>
                </div>
                <p>
                  La empresa evaluará los riesgos de cualquier nueva tecnología antes de autorizar su
                  uso para tratar datos personales. No se permitirá incorporar información
                  confidencial o sensible a servicios no evaluados y autorizados por el representante
                  legal.
                </p>
              </section>

              {/* 15. Vigencia */}
              <section id="vigencia" className="scroll-mt-28 space-y-4 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  15. DISPOSICIONES FINALES Y ENTRADA EN VIGENCIA
                </h2>
                <p>
                  <strong>{SIS_LEGAL.razonSocial}</strong> verificará permanentemente la aplicación
                  de la presente Política y adoptará un manual interno de políticas y procedimientos,
                  que incluirá la gestión de autorizaciones, inventario de datos, atención de
                  derechos, conservación de información, seguridad e incidentes. Comunicará los
                  cambios sustanciales de forma oportuna y eficaz antes de implementarlos, mediante{" "}
                  <strong>{SIS_LEGAL.portalWeb}</strong> u otros medios adecuados. Cuando la
                  modificación afecte la finalidad del Tratamiento, se obtendrá una nueva
                  autorización cuando sea exigible.
                </p>
                <div className="rounded-2xl border border-gray-200 bg-[#F5F5F7]/70 p-5 text-xs sm:text-sm text-gray-700 space-y-1.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Aprobado por
                  </p>
                  <p className="text-base font-bold text-gray-950">
                    {SIS_LEGAL.representanteLegal}
                  </p>
                  <p>
                    Representante legal · {SIS_LEGAL.razonSocial}
                  </p>
                  <p className="pt-2 text-xs text-gray-500">
                    <strong>Fecha de aprobación:</strong> {SIS_LEGAL.fechaActualizacion} ·{" "}
                    {SIS_LEGAL.version}
                  </p>
                </div>
              </section>
            </article>

            {/* Enlaces rápidos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/pqr"
                className="flex items-center gap-3 rounded-3xl border border-gray-200/80 bg-white p-5 shadow-sm hover:border-blue-500/40 transition-colors"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 shrink-0">
                  <Lock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-950">Ejercer Hábeas Data / PQRSF</p>
                  <p className="text-xs text-gray-500">Radicar consulta, reclamo o actualización</p>
                </div>
              </Link>

              <Link
                href="/terminos-condiciones"
                className="flex items-center gap-3 rounded-3xl border border-gray-200/80 bg-white p-5 shadow-sm hover:border-blue-500/40 transition-colors"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 shrink-0">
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
