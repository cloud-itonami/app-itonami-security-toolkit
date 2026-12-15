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
    mitmUpstream: {
      displayName: 'MitmUpstream';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    replayCount: {
      displayName: 'ReplayCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    requestMethod: {
      displayName: 'RequestMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestPath: {
      displayName: 'RequestPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    responseStatus: {
      displayName: 'ResponseStatus';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Increments the replayCount on an HTTP request record and dispatches the request through the injected IO provider.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mitmUpstream?: ActionParam.PrimitiveType<'string'> | null;

    readonly replayCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly requestMethod: ActionParam.PrimitiveType<'string'>;

    readonly requestPath: ActionParam.PrimitiveType<'string'>;

    readonly responseStatus: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Increments the replayCount on an HTTP request record and dispatches the request through the injected IO provider.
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
 * Increments the replayCount on an HTTP request record and dispatches the request through the injected IO provider.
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
 * @param {ActionParam.PrimitiveType<"string">} [mitmUpstream]
 * @param {ActionParam.PrimitiveType<"integer">} [replayCount]
 * @param {ActionParam.PrimitiveType<"string">} requestMethod
 * @param {ActionParam.PrimitiveType<"string">} requestPath
 * @param {ActionParam.PrimitiveType<"integer">} responseStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface replayHttpRequest extends ActionDefinition<replayHttpRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'replayHttpRequest';
    description: 'Increments the replayCount on an HTTP request record and dispatches the request through the injected IO provider.';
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
