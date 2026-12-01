import { CodeBlock } from '@/components/code-block'
import { SectionHeading } from '@/components/section-heading'

const setup = `from pyspark.sql import SparkSession

spark = (
    SparkSession.builder
    .appName("sampling")
    .config("spark.jars.packages",
            "graphframes:graphframes:0.8.3-spark3.5-s_2.12")
    .getOrCreate()
)`

const usage = `from graphframes import GraphFrame
from distributed_sampling import sample_graph

# gf: a GraphFrame with columns id, src, dst
sampled = sample_graph(gf, "random_node", fraction=0.1, seed=42)

# Switching strategy is a one-string change
sampled = sample_graph(gf, "nuvsn", fraction=0.1, seed=42)
sampled = sample_graph(gf, "forest_fire", p=0.35, max_nodes=50_000)`

const principles = [
  {
    title: 'Distributed by default',
    body: 'Samplers are pure DataFrame transformations — joins, aggregations, anti-joins. The graph is never collected to the driver.',
  },
  {
    title: 'One uniform interface',
    body: 'Every sampler consumes and returns a GraphFrame and shares induced-subgraph construction, so methods are interchangeable.',
  },
  {
    title: 'Lightweight packaging',
    body: 'Pure Python with no hard Spark dependency: your cluster provides pyspark and GraphFrames, avoiding version conflicts.',
  },
]

export function QuickStart() {
  return (
    <section id="quick-start" className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20">
        <SectionHeading
          eyebrow="Quick start"
          title="Attach GraphFrames, then sample."
          description="The library runs inside any Spark environment where pyspark is available and the GraphFrames package is attached to the session."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <CodeBlock title="session.py" code={setup} />
          <CodeBlock title="sample.py" code={usage} />
        </div>
        <ul className="grid gap-8 md:grid-cols-3">
          {principles.map((p) => (
            <li key={p.title} className="flex flex-col gap-2 border-t border-primary/40 pt-5">
              <h3 className="font-medium">{p.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
