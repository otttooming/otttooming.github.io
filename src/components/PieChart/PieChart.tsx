import * as styles from './PieChart.css';

interface DataProps {
  name: string;
  value: number;
}

interface Props {
  data: DataProps[];
  info?: React.ReactNode;
}

const COLORS = ['#80CC8E', '#686AF6', '#C5C7F0', '#CFD2F0', '#DADDEF'];

const CENTER = { x: 110, y: 100 };
const INNER_RADIUS = 64;
const OUTER_RADIUS = 96;
/** Empty space between two slices, in degrees. */
const GAP = 4;
/** Corner radius of a slice. */
const CORNER = 4;

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
const toDegrees = (radians: number) => (radians * 180) / Math.PI;

/** Starts at 3 o'clock and goes counter-clockwise. */
const getPoint = (radius: number, angle: number) => ({
  x: CENTER.x + radius * Math.cos(toRadians(angle)),
  y: CENTER.y - radius * Math.sin(toRadians(angle)),
});

/**
 * The slice is drawn smaller by the size of its corner radius on every side.
 * A stroke with round joins then grows it back, which rounds the corners.
 */
const getSlicePath = (start: number, end: number) => {
  const outer = OUTER_RADIUS - CORNER;
  const inner = INNER_RADIUS + CORNER;
  const middle = (start + end) / 2;

  const getArc = (radius: number) => {
    const inset = toDegrees(Math.asin(CORNER / radius));

    return {
      start: getPoint(radius, Math.min(start + inset, middle)),
      end: getPoint(radius, Math.max(end - inset, middle)),
    };
  };

  const outerArc = getArc(outer);
  const innerArc = getArc(inner);
  const isLarge = end - start > 180 ? 1 : 0;

  return [
    `M ${outerArc.start.x} ${outerArc.start.y}`,
    `A ${outer} ${outer} 0 ${isLarge} 0 ${outerArc.end.x} ${outerArc.end.y}`,
    `L ${innerArc.end.x} ${innerArc.end.y}`,
    `A ${inner} ${inner} 0 ${isLarge} 1 ${innerArc.start.x} ${innerArc.start.y}`,
    'Z',
  ].join(' ');
};

const getSlices = (data: DataProps[]) => {
  const total = data.reduce((sum, { value }) => sum + value, 0);
  const available = 360 - GAP * data.length;
  let start = 0;

  return data.map(({ name, value }, index) => {
    const end = start + (value / total) * available;

    const slice = {
      name,
      color: COLORS[index % COLORS.length],
      percent: `${((value / total) * 100).toFixed(0)}%`,
      path: getSlicePath(start, end),
      label: getPoint((INNER_RADIUS + OUTER_RADIUS) / 2, (start + end) / 2),
    };

    start = end + GAP;

    return slice;
  });
};

export const PieChart = ({ data, info }: Props) => {
  const slices = getSlices(data);

  return (
    <div className={styles.wrapper}>
      <ul className={styles.list}>
        {slices.map(({ name }, index) => (
          <li
            key={name}
            className={styles.listItem({
              colorIndex: index as 0 | 1 | 2 | 3 | 4,
            })}
          >
            {name}
          </li>
        ))}
      </ul>

      <svg
        className={styles.pieWrapper}
        width={260}
        height={220}
        viewBox="0 0 260 220"
        role="img"
        aria-label={slices
          .map(({ name, percent }) => `${name} ${percent}`)
          .join(', ')}
      >
        {slices.map(({ name, color, path }) => (
          <path
            key={name}
            d={path}
            fill={color}
            stroke={color}
            strokeWidth={CORNER * 2}
            strokeLinejoin="round"
          />
        ))}

        {slices.map(({ name, percent, label: { x, y } }) => (
          <g key={name}>
            <line
              x1={x - 8}
              y1={y}
              x2={x + 48}
              y2={y}
              stroke="#3E3E54"
              strokeWidth={25}
              strokeLinecap="round"
            />

            <text x={x} y={y} fill="#fff" dominantBaseline="central">
              {percent}
            </text>
          </g>
        ))}
      </svg>

      {info && <div className={styles.infoWrapper}>{info}</div>}
    </div>
  );
};
