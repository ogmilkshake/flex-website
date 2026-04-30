"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";
import { geoMercator } from "d3-geo";

/* ─── Map config ─── */
const GEO_URL =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json";

const W = 800;
const H = 600;
const CENTER: [number, number] = [16.5, 50.5];
const SCALE = 1800;

/* PL, DE, CZ, SK — highlighted countries */
const MAIN = new Set(["616", "276", "203", "703"]);

/* ─── Locations ─── */
const HQ: [number, number] = [18.6714, 50.2945];

interface Loc {
  id: string;
  coords: [number, number];
  type: "city" | "airport";
  dist: string;
  time: string;
  labelDx: number;
  labelDy: number;
  anchor: "start" | "end" | "middle";
  curve: number;
}

const LOCS: Loc[] = [
  {
    id: "berlin",
    coords: [13.405, 52.52],
    type: "city",
    dist: "520 km",
    time: "~5 h",
    labelDx: -12,
    labelDy: -12,
    anchor: "end",
    curve: -1,
  },
  {
    id: "warszawa",
    coords: [21.0122, 52.2297],
    type: "city",
    dist: "300 km",
    time: "~3 h",
    labelDx: 12,
    labelDy: -12,
    anchor: "start",
    curve: 1,
  },
  {
    id: "wroclaw",
    coords: [17.0385, 51.1079],
    type: "city",
    dist: "200 km",
    time: "~2 h",
    labelDx: -12,
    labelDy: -12,
    anchor: "end",
    curve: -0.8,
  },
  {
    id: "ktw",
    coords: [19.08, 50.4743],
    type: "airport",
    dist: "30 km",
    time: "~30 min",
    labelDx: 10,
    labelDy: 4,
    anchor: "start",
    curve: 1.2,
  },
  {
    id: "krk",
    coords: [19.7848, 50.0777],
    type: "airport",
    dist: "100 km",
    time: "~45 min",
    labelDx: 12,
    labelDy: 4,
    anchor: "start",
    curve: 1.2,
  },
  {
    id: "praha",
    coords: [14.4378, 50.0755],
    type: "city",
    dist: "430 km",
    time: "~4.5 h",
    labelDx: -12,
    labelDy: 4,
    anchor: "end",
    curve: -1,
  },
];

/* ─── i18n ─── */
type MapI18n = {
  hq: string;
  names: Record<string, string>;
  subs: Record<string, string>;
  airport: string;
  city: string;
  from: string;
  travel: string;
};

const i18n: Record<string, MapI18n> = {
  pl: {
    hq: "GLIWICE",
    names: {
      berlin: "Berlin",
      warszawa: "Warszawa",
      wroclaw: "Wrocław",
      ktw: "Lotnisko Katowice",
      krk: "Lotnisko Kraków",
      praha: "Praga",
    },
    subs: { ktw: "Pyrzowice", krk: "Balice" },
    airport: "Port lotniczy",
    city: "Miasto",
    from: "od Gliwic",
    travel: "Dojazd",
  },
  en: {
    hq: "GLIWICE",
    names: {
      berlin: "Berlin",
      warszawa: "Warsaw",
      wroclaw: "Wrocław",
      ktw: "Katowice Airport",
      krk: "Kraków Airport",
      praha: "Prague",
    },
    subs: { ktw: "Pyrzowice", krk: "Balice" },
    airport: "Airport",
    city: "City",
    from: "from Gliwice",
    travel: "Travel time",
  },
  de: {
    hq: "GLIWICE",
    names: {
      berlin: "Berlin",
      warszawa: "Warschau",
      wroclaw: "Breslau",
      ktw: "Flughafen Katowice",
      krk: "Flughafen Kraków",
      praha: "Prag",
    },
    subs: { ktw: "Pyrzowice", krk: "Balice" },
    airport: "Flughafen",
    city: "Stadt",
    from: "ab Gliwice",
    travel: "Fahrzeit",
  },
  uk: {
    hq: "ҐЛІВІЦЕ",
    names: {
      berlin: "Берлін",
      warszawa: "Варшава",
      wroclaw: "Вроцлав",
      ktw: "Аеропорт Катовіце",
      krk: "Аеропорт Краків",
      praha: "Прага",
    },
    subs: { ktw: "Пижовіце", krk: "Баліце" },
    airport: "Аеропорт",
    city: "Місто",
    from: "від Ґлівіце",
    travel: "Час у дорозі",
  },
  fr: {
    hq: "GLIWICE",
    names: {
      berlin: "Berlin",
      warszawa: "Varsovie",
      wroclaw: "Wrocław",
      ktw: "Aéroport de Katowice",
      krk: "Aéroport de Cracovie",
      praha: "Prague",
    },
    subs: { ktw: "Pyrzowice", krk: "Balice" },
    airport: "Aéroport",
    city: "Ville",
    from: "de Gliwice",
    travel: "Trajet",
  },
  es: {
    hq: "GLIWICE",
    names: {
      berlin: "Berlín",
      warszawa: "Varsovia",
      wroclaw: "Wrocław",
      ktw: "Aeropuerto Katowice",
      krk: "Aeropuerto Cracovia",
      praha: "Praga",
    },
    subs: { ktw: "Pyrzowice", krk: "Balice" },
    airport: "Aeropuerto",
    city: "Ciudad",
    from: "desde Gliwice",
    travel: "Trayecto",
  },
  it: {
    hq: "GLIWICE",
    names: {
      berlin: "Berlino",
      warszawa: "Varsavia",
      wroclaw: "Wrocław",
      ktw: "Aeroporto Katowice",
      krk: "Aeroporto Cracovia",
      praha: "Praga",
    },
    subs: { ktw: "Pyrzowice", krk: "Balice" },
    airport: "Aeroporto",
    city: "Città",
    from: "da Gliwice",
    travel: "Viaggio",
  },
  nl: {
    hq: "GLIWICE",
    names: {
      berlin: "Berlijn",
      warszawa: "Warschau",
      wroclaw: "Wrocław",
      ktw: "Luchthaven Katowice",
      krk: "Luchthaven Krakau",
      praha: "Praag",
    },
    subs: { ktw: "Pyrzowice", krk: "Balice" },
    airport: "Luchthaven",
    city: "Stad",
    from: "vanaf Gliwice",
    travel: "Reistijd",
  },
  ru: {
    hq: "ГЛИВИЦЕ",
    names: {
      berlin: "Берлин",
      warszawa: "Варшава",
      wroclaw: "Вроцлав",
      ktw: "Аэропорт Катовице",
      krk: "Аэропорт Краков",
      praha: "Прага",
    },
    subs: { ktw: "Пыжовице", krk: "Балице" },
    airport: "Аэропорт",
    city: "Город",
    from: "от Гливице",
    travel: "Время в пути",
  },
};

function getI18n(lang: string): MapI18n {
  return i18n[lang] ?? i18n.en!;
}

/* ─── Projection (mirrors ComposableMap) ─── */
const proj = geoMercator()
  .center(CENTER)
  .scale(SCALE)
  .translate([W / 2, H / 2]);

function xy(c: [number, number]): [number, number] {
  const p = proj(c);
  return p ? [p[0], p[1]] : [0, 0];
}

function arc(from: [number, number], to: [number, number], dir: number) {
  const [x1, y1] = xy(from);
  const [x2, y2] = xy(to);
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const f = len < 40 ? 0.6 : len < 80 ? 0.4 : 0.22;
  const off = len * f * dir;
  const cx = (x1 + x2) / 2 + (-dy / len) * off;
  const cy = (y1 + y2) / 2 + (dx / len) * off;
  return `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`;
}

/* ─── Animated pulse arc ─── */
function PulseLine({
  d,
  delay,
  active,
  reduce,
}: {
  d: string;
  delay: number;
  active: boolean;
  reduce: boolean;
}) {
  const ref = useRef<SVGPathElement>(null);
  const [len, setLen] = useState(0);

  useEffect(() => {
    if (ref.current) setLen(ref.current.getTotalLength());
  }, [d]);

  const seg = len * 0.3;

  return (
    <g>
      <path ref={ref} d={d} fill="none" stroke="none" />
      <path
        d={d}
        fill="none"
        stroke="#000"
        strokeWidth={active ? 1.6 : 1}
        opacity={active ? 0.35 : 0.15}
        strokeLinecap="round"
        style={{ transition: "opacity 0.3s, stroke-width 0.3s" }}
      />
      {!reduce && len > 0 && (
        <motion.path
          d={d}
          fill="none"
          stroke="#000"
          strokeWidth={1.5}
          strokeLinecap="round"
          opacity={0.45}
          style={{ strokeDasharray: `${seg} ${len}` }}
          initial={{ strokeDashoffset: len + seg }}
          animate={{ strokeDashoffset: -seg }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: "linear",
            delay,
            repeatDelay: 0.8,
          }}
        />
      )}
    </g>
  );
}

/* ─── Component ─── */
export default function CentralEuropeMap({
  className = "",
  lang = "pl",
}: {
  className?: string;
  lang?: string;
}) {
  const reduce = useReducedMotion() ?? false;
  const [hovered, setHovered] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const t = getI18n(lang);

  useEffect(() => setMounted(true), []);

  const hovLoc = LOCS.find((l) => l.id === hovered);

  const tipPos = useMemo(() => {
    if (!hovLoc) return { left: "0%", top: "0%" };
    const [px, py] = xy(hovLoc.coords);
    return {
      left: `${(px / W) * 100}%`,
      top: `${(py / H) * 100}%`,
    };
  }, [hovLoc]);

  return (
    <div
      className={`relative ${className}`}
      role="img"
      aria-label={`${t.hq} — HQ`}
    >
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ center: CENTER, scale: SCALE }}
        width={W}
        height={H}
        style={{ width: "100%", height: "auto" }}
      >
        {/* Fill pass — no stroke, avoids doubled shared borders */}
        <Geographies geography={GEO_URL}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill={MAIN.has(geo.id) ? "#ffffff" : "#f7f7f7"}
                stroke="none"
                style={{
                  default: { outline: "none" },
                  hover: { outline: "none" },
                  pressed: { outline: "none" },
                }}
              />
            ))
          }
        </Geographies>

        {/* Stroke pass — uniform borders */}
        <Geographies geography={GEO_URL}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography
                key={`b-${geo.rsmKey}`}
                geography={geo}
                fill="none"
                stroke={MAIN.has(geo.id) ? "#000000" : "#aaaaaa"}
                strokeWidth={MAIN.has(geo.id) ? 0.8 : 0.4}
                strokeLinejoin="round"
                style={{
                  default: { outline: "none" },
                  hover: { outline: "none" },
                  pressed: { outline: "none" },
                }}
              />
            ))
          }
        </Geographies>

        {/* Arcs from Gliwice (client-only to avoid hydration mismatch) */}
        {mounted &&
          LOCS.map((loc, i) => (
            <PulseLine
              key={loc.id}
              d={arc(HQ, loc.coords, loc.curve)}
              delay={i * 0.6}
              active={hovered === loc.id}
              reduce={reduce}
            />
          ))}

        {/* HQ marker — Gliwice */}
        <Marker coordinates={HQ}>
          {!reduce && (
            <motion.circle
              r={4}
              fill="none"
              stroke="#000"
              strokeWidth={1}
              initial={{ scale: 1, opacity: 0.5 }}
              animate={{ scale: 3, opacity: 0 }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          )}
          <circle r={5} fill="#000" />
          <circle r={1.8} fill="#fff" />
          <text
            x={-12}
            y={-10}
            fontFamily="inherit"
            fontSize={13}
            fontWeight={800}
            fill="#000"
            textAnchor="end"
          >
            {t.hq}
          </text>
          <text
            x={-12}
            y={-22}
            fontFamily="inherit"
            fontSize={7}
            fontWeight={600}
            fill="#4b4b4b"
            textAnchor="end"
            letterSpacing="0.12em"
          >
            HQ
          </text>
        </Marker>

        {/* Destination markers */}
        {LOCS.map((loc) => {
          const isHov = hovered === loc.id;
          const name = t.names[loc.id] ?? loc.id;
          return (
            <Marker
              key={loc.id}
              coordinates={loc.coords}
              onMouseEnter={() => setHovered(loc.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() =>
                setHovered((prev) => (prev === loc.id ? null : loc.id))
              }
              style={{
                default: { cursor: "pointer" },
                hover: { cursor: "pointer" },
                pressed: {},
              }}
            >
              <circle r={16} fill="transparent" />
              <motion.circle
                r={3}
                fill="#000"
                animate={{ scale: isHov ? 1.4 : 1 }}
                transition={{ duration: 0.2 }}
              />
              <text
                dx={loc.labelDx}
                dy={loc.labelDy}
                fontFamily="inherit"
                fontSize={10}
                fontWeight={600}
                fill="#000"
                textAnchor={loc.anchor}
              >
                {loc.type === "airport" ? `✈  ${name}` : name}
              </text>
            </Marker>
          );
        })}
      </ComposableMap>

      {/* Tooltip on hover */}
      <AnimatePresence>
        {hovLoc && (
          <motion.div
            key={hovLoc.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full"
            style={{ ...tipPos, marginTop: "-22px" }}
          >
            <div className="bg-black text-white rounded-xl px-4 py-3 shadow-floating whitespace-nowrap">
              <p className="font-bold text-[13px]">
                {t.names[hovLoc.id]}
              </p>
              {t.subs[hovLoc.id] && (
                <p className="text-white/50 text-[11px]">
                  {t.subs[hovLoc.id]}
                </p>
              )}
              <p className="text-white/70 text-[12px] mt-1">
                {hovLoc.type === "airport" ? t.airport : t.city} ·{" "}
                {hovLoc.dist} {t.from}
              </p>
              <p className="text-white/70 text-[12px]">
                {t.travel}: {hovLoc.time}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
