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
/* HQ: Training Center, Żory */
const HQ: [number, number] = [18.7036, 49.987];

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
    dist: "590 km",
    time: "~6 h",
    labelDx: -12,
    labelDy: -12,
    anchor: "end",
    curve: -1,
  },
  {
    id: "warszawa",
    coords: [21.0122, 52.2297],
    type: "city",
    dist: "375 km",
    time: "~4 h",
    labelDx: 12,
    labelDy: -12,
    anchor: "start",
    curve: -1.2,
  },
  {
    id: "ktw",
    coords: [19.08, 50.4743],
    type: "airport",
    dist: "80 km",
    time: "~1 h",
    labelDx: 8,
    labelDy: -10,
    anchor: "start",
    curve: 0.5,
  },
  {
    id: "krk",
    coords: [19.7848, 50.0777],
    type: "airport",
    dist: "115 km",
    time: "~1 h 30 min",
    labelDx: 8,
    labelDy: -10,
    anchor: "start",
    curve: 0.5,
  },
  {
    id: "praha",
    coords: [14.4378, 50.0755],
    type: "city",
    dist: "310 km",
    time: "~3.5 h",
    labelDx: -12,
    labelDy: 4,
    anchor: "end",
    curve: -1,
  },
  {
    id: "bratyslawa",
    coords: [17.1077, 48.1486],
    type: "city",
    dist: "270 km",
    time: "~3 h",
    labelDx: -12,
    labelDy: 4,
    anchor: "end",
    curve: -0.8,
  },
  {
    id: "lwow",
    coords: [24.0297, 49.8397],
    type: "city",
    dist: "580 km",
    time: "~7 h",
    labelDx: 12,
    labelDy: 4,
    anchor: "start",
    curve: 1,
  },
];

/* ─── i18n ─── */
type MapI18n = {
  hq: string;
  hqKicker: string;
  names: Record<string, string>;
  subs: Record<string, string>;
  airport: string;
  city: string;
  from: string;
  travel: string;
};

const i18n: Record<string, MapI18n> = {
  pl: {
    hq: "ŻORY",
    hqKicker: "Centrum szkoleń",
    names: {
      berlin: "Berlin",
      warszawa: "Warszawa",
      ktw: "Lotnisko Katowice",
      krk: "Lotnisko Kraków",
      praha: "Praga",
      bratyslawa: "Bratysława",
      lwow: "Lwów",
    },
    subs: { ktw: "Pyrzowice", krk: "Balice" },
    airport: "Port lotniczy",
    city: "Miasto",
    from: "od Żor",
    travel: "Dojazd",
  },
  en: {
    hq: "ŻORY",
    hqKicker: "Training center",
    names: {
      berlin: "Berlin",
      warszawa: "Warsaw",
      ktw: "Katowice Airport",
      krk: "Kraków Airport",
      praha: "Prague",
      bratyslawa: "Bratislava",
      lwow: "Lviv",
    },
    subs: { ktw: "Pyrzowice", krk: "Balice" },
    airport: "Airport",
    city: "City",
    from: "from Żory",
    travel: "Travel time",
  },
  de: {
    hq: "ŻORY",
    hqKicker: "Schulungszentrum",
    names: {
      berlin: "Berlin",
      warszawa: "Warschau",
      ktw: "Flughafen Katowice",
      krk: "Flughafen Kraków",
      praha: "Prag",
      bratyslawa: "Bratislava",
      lwow: "Lwiw",
    },
    subs: { ktw: "Pyrzowice", krk: "Balice" },
    airport: "Flughafen",
    city: "Stadt",
    from: "ab Żory",
    travel: "Fahrzeit",
  },
  uk: {
    hq: "ЖОРИ",
    hqKicker: "Навчальний центр",
    names: {
      berlin: "Берлін",
      warszawa: "Варшава",
      ktw: "Аеропорт Катовіце",
      krk: "Аеропорт Краків",
      praha: "Прага",
      bratyslawa: "Братислава",
      lwow: "Львів",
    },
    subs: { ktw: "Пижовіце", krk: "Баліце" },
    airport: "Аеропорт",
    city: "Місто",
    from: "від Жор",
    travel: "Час у дорозі",
  },
  fr: {
    hq: "ŻORY",
    hqKicker: "Centre de formation",
    names: {
      berlin: "Berlin",
      warszawa: "Varsovie",
      ktw: "Aéroport de Katowice",
      krk: "Aéroport de Cracovie",
      praha: "Prague",
      bratyslawa: "Bratislava",
      lwow: "Lviv",
    },
    subs: { ktw: "Pyrzowice", krk: "Balice" },
    airport: "Aéroport",
    city: "Ville",
    from: "de Żory",
    travel: "Trajet",
  },
  es: {
    hq: "ŻORY",
    hqKicker: "Centro de formación",
    names: {
      berlin: "Berlín",
      warszawa: "Varsovia",
      ktw: "Aeropuerto Katowice",
      krk: "Aeropuerto Cracovia",
      praha: "Praga",
      bratyslawa: "Bratislava",
      lwow: "Leópolis",
    },
    subs: { ktw: "Pyrzowice", krk: "Balice" },
    airport: "Aeropuerto",
    city: "Ciudad",
    from: "desde Żory",
    travel: "Trayecto",
  },
  it: {
    hq: "ŻORY",
    hqKicker: "Centro di formazione",
    names: {
      berlin: "Berlino",
      warszawa: "Varsavia",
      ktw: "Aeroporto Katowice",
      krk: "Aeroporto Cracovia",
      praha: "Praga",
      bratyslawa: "Bratislava",
      lwow: "Leopoli",
    },
    subs: { ktw: "Pyrzowice", krk: "Balice" },
    airport: "Aeroporto",
    city: "Città",
    from: "da Żory",
    travel: "Viaggio",
  },
  nl: {
    hq: "ŻORY",
    hqKicker: "Trainingscentrum",
    names: {
      berlin: "Berlijn",
      warszawa: "Warschau",
      ktw: "Luchthaven Katowice",
      krk: "Luchthaven Krakau",
      praha: "Praag",
      bratyslawa: "Bratislava",
      lwow: "Lviv",
    },
    subs: { ktw: "Pyrzowice", krk: "Balice" },
    airport: "Luchthaven",
    city: "Stad",
    from: "vanaf Żory",
    travel: "Reistijd",
  },
  ru: {
    hq: "ЖОРЫ",
    hqKicker: "Учебный центр",
    names: {
      berlin: "Берлин",
      warszawa: "Варшава",
      ktw: "Аэропорт Катовице",
      krk: "Аэропорт Краков",
      praha: "Прага",
      bratyslawa: "Братислава",
      lwow: "Львов",
    },
    subs: { ktw: "Пыжовице", krk: "Балице" },
    airport: "Аэропорт",
    city: "Город",
    from: "от Жор",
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
            duration: 3.2,
            repeat: Infinity,
            ease: "linear",
            delay,
            repeatDelay: 6,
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
  const isHqHovered = hovered === "hq";

  const tipPos = useMemo(() => {
    const coords = isHqHovered ? HQ : hovLoc?.coords;
    if (!coords) return { left: "0%", top: "0%" };
    const [px, py] = xy(coords);
    return {
      left: `${(px / W) * 100}%`,
      top: `${(py / H) * 100}%`,
    };
  }, [hovLoc, isHqHovered]);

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

        {/* Arcs from Żory (client-only to avoid hydration mismatch).
            Skip KTW/KRK — pinezki lotnisk są zbyt blisko HQ, łuki nachodziłyby na etykiety. */}
        {mounted &&
          LOCS.filter((l) => l.id !== "ktw" && l.id !== "krk").map(
            (loc, i) => (
            <PulseLine
              key={loc.id}
              d={arc(HQ, loc.coords, loc.curve)}
              delay={i * 1.5}
              active={hovered === loc.id}
              reduce={reduce}
            />
          ))}

        {/* HQ marker — Żory */}
        <Marker
          coordinates={HQ}
          onMouseEnter={() => setHovered("hq")}
          onMouseLeave={() => setHovered(null)}
          onClick={() =>
            setHovered((prev) => (prev === "hq" ? null : "hq"))
          }
          style={{
            default: { cursor: "pointer" },
            hover: { cursor: "pointer" },
            pressed: {},
          }}
        >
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
          <circle r={16} fill="transparent" />
          <circle r={5} fill="#000" />
          <circle r={1.8} fill="#fff" />
          <text
            x={0}
            y={14}
            fontFamily="inherit"
            fontSize={7}
            fontWeight={800}
            fill="#000"
            textAnchor="middle"
            paintOrder="stroke"
            stroke="#fff"
            strokeWidth={4}
            strokeLinejoin="round"
          >
            {t.hq}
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
                fontSize={6.5}
                fontWeight={600}
                fill="#000"
                textAnchor={loc.anchor}
                paintOrder="stroke"
                stroke="#fff"
                strokeWidth={5}
                strokeLinejoin="round"
              >
                {loc.type === "airport" ? `✈  ${name}` : name}
              </text>
            </Marker>
          );
        })}
      </ComposableMap>

      {/* Tooltip on hover */}
      <AnimatePresence>
        {isHqHovered && (
          <motion.div
            key="hq"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full"
            style={{ ...tipPos, marginTop: "-22px" }}
          >
            <div className="bg-black text-white rounded-xl px-4 py-3 shadow-floating whitespace-nowrap">
              <p className="font-bold text-[13px]">{t.hq}</p>
              <p className="text-white/70 text-[12px] mt-1">{t.hqKicker}</p>
            </div>
          </motion.div>
        )}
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
