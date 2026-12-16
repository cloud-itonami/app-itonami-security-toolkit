import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace replayHttpRequest {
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    replayable: {
      displayName: 'Replayable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestMethod: {
      displayName: 'RequestMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestUrl: {
      displayName: 'RequestUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    responseStatusCode: {
      displayName: 'ResponseStatusCode';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    responseTimeMs: {
      displayName: 'ResponseTimeMs';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Replay or repeat a recorded HTTP request through the configured IO provider for analysis.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly replayable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestMethod: ActionParam.PrimitiveType<'string'>;

    readonly requestUrl: ActionParam.PrimitiveType<'string'>;

    readonly responseStatusCode: ActionParam.PrimitiveType<'integer'>;

    readonly responseTimeMs?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Replay or repeat a recorded HTTP request through the configured IO provider for analysis.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: replayHttpRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<replayHttpRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Replay or repeat a recorded HTTP request through the configured IO provider for analysis.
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
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [replayable]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} requestMethod
 * @param {ActionParam.PrimitiveType<"string">} requestUrl
 * @param {ActionParam.PrimitiveType<"integer">} responseStatusCode
 * @param {ActionParam.PrimitiveType<"double">} [responseTimeMs]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface replayHttpRequest extends ActionDefinition<replayHttpRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'replayHttpRequest';
    description: 'Replay or repeat a recorded HTTP request through the configured IO provider for analysis.';
    displayName: 'Replay HTTP Request';
    modifiedEntities: {
      HttpRequestRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: replayHttpRequest.ParamsDefinition;
    rid: 'ri.action.replay-http-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'replay-http-request';

    signatures: replayHttpRequest.Signatures;
  };
  apiName: 'replayHttpRequest';
  type: 'action';
  unsanitizedApiName: 'replay-http-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const replayHttpRequest: replayHttpRequest = {
  apiName: 'replayHttpRequest',
  type: 'action',
  unsanitizedApiName: 'replay-http-request',
  osdkMetadata: $osdkMetadata,
};
