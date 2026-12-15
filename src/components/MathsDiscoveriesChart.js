"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceDot,
  ResponsiveContainer,
} from "recharts";

/*
  VISUAL: math problems resolved per year, 1975 to 2026 (Math Is Cooked section)
  ------------------------------------------------------------------
  Data: Damon Binder, "Quantifying the mathocalypse" (2 Dec 2026),
  defensesindepth.bio/quantifying-the-mathocalypse. Pulled 2026-12-11 from the
  dataset embedded in the post's interactive chart. Each year takes the 100
  most-studied problems still open at the start of that year (ranked by how many
  papers name them) and counts how many were resolved that year.

  2026 includes results that are claimed but not yet checked, so those are drawn
  as outlined bars. "Checked" = accepted by experts or verified by computer (Lean).
  The "Von Neumann singularity" label is Ethan Mollick's description of math
  (x.com/emollick/status/2130195896524836962, 8 Dec 2026). Binder doesn't use it.
*/

const PEOPLE = "#3b82f6";
const AI = "#d18a1c";
const SURFACE = "#1a1a1a";

// [year, problem, resolved by (people | ai | both), status (accepted | machine | claimed)]
const RESOLVED = [
  [1975, "Blattner conjecture", "people", "accepted"],
  [1976, "Four color theorem", "people", "accepted"],
  [1976, "Serre problem on projective modules", "people", "accepted"],
  [1977, "Singular cardinals hypothesis", "people", "accepted"],
  [1978, "Smith conjecture", "people", "accepted"],
  [1980, "Van der Waerden conjecture (permanents)", "people", "accepted"],
  [1980, "Normal Moore space conjecture", "people", "accepted"],
  [1981, "Littlewood conjecture (L1 norm)", "people", "accepted"],
  [1982, "Segal conjecture", "people", "accepted"],
  [1983, "Classification of finite simple groups", "people", "accepted"],
  [1983, "Mordell conjecture", "people", "accepted"],
  [1983, "Gauss class number problem", "people", "accepted"],
  [1984, "Bieberbach conjecture", "people", "accepted"],
  [1984, "Mertens conjecture", "people", "accepted"],
  [1984, "Iwasawa main conjecture", "people", "accepted"],
  [1984, "Yamabe problem", "people", "accepted"],
  [1985, "Ehrenfeucht conjecture", "people", "accepted"],
  [1985, "Brauer-Thrall conjectures", "people", "accepted"],
  [1986, "Schottky problem", "people", "accepted"],
  [1989, "Projective plane of order 10", "people", "accepted"],
  [1989, "Restricted Burnside problem", "people", "accepted"],
  [1991, "Frobenius conjecture (solutions of x^n = 1)", "people", "accepted"],
  [1991, "Dulac problem", "people", "accepted"],
  [1992, "Keller conjecture (cube tilings)", "people", "accepted"],
  [1993, "Borsuk conjecture", "people", "accepted"],
  [1994, "Fermat's last theorem", "people", "accepted"],
  [1998, "Gromov-Lawson-Rosenberg conjecture", "people", "accepted"],
  [1998, "Kepler conjecture", "people", "accepted"],
  [1998, "Isomorphism problem for integral group rings", "people", "accepted"],
  [1999, "Taniyama-Shimura conjecture", "people", "accepted"],
  [2000, "Macdonald conjectures", "people", "accepted"],
  [2001, "Kato square root problem", "people", "accepted"],
  [2002, "Strong perfect graph conjecture", "people", "accepted"],
  [2002, "Catalan conjecture", "people", "accepted"],
  [2003, "Poincaré conjecture", "people", "accepted"],
  [2003, "Geometrization conjecture", "people", "accepted"],
  [2003, "Property P conjecture", "people", "accepted"],
  [2008, "Serre modularity conjecture", "people", "accepted"],
  [2008, "Fundamental lemma", "people", "accepted"],
  [2008, "Bloch-Kato conjecture (norm residue)", "people", "accepted"],
  [2008, "Quillen-Lichtenbaum conjecture", "people", "accepted"],
  [2012, "AGT conjecture", "people", "accepted"],
  [2013, "Lusztig conjecture", "people", "accepted"],
  [2013, "Kadison-Singer problem", "people", "accepted"],
  [2013, "Ternary Goldbach conjecture", "people", "accepted"],
  [2016, "Stanley depth conjecture", "people", "accepted"],
  [2016, "Direct summand conjecture", "people", "accepted"],
  [2017, "Zassenhaus conjecture", "people", "accepted"],
  [2019, "Thompson conjecture", "people", "accepted"],
  [2020, "Connes embedding problem", "people", "accepted"],
  [2020, "Brumer-Stark conjecture", "people", "accepted"],
  [2021, "André-Oort conjecture", "people", "accepted"],
  [2023, "McKay conjecture", "people", "accepted"],
  [2024, "Slicing conjecture", "people", "accepted"],
  [2026, "Riemann hypothesis", "both", "machine"],
  [2026, "Exponential time hypothesis", "ai", "machine"],
  [2026, "Unique games conjecture", "ai", "machine"],
  [2026, "Strong exponential time hypothesis", "ai", "machine"],
  [2026, "Jacobian conjecture", "ai", "accepted"],
  [2026, "Baum-Connes conjecture", "ai", "claimed"],
  [2026, "Navier-Stokes regularity", "ai", "machine"],
  [2026, "Penrose inequality", "ai", "claimed"],
  [2026, "Hadwiger conjecture (graph coloring)", "ai", "machine"],
  [2026, "Zauner's conjecture", "both", "machine"],
  [2026, "Lindelöf hypothesis", "both", "machine"],
  [2026, "Alperin weight conjecture", "ai", "claimed"],
  [2026, "Landau-Siegel zero problem", "ai", "accepted"],
  [2026, "Yau-Tian-Donaldson conjecture", "people", "claimed"],
  [2026, "Restriction conjecture", "ai", "machine"],
  [2026, "Simple stochastic games in P", "ai", "claimed"],
  [2026, "Matrix multiplication exponent", "ai", "claimed"],
  [2026, "Finite-time blowup for 3D Euler", "ai", "machine"],
  [2026, "Kakeya conjecture", "ai", "machine"],
  [2026, "Finitistic dimension conjecture", "ai", "machine"],
  [2026, "Bloch conjecture (zero-cycles)", "ai", "claimed"],
  [2026, "Cycle double cover conjecture", "ai", "machine"],
  [2026, "Parity game problem", "ai", "claimed"],
  [2026, "Auslander-Reiten conjecture", "ai", "machine"],
  [2026, "Falconer distance conjecture", "ai", "claimed"],
  [2026, "Trace reconstruction problem", "ai", "machine"],
  [2026, "Amenability of Thompson's group F", "ai", "accepted"],
  [2026, "Köthe conjecture", "ai", "accepted"],
  [2026, "Cancellation problem (Zariski)", "ai", "machine"],
  [2026, "Abundance conjecture", "ai", "claimed"],
  [2026, "Artin primitive root conjecture", "ai", "claimed"],
  [2026, "De Giorgi conjecture", "ai", "claimed"],
];

const BY = { people: "People", ai: "AI", both: "People with AI" };
const STATUS = { accepted: "Accepted", machine: "Checked by computer", claimed: "Claimed, not yet checked" };

const DATA = Array.from({ length: 2026 - 1975 + 1 }, (_, i) => {
  const year = 1975 + i;
  const items = RESOLVED.filter((r) => r[0] === year);
  const count = (human, claimed) =>
    items.filter((r) => (r[2] === "people") === human && (r[3] === "claimed") === claimed).length;
  return {
    year,
    items,
    people: count(true, false),
    peopleClaimed: count(true, true),
    ai: count(false, false),
    aiClaimed: count(false, true),
  };
});

const YearTooltip = ({ active, payload }) => {
  if (!(active && payload && payload.length)) return null;
  const p = payload[0].payload;
  const total = p.items.length;
  return (
    <div style={{ background: "rgba(26,26,26,0.98)", padding: "12px", border: "1px solid #666", borderRadius: "8px", maxWidth: 260, fontSize: 13, color: "#f0f0f0" }}>
      <div style={{ fontWeight: "bold", color: "#ffffff" }}>{p.year}: {total} resolved</div>
      {p.year === 2026 ? (
        <>
          <div style={{ marginTop: 4 }}>AI or people with AI, checked: {p.ai}</div>
          <div>AI, claimed but not yet checked: {p.aiClaimed}</div>
          <div>People only, claimed but not yet checked: {p.peopleClaimed}</div>
        </>
      ) : (
        p.items.map((r) => <div key={r[1]} style={{ marginTop: 4 }}>{r[1]}</div>)
      )}
    </div>
  );
};

const SingularityLabel = ({ viewBox }) => {
  const x = viewBox.x + viewBox.width / 2;
  const y = viewBox.y + viewBox.height / 2;
  return (
    <g>
      <line x1={x - 34} x2={x - 10} y1={y + 12} y2={y + 12} stroke="#f0f0f0" strokeWidth={1.5} />
      <path d={`M${x - 15} ${y + 8} L${x - 10} ${y + 12} L${x - 15} ${y + 16}`} fill="none" stroke="#f0f0f0" strokeWidth={1.5} />
      <text x={x - 40} y={y + 16} textAnchor="end" fill="#ffffff" fontSize={14} fontWeight="bold">Von Neumann singularity</text>
      <text x={x - 40} y={y + 34} textAnchor="end" fill="#ccc" fontSize={12}>32 resolved in 2026</text>
    </g>
  );
};

const Key = ({ color, outlined, children }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
    <span style={{ width: 11, height: 11, boxSizing: "border-box", borderRadius: 2, border: `1.5px solid ${color}`, background: outlined ? "transparent" : color }} />
    {children}
  </span>
);

export const MathsDiscoveriesChart = () => (
  <div style={{ background: SURFACE, padding: "30px 20px", borderRadius: "12px", margin: "30px 0", boxShadow: "0 4px 6px rgba(0,0,0,0.3)" }}>
    <h3 style={{ color: "white", textAlign: "center", marginTop: 0, marginBottom: "6px", fontSize: "20px" }}>
      Famous math problems resolved each year
    </h3>
    <div style={{ color: "#f0f0f0", textAlign: "center", marginBottom: "16px", fontSize: "13px" }}>
      How many of the 100 most-studied open problems were proved, disproved or otherwise settled
    </div>

    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={DATA} margin={{ top: 10, right: 12, bottom: 10, left: 0 }} barCategoryGap={2}>
        <CartesianGrid vertical={false} stroke="#333" />
        <XAxis dataKey="year" ticks={[1975, 1985, 1995, 2005, 2015, 2026]} interval={0} stroke="#999" tick={{ fontSize: 12, fill: "#999" }} />
        <YAxis domain={[0, 35]} ticks={[0, 10, 20, 30]} stroke="#999" tick={{ fontSize: 12, fill: "#999" }} width={34} />
        <Tooltip content={<YearTooltip />} cursor={{ fill: "rgba(255,255,255,0.08)" }} />
        <Bar dataKey="people" stackId="a" fill={PEOPLE} isAnimationActive={false} />
        <Bar dataKey="peopleClaimed" stackId="a" fill={SURFACE} stroke={PEOPLE} strokeWidth={1.5} isAnimationActive={false} />
        <Bar dataKey="ai" stackId="a" fill={AI} isAnimationActive={false} />
        <Bar dataKey="aiClaimed" stackId="a" fill={SURFACE} stroke={AI} strokeWidth={1.5} isAnimationActive={false} />
        <ReferenceDot x={2026} y={32} r={1} fill="none" stroke="none" label={<SingularityLabel />} />
      </BarChart>
    </ResponsiveContainer>

    <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "8px 20px", color: "#ccc", fontSize: 12, marginTop: "8px" }}>
      <Key color={PEOPLE}>People</Key>
      <Key color={AI}>AI, or people with AI</Key>
      <Key color="#ccc" outlined>Outlined: claimed, not yet checked</Key>
    </div>

    <div style={{ textAlign: "center", color: "#ccc", marginTop: "14px", fontSize: 12 }}>
      Data:{" "}
      <a href="https://defensesindepth.bio/quantifying-the-mathocalypse/" style={{ color: "#f0f0f0", textDecoration: "underline" }}>Damon Binder</a>
      , up to 2 December 2026. &quot;Von Neumann singularity&quot; is{" "}
      <a href="https://x.com/emollick/status/2130195896524836962" style={{ color: "#f0f0f0", textDecoration: "underline" }}>Ethan Mollick&apos;s</a> description.
    </div>

    <details style={{ marginTop: "16px", color: "#ccc", fontSize: 13 }}>
      <summary style={{ cursor: "pointer" }}>See every problem</summary>
      <div style={{ maxHeight: 320, overflow: "auto", marginTop: 8 }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left", borderBottom: "1px solid #444" }}>
              {["Year", "Problem", "Resolved by", "Status"].map((h) => <th key={h} style={{ padding: "4px 8px" }}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {[...RESOLVED].reverse().map(([year, name, by, status]) => (
              <tr key={`${year}-${name}`} style={{ borderBottom: "1px solid #2a2a2a" }}>
                <td style={{ padding: "4px 8px" }}>{year}</td>
                <td style={{ padding: "4px 8px" }}>{name}</td>
                <td style={{ padding: "4px 8px" }}>{BY[by]}</td>
                <td style={{ padding: "4px 8px" }}>{STATUS[status]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  </div>
);

export default MathsDiscoveriesChart;
