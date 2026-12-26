import { emptyWorkspace } from './authoring';
import { nodeModels } from './node-models';

const step = (key: string): Record<string, unknown> => ({
  key,
  type_code: 'TRANSFORM',
  type_version_ref: 'pin',
  config: {},
});
const graph = {
  steps: [step('finish'), step('operation'), step('start')],
  transitions: [
    { source: 'start', target: 'operation', outcome: 'next' },
    { source: 'operation', target: 'finish', outcome: 'next' },
  ],
} as never;

describe('Default workflow layout', () => {
  it('follows the flow when a graph was never laid out', () => {
    const nodes = nodeModels({ ...emptyWorkspace(), graph }, []);
    const x = (key: string): number =>
      nodes.find((node) => node.key === key)!.position.x;
    expect(x('start')).toBeLessThan(x('operation'));
    expect(x('operation')).toBeLessThan(x('finish'));
  });
  it('keeps saved positions untouched', () => {
    const positions = {
      start: { x: 900, y: 10 },
      operation: { x: 500, y: 10 },
      finish: { x: 100, y: 10 },
    };
    const nodes = nodeModels({ ...emptyWorkspace(), graph, positions }, []);
    expect(
      Object.fromEntries(nodes.map((node) => [node.key, node.position])),
    ).toEqual(positions);
  });
});
