export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export const withBase = (path: string) => `${basePath}${path}`

export const links = {
  github: 'https://github.com/graph-massivizer/graph-sampling-distributed',
  pypi: 'https://pypi.org/project/graph-distributed-sampling/',
  graphframes: 'https://graphframes.github.io/',
}

export type Family = 'Node' | 'Edge' | 'Traversal' | 'Walk'

export type Sampler = {
  id: string
  family: Family
  name: string
  summary: string
}

export const samplers: Sampler[] = [
  { id: 'random_node', family: 'Node', name: 'Random node', summary: 'Uniform vertex sample with its induced subgraph.' },
  { id: 'uvsn', family: 'Node', name: 'Uniform vertex + neighborhood', summary: 'Uniform seed vertices augmented with their one-hop neighborhood.' },
  { id: 'nuvsn', family: 'Node', name: 'Degree-weighted vertex + neighborhood', summary: 'Gumbel-top-k degree-weighted seeds plus neighborhoods, computed without the driver.' },
  { id: 'random_edge', family: 'Edge', name: 'Random edge', summary: 'Uniform edge sample; endpoints of retained edges are kept.' },
  { id: 'topk', family: 'Edge', name: 'Top-K by degree', summary: 'Keeps the K vertices with the highest in, out, or total degree.' },
  { id: 'snowball', family: 'Traversal', name: 'Snowball', summary: 'Layer-by-layer frontier expansion from seeds, stopping early when nothing new appears.' },
  { id: 'bfs', family: 'Traversal', name: 'Breadth-first', summary: 'Breadth-first expansion using bidirectional frontier joins and anti-joins.' },
  { id: 'dfs', family: 'Traversal', name: 'Depth-first (approx.)', summary: 'Greedy per-frontier choice of one unvisited successor per step.' },
  { id: 'forest_fire', family: 'Traversal', name: 'Forest fire', summary: 'Each active vertex burns a random subset of its outgoing neighbors with probability p.' },
  { id: 'random_walk', family: 'Walk', name: 'Random walk', summary: 'Thousands of unbiased walkers advanced in parallel within one set of transformations.' },
  { id: 'mirw', family: 'Walk', name: 'Multiple independent walkers', summary: 'Dead-end walkers respawn from fresh random vertices to sustain coverage.' },
  { id: 'mhrw', family: 'Walk', name: 'Metropolis–Hastings walk', summary: 'Accepts moves with min(1, deg(u)/deg(v)) to correct degree bias.' },
  { id: 'rwe', family: 'Walk', name: 'Random walk with escaping', summary: 'Restarts with probability α to escape dense regions and improve coverage.' },
  { id: 'mdrw', family: 'Walk', name: 'Multidimensional walk', summary: 'Successor choice biased by a vertex attribute for property-aware exploration.' },
]

export const families: { id: Family; label: string; description: string }[] = [
  { id: 'Node', label: 'Node-based', description: 'Select vertices, keep the induced subgraph.' },
  { id: 'Edge', label: 'Edge-based', description: 'Select edges or high-degree structure.' },
  { id: 'Traversal', label: 'Traversal-based', description: 'Expand frontiers outward from seeds.' },
  { id: 'Walk', label: 'Random-walk-based', description: 'Advance populations of walkers in parallel.' },
]
