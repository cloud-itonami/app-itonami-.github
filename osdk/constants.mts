export const REPO_FULL_NAME = "cloud-itonami/app-itonami-.github" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-github-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamicloudartifact" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGithub" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Cloud Artifact Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing cloud infrastructure artifacts, deployment pipelines, and governance records within the Itonami platform ecosystem." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-cloud-artifact-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CloudArtifact": "entityId",
  "DeploymentPipeline": "entityId",
  "GovernanceRecord": "entityId",
  "InfrastructureNode": "entityId",
  "PolicyDefinition": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "deploy-artifact": {
    "objectType": "CloudArtifact",
    "primaryKey": "entityId"
  },
  "approve-governance-record": {
    "objectType": "GovernanceRecord",
    "primaryKey": "entityId"
  },
  "deactivate-infrastructure-node": {
    "objectType": "InfrastructureNode",
    "primaryKey": "entityId"
  },
  "activate-policy": {
    "objectType": "PolicyDefinition",
    "primaryKey": "entityId"
  },
  "rerun-deployment-pipeline": {
    "objectType": "DeploymentPipeline",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
