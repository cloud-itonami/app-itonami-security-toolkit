import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveScanTarget {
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
    hostAddress: {
      displayName: 'HostAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastScanTimestamp: {
      displayName: 'LastScanTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    portRange: {
      displayName: 'PortRange';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scanApproved: {
      displayName: 'ScanApproved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Sets the scanApproved flag to true on a scan target, satisfying the policy gate requirement before active scanning.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hostAddress: ActionParam.PrimitiveType<'string'>;

    readonly lastScanTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly portRange: ActionParam.PrimitiveType<'string'>;

    readonly scanApproved: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the scanApproved flag to true on a scan target, satisfying the policy gate requirement before active scanning.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveScanTarget.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveScanTarget.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the scanApproved flag to true on a scan target, satisfying the policy gate requirement before active scanning.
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
 * @param {ActionParam.PrimitiveType<"string">} hostAddress
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastScanTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} portRange
 * @param {ActionParam.PrimitiveType<"boolean">} scanApproved
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveScanTarget extends ActionDefinition<approveScanTarget.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveScanTarget';
    description: 'Sets the scanApproved flag to true on a scan target, satisfying the policy gate requirement before active scanning.';
    displayName: 'Approve Scan Target';
    modifiedEntities: {
      ScanTarget: {
        created: true;
        modified: false;
      };
    };
    parameters: approveScanTarget.ParamsDefinition;
    rid: 'ri.action.approve-scan-target';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-scan-target';

    signatures: approveScanTarget.Signatures;
  };
  apiName: 'approveScanTarget';
  type: 'action';
  unsanitizedApiName: 'approve-scan-target';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveScanTarget: approveScanTarget = {
  apiName: 'approveScanTarget',
  type: 'action',
  unsanitizedApiName: 'approve-scan-target',
  osdkMetadata: $osdkMetadata,
};
