import { SectionHeading } from '@/components/section-heading'
import { SpeedupCard } from '@/components/speedup-card'

/** Speed-up over Gradoop on Apache Flink, three shared samplers. */
const gradoop = [
  { label: 'ca-GrQc', value: 4.6 },
  { label: 'ego-Facebook', value: 7.0 },
  { label: 'ca-AstroPh', value: 3.5 },
  { label: 'com-Amazon', value: 1.8 },
  { label: 'roadNet-CA', value: 1.3 },
  { label: 'web-Google', value: 1.2 },
  { label: 'soc-LiveJournal1', value: 1.8 },
]

/** Speed-up at eight executors on web-Google (Amazon EMR). */
const scaling = [
  { label: 'random_walk', value: 3.8 },
  { label: 'mhrw', value: 2.4 },
  { label: 'uvsn', value: 2.0 },
]

export function Benchmarks() {
  return (
    <section id="benchmarks" className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20">
        <SectionHeading
          eyebrow="Evaluation"
          title="Built for the graphs that don't fit in memory."
          description="Evaluated on seven SNAP graphs spanning four orders of magnitude in edge count, from ca-GrQc to the 68.9M-edge soc-LiveJournal1. Scaling runs use an Amazon EMR cluster with four m5.2xlarge workers."
        />

        <div className="grid gap-6 md:grid-cols-2">
          <SpeedupCard
            title="Faster than Gradoop on Apache Flink"
            note="Matched parallelism, three samplers both systems implement. Faster on every graph; the margin narrows with scale."
            rows={gradoop}
            max={7}
            visibleCount={3}
          />
          <SpeedupCard
            title="Scaling from 1 to 8 executors"
            note="web-Google on Amazon EMR. Runtime falls monotonically; compute-bound walks scale best."
            rows={scaling}
            max={7}
            mono
          />
        </div>
      </div>
    </section>
  )
}
