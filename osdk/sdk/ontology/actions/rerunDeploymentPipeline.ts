import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rerunDeploymentPipeline {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastRunAt: {
      displayName: 'LastRunAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    pipelineName: {
      displayName: 'PipelineName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runCount: {
      displayName: 'RunCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    successRate: {
      displayName: 'SuccessRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    triggerEvent: {
      displayName: 'TriggerEvent';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Manually trigger a re-execution of the deployment pipeline for the selected artifact.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRunAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pipelineName: ActionParam.PrimitiveType<'string'>;

    readonly runCount: ActionParam.PrimitiveType<'integer'>;

    readonly successRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly triggerEvent: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Manually trigger a re-execution of the deployment pipeline for the selected artifact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rerunDeploymentPipeline.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rerunDeploymentPipeline.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Manually trigger a re-execution of the deployment pipeline for the selected artifact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRunAt]
 * @param {ActionParam.PrimitiveType<"string">} pipelineName
 * @param {ActionParam.PrimitiveType<"integer">} runCount
 * @param {ActionParam.PrimitiveType<"double">} [successRate]
 * @param {ActionParam.PrimitiveType<"string">} triggerEvent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rerunDeploymentPipeline extends ActionDefinition<rerunDeploymentPipeline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rerunDeploymentPipeline';
    description: 'Manually trigger a re-execution of the deployment pipeline for the selected artifact.';
    displayName: 'Rerun Deployment Pipeline';
    modifiedEntities: {
      DeploymentPipeline: {
        created: true;
        modified: false;
      };
    };
    parameters: rerunDeploymentPipeline.ParamsDefinition;
    rid: 'ri.action.rerun-deployment-pipeline';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rerun-deployment-pipeline';

    signatures: rerunDeploymentPipeline.Signatures;
  };
  apiName: 'rerunDeploymentPipeline';
  type: 'action';
  unsanitizedApiName: 'rerun-deployment-pipeline';
  osdkMetadata: typeof $osdkMetadata;
}

export const rerunDeploymentPipeline: rerunDeploymentPipeline = {
  apiName: 'rerunDeploymentPipeline',
  type: 'action',
  unsanitizedApiName: 'rerun-deployment-pipeline',
  osdkMetadata: $osdkMetadata,
};
