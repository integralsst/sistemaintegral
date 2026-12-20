import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, FileText, Mail, MapPin, Phone, Scale } from "lucide-react";
import { SIS_LEGAL } from "@/lib/legal-config";
import PqrsfForm from "@/app/components/legal/PqrsfForm";

export const metadata: Metadata = {
  title: "Términos y Condiciones Web y PQRSF | SIS Sistema Integral",
  description:
    "Términos y condiciones de uso del portal web, aviso legal, propiedad intelectual y procedimiento de PQRSF de SIS Sistema Integral en Riesgos Laborales.",
};

const SECTIONS = [
  { id: "aviso-legal", title: "1. Aviso Legal" },
  { id: "introduccion", title: "2. Introducción y Uso del Portal" },
  { id: "propiedad-intelectual", title: "3. Propiedad Intelectual" },
  { id: "confidencialidad", title: "4. Confidencialidad de la Cuenta" },
  { id: "privacidad", title: "5. Aviso de Privacidad" },
  { id: "terceros", title: "6. Terceros" },
  { id: "responsabilidad", title: "7. Responsabilidad Limitada" },
  { id: "procedimiento-pqrsf", title: "8. Procedimiento y Trámite de PQRSF" },
  { id: "pqrsf", title: "9. Formulario PQRSF" },
];

const DEFINICIONES_PQRSF = [
  {
    titulo: "Petición",
    texto:
      "Es el derecho fundamental que tiene toda persona a presentar solicitudes respetuosas por motivos de interés general o particular y a obtener su pronta resolución.",
  },
  {
    titulo: "Queja",
    texto:
      "Es la manifestación de protesta, insatisfacción, descontento o inconformidad que formula una persona en relación con una conducta o actitud que considera irregular por parte de quien le atiende dentro de la organización.",
  },
  {
    titulo: "Reclamo",
    texto:
      "Declaración formal por el incumplimiento de un derecho que ha sido perjudicado o amenazado, ocasionado por la deficiente prestación o suspensión injustificada del servicio por parte de un área o funcionario.",
  },
  {
    titulo: "Sugerencia",
    texto:
      "Propuesta que formula el usuario del servicio con el propósito de mejorar la prestación de los servicios técnicos, operativos o administrativos de la organización.",
  },
  {
    titulo: "Felicitación",
    texto:
      "Expresión de satisfacción o reconocimiento de un usuario con relación a la prestación de un servicio recibido.",
  },
];

export default function TerminosCondicionesPage() {
  return (
    <div className="min-h-screen bg-[#F5F5F7] text-gray-900">
      {/* Header oscuro compacto */}
      <section className="relative overflow-hidden bg-[#0A0A0B] pt-36 pb-16 px-4 sm:px-6 lg:px-8 text-white">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-64 w-[520px] rounded-full bg-[#2ab7f6]/15 blur-[110px]" />
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-[#2ab7f6] mb-5">
            <Scale className="h-3.5 w-3.5" />
            Marco Legal y Atención al Usuario
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl">
            Términos y Condiciones Web
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-gray-400 leading-relaxed">
            Condiciones generales de uso del portal{" "}
            <span className="text-white font-medium">{SIS_LEGAL.portalWeb}</span>, derechos de
            propiedad intelectual y trámite oficial de Peticiones, Quejas, Reclamos, Sugerencias y
            Felicitaciones (PQRSF).
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-gray-400">
            <span className="rounded-full bg-white/5 border border-white/10 px-3 py-1">
              Última actualización: {SIS_LEGAL.fechaActualizacion}
            </span>
            <Link
              href="#pqrsf"
              className="rounded-full bg-[#2ab7f6]/15 border border-[#2ab7f6]/30 px-3.5 py-1 font-semibold text-[#2ab7f6] hover:bg-[#2ab7f6]/25 transition-colors"
            >
              Ir al formulario PQRSF →
            </Link>
            <Link
              href="/politica-privacidad"
              className="rounded-full bg-white/5 border border-white/10 px-3.5 py-1 font-semibold text-gray-200 hover:bg-white/10 transition-colors"
            >
              Ver Política de Tratamiento de Datos
            </Link>
          </div>
        </div>
      </section>

      {/* Contenido principal + Índice lateral */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Índice sticky */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-28">
            <div className="rounded-3xl border border-gray-200/80 bg-white p-6 shadow-sm">
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-gray-400 mb-4">
                Contenido
              </h2>
              <nav className="space-y-1.5">
                {SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block rounded-xl px-3 py-2 text-xs font-medium text-gray-600 hover:bg-[#F5F5F7] hover:text-[#080a9c] transition-colors"
                  >
                    {sec.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Documento legal */}
          <div className="lg:col-span-9 space-y-10">
            <article className="rounded-3xl border border-gray-200/80 bg-white p-6 sm:p-10 shadow-sm space-y-8 text-sm sm:text-[15px] leading-relaxed text-gray-700">
              <div className="space-y-4">
                <p className="font-semibold text-gray-900">Apreciado Usuario,</p>
                <p>
                  Los términos y condiciones expresados a continuación regulan el uso de este sitio web
                  que se ha puesto a su servicio. Cuando ingresa y usa nuestra página web adquiere de
                  forma automática la calidad de &ldquo;usuario&rdquo;. En virtud de lo anterior, el
                  Usuario entiende que el uso de la presente herramienta significa una aceptación de
                  este Aviso Legal, así como de las condiciones generales de uso. En cualquier momento
                  y sin obligación de notificarlo con anterioridad,{" "}
                  <strong>{SIS_LEGAL.razonSocial}</strong> puede editar, cambiar, renovar, agregar o
                  retirar cualquier parte o la totalidad de los términos y condiciones del sitio web.
                  Por ello, es responsabilidad del usuario verificar la información contenida en los
                  términos y condiciones del sitio siempre que vaya a hacer uso de alguno de sus
                  contenidos o servicios.
                </p>
              </div>

              <section id="aviso-legal" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">1. Aviso Legal</h2>
                <p>
                  El cliente o usuario, al consentir en cualquiera de los acuerdos o solicitudes que se
                  perfeccionan al interactuar en <strong>{SIS_LEGAL.portalWeb}</strong>, declara bajo la
                  gravedad de juramento que sus ingresos provienen de actividades lícitas, que no se
                  encuentra con registro negativo en listados de prevención de lavado de activos
                  nacionales o internacionales, que no se encuentra dentro de ninguna de las categorías
                  de lavado de activos (conversión o movimiento) y que, en consecuencia, se obliga a
                  responder frente a <strong>{SIS_LEGAL.razonSocial}</strong> por todos los perjuicios
                  que se llegaren a causar como consecuencia de esta afirmación. En igual sentido
                  responderá ante terceros.
                </p>
                <p>
                  Declara igualmente que sus conductas se ajustan a la ley y a la ética y, en
                  consecuencia, se obliga a implementar las medidas tendientes a evitar que sus
                  operaciones puedan ser utilizadas con o sin su consentimiento y conocimiento como
                  instrumentos para el ocultamiento, manejo, inversión o aprovechamiento en cualquier
                  forma de dinero u otros bienes provenientes de actividades delictivas, o para dar
                  apariencia de legalidad a estas actividades. En el mismo sentido, se compromete a
                  actuar dentro del marco legal vigente en Colombia, dando cumplimiento a todos los
                  procedimientos, trámites y obligaciones contemplados en la Ley y demás normas
                  pertinentes, y acepta que cualquier evidencia de incumplimiento será causal suficiente
                  para resolver el acuerdo que resulte de su aceptación.
                </p>
              </section>

              <section id="introduccion" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">2. Introducción y Uso del Portal</h2>
                <p>
                  <strong>{SIS_LEGAL.razonSocial}</strong>, a través de su página web, ofrece un canal
                  informativo y de gestión para facilitar a los clientes y usuarios el conocimiento y
                  acceso a sus servicios técnicos y estratégicos en Seguridad y Salud en el Trabajo
                  (SG-SST). La utilización del portal <strong>{SIS_LEGAL.portalWeb}</strong> se rige por
                  los siguientes términos y condiciones:
                </p>
                <ul className="list-disc pl-5 space-y-2.5 text-gray-700">
                  <li>
                    Ingresar y usar esta herramienta significa que el usuario ha leído, entendido y
                    aceptado los términos y condiciones para el uso del sitio; en caso contrario debe
                    abstenerse de utilizarlo.
                  </li>
                  <li>
                    Los términos y condiciones pueden ser cambiados por{" "}
                    <strong>{SIS_LEGAL.razonSocial}</strong> en cualquier momento y sin previo aviso.
                  </li>
                  <li>
                    <strong>{SIS_LEGAL.razonSocial}</strong> no garantiza el acceso permanente e
                    ininterrumpido al sitio web y no asume responsabilidad ante los clientes actuales o
                    potenciales por problemas de conexión a Internet, falta de disponibilidad o
                    continuidad del funcionamiento de la página web y de sus servicios, ni por cualquier
                    otra situación que pueda afectar el acceso a este canal.
                  </li>
                  <li>
                    No se hace cargo de los daños o perjuicios derivados del mal uso de la información
                    de la página, pues el usuario entiende y acepta que el acceso a esta herramienta,
                    así como el uso que pueda hacerse de los servicios e información contenida en la
                    misma, son de su exclusiva responsabilidad.
                  </li>
                  <li>
                    Podrá realizar, en cualquier momento y sin necesidad de previo aviso, modificaciones
                    en la presentación y configuración de la página, así como en los contenidos y
                    servicios de la misma.
                  </li>
                  <li>
                    Advierte que algunos textos, enlaces y/o información incluidos en la página podrían
                    provenir de terceras personas sobre las cuales{" "}
                    <strong>{SIS_LEGAL.razonSocial}</strong> no tiene control; por dicha razón, no
                    responderá por errores u omisiones relativos a información que no sea de su autoría.
                    Aunque este es un sitio seguro, no está exento de errores humanos, tecnológicos o
                    eventos de fuerza mayor.
                  </li>
                  <li>
                    Tiene la posibilidad de conservar registros electrónicos con el fin de contar con
                    trazabilidad y soporte de las solicitudes u operaciones realizadas por el usuario.
                  </li>
                  <li>
                    Se reserva la facultad de realizar verificaciones posteriores a toda solicitud
                    ejecutada por el usuario, solicitar confirmación de la información y rechazar
                    parcial o totalmente solicitudes cuando exista inconsistencia, notificando dicha
                    situación oportunamente.
                  </li>
                </ul>
              </section>

              <section id="propiedad-intelectual" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">3. Propiedad Intelectual</h2>
                <p>
                  Los derechos de propiedad intelectual de esta página son titularidad de{" "}
                  <strong>{SIS_LEGAL.razonSocial}</strong>. Exceptuando lo expresamente estipulado en
                  estos términos y condiciones, queda prohibido todo acto de copia, reproducción,
                  modificación, creación de trabajos derivados, venta, distribución o exhibición de los
                  contenidos, de ninguna manera o por ningún medio —incluyendo medios electrónicos,
                  mecánicos, fotocopiado o grabación—, sin el permiso previo y por escrito de{" "}
                  <strong>{SIS_LEGAL.razonSocial}</strong> o del titular de los derechos de autor.
                </p>
                <p>
                  Todo el material informático, gráfico, publicitario, fotográfico, multimedia,
                  audiovisual, de diseño, textos y bases de datos puestos a disposición en este sitio es
                  de propiedad exclusiva de <strong>{SIS_LEGAL.razonSocial}</strong> o de sus
                  respectivos titulares. Todas las marcas, enseñas, logos, nombres y signos distintivos
                  desplegados en este sitio no otorgan licencia ni autorización alguna para su uso sin
                  consentimiento escrito previo.
                </p>
                <p>
                  <strong>{SIS_LEGAL.razonSocial}</strong> se reserva el derecho de restringir el acceso
                  del usuario al portal ante usos indebidos. El usuario entiende que en esta herramienta
                  no se lleva a cabo ningún proceso de aprobación de crédito o similar.
                </p>
              </section>

              <section id="confidencialidad" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">4. Confidencialidad de la Cuenta</h2>
                <p>
                  El usuario debe manejar con completa confidencialidad su cuenta, así como cualquier
                  número de identificación o clave asignada por <strong>{SIS_LEGAL.razonSocial}</strong>{" "}
                  o seleccionada por el propio usuario. Todas las actividades que se realicen con su
                  cuenta —consultas, solicitudes y demás gestiones— serán de su exclusiva
                  responsabilidad.
                </p>
                <p>
                  Tenga o no cuenta registrada en el portal de <strong>{SIS_LEGAL.razonSocial}</strong>,
                  el usuario debe contar con medidas y dispositivos de seguridad electrónicos adecuados
                  que eviten la suplantación de identidad, el acceso no autorizado de terceros, fraudes,
                  intrusiones o software malicioso.
                </p>
              </section>

              <section id="privacidad" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  5. Aviso de Privacidad y Autorización para el Tratamiento de Datos Personales
                </h2>
                <p>
                  A lo largo de los procesos de contacto, diagnóstico, postulación o radicación de
                  solicitudes en la plataforma, solicitaremos algunos datos personales. En cumplimiento
                  de la <strong>Ley 1581 de 2012</strong> y el <strong>Decreto 1377 de 2013</strong>,{" "}
                  <strong>{SIS_LEGAL.razonSocial}</strong> informa que actúa como responsable del
                  tratamiento de dichos datos y aplica medidas técnicas, humanas y administrativas
                  idóneas para garantizar su seguridad y confidencialidad.
                </p>
                <p>
                  Usaremos la información suministrada para tramitar sus solicitudes, prestar nuestros
                  servicios y enviar información relevante que haya solicitado, salvo que nos manifieste
                  su oposición escribiendo a{" "}
                  <a
                    href={`mailto:${SIS_LEGAL.correoPqrsf}`}
                    className="font-semibold text-[#080a9c] underline underline-offset-2"
                  >
                    {SIS_LEGAL.correoPqrsf}
                  </a>
                  . Puede consultar el documento completo en nuestra{" "}
                  <Link
                    href="/politica-privacidad"
                    className="font-semibold text-[#080a9c] underline underline-offset-2"
                  >
                    Política de Tratamiento de Datos Personales
                  </Link>
                  .
                </p>
              </section>

              <section id="terceros" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">6. Terceros</h2>
                <p>
                  Podremos compartir datos con terceros encargados o aliados tecnológicos estrictamente
                  necesarios para operar los servicios descritos en nuestra Política de Privacidad (por
                  ejemplo, infraestructura de alojamiento, gestión documental o atención al cliente),
                  quienes se obligan a mantener las mismas medidas de confidencialidad y protección de
                  datos personales.
                </p>
              </section>

              <section id="responsabilidad" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">7. Responsabilidad Limitada</h2>
                <p>
                  Sin perjuicio de lo consagrado en la legislación colombiana aplicable,{" "}
                  <strong>{SIS_LEGAL.razonSocial}</strong> no asume responsabilidad alguna por daño o
                  perjuicio derivado de la pérdida de información o utilidades, o presencia de virus
                  informáticos derivados del uso o la imposibilidad de usar el material de esta página
                  web. En caso de que el uso del sitio genere la necesidad de dar mantenimiento o
                  reparar equipos propios del usuario, este asume cualquier costo derivado.
                </p>
              </section>

              <section id="procedimiento-pqrsf" className="scroll-mt-28 space-y-5 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  8. Procedimiento y Trámite de PQRSF
                </h2>

                <div className="space-y-3">
                  <p>
                    <strong>a. Canales de atención:</strong> Los usuarios tienen derecho a presentar
                    peticiones, quejas, reclamos, sugerencias y felicitaciones ante{" "}
                    <strong>{SIS_LEGAL.razonSocial}</strong> de forma verbal o escrita a través de los
                    siguientes canales:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                    <div className="rounded-2xl border border-gray-100 bg-[#F5F5F7]/80 p-4 space-y-1.5">
                      <MapPin className="h-4 w-4 text-[#080a9c]" />
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-500">Dirección</p>
                      <p className="text-xs sm:text-sm font-medium text-gray-800">{SIS_LEGAL.direccion}</p>
                    </div>
                    <div className="rounded-2xl border border-gray-100 bg-[#F5F5F7]/80 p-4 space-y-1.5">
                      <Mail className="h-4 w-4 text-[#080a9c]" />
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-500">Correo electrónico</p>
                      <a
                        href={`mailto:${SIS_LEGAL.correoPqrsf}`}
                        className="text-xs sm:text-sm font-medium text-[#080a9c] hover:underline break-all"
                      >
                        {SIS_LEGAL.correoPqrsf}
                      </a>
                    </div>
                    <div className="rounded-2xl border border-gray-100 bg-[#F5F5F7]/80 p-4 space-y-1.5">
                      <Phone className="h-4 w-4 text-[#080a9c]" />
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-500">Línea de atención</p>
                      <p className="text-xs sm:text-sm font-medium text-gray-800">{SIS_LEGAL.telefono}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <p>
                    <strong>b. Definiciones:</strong>
                  </p>
                  <div className="grid grid-cols-1 gap-3">
                    {DEFINICIONES_PQRSF.map((def) => (
                      <div
                        key={def.titulo}
                        className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-gray-50/70 p-4"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#2ab7f6] shrink-0 mt-1" />
                        <p className="text-sm text-gray-700">
                          <strong className="text-gray-950">{def.titulo}:</strong> {def.texto}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <p>
                  <strong>c. Términos de respuesta (Ley 1755 de 2015):</strong> En atención a lo
                  contemplado dentro de la Ley 1755 de 2015, las peticiones serán resueltas dentro de
                  los <strong>quince (15) días hábiles</strong> siguientes a su recepción; en cuanto a
                  las peticiones de documentos e información, estas deberán resolverse dentro de los{" "}
                  <strong>diez (10) días hábiles</strong> siguientes a su recepción. Las respuestas a
                  quejas, reclamos, sugerencias y felicitaciones tendrán un plazo de quince (15) días
                  hábiles por el mismo medio de recepción, salvo que el usuario indique otro medio.
                </p>

                <p>
                  <strong>d. Habeas Data:</strong> De acuerdo con las disposiciones legales vigentes,
                  todo titular tiene derecho a radicar ante <strong>{SIS_LEGAL.razonSocial}</strong>{" "}
                  solicitudes de conocimiento, actualización, rectificación o supresión de la
                  información personal que haya suministrado.
                </p>

                <p>
                  <strong>e. Rechazo de PQRSF:</strong> Habrá lugar a rechazar las solicitudes que sean
                  presentadas en forma irrespetuosa o desobligante, utilizando amenazas, improperios,
                  insultos, ofensas, afrentas, provocaciones o cualquier otra conducta semejante, de
                  acuerdo con lo establecido en el artículo 19 de la Ley 1755 de 2015.
                </p>

                <p>
                  <strong>f. Radicación en línea:</strong> Diligencia los campos obligatorios marcados
                  con <strong>(*)</strong> en el siguiente formulario para recibir respuesta dentro de
                  los términos legales.
                </p>
              </section>
            </article>

            {/* Formulario PQRSF embebido */}
            <section id="pqrsf" className="scroll-mt-28">
              <PqrsfForm />
            </section>

            {/* Enlace cruzado */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl border border-gray-200/80 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-[#080a9c]">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-950">
                    ¿Buscas nuestra Política de Tratamiento de Datos Personales?
                  </p>
                  <p className="text-xs text-gray-500">
                    Conoce cómo protegemos tu información bajo la Ley 1581 de 2012.
                  </p>
                </div>
              </div>
              <Link
                href="/politica-privacidad"
                className="inline-flex items-center justify-center rounded-full bg-[#0A0A0B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#080a9c] transition-colors shrink-0"
              >
                Consultar Política de Datos
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
