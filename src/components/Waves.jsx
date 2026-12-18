const PERIOD = 1440

function buildCurve({ y, amp, phase, fill, step = 12 }) {
  let d = ''
  for (let x = 0; x <= PERIOD * 2; x += step) {
    const t = (x / PERIOD) * Math.PI * 2
    const yy = y + amp * Math.sin(t + phase) + amp * 0.42 * Math.sin(t * 2 - phase * 1.3)
    d += `${x === 0 ? 'M' : 'L'}${x} ${yy.toFixed(1)} `
  }
  if (fill) d += `L${PERIOD * 2} 400 L0 400 Z`
  return d.trim()
}

const LAYERS = [
  { y: 104, amp: 17, phase: 0.2, fill: '#14384f', opacity: 0.92, dur: 36, reverse: false },
  { y: 142, amp: 21, phase: 1.7, fill: '#102d42', opacity: 0.96, dur: 28, reverse: true },
  { y: 188, amp: 18, phase: 3.1, fill: '#0c2234', opacity: 1, dur: 22, reverse: false },
  { y: 236, amp: 23, phase: 4.6, fill: '#081825', opacity: 1, dur: 17, reverse: true },
]

const CRESTS = [
  { y: 121, amp: 15, phase: 0.9, dur: 30, reverse: false, opacity: 0.32 },
  { y: 166, amp: 18, phase: 2.4, dur: 24, reverse: true, opacity: 0.26 },
  { y: 214, amp: 16, phase: 4, dur: 20, reverse: false, opacity: 0.22 },
]

export default function Waves() {
  return (
    <svg
      className="waves"
      viewBox="0 0 2880 360"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      {LAYERS.map((layer, i) => (
        <path
          key={`fill-${i}`}
          className="waves__drift"
          d={buildCurve(layer)}
          fill={layer.fill}
          opacity={layer.opacity}
          style={{
            animationDuration: `${layer.dur}s`,
            animationDirection: layer.reverse ? 'reverse' : 'normal',
          }}
        />
      ))}
      {CRESTS.map((layer, i) => (
        <path
          key={`crest-${i}`}
          className="waves__drift"
          d={buildCurve({ ...layer, fill: null })}
          fill="none"
          stroke="#e2bd78"
          strokeWidth="2"
          strokeLinecap="round"
          opacity={layer.opacity}
          vectorEffect="non-scaling-stroke"
          style={{
            animationDuration: `${layer.dur}s`,
            animationDirection: layer.reverse ? 'reverse' : 'normal',
          }}
        />
      ))}
    </svg>
  )
}
