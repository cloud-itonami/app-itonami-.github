import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCloudArtifact = defineObject({
  apiName: "CloudArtifact",
  displayName: "Cloud Artifact",
  pluralDisplayName: "Cloud Artifacts",
  description: "A deployable cloud artifact managed under governance controls.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    artifactVersion: str(),
    lastDeployedAt: ts(),
    buildDurationSeconds: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeploymentPipeline = defineObject({
  apiName: "DeploymentPipeline",
  displayName: "Deployment Pipeline",
  pluralDisplayName: "Deployment Pipelines",
  description: "An orchestrated pipeline that deploys cloud artifacts through governed stages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    pipelineStatus: str(),
    retryCount: int(),
    totalDurationSeconds: int(),
    startedAt: ts(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceRecord = defineObject({
  apiName: "GovernanceRecord",
  displayName: "Governance Record",
  pluralDisplayName: "Governance Records",
  description: "An audit record capturing governance decisions and approvals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    approverId: str(),
    rationale: str(),
    decidedAt: ts(),
    isBinding: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInfrastructureNode = defineObject({
  apiName: "InfrastructureNode",
  displayName: "Infrastructure Node",
  pluralDisplayName: "Infrastructure Nodes",
  description: "A compute or network node within the cloud infrastructure topology.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    nodeRole: str(),
    cpuCapacity: dbl(),
    memoryCapacityGiB: dbl(),
    isActive: bool(),
    provisionedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPolicyDefinition = defineObject({
  apiName: "PolicyDefinition",
  displayName: "Policy Definition",
  pluralDisplayName: "Policy Definitions",
  description: "A declarative policy governing artifact deployment and infrastructure access.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    policyCategory: str(),
    enforcementLevel: str(),
    isActive: bool(),
    lastModifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkArtifactDeployedViaPipeline = defineLink({
  apiName: "artifactDeployedViaPipeline",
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

export const linkPipelineGovernedByRecord = defineLink({
  apiName: "pipelineGovernedByRecord",
  one: {
    object: objDeploymentPipeline,
    metadata: {
      apiName: "governingRecords",
      displayName: "governingRecords",
      pluralDisplayName: "governingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceRecord,
    metadata: {
      apiName: "governedPipeline",
      displayName: "governedPipeline",
      pluralDisplayName: "governedPipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNodeHostsArtifact = defineLink({
  apiName: "nodeHostsArtifact",
  one: {
    object: objInfrastructureNode,
    metadata: {
      apiName: "hostedArtifacts",
      displayName: "hostedArtifacts",
      pluralDisplayName: "hostedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCloudArtifact,
    metadata: {
      apiName: "hostingNode",
      displayName: "hostingNode",
      pluralDisplayName: "hostingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyAppliesToNode = defineLink({
  apiName: "policyAppliesToNode",
  one: {
    object: objPolicyDefinition,
    metadata: {
      apiName: "applicableNodes",
      displayName: "applicableNodes",
      pluralDisplayName: "applicableNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInfrastructureNode,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyConstrainsPipeline = defineLink({
  apiName: "policyConstrainsPipeline",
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
    object: objDeploymentPipeline,
    metadata: {
      apiName: "constrainedPipeline",
      displayName: "constrainedPipeline",
      pluralDisplayName: "constrainedPipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "cloudItonamiGovernanceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "cloudItonamiGovernanceGovernedRecords",
      displayName: "cloudItonamiGovernanceGovernedRecords",
      pluralDisplayName: "cloudItonamiGovernanceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCloudArtifact,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "cloudItonamiGovernanceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "cloudItonamiGovernanceDomainItems",
      displayName: "cloudItonamiGovernanceDomainItems",
      pluralDisplayName: "cloudItonamiGovernanceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCloudArtifact,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionDeployArtifact = defineCreateObjectAction({
  objectType: objCloudArtifact,
  apiName: "deploy-artifact",
  displayName: "Deploy Artifact",
  description: "Initiates a governed deployment of a cloud artifact through its associated pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    artifactVersion: reqStr(),
    lastDeployedAt: reqTs(),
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
  description: "Triggers a re-execution of a failed or completed deployment pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    pipelineStatus: reqStr(),
    retryCount: reqInt(),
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
  description: "Marks a governance record as approved and binding for downstream actions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    approverId: reqStr(),
    rationale: reqStr(),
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
  description: "Deactivates an infrastructure node and drains its hosted artifacts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    nodeRole: reqStr(),
    cpuCapacity: reqDbl(),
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
  description: "Activates a policy definition to begin enforcement against linked nodes and pipelines.",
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
