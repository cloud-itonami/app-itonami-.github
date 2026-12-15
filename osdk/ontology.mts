import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-.github under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCloudArtifact = defineObject({
  apiName: "CloudArtifact",
  displayName: "Cloud Artifact",
  pluralDisplayName: "Cloud Artifacts",
  description: "A deployable cloud resource or package managed within the Itonami platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    artifactType: str(),
    version: str(),
    isDeployed: bool(),
    lastDeployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeploymentPipeline = defineObject({
  apiName: "DeploymentPipeline",
  displayName: "Deployment Pipeline",
  pluralDisplayName: "Deployment Pipelines",
  description: "An automated pipeline that builds, tests, and deploys cloud artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    triggerEvent: str(),
    runCount: int(),
    successRate: dbl(),
    lastRunAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceRecord = defineObject({
  apiName: "GovernanceRecord",
  displayName: "Governance Record",
  pluralDisplayName: "Governance Records",
  description: "An audit or compliance record tracking changes and approvals within the Itonami cloud environment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordType: str(),
    actorId: str(),
    isApproved: bool(),
    approvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInfrastructureNode = defineObject({
  apiName: "InfrastructureNode",
  displayName: "Infrastructure Node",
  pluralDisplayName: "Infrastructure Nodes",
  description: "A compute or storage node within the Itonami cloud infrastructure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    region: str(),
    cpuCapacity: int(),
    memoryGb: dbl(),
    isHealthy: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPolicyDefinition = defineObject({
  apiName: "PolicyDefinition",
  displayName: "Policy Definition",
  pluralDisplayName: "Policy Definitions",
  description: "A governance policy that constrains or governs cloud artifact deployments and infrastructure usage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    policyCategory: str(),
    enforcementLevel: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeployedByPipeline = defineLink({
  apiName: "deployedByPipeline",
  one: {
    object: objCloudArtifact,
    metadata: {
      apiName: "deployingPipelines",
      displayName: "deployingPipelines",
      pluralDisplayName: "deployingPipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeploymentPipeline,
    metadata: {
      apiName: "deployedArtifacts",
      displayName: "deployedArtifacts",
      pluralDisplayName: "deployedArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByPolicy = defineLink({
  apiName: "governedByPolicy",
  one: {
    object: objCloudArtifact,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPolicyDefinition,
    metadata: {
      apiName: "governedArtifacts",
      displayName: "governedArtifacts",
      pluralDisplayName: "governedArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHostedOnNode = defineLink({
  apiName: "hostedOnNode",
  one: {
    object: objCloudArtifact,
    metadata: {
      apiName: "hostingNodes",
      displayName: "hostingNodes",
      pluralDisplayName: "hostingNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInfrastructureNode,
    metadata: {
      apiName: "hostedArtifacts",
      displayName: "hostedArtifacts",
      pluralDisplayName: "hostedArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditedByRecord = defineLink({
  apiName: "auditedByRecord",
  one: {
    object: objDeploymentPipeline,
    metadata: {
      apiName: "auditRecords",
      displayName: "auditRecords",
      pluralDisplayName: "auditRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceRecord,
    metadata: {
      apiName: "auditedPipelines",
      displayName: "auditedPipelines",
      pluralDisplayName: "auditedPipelines",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConstrainsNode = defineLink({
  apiName: "constrainsNode",
  one: {
    object: objPolicyDefinition,
    metadata: {
      apiName: "constrainingPolicies",
      displayName: "constrainingPolicies",
      pluralDisplayName: "constrainingPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInfrastructureNode,
    metadata: {
      apiName: "constrainedNodes",
      displayName: "constrainedNodes",
      pluralDisplayName: "constrainedNodes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDeployArtifact = defineCreateObjectAction({
  objectType: objCloudArtifact,
  apiName: "deploy-artifact",
  displayName: "Deploy Artifact",
  description: "Trigger a deployment of the selected cloud artifact through its associated pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    artifactType: reqStr(),
    version: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernanceRecord = defineCreateObjectAction({
  objectType: objGovernanceRecord,
  apiName: "approve-governance-record",
  displayName: "Approve Governance Record",
  description: "Mark a governance record as approved and record the approval timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordType: reqStr(),
    actorId: reqStr(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateInfrastructureNode = defineCreateObjectAction({
  objectType: objInfrastructureNode,
  apiName: "deactivate-infrastructure-node",
  displayName: "Deactivate Infrastructure Node",
  description: "Mark an infrastructure node as unhealthy and schedule it for decommissioning.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    region: reqStr(),
    cpuCapacity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivatePolicy = defineCreateObjectAction({
  objectType: objPolicyDefinition,
  apiName: "activate-policy",
  displayName: "Activate Policy",
  description: "Enable a policy definition so that it begins constraining associated artifacts and nodes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    policyCategory: reqStr(),
    enforcementLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRerunDeploymentPipeline = defineCreateObjectAction({
  objectType: objDeploymentPipeline,
  apiName: "rerun-deployment-pipeline",
  displayName: "Rerun Deployment Pipeline",
  description: "Manually trigger a re-execution of the deployment pipeline for the selected artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    triggerEvent: reqStr(),
    runCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
