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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    portRangeEnd: {
      displayName: 'PortRangeEnd';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    portRangeStart: {
      displayName: 'PortRangeStart';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scanApproved: {
      displayName: 'ScanApproved';
      multiplicity: false;
      nullable: true;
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
   * Grant approval for active scanning on a scan target, satisfying the :approval-required policy gate.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hostAddress: ActionParam.PrimitiveType<'string'>;

    readonly lastScanTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly portRangeEnd: ActionParam.PrimitiveType<'integer'>;

    readonly portRangeStart: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scanApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Grant approval for active scanning on a scan target, satisfying the :approval-required policy gate.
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
 * Grant approval for active scanning on a scan target, satisfying the :approval-required policy gate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hostAddress
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastScanTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} portRangeEnd
 * @param {ActionParam.PrimitiveType<"integer">} portRangeStart
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [scanApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveScanTarget extends ActionDefinition<approveScanTarget.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveScanTarget';
    description: 'Grant approval for active scanning on a scan target, satisfying the :approval-required policy gate.';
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
