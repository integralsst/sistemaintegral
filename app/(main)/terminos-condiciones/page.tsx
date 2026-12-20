import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, FileText, Mail, MapPin, Phone, Scale } from "lucide-react";
import { SIS_LEGAL } from "@/lib/legal-config";
import PqrsfForm from "@/app/components/legal/PqrsfForm";

export const metadata: Metadata = {
  title: "Términos y Condiciones Web y PQRSF | SIS Sistema Integral",
  description:
    "Condiciones generales de uso del portal www.sisriesgoslaborales.com y procedimiento oficial de PQRSF de SIS Sistema Integral en Riesgos Laborales S.A.S.",
};

const SECTIONS = [
  { id: "aviso-legal", title: "1. Aviso Legal" },
  { id: "introduccion", title: "2. Introducción y Uso del Portal" },
  { id: "propiedad-intelectual", title: "3. Propiedad Intelectual" },
  { id: "confidencialidad", title: "4. Confidencialidad y Seguridad" },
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
    <div className="min-h-screen bg-[#F5F5F7] text-gray-900 font-sans">
      {/* Header oscuro compacto */}
      <section className="relative overflow-hidden bg-[#0A0A0B] pt-36 pb-16 px-4 sm:px-6 lg:px-8 text-white">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-64 w-[520px] rounded-full bg-[#2ab7f6]/15 blur-[110px]" />
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-[#2ab7f6] mb-5">
            <Scale className="h-3.5 w-3.5" />
            {SIS_LEGAL.version} · Marco Legal y Atención al Usuario
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tighter text-white max-w-3xl">
            Términos y Condiciones Web
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-gray-400 leading-relaxed">
            Condiciones generales de uso del portal{" "}
            <span className="text-white font-medium">{SIS_LEGAL.portalWeb}</span> y procedimiento de
            PQRSF.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-gray-400">
            <span className="rounded-full bg-white/5 border border-white/10 px-3 py-1">
              {SIS_LEGAL.version} · {SIS_LEGAL.fechaActualizacion}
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
                    className="block rounded-xl px-3 py-2 text-xs font-medium text-gray-600 hover:bg-[#F5F5F7] hover:text-blue-600 transition-colors"
                  >
                    {sec.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Documento legal Versión 2.0 */}
          <div className="lg:col-span-9 space-y-10">
            <article className="rounded-3xl border border-gray-200/80 bg-white p-6 sm:p-10 shadow-sm space-y-8 text-sm sm:text-[15px] leading-relaxed text-gray-700">
              <div className="space-y-4">
                <p className="font-semibold text-gray-900">Apreciado Usuario,</p>
                <p>
                  Los presentes términos y condiciones regulan el acceso y uso del portal web de{" "}
                  <strong>{SIS_LEGAL.razonSocial}</strong> (en adelante, SIS). Al utilizarlo, la
                  persona adquiere la calidad de usuario y queda sujeta a las condiciones de uso
                  aplicables. La aceptación de estos términos no equivale, por sí sola, a la
                  autorización para el tratamiento de datos personales. SIS pondrá a disposición la
                  versión vigente de estos términos y de su Política de Tratamiento de Datos
                  Personales.
                </p>
              </div>

              <section id="aviso-legal" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">1. AVISO LEGAL</h2>
                <p>
                  El portal es administrado por {SIS_LEGAL.razonSocial}, NIT {SIS_LEGAL.nit}, con
                  domicilio en Pereira, Risaralda. Su uso debe ajustarse a la legislación colombiana
                  y a las condiciones aquí previstas. Las declaraciones, verificaciones y obligaciones
                  que correspondan a la prevención de operaciones ilícitas se aplicarán en la medida
                  en que resulten pertinentes a una relación comercial o contractual concreta, no por
                  el solo hecho de navegar en el portal.
                </p>
                <p>
                  El usuario se compromete a suministrar información veraz y a abstenerse de utilizar
                  el portal para actividades ilícitas, fraude, suplantación, acceso no autorizado o
                  cualquier conducta que afecte la seguridad del sitio, de SIS o de terceros. Las
                  consecuencias del incumplimiento se determinarán de acuerdo con la ley y, cuando
                  exista, el contrato aplicable.
                </p>
              </section>

              <section id="introduccion" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">2. INTRODUCCIÓN Y USO DEL PORTAL</h2>
                <p>
                  <strong>{SIS_LEGAL.razonSocial}</strong>, a través de su página web, ofrece un
                  canal informativo y de gestión para facilitar a los clientes y usuarios el
                  conocimiento y acceso a sus servicios técnicos y estratégicos en Seguridad y Salud
                  en el Trabajo (SST). La utilización del portal{" "}
                  <strong>{SIS_LEGAL.portalWeb}</strong> se rige por los siguientes términos y
                  condiciones:
                </p>
                <ul className="list-disc pl-5 space-y-2.5 text-gray-700">
                  <li>
                    El uso del portal está sujeto a estos términos. Cuando una actuación implique el
                    tratamiento de datos personales, se informará al titular la finalidad y se
                    solicitará la autorización correspondiente cuando sea exigible.
                  </li>
                  <li>
                    SIS podrá actualizar las condiciones de uso e informará oportunamente los cambios
                    relevantes. Los cambios sustanciales de la Política de Tratamiento de Datos
                    Personales se comunicarán antes de su implementación; si se modifica una
                    finalidad del tratamiento, se solicitará una nueva autorización cuando sea
                    exigible.
                  </li>
                  <li>
                    SIS procurará mantener el portal disponible. Las interrupciones por
                    mantenimiento, conectividad, fallas externas u otras causas no implican garantía
                    de acceso continuo; esta condición no limita las responsabilidades que le
                    correspondan legalmente ni impide acudir a los canales alternativos de atención.
                  </li>
                  <li>
                    El usuario deberá hacer un uso responsable de los contenidos. La responsabilidad
                    por daños atribuibles a cada parte se determinará conforme a la legislación
                    aplicable, sin restringir los derechos de los usuarios o titulares.
                  </li>
                  <li>
                    SIS podrá modificar la presentación, configuración, contenidos y servicios del
                    portal, respetando los derechos de los usuarios y las reglas sobre comunicación
                    de cambios en materia de datos personales.
                  </li>
                  <li>
                    El portal podrá incluir enlaces o contenidos de terceros. Su disponibilidad y
                    tratamiento de datos se rigen por las condiciones que correspondan a cada
                    servicio. SIS adoptará medidas razonables de seguridad, sin garantizar la
                    ausencia absoluta de fallas o incidentes.
                  </li>
                  <li>
                    SIS podrá conservar registros electrónicos necesarios para la trazabilidad,
                    seguridad y soporte de las solicitudes y operaciones, de acuerdo con la Política
                    de Tratamiento de Datos Personales, limitando su acceso y conservación.
                  </li>
                  <li>
                    SIS podrá verificar la información y solicitar aclaraciones cuando sean
                    necesarias. No se restringirá la recepción o el trámite de las peticiones y
                    solicitudes de hábeas data por motivos distintos de los previstos en la ley.
                  </li>
                </ul>
              </section>

              <section id="propiedad-intelectual" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">3. PROPIEDAD INTELECTUAL</h2>
                <p>
                  Los derechos de propiedad intelectual de esta página son titularidad de{" "}
                  <strong>{SIS_LEGAL.razonSocial}</strong>. Exceptuando lo expresamente estipulado en
                  estos términos y condiciones, queda prohibido todo acto de copia, reproducción,
                  modificación, creación de trabajos derivados, venta, distribución o exhibición de
                  los contenidos, de ninguna manera o por ningún medio —incluyendo medios
                  electrónicos, mecánicos, fotocopiado o grabación—, sin el permiso previo y por
                  escrito de <strong>{SIS_LEGAL.razonSocial}</strong> o del titular de los derechos
                  de autor.
                </p>
                <p>
                  Todo el material informático, gráfico, publicitario, fotográfico, multimedia,
                  audiovisual, de diseño, textos y bases de datos puestos a disposición en este sitio
                  es de propiedad exclusiva de <strong>{SIS_LEGAL.razonSocial}</strong> o de sus
                  respectivos titulares. Todas las marcas, enseñas, logos, nombres y signos
                  distintivos desplegados en este sitio no otorgan licencia ni autorización alguna
                  para su uso sin consentimiento escrito previo.
                </p>
                <p>
                  SIS podrá adoptar medidas proporcionadas para restringir usos indebidos del portal,
                  sin afectar el ejercicio de los derechos legales del usuario ni el acceso a los
                  canales de atención.
                </p>
              </section>

              <section id="confidencialidad" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  4. CONFIDENCIALIDAD Y SEGURIDAD DE ACCESO
                </h2>
                <p>
                  Si el portal incorpora cuentas o accesos autenticados, el usuario deberá mantener
                  la reserva de sus credenciales y comunicar oportunamente cualquier uso no
                  autorizado del que tenga conocimiento. SIS adoptará medidas de protección de los
                  datos y accesos bajo su responsabilidad, conforme a la Política de Tratamiento de
                  Datos Personales.
                </p>
                <p>
                  Todo usuario deberá utilizar el portal de manera segura, evitar el envío de
                  información ajena sin legitimación y reportar posibles incidentes o usos indebidos
                  por los canales institucionales. Estas obligaciones no eximen a SIS de sus deberes
                  legales de seguridad de la información.
                </p>
              </section>

              <section id="privacidad" className="scroll-mt-28 space-y-4 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  5. AVISO DE PRIVACIDAD Y AUTORIZACIÓN PARA EL TRATAMIENTO DE DATOS PERSONALES
                </h2>
                <p>
                  <strong>5.1 Identificación del responsable y alcance.</strong>{" "}
                  {SIS_LEGAL.razonSocial}, NIT {SIS_LEGAL.nit}, con domicilio en{" "}
                  {SIS_LEGAL.direccion}, actúa como responsable de los datos personales que recolecte
                  para sus propias finalidades a través del portal. Cuando trate datos de
                  trabajadores de empresas asesoradas por cuenta e instrucciones de estas, podrá
                  actuar como encargado del tratamiento, según corresponda.
                </p>
                <p>
                  <strong>5.2 Marco y acceso a la política.</strong> El tratamiento se rige por la
                  Ley 1581 de 2012, el Decreto 1074 de 2015 y la{" "}
                  <Link
                    href="/politica-privacidad"
                    className="font-semibold text-blue-600 underline underline-offset-2"
                  >
                    Política de Tratamiento de Datos Personales de SIS
                  </Link>
                  , versión 2.0, aprobada el {SIS_LEGAL.fechaActualizacion}, disponible en{" "}
                  {SIS_LEGAL.portalWeb}. Para asuntos de protección de datos se podrá contactar al
                  representante legal a través de{" "}
                  <a
                    href={`mailto:${SIS_LEGAL.correoGerencia}`}
                    className="font-semibold text-blue-600 underline underline-offset-2"
                  >
                    {SIS_LEGAL.correoGerencia}
                  </a>{" "}
                  o del canal PQRSF del portal.
                </p>
                <p>
                  <strong>5.3 Datos y finalidades.</strong> SIS podrá recolectar datos de
                  identificación y contacto, información comercial y contractual pertinente, y
                  registros relacionados con la prestación de servicios en Seguridad y Salud en el
                  Trabajo (SST), según la finalidad informada en cada formulario. Se utilizarán para
                  responder solicitudes y PQRSF, brindar información y cotizaciones, gestionar
                  servicios contratados, atender obligaciones legales, mantener registros y mejorar
                  la atención. Solo se solicitarán datos adecuados y necesarios para cada finalidad.
                </p>
                <p>
                  <strong>5.4 Autorización.</strong> Salvo las excepciones legales, antes de
                  recolectar datos personales SIS informará al titular el tratamiento, sus
                  finalidades, los derechos y canales para ejercerlos, y obtendrá su autorización
                  previa, expresa e informada mediante un mecanismo que permita conservar y consultar
                  la prueba. La navegación, el silencio o la aceptación de los términos de uso no
                  constituyen una autorización general. Cuando se requiera, los formularios ofrecerán
                  un mecanismo específico de consentimiento antes del envío.
                </p>
                <p>
                  <strong>5.5 Comunicaciones comerciales.</strong> El envío de publicidad, ofertas e
                  invitaciones con fines comerciales se sujetará a una autorización diferenciada y
                  facultativa, cuando sea exigible. La negativa o revocación de esta autorización no
                  impedirá recibir respuesta a una solicitud ni acceder al ejercicio de derechos. Las
                  comunicaciones necesarias para atender una solicitud o ejecutar un servicio se
                  limitarán a su finalidad legítima.
                </p>
                <p>
                  <strong>5.6 Datos sensibles y de menores de edad.</strong> Las respuestas sobre
                  datos sensibles o sobre niñas, niños y adolescentes son facultativas. SIS no
                  condicionará una actividad al suministro de datos sensibles. Solo los tratará en
                  los casos legalmente permitidos, con autorización explícita cuando proceda y acceso
                  restringido. SIS no solicita, recolecta, almacena ni custodia historias clínicas
                  ocupacionales. En servicios de SG-SST podrá tratar la información médico-laboral
                  estrictamente necesaria y legalmente habilitada, conforme al capítulo 9 de la
                  Política. El tratamiento de datos de menores se sujetará al interés superior, a sus
                  derechos fundamentales y a las garantías legales aplicables.
                </p>
                <p>
                  <strong>5.7 Conservación y seguridad.</strong> La información se conservará por el
                  tiempo necesario para las finalidades informadas y el cumplimiento de obligaciones
                  legales o contractuales; cuando proceda, se suprimirá de forma segura o se
                  anonimizará. SIS adoptará medidas técnicas, humanas y administrativas
                  proporcionales al riesgo y gestionará los incidentes según el capítulo 14 de la
                  Política.
                </p>
                <p>
                  <strong>5.8 Cookies y tecnologías similares.</strong> Si el portal utiliza cookies
                  u otras tecnologías que impliquen tratamiento de datos personales, SIS informará
                  sus finalidades y obtendrá la autorización cuando sea exigible, incluyendo opciones
                  de gestión del consentimiento cuando corresponda.
                </p>
                <p>
                  <strong>5.9 Derechos del titular.</strong> El titular o quien esté legitimado puede
                  acceder gratuitamente a sus datos, conocer su uso, solicitar prueba de la
                  autorización cuando proceda, pedir actualización, rectificación, supresión o
                  revocatoria en los casos permitidos y formular consultas o reclamos. Podrá
                  presentar una queja ante la Superintendencia de Industria y Comercio (SIC) una vez
                  agotado el trámite previo previsto en la ley. Para ejercer sus derechos se aplicará
                  el apartado 8.d de este documento y el capítulo 13 de la Política.
                </p>
              </section>

              <section id="terceros" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">6. TERCEROS</h2>
                <p>
                  Cuando sea necesario para las finalidades informadas, SIS podrá transmitir datos
                  personales a proveedores que actúen como encargados del tratamiento, sujetos a
                  instrucciones, confidencialidad, seguridad y las obligaciones exigibles. Las
                  transferencias a otros responsables y las transmisiones nacionales o
                  internacionales se efectuarán únicamente con fundamento jurídico válido y conforme
                  a las condiciones del capítulo 12 de la Política de Tratamiento de Datos
                  Personales. La contratación de un proveedor no exime a SIS de los deberes que le
                  correspondan.
                </p>
              </section>

              <section id="responsabilidad" className="scroll-mt-28 space-y-3 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">7. RESPONSABILIDAD LIMITADA</h2>
                <p>
                  SIS dispondrá medidas razonables de seguridad y continuidad del portal. No
                  garantiza que el servicio esté libre de toda interrupción o riesgo tecnológico. La
                  responsabilidad por daños se determinará conforme a la legislación colombiana
                  aplicable. Ninguna disposición de este documento excluye o limita los derechos
                  irrenunciables del usuario, las obligaciones de SIS como responsable o encargado
                  del tratamiento, ni las responsabilidades que no puedan excluirse legalmente.
                </p>
              </section>

              <section id="procedimiento-pqrsf" className="scroll-mt-28 space-y-5 border-t border-gray-100 pt-7">
                <h2 className="text-xl font-bold text-gray-950">
                  8. PROCEDIMIENTO Y TRÁMITE DE PQRSF
                </h2>

                <div className="space-y-3">
                  <p>
                    <strong>a. Canales de atención:</strong> Los usuarios tienen derecho a presentar
                    peticiones, quejas, reclamos, sugerencias y felicitaciones ante{" "}
                    <strong>{SIS_LEGAL.razonSocial}</strong> de forma verbal o escrita a través de
                    los siguientes canales:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                    <div className="rounded-2xl border border-gray-100 bg-[#F5F5F7]/80 p-4 space-y-1.5">
                      <MapPin className="h-4 w-4 text-blue-600" />
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                        Dirección física
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-gray-800">
                        {SIS_LEGAL.direccion}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-gray-100 bg-[#F5F5F7]/80 p-4 space-y-1.5">
                      <Mail className="h-4 w-4 text-blue-600" />
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                        Correos electrónicos
                      </p>
                      <div className="flex flex-col gap-1">
                        <a
                          href={`mailto:${SIS_LEGAL.correoPqrsf}`}
                          className="text-xs font-medium text-blue-600 hover:underline break-all"
                        >
                          {SIS_LEGAL.correoPqrsf}
                        </a>
                        <a
                          href={`mailto:${SIS_LEGAL.correoGerencia}`}
                          className="text-xs font-medium text-blue-600 hover:underline break-all"
                        >
                          {SIS_LEGAL.correoGerencia}
                        </a>
                      </div>
                    </div>
                    <div className="rounded-2xl border border-gray-100 bg-[#F5F5F7]/80 p-4 space-y-1.5">
                      <Phone className="h-4 w-4 text-blue-600" />
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                        Líneas y horario
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-gray-800">
                        {SIS_LEGAL.telefono}
                      </p>
                      <p className="text-[11px] text-gray-500">{SIS_LEGAL.horarioAtencion}</p>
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
                        <CheckCircle2 className="h-4 w-4 text-blue-500 shrink-0 mt-1" />
                        <p className="text-sm text-gray-700">
                          <strong className="text-gray-950">{def.titulo}:</strong> {def.texto}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <p>
                  <strong>c. Términos de respuesta para PQRSF generales.</strong> SIS responderá las
                  peticiones ordinarias, quejas, reclamos de servicio, sugerencias y felicitaciones
                  en quince (15) días hábiles; las solicitudes de documentos e información, en diez
                  (10) días hábiles. Se aplicarán los términos especiales y las reglas de ampliación
                  de la Ley 1755 de 2015 cuando correspondan. Las solicitudes de hábeas data se
                  tramitarán según el literal siguiente.
                </p>

                <div className="space-y-3">
                  <p>
                    <strong>d. Hábeas data: consultas y reclamos.</strong> El representante legal es
                    la persona encargada de velar por la protección de datos personales. El titular,
                    sus causahabientes o demás personas legitimadas podrán ejercer sus derechos
                    mediante el correo{" "}
                    <a
                      href={`mailto:${SIS_LEGAL.correoGerencia}`}
                      className="font-semibold text-blue-600 underline underline-offset-2"
                    >
                      {SIS_LEGAL.correoGerencia}
                    </a>{" "}
                    o el canal PQRSF del portal {SIS_LEGAL.portalWeb}. El trámite se regirá por los
                    artículos 14, 15 y 16 de la Ley 1581 de 2012 y el capítulo 13 de la Política.
                  </p>
                  <p>
                    <strong>Consultas.</strong> Se atenderán dentro de diez (10) días hábiles desde
                    su recepción. Si no es posible responder dentro de ese plazo, se informarán los
                    motivos y la fecha de respuesta, sin exceder cinco (5) días hábiles adicionales.
                  </p>
                  <p>
                    <strong>Reclamos.</strong> Se identificarán el titular o persona legitimada, los
                    hechos, el canal de respuesta y los soportes pertinentes. El término máximo de
                    respuesta será de quince (15) días hábiles desde el día siguiente a la recepción.
                    Si no es posible responder en el plazo inicial, se informará la causa y la fecha
                    prevista, sin superar ocho (8) días hábiles adicionales.
                  </p>
                  <p>
                    <strong>Trámite del reclamo.</strong> Si está incompleto, se requerirá su
                    subsanación dentro de los cinco (5) días siguientes a la recepción; transcurridos
                    dos (2) meses desde el requerimiento sin respuesta, se entenderá desistido. Si
                    quien recibe no es competente, lo trasladará en máximo dos (2) días hábiles e
                    informará al interesado. Recibido el reclamo completo, se registrará en la base
                    de datos la anotación de reclamo en trámite y su motivo dentro de dos (2) días
                    hábiles hasta resolverlo.
                  </p>
                  <p>
                    <strong>Acceso a la SIC.</strong> El titular o su causahabiente podrá presentar
                    una queja ante la SIC una vez agotado el trámite de consulta o reclamo ante el
                    responsable o encargado del tratamiento. El ejercicio de estos derechos no estará
                    sujeto a la aceptación de publicidad ni condicionado al suministro de datos
                    sensibles.
                  </p>
                </div>

                <p>
                  <strong>e. Situaciones especiales.</strong> Las peticiones se recibirán y
                  tramitarán conforme a las normas aplicables. Cuando sea procedente el rechazo de
                  una petición irrespetuosa, se aplicarán las condiciones del artículo 19 de la Ley
                  1755 de 2015. Las solicitudes de hábeas data se tramitarán conforme a su régimen
                  especial.
                </p>

                <p>
                  <strong>f. Radicación en línea.</strong> El usuario podrá diligenciar el formulario
                  PQRSF habilitado en {SIS_LEGAL.portalWeb} e indicar la información necesaria para
                  atender la solicitud. La autorización para el tratamiento de datos se solicitará
                  cuando sea legalmente exigible, de forma separada de fines comerciales. Los campos
                  obligatorios se limitarán a los datos necesarios para el trámite y se informará el
                  carácter facultativo de los datos sensibles y de menores de edad. También podrán
                  utilizarse los canales alternativos de atención.
                </p>

                <div className="rounded-2xl border border-gray-200 bg-[#F5F5F7]/70 p-4 text-xs sm:text-sm text-gray-700">
                  <strong>Versión y fecha de revisión:</strong> {SIS_LEGAL.version} ·{" "}
                  {SIS_LEGAL.fechaActualizacion}.
                </div>
              </section>
            </article>

            {/* Formulario PQRSF embebido */}
            <section id="pqrsf" className="scroll-mt-28">
              <PqrsfForm />
            </section>

            {/* Enlace cruzado */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl border border-gray-200/80 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-950">
                    ¿Buscas nuestra Política de Tratamiento de Datos Personales?
                  </p>
                  <p className="text-xs text-gray-500">
                    Conoce cómo protegemos tu información bajo la Ley 1581 de 2012 y el Decreto 1074
                    de 2015.
                  </p>
                </div>
              </div>
              <Link
                href="/politica-privacidad"
                className="inline-flex items-center justify-center rounded-full bg-[#0A0A0B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-600 transition-colors shrink-0"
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
