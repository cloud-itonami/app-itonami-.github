<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-.github — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-github-v1`
- **Display Name**: Cloud Itonami Governance Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `cloudItonamiGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `cloudItonamiGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `CloudArtifact` (PK: `entityId`) — A deployable cloud artifact managed under governance controls.
- `DeploymentPipeline` (PK: `entityId`) — An orchestrated pipeline that deploys cloud artifacts through governed stages.
- `GovernanceRecord` (PK: `entityId`) — An audit record capturing governance decisions and approvals.
- `InfrastructureNode` (PK: `entityId`) — A compute or network node within the cloud infrastructure topology.
- `PolicyDefinition` (PK: `entityId`) — A declarative policy governing artifact deployment and infrastructure access.
