import { Workspace } from '../domain/authoring';
import { StudioPort } from './studio-port';

/** Published graphs are immutable; copy one into the workflow's next draft version. */
export async function copyAsDraft(
  api: StudioPort,
  workflow: string,
  document: Workspace,
): Promise<string> {
  const latest = await api.search('workflow-versions', 1, {
    workflow_ref_id: workflow,
    size: 1,
    sort_orders: [{ field_name: 'number', operation: 'desc' }],
  });
  const created = await api.write('workflow-versions', null, {
    workflow_ref_id: workflow,
    number: Number(latest.items[0]?.['number'] ?? 0) + 1,
  });
  const target = await api.workspace(String(created['ref_id']));
  return (await api.saveWorkspace(target, document)).version;
}
