import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CloudArtifact } from './CloudArtifact.js';
import type { GovernanceRecord } from './GovernanceRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DeploymentPipeline {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastRunAt'
    | 'pipelineName'
    | 'runCount'
    | 'successRate'
    | 'triggerEvent'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditRecords: GovernanceRecord.ObjectSet;
    readonly deployedArtifacts: $SingleLinkAccessor<CloudArtifact>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastRunAt'
     */
    readonly lastRunAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PipelineName'
     */
    readonly pipelineName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunCount'
     */
    readonly runCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuccessRate'
     */
    readonly successRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TriggerEvent'
     */
    readonly triggerEvent: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DeploymentPipeline, DeploymentPipeline.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeploymentPipeline.Props = keyof DeploymentPipeline.Props,
  > = $Osdk.Instance<DeploymentPipeline, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeploymentPipeline.Props = keyof DeploymentPipeline.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DeploymentPipeline extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DeploymentPipeline';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DeploymentPipeline.ObjectSet;
    props: DeploymentPipeline.Props;
    linksType: DeploymentPipeline.Links;
    strictProps: DeploymentPipeline.StrictProps;
    requiredProps: 'entityId';
    apiName: 'DeploymentPipeline';
    description: 'An automated pipeline that builds, tests, and deploys cloud artifacts.';
    displayName: 'Deployment Pipeline';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      auditRecords: $ObjectMetadata.Link<GovernanceRecord, true>;
      deployedArtifacts: $ObjectMetadata.Link<CloudArtifact, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastRunAt'
       */
      lastRunAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PipelineName'
       */
      pipelineName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunCount'
       */
      runCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuccessRate'
       */
      successRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TriggerEvent'
       */
      triggerEvent: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DeploymentPipeline';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const DeploymentPipeline = {
  type: 'object',
  apiName: 'DeploymentPipeline',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DeploymentPipeline',
  },
} satisfies DeploymentPipeline & { internalDoNotUseMetadata: { rid: string } } as DeploymentPipeline;
