import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateInfrastructureNode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cpuCapacity: {
      displayName: 'CpuCapacity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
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
    isHealthy: {
      displayName: 'IsHealthy';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    memoryGb: {
      displayName: 'MemoryGb';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    nodeName: {
      displayName: 'NodeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    region: {
      displayName: 'Region';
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
   * Mark an infrastructure node as unhealthy and schedule it for decommissioning.
   */
  export interface Params {
    readonly cpuCapacity: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHealthy?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly memoryGb?: ActionParam.PrimitiveType<'double'> | null;

    readonly nodeName: ActionParam.PrimitiveType<'string'>;

    readonly region: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an infrastructure node as unhealthy and schedule it for decommissioning.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateInfrastructureNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateInfrastructureNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an infrastructure node as unhealthy and schedule it for decommissioning.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} cpuCapacity
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHealthy]
 * @param {ActionParam.PrimitiveType<"double">} [memoryGb]
 * @param {ActionParam.PrimitiveType<"string">} nodeName
 * @param {ActionParam.PrimitiveType<"string">} region
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateInfrastructureNode extends ActionDefinition<deactivateInfrastructureNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateInfrastructureNode';
    description: 'Mark an infrastructure node as unhealthy and schedule it for decommissioning.';
    displayName: 'Deactivate Infrastructure Node';
    modifiedEntities: {
      InfrastructureNode: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateInfrastructureNode.ParamsDefinition;
    rid: 'ri.action.deactivate-infrastructure-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-infrastructure-node';

    signatures: deactivateInfrastructureNode.Signatures;
  };
  apiName: 'deactivateInfrastructureNode';
  type: 'action';
  unsanitizedApiName: 'deactivate-infrastructure-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateInfrastructureNode: deactivateInfrastructureNode = {
  apiName: 'deactivateInfrastructureNode',
  type: 'action',
  unsanitizedApiName: 'deactivate-infrastructure-node',
  osdkMetadata: $osdkMetadata,
};
