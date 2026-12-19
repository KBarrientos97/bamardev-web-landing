import './EscenasPasteleriaMascotas.css'
import { useId } from 'react'
import { Aviso, Marco, svgBase, v } from './escenasBase'

/*
  Escenas animadas de la pastelería (en la frambuesa del rubro) y de los
  negocios de mascotas (en el verde que eligió Espuma Pet), más la función de
  los pedidos por encargo que muestra /rubros (17-dic-2026). SVG propio; todo se
  mueve con CSS (sólo transform y opacity) y los keyframes `esc-paste-*`,
  `esc-masc-*` y `esc-pedt-*` viven en EscenasPasteleriaMascotas.css. Son
  decorativas: el Marco ya las marca con aria-hidden.

  Lo que con «reducir movimiento» tiene que quedar oculto (los otros números de
  personas, el cartel de reservado, el «Entregado»…) lleva opacity="0" en el
  SVG: la animación lo pisa mientras corre, y sin animación queda la foto final.
*/

/** Chispa de cuatro puntas, chica (destellos de la venta). */
const ESTRELLA = 'M0-6L1.6-1.6L6 0L1.6 1.6L0 6L-1.6 1.6L-6 0L-1.6-1.6Z'

function useIds() {
  const id = useId().replace(/:/g, '')
  const g = (n: string) => `${id}${n}`
  return { id, g, u: (n: string) => `url(#${g(n)})` }
}

/** Tilde blanco centrado en (x, y). */
function Tilde({ x, y, s = 1, color = '#fff' }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <path
      d={`M${x - 2.2 * s} ${y + 0.1 * s}l${1.6 * s} ${1.6 * s} ${2.9 * s} ${-3.2 * s}`}
      fill="none"
      stroke={color}
      strokeWidth={1.5 * s}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  )
}

/* ------------------------------------------------------------------ */
/*  PASTELERÍA                                                         */
/* ------------------------------------------------------------------ */

/** Cupcake con la base en (0, 0): pirotín plisado, crema en tres copos y su cereza. */
function Cupcake({ crema, papel }: { crema: string; papel: string }) {
  return (
    <g>
      <path d="M-5.4-7.6H5.4L4 0H-4Z" fill={papel} />
      {[-2.8, 0, 2.8].map((x) => (
        <path key={x} d={`M${x} -7.2L${x * 0.78} -0.4`} stroke="#fff" strokeWidth=".6" opacity=".45" />
      ))}
      <circle cx="-3" cy="-9.2" r="3.1" fill={crema} />
      <circle cx="3" cy="-9.2" r="3.1" fill={crema} />
      <circle cx="0" cy="-11.8" r="3.5" fill={crema} />
      <circle cx="-1.3" cy="-13.1" r="1" fill="#fff" opacity=".6" />
      <circle cx=".3" cy="-16" r="1.5" fill="#e11d48" />
      <circle cx="-.2" cy="-16.5" r=".45" fill="#fff" opacity=".7" />
    </g>
  )
}

/** Tajada de torta de costado con la base en (0, 0): bizcocho, relleno y crema. */
function Tajada() {
  return (
    <g>
      <path d="M-7 0H7V-8.6L-7-4.4Z" fill="#fde7b0" />
      <path d="M-7-2.4L7-5.4V-4L-7-1.2Z" fill="#f472b6" />
      <path d="M-7-4.4L7-8.6V-10.2L-7-6Z" fill="#fff" />
      <circle cx="4.6" cy="-10.6" r="1.4" fill="#e11d48" />
    </g>
  )
}

/** Un piso de la torta, centrado en `cx` y apoyado en `base`: cuerpo, crema que chorrea y perlas. */
function Piso({ cx, base, w, h, cuerpo }: { cx: number; base: number; w: number; h: number; cuerpo: string }) {
  const x = cx - w / 2
  const y = base - h
  const chorros = Math.floor(w / 6)
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="2.4" fill={cuerpo} />
      <rect x={x} y={base - 3} width={w} height="3" rx="1.4" fill="#9d174d" opacity=".12" />
      <rect x={x + 1.6} y={y + 3} width="1.6" height={h - 6} rx=".8" fill="#fff" opacity=".4" />
      {/* la crema de arriba, con sus chorros */}
      <rect x={x} y={y - 0.6} width={w} height="3.6" rx="1.8" fill="#fff" />
      {Array.from({ length: chorros }, (_, i) => (
        <rect key={i} x={x + 2 + i * (w - 4) / chorros} y={y + 1.5} width="2.6" height={[4.4, 6.4, 3.2, 5.4][i % 4]} rx="1.3" fill="#fff" />
      ))}
      <ellipse cx={cx} cy={y} rx={w / 2} ry="2.6" fill="#fff7fb" />
      {/* perlas de la base */}
      {Array.from({ length: Math.floor(w / 5) }, (_, i) => (
        <circle key={i} cx={x + 2.6 + i * 5} cy={base - 1.3} r="1" fill="#fff" opacity=".9" />
      ))}
    </g>
  )
}

/** Frutilla chica, de costado, con la base en (0, 0). */
function Frutilla() {
  return (
    <g>
      <path d="M0 0C-3.4-1.6-3.8-5.6-2.4-6.6C-1.2-7.4 1.2-7.4 2.4-6.6C3.8-5.6 3.4-1.6 0 0Z" fill="#e11d48" />
      <path d="M-2.4-6.8L-1-8.4L0-7.2L1-8.4L2.4-6.8Z" fill="#16a34a" />
      <circle cx="-1" cy="-4.6" r=".4" fill="#fde68a" />
      <circle cx="1" cy="-3.2" r=".4" fill="#fde68a" />
    </g>
  )
}

/**
 * Una pastelería en tres cuartos: la vitrina con cupcakes y tajadas a la izquierda, la torta en
 * su pedestal al centro y, a la derecha, la tablet con la tabla de tamaños. La historia (6,5 s,
 * el ciclo del <Aviso>): la marca baja de 10 a 15 personas y la torta suma un piso; baja a 20 y
 * suma otro; cae la vela (el extra entra a la cuenta), saltan las chispas y llega el aviso del
 * encargo con su anticipo. Después la torta vuelve a un piso y empieza otra vez.
 */
export function EscenaPasteleria() {
  const { g, u } = useIds()
  const filas = [
    { y: 82, personas: '10 personas', precio: 'Bs 120' },
    { y: 96, personas: '15 personas', precio: 'Bs 180' },
    { y: 110, personas: '20 personas', precio: 'Bs 240' },
  ]
  return (
    <Marco fondo="bg-gradient-to-b from-rose-100 via-pink-50 to-white">
      <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMax meet" className={svgBase}>
        <defs>
          <linearGradient id={g('pt')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff1f6" />
            <stop offset="1" stopColor="#f9cfe0" />
          </linearGradient>
          <linearGradient id={g('vt')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#db2777" />
            <stop offset="1" stopColor="#9d174d" />
          </linearGradient>
          <linearGradient id={g('vi')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff7fb" />
            <stop offset="1" stopColor="#fbd5e6" />
          </linearGradient>
          <linearGradient id={g('gl')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset=".5" stopColor="#fff" stopOpacity=".6" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={g('pd')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f1f5f9" />
            <stop offset="1" stopColor="#cbd5e1" />
          </linearGradient>
          <linearGradient id={g('tb')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4d5d75" />
            <stop offset="1" stopColor="#1e293b" />
          </linearGradient>
          <clipPath id={g('cv')}>
            <rect x="22" y="90" width="58" height="38" rx="3" />
          </clipPath>
        </defs>

        {/* plataforma: losa suave con su canto y la sombra de contacto de cada objeto */}
        <ellipse cx="150" cy="152" rx="140" ry="16" fill="#f0abc8" />
        <ellipse cx="150" cy="147" rx="140" ry="16" fill={u('pt')} />
        <ellipse cx="150" cy="144" rx="118" ry="10" fill="#fff" opacity=".35" />
        <ellipse className="esc-paste-sombra" cx="130" cy="146" rx="30" ry="4.4" fill="#831843" opacity=".14" />
        <ellipse cx="51" cy="147" rx="38" ry="4.4" fill="#831843" opacity=".12" />
        <ellipse cx="237" cy="147.5" rx="30" ry="3.6" fill="#831843" opacity=".12" />

        <g className="esc-paste-flota">
          {/* ---------- la vitrina (izquierda) ---------- */}
          <rect x="18" y="86" width="66" height="60" rx="5" fill={u('vt')} />
          <rect x="18" y="86" width="2.4" height="60" fill="#fff" opacity=".18" />
          <rect x="22" y="90" width="58" height="38" rx="3" fill={u('vi')} />
          <rect x="22" y="108" width="58" height="2.2" fill="#f9a8d4" />
          {[30, 42, 54, 66].map((x, i) => (
            <g key={x} transform={`translate(${x} 107.6)`}>
              <Cupcake crema={['#fbcfe8', '#fef3c7', '#fff', '#f9a8d4'][i]} papel={['#ec4899', '#a855f7', '#f59e0b', '#db2777'][i]} />
            </g>
          ))}
          {[32, 51, 70].map((x) => (
            <g key={x} transform={`translate(${x} 127.4)`}>
              <Tajada />
            </g>
          ))}
          {/* el brillo que cruza el vidrio */}
          <g clipPath={`url(#${g('cv')})`}>
            <g transform="translate(10 90)">
              <g className="esc-paste-brillo" style={v({ '--d': '84px' })}>
                <path d="M0 0H8L-4 38H-12Z" fill={u('gl')} />
              </g>
            </g>
          </g>
          <path d="M22 90H40L22 112Z" fill="#fff" opacity=".18" />
          <rect x="16" y="82.6" width="70" height="5" rx="2.5" fill="#831843" />
          <rect x="24" y="133" width="54" height="7" rx="2" fill="#831843" opacity=".35" />

          {/* el letrero sobre la vitrina */}
          <rect x="31" y="72" width="2" height="11" fill="#9d174d" />
          <rect x="69" y="72" width="2" height="11" fill="#9d174d" />
          <rect x="22" y="62" width="58" height="13" rx="6.5" fill="#fff" stroke="#f472b6" strokeWidth="1.2" />
          <text x="51" y="71" textAnchor="middle" fontSize="6.6" fontWeight="800" fill="#be185d" textLength="46" lengthAdjust="spacing">
            PASTELERÍA
          </text>

          {/* ---------- la torta en su pedestal (centro) ---------- */}
          <path d="M125.5 131H134.5L136 142H124Z" fill={u('pd')} />
          <ellipse cx="130" cy="143" rx="15" ry="3" fill="#cbd5e1" />
          <ellipse cx="130" cy="142.2" rx="15" ry="3" fill="#f1f5f9" />
          <ellipse cx="130" cy="130.6" rx="33" ry="3.8" fill="#cbd5e1" />
          <ellipse cx="130" cy="129.6" rx="33" ry="3.8" fill="#fff" />

          <Piso cx={130} base={129} w={54} h={22} cuerpo="#fbcfe8" />
          <g transform="translate(107 107.4)">
            <Frutilla />
          </g>
          <g transform="translate(153 107.4)">
            <Frutilla />
          </g>
          {/* los pisos que suma cada tamaño (pivote en su base) */}
          <g className="esc-paste-piso2">
            <Piso cx={130} base={107} w={38} h={17} cuerpo="#f9a8d4" />
          </g>
          <g className="esc-paste-piso3">
            <Piso cx={130} base={90} w={24} h={13} cuerpo="#fbcfe8" />
            <g transform="translate(122 77.4)">
              <Frutilla />
            </g>
          </g>
          {/* la vela: el extra que entra a la cuenta */}
          <g className="esc-paste-vela">
            <rect x="128.8" y="64" width="2.4" height="13" rx=".8" fill="#fff" />
            {[66, 70, 74].map((y) => (
              <rect key={y} x="128.8" y={y} width="2.4" height="1.5" fill="#f472b6" />
            ))}
            <g transform="translate(130 64)">
              <path className="esc-llama" d="M0 0C-2.4-1.8-2.3-5 0-8.2C2.3-5 2.4-1.8 0 0Z" fill="#f59e0b" />
              <path d="M0-.6C-1-1.4-1-3 0-4.6C1-3 1-1.4 0-.6Z" fill="#fef3c7" />
            </g>
          </g>
          {/* la venta: aro y destellos sobre la torta */}
          <ellipse className="esc-paste-aro" opacity="0" cx="130" cy="129" rx="22" ry="5" fill="none" stroke="#ec4899" strokeWidth="1.3" />
          <g transform="translate(110 70)">
            <path className="esc-paste-chispa" opacity="0" d={ESTRELLA} fill="#f9a8d4" />
          </g>
          <g transform="translate(152 62)">
            <path className="esc-paste-chispa" opacity="0" d={ESTRELLA} fill="#fbcfe8" style={{ animationDelay: '-6.35s' }} />
          </g>

          {/* las personas del tamaño elegido */}
          <circle cx="173" cy="100" r="10.5" fill="#fff" stroke="#f9a8d4" strokeWidth="1.2" />
          <circle cx="173" cy="93.6" r="1.6" fill="#f472b6" />
          <path d="M170.2 97.6a2.8 2.4 0 0 1 5.6 0Z" fill="#f472b6" />
          <text className="esc-paste-n10" opacity="0" x="173" y="105.4" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#9d174d">
            10
          </text>
          <text className="esc-paste-n15" opacity="0" x="173" y="105.4" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#9d174d">
            15
          </text>
          <text className="esc-paste-n20" x="173" y="105.4" textAnchor="middle" fontSize="7.4" fontWeight="800" fill="#9d174d">
            20
          </text>

          {/* ---------- la tablet con la tabla de tamaños (derecha) ---------- */}
          <path d="M230 140h14l3 7h-20z" fill={u('pd')} />
          <rect x="186" y="56" width="102" height="88" rx="7" fill={u('tb')} />
          <rect x="186.6" y="64" width="1.2" height="72" rx=".6" fill="#fff" opacity=".2" />
          <rect x="190" y="60" width="94" height="80" rx="4" fill="#fff" />
          <path d="M190 64a4 4 0 0 1 4-4h86a4 4 0 0 1 4 4v8h-94Z" fill="#fdf2f8" />
          <text x="196" y="68.8" fontSize="6.8" fontWeight="800" fill="#9d174d">
            Tamaños
          </text>
          <text x="278" y="68.8" textAnchor="end" fontSize="5.4" fontWeight="700" fill="#db2777">
            Torta de frutilla
          </text>
          {/* la marca del tamaño elegido: queda en 20 y el ciclo la mueve desde 10 */}
          <g className="esc-paste-marca">
            <rect x="193" y="103.5" width="88" height="12.5" rx="3.4" fill="#fce7f3" stroke="#ec4899" strokeWidth=".9" />
          </g>
          {filas.map((f) => (
            <g key={f.y}>
              <text x="198" y={f.y} fontSize="6" fontWeight="700" fill="#475569">
                {f.personas}
              </text>
              <text x="276" y={f.y} textAnchor="end" fontSize="6.2" fontWeight="800" fill="#9d174d">
                {f.precio}
              </text>
            </g>
          ))}
          <rect x="194" y="119" width="86" height=".8" fill="#fbcfe8" />
          {/* el extra con precio libre: primero el renglón vacío, después la vela */}
          <g className="esc-paste-extra-vacio" opacity="0">
            <rect x="193.4" y="123" width="87.2" height="11" rx="3" fill="none" stroke="#f9a8d4" strokeWidth=".8" strokeDasharray="2.4 1.8" />
            <text x="237" y="130.4" textAnchor="middle" fontSize="5.4" fontWeight="700" fill="#f472b6">
              + Agregar extra
            </text>
          </g>
          <g className="esc-paste-extra">
            <text x="198" y="130.6" fontSize="5.8" fontWeight="700" fill="#475569">
              + Vela con número
            </text>
            <text x="276" y="130.6" textAnchor="end" fontSize="6" fontWeight="800" fill="#9d174d">
              Bs 10
            </text>
          </g>
        </g>
      </svg>
      <Aviso etiqueta="Encargo · sáb 10:00" texto="Anticipo Bs 125" tono="rosa" />
    </Marco>
  )
}

/* ------------------------------------------------------------------ */
/*  MASCOTAS                                                           */
/* ------------------------------------------------------------------ */

/** Huella de pata con el centro en (0, 0). */
function Huella({ color = '#059669' }: { color?: string }) {
  return (
    <g fill={color}>
      <ellipse cx="0" cy="1" rx="2.4" ry="2" />
      <circle cx="-2.4" cy="-2" r=".95" />
      <circle cx="-.8" cy="-3.2" r=".95" />
      <circle cx=".9" cy="-3.2" r=".95" />
      <circle cx="2.5" cy="-2" r=".95" />
    </g>
  )
}

/** Frasco de champú con la base en (0, 0). */
function Champu({ cuerpo, tapa, valvula = false }: { cuerpo: string; tapa: string; valvula?: boolean }) {
  return (
    <g>
      <rect x="-4.2" y="-15" width="8.4" height="15" rx="2.2" fill={cuerpo} />
      {valvula ? (
        <>
          <rect x="-1.2" y="-19" width="2.4" height="4.4" fill={tapa} />
          <rect x="-1.2" y="-20.2" width="5" height="1.8" rx=".8" fill={tapa} />
        </>
      ) : (
        <rect x="-2.6" y="-17.6" width="5.2" height="3" rx="1" fill={tapa} />
      )}
      <rect x="-3" y="-10.4" width="6" height="6" rx="1" fill="#fff" opacity=".9" />
      <g transform="translate(0 -7.2) scale(.55)">
        <Huella color={cuerpo} />
      </g>
      <rect x="-3.4" y="-14" width="1.2" height="12.4" rx=".6" fill="#fff" opacity=".35" />
    </g>
  )
}

/**
 * Una estética de mascotas en tres cuartos: el celular del cliente con la reserva a la izquierda,
 * la bañera con el perro enjabonado al centro y el estante del pet shop a la derecha. La historia
 * (6,5 s, el ciclo del <Aviso>): el cliente elige las 10:00 y toca «Reservar», el celular confirma
 * que mandó el comprobante del anticipo y llega el aviso al negocio. Mientras, el perro mueve la
 * cola y las orejas bajo la ducha, suben burbujas y una pelota rebota en el estante.
 */
export function EscenaMascotas() {
  const { g, u } = useIds()
  const horas = [
    { x: 27, y: 92, h: '9:00' },
    { x: 47, y: 92, h: '10:00' },
    { x: 27, y: 102, h: '11:00' },
    { x: 47, y: 102, h: '15:00' },
  ]
  return (
    <Marco fondo="bg-gradient-to-b from-emerald-100 via-green-50 to-white">
      <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMax meet" className={svgBase}>
        <defs>
          <linearGradient id={g('pt')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0fdf4" />
            <stop offset="1" stopColor="#c8eed6" />
          </linearGradient>
          <linearGradient id={g('ph')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3f4e68" />
            <stop offset="1" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id={g('ba')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#cdeedb" />
          </linearGradient>
          <linearGradient id={g('pe')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f2c584" />
            <stop offset="1" stopColor="#d9a05a" />
          </linearGradient>
          <linearGradient id={g('ma')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d6a774" />
            <stop offset="1" stopColor="#a8723f" />
          </linearGradient>
          <linearGradient id={g('bo')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#e7c08f" />
            <stop offset="1" stopColor="#c99a62" />
          </linearGradient>
        </defs>

        {/* plataforma: losa suave con su canto y la sombra de contacto de cada objeto */}
        <ellipse cx="150" cy="152" rx="140" ry="16" fill="#9fd8b5" />
        <ellipse cx="150" cy="147" rx="140" ry="16" fill={u('pt')} />
        <ellipse cx="150" cy="144" rx="118" ry="10" fill="#fff" opacity=".35" />
        <ellipse className="esc-masc-sombra" cx="48" cy="147" rx="24" ry="3.6" fill="#064e3b" opacity=".13" />
        <ellipse cx="150" cy="148" rx="50" ry="4.6" fill="#064e3b" opacity=".13" />
        <ellipse cx="259" cy="147.5" rx="34" ry="4" fill="#064e3b" opacity=".12" />

        {/* las huellas que llegan al baño */}
        {[
          [80, 151, -12, 0],
          [88, 143, 12, 0.35],
          [96, 152, -12, 0.7],
        ].map(([x, y, giro, d]) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${90 + giro})`}>
            <g className="esc-masc-huella" style={{ animationDelay: `${d}s` }}>
              <Huella />
            </g>
          </g>
        ))}

        {/* ---------- el celular con la reserva (izquierda) ---------- */}
        <g className="esc-masc-tel">
          <rect x="20" y="50" width="52" height="90" rx="8" fill={u('ph')} />
          <rect x="20.7" y="60" width="1.2" height="70" rx=".6" fill="#fff" opacity=".2" />
          <rect x="23" y="53" width="46" height="84" rx="5.6" fill="#f7fbf8" />
          <path d="M23 58.6a5.6 5.6 0 0 1 5.6-5.6h34.8a5.6 5.6 0 0 1 5.6 5.6V65H23Z" fill="#059669" />
          <text x="46" y="61.4" textAnchor="middle" fontSize="5.2" fontWeight="800" fill="#fff">
            Reservá tu turno
          </text>
          <rect x="26" y="68.5" width="40" height="13" rx="3" fill="#fff" stroke="#d1fae5" strokeWidth=".8" />
          <circle cx="31.6" cy="75" r="3.6" fill="#d1fae5" />
          <g transform="translate(31.6 75.6) scale(.62)">
            <Huella />
          </g>
          <text x="37" y="77" fontSize="4.7" fontWeight="800" fill="#334155">
            Baño y corte
          </text>
          <text x="27" y="89" fontSize="4.6" fontWeight="700" fill="#64748b">
            Sábado 20
          </text>
          {horas.map((h) => (
            <g key={h.h}>
              <rect x={h.x} y={h.y} width="18" height="8" rx="2.4" fill="#fff" stroke="#bbf7d0" strokeWidth=".8" />
              <text x={h.x + 9} y={h.y + 5.6} textAnchor="middle" fontSize="4.6" fontWeight="700" fill="#475569">
                {h.h}
              </text>
            </g>
          ))}
          {/* las 10:00, elegidas */}
          <g className="esc-masc-hora">
            <rect x="47" y="92" width="18" height="8" rx="2.4" fill="#10b981" />
            <text x="56" y="97.6" textAnchor="middle" fontSize="4.6" fontWeight="800" fill="#fff">
              10:00
            </text>
          </g>
          {/* el anticipo con QR */}
          <rect x="27" y="112" width="10" height="10" rx="1" fill="#fff" stroke="#cbd5e1" strokeWidth=".6" />
          <path d="M28.4 113.4h2.6v2.6h-2.6zM33 113.4h2.6v2.6H33zM28.4 118h2.6v2.6h-2.6zM33.4 118.4h1v1h-1zM34.6 119.6h1v1h-1z" fill="#0f172a" />
          <text x="40" y="116.4" fontSize="4.4" fontWeight="700" fill="#64748b">
            Anticipo QR
          </text>
          <text x="40" y="121.8" fontSize="5.4" fontWeight="800" fill="#047857">
            Bs 30
          </text>
          <g className="esc-masc-boton">
            <rect x="26" y="126" width="40" height="8" rx="4" fill="#059669" />
            <text x="46" y="131.6" textAnchor="middle" fontSize="4.8" fontWeight="800" fill="#fff">
              Reservar
            </text>
          </g>
          <circle className="esc-masc-toque" opacity="0" cx="52" cy="130" r="4" fill="none" stroke="#34d399" strokeWidth="1.2" />
          {/* reservado: el comprobante ya salió para el negocio */}
          <g className="esc-masc-listo" opacity="0">
            <rect x="23" y="53" width="46" height="84" rx="5.6" fill="#f0fdf4" />
            <circle cx="46" cy="86" r="10" fill="#10b981" />
            <Tilde x={46} y={86} s={2} />
            <text x="46" y="106" textAnchor="middle" fontSize="6.2" fontWeight="800" fill="#065f46">
              ¡Reservado!
            </text>
            <text x="46" y="113.6" textAnchor="middle" fontSize="4.4" fontWeight="700" fill="#64748b">
              Comprobante enviado
            </text>
            <text x="46" y="120" textAnchor="middle" fontSize="4.4" fontWeight="700" fill="#64748b">
              Sáb 20 · 10:00
            </text>
          </g>
        </g>

        {/* ---------- la ducha ---------- */}
        <rect x="210" y="142" width="8" height="4" rx="1.4" fill="#94a3b8" />
        <path d="M214 143V62Q214 52 204 52H193" fill="none" stroke="#a5b4c3" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M214 143V62Q214 52 204 52H193" fill="none" stroke="#fff" strokeWidth="1" strokeLinecap="round" opacity=".45" />
        <g transform="translate(189 55) rotate(28)">
          <rect x="-1.6" y="-5" width="3.2" height="5" fill="#a5b4c3" />
          <ellipse cx="0" cy="0" rx="7.4" ry="2.6" fill="#cbd5e1" />
          <ellipse cx="0" cy=".6" rx="6.4" ry="1.6" fill="#94a3b8" />
        </g>
        {[
          [181, '0s'],
          [185, '-.35s'],
          [189, '-.7s'],
          [183, '-.9s'],
        ].map(([x, d]) => (
          <ellipse
            key={x as number}
            className="esc-masc-gota"
            cx={x as number}
            cy="62"
            rx=".9"
            ry="2"
            fill="#60a5fa"
            style={v({ '--dx': '-11px', animationDelay: d as string })}
          />
        ))}

        {/* ---------- la bañera con el perro (centro) ---------- */}
        {/* las patas de la bañera */}
        <path d="M113 138l-3 9h6l1-9Z" fill="#d4a24c" />
        <path d="M187 138l3 9h-6l-1-9Z" fill="#d4a24c" />
        {/* la cola, que asoma del agua */}
        <g className="esc-masc-cola">
          <path d="M180 106C182 98 186 94 191 90" fill="none" stroke="#e1a964" strokeWidth="4.2" strokeLinecap="round" />
        </g>
        {/* el perro: orejas, cabeza, hocico y la espuma del champú. Las orejas van con
            rotate() sin centro: `.escena svg *` ya gira cada pieza sobre su propia caja. */}
        <g className="esc-masc-cabeza">
          <g className="esc-masc-oreja-i">
            <ellipse cx="134.5" cy="86" rx="5.6" ry="11" transform="rotate(16)" fill="#a86a32" />
          </g>
          <g className="esc-masc-oreja-d">
            <ellipse cx="165.5" cy="86" rx="5.6" ry="11" transform="rotate(-16)" fill="#a86a32" />
          </g>
          <ellipse cx="150" cy="87" rx="17" ry="16" fill={u('pe')} />
          <ellipse cx="150" cy="95" rx="9.4" ry="6.6" fill="#fbe7c6" />
          <ellipse cx="150" cy="91.4" rx="3.2" ry="2.3" fill="#3b2414" />
          <ellipse cx="149" cy="90.8" rx="1" ry=".6" fill="#fff" opacity=".6" />
          <path d="M150 93.6v1.8M146.6 96q3.4 2.6 6.8 0" fill="none" stroke="#3b2414" strokeWidth=".9" strokeLinecap="round" />
          <path d="M148.4 96.6q1.6 4.2 3.2 0Z" fill="#f472b6" />
          <g className="esc-masc-ojo">
            <circle cx="143.4" cy="85" r="2.2" fill="#2b1a10" />
            <circle cx="156.6" cy="85" r="2.2" fill="#2b1a10" />
            <circle cx="144.1" cy="84.3" r=".7" fill="#fff" />
            <circle cx="157.3" cy="84.3" r=".7" fill="#fff" />
          </g>
          <circle cx="141" cy="72" r="5" fill="#fff" />
          <circle cx="149.6" cy="69.4" r="6" fill="#fff" />
          <circle cx="158.4" cy="72.4" r="4.8" fill="#fff" />
          <circle cx="153.4" cy="74.6" r="3.6" fill="#f0fdf4" />
          <circle cx="147.6" cy="67.6" r="1.4" fill="#e0f2fe" />
        </g>
        {/* el cuerpo de la bañera, el borde y la espuma */}
        <path d="M103 106H197L192 133Q190 140 182 140H118Q110 140 108 133Z" fill={u('ba')} />
        <path d="M110 112H190" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity=".8" />
        <rect x="99" y="101" width="102" height="6.4" rx="3.2" fill="#fff" stroke="#b7e4c7" strokeWidth=".8" />
        {[106, 114, 121, 129, 171, 178, 186, 194].map((x, i) => (
          <circle key={x} cx={x} cy={100.6 - (i % 2) * 1.4} r={[4.2, 5.2, 4, 4.6][i % 4]} fill="#fff" />
        ))}
        <circle cx="133.5" cy="101.6" r="3.6" fill="#fff" />
        <circle cx="166.5" cy="101.6" r="3.6" fill="#fff" />
        {/* las manos sobre el borde */}
        <ellipse cx="141" cy="102.6" rx="4.6" ry="3" fill="#e1a964" />
        <ellipse cx="159" cy="102.6" rx="4.6" ry="3" fill="#e1a964" />
        <path d="M139.6 101.2v2.4M142.4 101.2v2.4M157.6 101.2v2.4M160.4 101.2v2.4" stroke="#a86a32" strokeWidth=".6" strokeLinecap="round" />
        {/* burbujas que suben */}
        {[
          [118, '-3px', '0s', 3.2],
          [134, '4px', '-1.1s', 2.4],
          [150, '-5px', '-2.2s', 3.6],
          [166, '3px', '-.6s', 2.8],
          [182, '-4px', '-1.7s', 3],
          [126, '5px', '-2.7s', 2.2],
        ].map(([x, dx, d, r]) => (
          <circle
            key={x as number}
            className="esc-masc-burbuja"
            cx={x as number}
            cy="98"
            r={r as number}
            fill="#ecfdf5"
            fillOpacity=".5"
            stroke="#6ee7b7"
            strokeWidth=".7"
            style={v({ '--dx': dx as string, animationDelay: d as string })}
          />
        ))}

        {/* ---------- el estante del pet shop (derecha) ---------- */}
        <rect x="228" y="78" width="62" height="68" fill="#ecfdf5" />
        <rect x="226" y="76" width="4" height="70" rx="1" fill={u('ma')} />
        <rect x="288" y="76" width="4" height="70" rx="1" fill={u('ma')} />
        <rect x="224" y="74" width="70" height="4" rx="1.6" fill="#8a5a2b" />
        <rect x="228" y="103" width="62" height="3" fill={u('ma')} />
        <rect x="228" y="127" width="62" height="3" fill={u('ma')} />
        <rect x="228" y="130" width="62" height="16" fill="#d8b48a" />
        <rect x="252" y="135" width="14" height="3" rx="1.5" fill="#8a5a2b" opacity=".5" />
        {/* el cartel */}
        <rect x="236" y="60" width="46" height="12" rx="6" fill="#fff" stroke="#34d399" strokeWidth="1.1" />
        <text x="259" y="68.2" textAnchor="middle" fontSize="6.2" fontWeight="800" fill="#047857" textLength="34" lengthAdjust="spacing">
          PET SHOP
        </text>
        {/* repisa de arriba: champús y la pelota */}
        <g transform="translate(238 103)">
          <Champu cuerpo="#10b981" tapa="#065f46" valvula />
        </g>
        <g transform="translate(250 103)">
          <Champu cuerpo="#38bdf8" tapa="#0369a1" />
        </g>
        <g transform="translate(262 103)">
          <Champu cuerpo="#f472b6" tapa="#9d174d" />
        </g>
        <g className="esc-masc-pelota">
          <circle cx="279" cy="98.4" r="4.6" fill="#ef4444" />
          <path d="M274.6 97.4q4.4 2.4 8.8 0" fill="none" stroke="#fff" strokeWidth="1" />
          <circle cx="277.4" cy="96.6" r="1.1" fill="#fff" opacity=".55" />
        </g>
        {/* repisa de abajo: la bolsa de alimento y el hueso de juguete */}
        <path d="M233 127L235 108H255L257 127Z" fill={u('bo')} />
        <path d="M235 108H255L254.6 111H235.4Z" fill="#a8763f" opacity=".5" />
        <circle cx="245" cy="118" r="5" fill="#fff" opacity=".9" />
        <g transform="translate(245 118.6) scale(.8)">
          <Huella color="#b45309" />
        </g>
        <g transform="translate(274 122) rotate(-14)">
          <rect x="-8" y="-1.8" width="16" height="3.6" rx="1.4" fill="#fde68a" />
          <circle cx="-8" cy="-2.2" r="2.4" fill="#fde68a" />
          <circle cx="-8" cy="2.2" r="2.4" fill="#fde68a" />
          <circle cx="8" cy="-2.2" r="2.4" fill="#fde68a" />
          <circle cx="8" cy="2.2" r="2.4" fill="#fde68a" />
          <rect x="-6" y="-1.2" width="12" height="1" rx=".5" fill="#fff" opacity=".6" />
        </g>
      </svg>
      <Aviso etiqueta="Reserva · sáb 10:00" texto="Anticipo aprobado" tono="verde" />
    </Marco>
  )
}

/* ------------------------------------------------------------------ */
/*  FUNCIÓN: PEDIDOS POR ENCARGO (/rubros)                             */
/* ------------------------------------------------------------------ */

/** Pastilla de estado centrada en (cx, cy). */
function Pastilla({ cx, cy, ancho, texto, fondo, tinta, clase, oculta }: { cx: number; cy: number; ancho: number; texto: string; fondo: string; tinta: string; clase?: string; oculta?: boolean }) {
  return (
    <g className={clase} opacity={oculta ? 0 : undefined}>
      <rect x={cx - ancho / 2} y={cy - 5} width={ancho} height="10" rx="5" fill={fondo} />
      <text x={cx} y={cy + 2} textAnchor="middle" fontSize="5.4" fontWeight="800" fill={tinta}>
        {texto}
      </text>
    </g>
  )
}

/**
 * La agenda de pedidos de la pastelería en una tablet, la caja de la torta y el celular del
 * cliente. La historia (6,5 s): entra el pedido de Ana para el sábado con su anticipo y el
 * comprobante le llega por WhatsApp como imagen; pasan los días hasta el sábado, la torta se
 * entrega y el pedido pasa a «Entregado».
 */
export function EscenaFnPedidosTorta() {
  const { g, u } = useIds()
  const dias = [
    { x: 28, t: 'Jue 19' },
    { x: 62, t: 'Vie 20' },
    { x: 96, t: 'Sáb 21' },
  ]
  return (
    <Marco alto="h-40" fondo="bg-gradient-to-b from-pink-100 via-rose-50 to-white">
      <svg viewBox="0 0 320 150" preserveAspectRatio="xMidYMax meet" className={svgBase}>
        <defs>
          <linearGradient id={g('pt')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff1f6" />
            <stop offset="1" stopColor="#f6d3e2" />
          </linearGradient>
          <linearGradient id={g('tb')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4d5d75" />
            <stop offset="1" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id={g('pe')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#e2e8f0" />
            <stop offset="1" stopColor="#94a3b8" />
          </linearGradient>
          <linearGradient id={g('cj')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fbcfe8" />
            <stop offset="1" stopColor="#f472b6" />
          </linearGradient>
          <linearGradient id={g('gl')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".38" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* plataforma y sombras de contacto */}
        <ellipse cx="160" cy="137" rx="148" ry="12" fill="#ecb3cb" />
        <ellipse cx="160" cy="133" rx="148" ry="12" fill={u('pt')} />
        <ellipse cx="160" cy="130.5" rx="124" ry="7" fill="#fff" opacity=".35" />
        <ellipse cx="97" cy="131" rx="30" ry="3.6" fill="#831843" opacity=".13" />
        <ellipse className="esc-pedt-sombra" cx="205" cy="134.5" rx="20" ry="3.4" fill="#831843" opacity=".14" />
        <ellipse cx="264" cy="134.5" rx="24" ry="3.6" fill="#831843" opacity=".12" />

        <g className="esc-pedt-flota">
          {/* ---------- la tablet con los pedidos ---------- */}
          <path d="M89 118h16l3 9h-22z" fill={u('pe')} />
          <ellipse cx="97" cy="128.4" rx="22" ry="2.8" fill="#94a3b8" />
          <ellipse cx="97" cy="127.6" rx="22" ry="2.8" fill="#dbe3ee" />
          <rect x="18" y="38" width="158" height="80" rx="7" fill={u('tb')} />
          <rect x="18.6" y="46" width="1.2" height="64" rx=".6" fill="#fff" opacity=".2" />
          <rect x="22" y="42" width="150" height="72" rx="4" fill="#fff" />
          <path d="M22 46a4 4 0 0 1 4-4h142a4 4 0 0 1 4 4v8H22Z" fill="#fdf2f8" />
          <text x="28" y="50.6" fontSize="6.6" fontWeight="800" fill="#9d174d">
            Pedidos
          </text>
          {/* el calendario chiquito del encabezado */}
          <rect x="158" y="45" width="9" height="8" rx="1.4" fill="#fff" stroke="#f472b6" strokeWidth=".8" />
          <rect x="158" y="45" width="9" height="2.4" rx="1" fill="#f472b6" />

          {/* los días; la marca de «hoy» avanza hasta el sábado */}
          {dias.map((d) => (
            <g key={d.t}>
              <rect x={d.x} y="57" width="30" height="10" rx="3" fill="#fdf2f8" />
              <text x={d.x + 15} y="63.8" textAnchor="middle" fontSize="5.4" fontWeight="700" fill="#64748b">
                {d.t}
              </text>
            </g>
          ))}
          <g className="esc-pedt-hoy">
            <rect x="28" y="57" width="30" height="10" rx="3" fill="none" stroke="#ec4899" strokeWidth="1" />
            <rect x="38" y="68.6" width="10" height="1.4" rx=".7" fill="#ec4899" />
          </g>
          <g className="esc-pedt-punto">
            <circle cx="124" cy="58" r="3" fill="#ec4899" />
            <text x="124" y="59.9" textAnchor="middle" fontSize="4.4" fontWeight="800" fill="#fff">
              1
            </text>
          </g>

          {/* un pedido que ya estaba */}
          <rect x="27" y="73" width="140" height="16" rx="3" fill="#fff" stroke="#fce7f3" strokeWidth=".8" />
          <circle cx="34" cy="81" r="4.4" fill="#ede9fe" />
          <text x="34" y="83" textAnchor="middle" fontSize="5.5" fontWeight="800" fill="#6d28d9">
            L
          </text>
          <text x="41.5" y="79.4" fontSize="5" fontWeight="700" fill="#94a3b8">
            Lucía · vie 20 · 16:00
          </text>
          <text x="41.5" y="86.4" fontSize="5.8" fontWeight="800" fill="#334155">
            Torta 15 personas
          </text>
          <Pastilla cx={145} cy={81} ancho={36} texto="Bs 90 ✓" fondo="#fef3c7" tinta="#b45309" />

          {/* el pedido nuevo: entra con su anticipo y el sábado pasa a «Entregado» */}
          <g className="esc-pedt-fila">
            <rect x="27" y="92" width="140" height="16" rx="3" fill="#fff" stroke="#fce7f3" strokeWidth=".8" />
            <rect className="esc-pedt-flash" opacity="0" x="27" y="92" width="140" height="16" rx="3" fill="#dcfce7" stroke="#4ade80" strokeWidth=".9" />
            <circle cx="34" cy="100" r="4.4" fill="#fce7f3" />
            <text x="34" y="102" textAnchor="middle" fontSize="5.5" fontWeight="800" fill="#be185d">
              A
            </text>
            <text x="41.5" y="98.4" fontSize="5" fontWeight="700" fill="#94a3b8">
              Ana · sáb 21 · 10:00
            </text>
            <text x="41.5" y="105.4" fontSize="5.8" fontWeight="800" fill="#334155">
              Torta 20 personas
            </text>
            <Pastilla cx={145} cy={100} ancho={36} texto="Bs 125 ✓" fondo="#fef3c7" tinta="#b45309" clase="esc-pedt-anticipo" />
            <Pastilla cx={145} cy={100} ancho={36} texto="Entregado" fondo="#10b981" tinta="#fff" clase="esc-pedt-entregado" oculta />
          </g>
          <polygon points="22,42 56,42 22,74" fill={u('gl')} />

          {/* ---------- la caja de la torta ---------- */}
          <g className="esc-pedt-caja">
            <path d="M189 108l4-4h28l-4 4Z" fill="#fdf2f8" />
            <path d="M217 108l4-4v24l-4 4Z" fill="#db2777" />
            <rect x="189" y="108" width="28" height="24" fill={u('cj')} />
            <rect x="201.6" y="108" width="2.8" height="24" fill="#fff" opacity=".85" />
            <rect x="189" y="117.6" width="28" height="2.8" fill="#fff" opacity=".85" />
            <path d="M203 108c-4-5-9-4-7-1s5 1 7 1c2 0 5 2 7-1s-3-4-7 1Z" fill="#fff" />
            <rect x="189" y="108" width="1.6" height="24" fill="#fff" opacity=".3" />
          </g>
          <g transform="translate(192 98)">
            <path className="esc-pedt-chispa" opacity="0" d={ESTRELLA} fill="#f9a8d4" />
          </g>
          <g transform="translate(219 94)">
            <path className="esc-pedt-chispa" opacity="0" d={ESTRELLA} fill="#fbcfe8" style={{ animationDelay: '-6.3s' }} />
          </g>

          {/* ---------- el celular del cliente, con el comprobante como imagen ---------- */}
          <g>
            <rect x="236" y="30" width="58" height="98" rx="9" fill={u('tb')} />
            <rect x="236.7" y="40" width="1.2" height="76" rx=".6" fill="#fff" opacity=".2" />
            <rect x="239" y="33" width="52" height="92" rx="6.5" fill="#efe9df" />
            <path d="M239 39.5a6.5 6.5 0 0 1 6.5-6.5h39a6.5 6.5 0 0 1 6.5 6.5V46h-52Z" fill="#15803d" />
            <circle cx="246" cy="40" r="3.4" fill="#fce7f3" />
            <text x="246" y="41.8" textAnchor="middle" fontSize="4.4" fontWeight="800" fill="#be185d">
              P
            </text>
            <text x="251.4" y="42" fontSize="5.4" fontWeight="800" fill="#fff">
              Pastelería
            </text>
            <g className="esc-pedt-imagen">
              <rect x="242.6" y="50.6" width="40" height="56" rx="3" fill="#0f172a" opacity=".06" />
              <rect x="242" y="50" width="40" height="56" rx="3" fill="#fff" />
              <rect x="244" y="52" width="36" height="46" rx="2" fill="#fdf2f8" />
              <rect x="244" y="52" width="36" height="9" rx="2" fill="#ec4899" />
              <text x="262" y="58.4" textAnchor="middle" fontSize="4.8" fontWeight="800" fill="#fff">
                Pedido #12
              </text>
              {/* la torta dibujada en el comprobante */}
              <rect x="254" y="70" width="16" height="7" rx="1.4" fill="#f9a8d4" />
              <rect x="257" y="65" width="10" height="5.4" rx="1.2" fill="#fbcfe8" />
              <rect x="254" y="69.4" width="16" height="1.4" rx=".7" fill="#fff" />
              <rect x="257" y="64.6" width="10" height="1.2" rx=".6" fill="#fff" />
              <text x="262" y="83.4" textAnchor="middle" fontSize="4.2" fontWeight="700" fill="#64748b">
                Sáb 21 · 10:00
              </text>
              <text x="262" y="89" textAnchor="middle" fontSize="4.4" fontWeight="800" fill="#334155">
                20 personas
              </text>
              <text x="262" y="95.2" textAnchor="middle" fontSize="4.4" fontWeight="800" fill="#be185d">
                Anticipo Bs 125
              </text>
              <text x="279" y="103.6" textAnchor="end" fontSize="3.8" fill="#94a3b8">
                10:02 ✓✓
              </text>
            </g>
          </g>
        </g>
      </svg>
    </Marco>
  )
}
