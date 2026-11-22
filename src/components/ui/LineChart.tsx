import { useId } from "react";

export interface ChartPoint {
  label: string;
  /** null: sem dado no ponto (a linha é interrompida, nunca ligada por cima do buraco). */
  value: number | null;
}

const WIDTH = 640;
const HEIGHT = 240;
const PAD = { top: 16, right: 16, bottom: 32, left: 56 };

/**
 * Gráfico de linha em SVG, sem biblioteca, com as cores dos tokens. O SVG é decorativo para
 * leitores de tela: a mesma série vai numa tabela logo abaixo (sempre presente, recolhível).
 */
export function LineChart({
  title,
  points,
  formatValue,
}: {
  title: string;
  points: ChartPoint[];
  formatValue: (value: number) => string;
}) {
  const tableId = useId();
  const values = points.flatMap((p) => (p.value === null ? [] : [p.value]));
  const max = values.length > 0 ? Math.max(...values) : 0;
  const min = values.length > 0 ? Math.min(0, ...values) : 0;
  const span = max - min || 1;
  const innerW = WIDTH - PAD.left - PAD.right;
  const innerH = HEIGHT - PAD.top - PAD.bottom;
  const x = (i: number) =>
    PAD.left + (points.length <= 1 ? innerW / 2 : (i * innerW) / (points.length - 1));
  const y = (value: number) => PAD.top + innerH - ((value - min) / span) * innerH;

  // Trechos contínuos: um buraco (null) quebra a linha.
  const segments: string[] = [];
  let current: string[] = [];
  points.forEach((p, i) => {
    if (p.value === null) {
      if (current.length > 0) segments.push(current.join(" "));
      current = [];
      return;
    }
    current.push(`${x(i).toFixed(1)},${y(p.value).toFixed(1)}`);
  });
  if (current.length > 0) segments.push(current.join(" "));
  const every = Math.max(1, Math.ceil(points.length / 8));

  return (
    <figure className="grid gap-3">
      <figcaption className="text-sm font-semibold text-text-secondary">
        {title}
      </figcaption>
      <svg
        aria-hidden="true"
        className="h-auto w-full rounded-md bg-surface"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      >
        {[0, 0.5, 1].map((fraction) => {
          const value = min + span * fraction;
          return (
            <g key={fraction}>
              <line
                className="stroke-border"
                x1={PAD.left}
                x2={WIDTH - PAD.right}
                y1={y(value)}
                y2={y(value)}
              />
              <text
                className="fill-text-muted text-xs"
                textAnchor="end"
                x={PAD.left - 8}
                y={y(value) + 4}
              >
                {formatValue(Math.round(value))}
              </text>
            </g>
          );
        })}
        {segments.map((segment) => (
          <polyline
            className="fill-none stroke-primary"
            key={segment}
            points={segment}
            strokeLinejoin="round"
            strokeWidth={3}
          />
        ))}
        {points.map((p, i) =>
          p.value === null ? null : (
            <circle
              className="fill-primary"
              cx={x(i)}
              cy={y(p.value)}
              key={p.label}
              r={4}
            />
          ),
        )}
        {points.map((p, i) =>
          i % every === 0 || i === points.length - 1 ? (
            <text
              className="fill-text-muted text-xs"
              key={`l-${p.label}`}
              textAnchor="middle"
              x={x(i)}
              y={HEIGHT - 8}
            >
              {p.label}
            </text>
          ) : null,
        )}
      </svg>
      <details className="text-sm">
        <summary className="cursor-pointer text-primary">Ver dados em tabela</summary>
        <table aria-describedby={tableId} className="mt-2 w-full text-left">
          <caption className="sr-only" id={tableId}>
            {title}
          </caption>
          <thead className="text-xs text-text-muted">
            <tr>
              <th className="py-1" scope="col">
                Período
              </th>
              <th className="py-1" scope="col">
                Valor
              </th>
            </tr>
          </thead>
          <tbody>
            {points.map((p) => (
              <tr className="border-t border-border" key={p.label}>
                <td className="py-1 text-text">{p.label}</td>
                <td className="py-1 text-text">
                  {p.value === null ? "Sem treino" : formatValue(p.value)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
