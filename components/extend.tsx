import { CodeBlock } from '@/components/code-block'
import { SectionHeading } from '@/components/section-heading'

const plugin = `from distributed_sampling.samplers \\
    import GraphSampler

class NewSampler(GraphSampler):
    name = "new_method"

    def __init__(self, new_param=0.5):
        self.new_param = new_param

    def sample(self, graph):
        ...  # return a GraphFrame`

const entryPoint = `[project.entry-points."distributed_sampling.samplers"]
new_method = "new_pkg.new_module:NewSampler"`

const call = `sample_graph(gf, "new_method", new_param=0.8)`

const steps = [
  'Subclass GraphSampler; configuration goes in the constructor.',
  'Implement sample(graph) and return a GraphFrame.',
  'Declare an entry point in your package — the registry discovers it on first use.',
]

export function Extend() {
  return (
    <section id="extend" className="border-t">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1fr_1.3fr]">
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Plugin architecture"
            title="Bring your own sampler."
            description="The built-in samplers are registered through exactly the same mechanism, so first- and third-party methods are treated identically — no modification or recompilation of the core."
          />
          <ol className="flex flex-1 flex-col justify-around gap-6 rounded-lg border bg-card p-6">
            {steps.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/50 font-mono text-xs text-primary">
                  {i + 1}
                </span>
                <span className="pt-0.5 leading-relaxed text-muted-foreground">{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <CodeBlock title="new_pkg/new_module.py" code={plugin} className="flex-1" />
          <CodeBlock title="pyproject.toml" code={entryPoint} />
          <CodeBlock title="usage" code={call} />
        </div>
      </div>
    </section>
  )
}
