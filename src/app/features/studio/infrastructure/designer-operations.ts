import { ApiOperationId } from '../../../core/transport/api-types';

/** Generated operations behind the auxiliary designer requests. */
export const designerOperations = {
  bindingPreview:
    'preview_object_fields_api_v1_workflow_versions__ref_id__binding_preview_post',
  operations: 'get_business_operations_api_v1_step_types_operations_get',
  workflowGraph: 'get_graph_api_v1_workflow_versions__ref_id__graph_get',
  workspaceHistory:
    'workspace_history_api_v1_workflow_versions__ref_id__workspace_history_post',
  validate: 'validate_form_api_v1_forms_validate_post',
  behavior: 'preview_behavior_api_v1_forms_behavior_preview_post',
  navigation: 'preview_navigation_api_v1_forms_navigation_preview_post',
  options: 'preview_options_api_v1_forms_options_post',
  schema: 'render_meta_schema_api_v1_forms_render_schema_post',
  fields: 'get_field_catalog_api_v1_forms_field_catalog_post',
  graph: 'validate_graph_api_v1_workflows_validate_post',
  catalog: 'catalog_api_v1_designer_catalog_post',
  selectors: 'selector_api_v1_designer_selectors__kind__post',
  selected: 'selected_api_v1_resource_links_selected_post',
  readiness: 'dependency_readiness_api_v1_designer_dependency_readiness_post',
  completion: 'completion_api_v1_designer_completion_post',
  inventory: 'field_inventory_api_v1_designer_field_inventory_post',
  library: 'search_library_api_v1_designer_library_search_post',
  selection: 'select_library_api_v1_designer_library_select_post',
  dependencies:
    'dependencies_api_v1_designer_library__kind___ref_id__dependencies_post',
  usage: 'where_used_api_v1_designer_library__kind___ref_id__where_used_post',
  compare: 'compare_api_v1_designer_library__kind___ref_id__compare_post',
  guidance: 'guidance_api_v1_designer_library__kind___ref_id__guidance_post',
  template: 'create_template_api_v1_designer_library_templates_post',
  explanation:
    'explanation_api_v1_designer_library_form_versions__ref_id__explanation_post',
  upgradePreview:
    'upgrade_preview_api_v1_designer_library_upgrade_preview_post',
  upgradeApply: 'upgrade_apply_api_v1_designer_library_upgrade_apply_post',
} satisfies Record<string, ApiOperationId>;
