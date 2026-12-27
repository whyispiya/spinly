
import { useMemo } from 'react'

const COLORS = [
  '#DCE7F5',
  '#C9D8EF',
  '#E8DDF5',
  '#D8EAE4',
  '#F2E4D5',
  '#E8E8EE',
  '#D5E3E9',
  '#E9DCE0',
]

function polar(cx, cy, radius, angle) {
  const rad = (angle * Math.PI) / 180
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  }
}

function getSlicePath(index, total) {
  const cx = 200
  const cy = 200
  const radius = 194
  const angle = 360 / total
  const start = -90 + index * angle
  const end = start + angle

  const p1 = polar(cx, cy, radius, start)
  const p2 = polar(cx, cy, radius, end)

  if (total === 1) {
    return `M 200 200 m -194 0 a 194 194 0 1 0 388 0 a 194 194 0 1 0 -388 0`
  }

  return [
    `M ${cx} ${cy}`,
    `L ${p1.x} ${p1.y}`,
    `A ${radius} ${radius} 0 ${angle > 180 ? 1 : 0} 1 ${p2.x} ${p2.y}`,
    'Z',
  ].join(' ')
}

export default function SpinnerWheel({ options, rotation, spinning }) {
  const slices = useMemo(
    () => options.map((option, index) => ({
      ...option,
      color: COLORS[index % COLORS.length],
      path: getSlicePath(index, options.length),
      angle: (index + 0.5) * (360 / options.length) - 90,
    })),
    [options]
  )

  return (
    <div className="wheel-wrap">
      <div className="wheel-pointer" />

      <div
        className="wheel-rotator"
        style={{
          transform: `rotate(${rotation}deg)`,
          transition: spinning
            ? 'transform 5s cubic-bezier(0.12, 0.75, 0.12, 1)'
            : 'none',
        }}
      >
        <svg viewBox="0 0 400 400" className="wheel-svg">
          {slices.map((item, index) => {
            const label = polar(
              200,
              200,
              125,
              item.angle
            )

            return (
              <g key={item.id}>
                <path
                  d={item.path}
                  fill={item.color}
                  stroke="white"
                  strokeWidth="2"
                />
                <text
                  x={label.x}
                  y={label.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  transform={`rotate(${item.angle + 90}, ${label.x}, ${label.y})`}
                  fill="#303743"
                  fontSize={options.length > 12 ? 10 : 14}
                  fontWeight="600"
                >
                  {item.name.length > 15
                    ? item.name.slice(0, 13) + '…'
                    : item.name}
                </text>
              </g>
            )
          })}
          <circle cx="200" cy="200" r="25" fill="white" />
          <circle cx="200" cy="200" r="8" fill="#303743" />
        </svg>
      </div>
    </div>
  )
}
