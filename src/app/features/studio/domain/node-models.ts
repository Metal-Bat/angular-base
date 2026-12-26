import { subprocessRouteChoices } from './subprocess-routes';
import { transformSchemas } from './transform-contract';
import { inspectorFor } from './node-inspector';
import { arrangeCanvas } from './arrange-canvas';
import { stepTypeTitle, workflowStepName } from './workflow-labels';
import { Workspace } from './authoring';
import { canvasEdges, CanvasNode, graphSteps } from './workflow-authoring';
import { JsonObject } from '../../forms/domain/runtime-document';
/** Outcomes the backend emits for handlers that declare none in the catalog. */
const defaultOutcomes: Readonly<Record<string, string>> = {
  timer: 'elapsed',
  event_wait: 'received',
  human_task: '',
  decision: '',
};
function stepOutcomes(
  step: JsonObject,
  declared: readonly string[],
  subprocess: boolean,
): string[] {
  const contract = step['task_contract'] as JsonObject | undefined;
  const actions = subprocess
    ? []
    : ((contract?.['actions'] ?? []) as JsonObject[]);
  return [
    ...new Set([
      ...declared,
      ...actions
        .map((action) => action['outcome_key'])
        .filter((key): key is string => typeof key === 'string' && !!key),
    ]),
  ];
}
function suggestOutcome(outcomes: readonly string[], handler?: string): string {
  if (outcomes.length) {
    return outcomes.length === 1 ? outcomes[0] : '';
  }
  return handler ? (defaultOutcomes[handler] ?? 'next') : '';
}
/**
 * One saved position turns automatic layout off for the whole graph, so the first
 * edit that stores a position also stores where every other step is drawn.
 */
export function keepDrawnPositions(
  current: Workspace,
  next: Workspace,
  drawn: readonly CanvasNode[],
): Workspace {
  if (
    Object.keys(current.positions).length ||
    !Object.keys(next.positions).length
  ) {
    return next;
  }
  const keys = new Set(graphSteps(next.graph).map((step) => step['key']));
  return {
    ...next,
    positions: {
      ...Object.fromEntries(
        drawn
          .filter((node) => keys.has(node.key))
          .map((node) => [node.key, node.position]),
      ),
      ...next.positions,
    },
  };
}
export function nodeModels(
  workspace: Workspace,
  catalog: readonly JsonObject[],
  children: readonly JsonObject[] = [],
): CanvasNode[] {
  let steps: readonly JsonObject[];
  try {
    steps = graphSteps(workspace.graph);
  } catch {
    return [];
  }
  const nodes = steps.map((step, index): CanvasNode => {
    const entry = catalog.find(
      (row) =>
        (row['metadata'] as JsonObject | undefined)?.['ref_id'] ===
        step['type_version_ref'],
    );
    const metadata = entry?.['metadata'] as JsonObject | undefined;
    const inspector = inspectorFor(step, catalog);
    const subprocess = inspector?.handler_key === 'subprocess';
    const child = subprocessRouteChoices(workspace.graph, step, children);
    const transform =
      inspector?.handler_key === 'transform' &&
      inspector.handler_version === '2'
        ? transformSchemas((step['config'] ?? {}) as JsonObject)
        : null;
    const ports = Array.isArray(metadata?.['ports'])
      ? (metadata!['ports'] as JsonObject[]).map((port) => ({
          key: String(port['port_key']),
          cardinality:
            typeof port['cardinality'] === 'string'
              ? port['cardinality']
              : undefined,
          direction: String(port['direction']),
          schema:
            transform &&
            port['port_key'] ===
              (port['direction'] === 'INPUT' ? 'value' : 'result')
              ? transform[port['direction'] === 'INPUT' ? 0 : 1]
              : ((port['value_schema'] ?? {}) as JsonObject),
        }))
      : [];
    const outcomes = stepOutcomes(
      step,
      subprocess ? child.outcomes : (inspector?.outcomes ?? []),
      subprocess,
    );
    return {
      key: String(step['key']),
      canContinue:
        !!inspector && inspector.handler_key !== 'finish' && child.available,
      title: workflowStepName(String(step['key'])),
      typeTitle: stepTypeTitle(entry, String(step['type_code'])),
      position: workspace.positions[String(step['key'])] ?? {
        x: 40 + (index % 4) * 280,
        y: 40 + Math.floor(index / 4) * 240,
      },
      ports,
      outcomes,
      suggestedOutcome: suggestOutcome(outcomes, inspector?.handler_key),
    };
  });
  if (
    Object.keys(workspace.positions).length ||
    !canvasEdges(workspace.graph, nodes).length
  ) {
    return nodes;
  }
  // Graphs that were never laid out (seeded or API-created) follow their flow.
  const sizes = Object.fromEntries(
    nodes.map((node) => [
      node.key,
      { width: 240, height: 150 + node.ports.length * 29 },
    ]),
  );
  const { positions } = arrangeCanvas(workspace, nodes, sizes, 'right');
  return nodes.map((node) => ({
    ...node,
    position: positions[node.key] ?? node.position,
  }));
}
