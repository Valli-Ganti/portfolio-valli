const facets = [
  { p: "0,0 520,0 0,420", o: 0.035, t: 28 },
  { p: "1440,0 1440,520 980,0", o: 0.03, t: 32 },
  { p: "300,900 760,380 1100,900", o: 0.025, t: 36 },
  { p: "0,620 380,900 0,900", o: 0.04, t: 30 },
  { p: "1440,900 1440,420 1050,900", o: 0.035, t: 34 },
  { p: "620,120 900,360 560,430", o: 0.02, t: 26 },
  { p: "1000,300 1300,160 1240,480", o: 0.025, t: 38 },
  { p: "140,300 420,240 330,520", o: 0.02, t: 31 },
];

export default function Background() {
  return (
    <svg className="bg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {facets.map((f, i) => (
        <polygon
          key={i}
          className="facet"
          points={f.p}
          fill={`rgba(236,233,226,${f.o})`}
          stroke="rgba(201,166,97,0.14)"
          strokeWidth="1"
          style={{ animationDuration: `${f.t}s`, animationDelay: `${-i * 3}s` }}
        />
      ))}
    </svg>
  );
}
