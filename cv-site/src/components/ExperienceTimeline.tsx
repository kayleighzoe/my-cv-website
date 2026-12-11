import { useEffect, useRef, useState } from 'react'
import type { Experience } from '../data'
import { ExperienceItem } from './ExperienceItem'

const LANE_HEIGHT = 84

// '2024-01' -> first moment of that month
const monthStart = (ym: string) => {
  const [y, m] = ym.split('-').map(Number)
  return Date.UTC(y, m - 1, 1)
}

// '2024-02' -> first moment of the FOLLOWING month, so the end month is included
const monthEnd = (ym: string) => {
  const [y, m] = ym.split('-').map(Number)
  return Date.UTC(y, m, 1)
}

export function ExperienceTimeline({ items }: { items: Experience[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  const sorted = [...items].sort((a, b) => monthStart(a.start) - monthStart(b.start))
  const latest = sorted.reduce((a, b) => (monthEnd(b.end) > monthEnd(a.end) ? b : a))
  const [selected, setSelected] = useState(latest.organisation)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // The axis runs from 1 Jan of the first year to 1 Jan after the last year
  const firstYear = Number(sorted[0].start.slice(0, 4))
  const lastYear = Math.max(...items.map((i) => Number(i.end.slice(0, 4))))
  const axisStart = Date.UTC(firstYear, 0, 1)
  const axisEnd = Date.UTC(lastYear + 1, 0, 1)
  const pct = (t: number) => ((t - axisStart) / (axisEnd - axisStart)) * 100
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i)

  // Put overlapping roles on separate rows
  const laneEnds: number[] = []
  const bars = sorted.map((item) => {
    const start = monthStart(item.start)
    const end = monthEnd(item.end)
    let lane = laneEnds.findIndex((laneEnd) => laneEnd <= start)
    if (lane === -1) {
      lane = laneEnds.length
      laneEnds.push(end)
    } else {
      laneEnds[lane] = end
    }
    return { item, lane, startPct: pct(start), endPct: pct(end) }
  })

  const current = items.find((i) => i.organisation === selected) ?? latest

  return (
    <div>
      <p className="mb-2 text-sm text-gray-500">
        Select a role to read more
        <span className="sm:hidden"> · swipe sideways to see the full timeline →</span>
      </p>
      <div className="overflow-x-auto pb-2">
        <div ref={ref} className="relative min-w-[720px] px-1">
          <div className="relative" style={{ height: laneEnds.length * LANE_HEIGHT + 40 }}>
            {years.map((y) => (
              <div
                key={y}
                className="absolute bottom-10 top-0 border-l border-dashed border-blue-200"
                style={{ left: `${pct(Date.UTC(y, 0, 1))}%` }}
              />
            ))}

            {bars.map(({ item, lane, startPct, endPct }, i) => {
              const isSelected = item.organisation === selected
              const side = startPct > 60 ? 'right-0 text-right' : 'left-0'
              const labelAnim = shown ? 'animate-fade-in' : 'opacity-0'
              return (
                <div
                  key={item.organisation}
                  className="absolute"
                  style={{
                    top: lane * LANE_HEIGHT,
                    left: `${startPct}%`,
                    width: `${endPct - startPct}%`,
                    height: LANE_HEIGHT - 8,
                  }}
                >
                  <span
                    className={`absolute top-0 whitespace-nowrap text-sm font-semibold text-blue-900 motion-reduce:animate-none motion-reduce:opacity-100 ${side} ${labelAnim}`}
                    style={{ animationDelay: `${400 + i * 300}ms` }}
                  >
                    {item.role}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelected(item.organisation)}
                    aria-pressed={isSelected}
                    aria-label={`${item.role}, ${item.organisation}, ${item.period}`}
                    className={`absolute left-0 top-7 h-7 w-full origin-left cursor-pointer rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 motion-reduce:scale-x-100 motion-reduce:animate-none ${
                      shown ? 'animate-grow-x' : 'scale-x-0'
                    } ${isSelected ? 'bg-blue-900' : 'bg-blue-300 hover:bg-blue-500'}`}
                    style={{ animationDelay: `${i * 300}ms` }}
                  />
                  <span
                    className={`absolute top-[62px] whitespace-nowrap text-xs text-gray-500 motion-reduce:animate-none motion-reduce:opacity-100 ${side} ${labelAnim}`}
                    style={{ animationDelay: `${600 + i * 300}ms` }}
                  >
                    {item.period}
                  </span>
                </div>
              )
            })}

            <div className="absolute bottom-0 left-0 right-0 h-10">
              <div
                className={`absolute left-0 top-0 h-0.5 bg-blue-900 transition-[width] duration-1000 ease-out motion-reduce:w-full motion-reduce:transition-none ${
                  shown ? 'w-full' : 'w-0'
                }`}
              />
              {years.map((y) => (
                <div key={y} className="absolute top-0" style={{ left: `${pct(Date.UTC(y, 0, 1))}%` }}>
                  <div className="h-2 w-0.5 bg-blue-900" />
                  <span className="ml-1 mt-1 block text-sm font-medium text-gray-500">{y}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div key={current.organisation} className="mt-6 animate-fade-up motion-reduce:animate-none">
        <ExperienceItem item={current} />
      </div>
    </div>
  )
}
