"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";

const GLIWICE: [number, number] = [18.6714, 50.2945];

export default function PolandMap({
  className = "",
  label,
}: {
  className?: string;
  label?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <div
      className={`relative ${className}`}
      role="img"
      aria-label={label ?? "Mapa Polski — siedziba w Gliwicach"}
    >
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ center: [19.5, 52], scale: 2400 }}
        width={500}
        height={420}
        style={{ width: "100%", height: "auto" }}
      >
        <Geographies geography="/poland.geo.json">
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill="#ffffff"
                stroke="#000000"
                strokeWidth={1.2}
                style={{
                  default: { outline: "none" },
                  hover: { outline: "none", fill: "#fafafa" },
                  pressed: { outline: "none" },
                }}
              />
            ))
          }
        </Geographies>

        <Marker coordinates={GLIWICE}>
          {!reduce && (
            <>
              <motion.circle
                r={6}
                fill="none"
                stroke="#000000"
                strokeWidth={1.5}
                initial={{ scale: 1, opacity: 0.6 }}
                animate={{ scale: 4, opacity: 0 }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
              />
              <motion.circle
                r={6}
                fill="none"
                stroke="#000000"
                strokeWidth={1.5}
                initial={{ scale: 1, opacity: 0.6 }}
                animate={{ scale: 4, opacity: 0 }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: 1.2,
                }}
              />
            </>
          )}
          <circle r={5} fill="#000000" />
          <circle r={1.5} fill="#ffffff" />
          <text
            x={10}
            y={4}
            fontFamily="inherit"
            fontSize={11}
            fontWeight={700}
            fill="#000000"
          >
            Gliwice
          </text>
        </Marker>
      </ComposableMap>
    </div>
  );
}
