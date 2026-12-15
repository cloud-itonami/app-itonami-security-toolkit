import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerIoProvider {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    closeSupported: {
      displayName: 'CloseSupported';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    connectionOpen: {
      displayName: 'ConnectionOpen';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    providerType: {
      displayName: 'ProviderType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recvSupported: {
      displayName: 'RecvSupported';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sendSupported: {
      displayName: 'SendSupported';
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
   * Registers a new IO provider implementation (jvm, node, or fake) for use by scan and HTTP operations.
   */
  export interface Params {
    readonly closeSupported?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly connectionOpen: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly providerType: ActionParam.PrimitiveType<'string'>;

    readonly recvSupported?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sendSupported: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new IO provider implementation (jvm, node, or fake) for use by scan and HTTP operations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerIoProvider.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerIoProvider.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new IO provider implementation (jvm, node, or fake) for use by scan and HTTP operations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [closeSupported]
 * @param {ActionParam.PrimitiveType<"boolean">} connectionOpen
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} providerType
 * @param {ActionParam.PrimitiveType<"boolean">} [recvSupported]
 * @param {ActionParam.PrimitiveType<"boolean">} sendSupported
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerIoProvider extends ActionDefinition<registerIoProvider.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerIoProvider';
    description: 'Registers a new IO provider implementation (jvm, node, or fake) for use by scan and HTTP operations.';
    displayName: 'Register IO Provider';
    modifiedEntities: {
      IoProvider: {
        created: true;
        modified: false;
      };
    };
    parameters: registerIoProvider.ParamsDefinition;
    rid: 'ri.action.register-io-provider';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-io-provider';

    signatures: registerIoProvider.Signatures;
  };
  apiName: 'registerIoProvider';
  type: 'action';
  unsanitizedApiName: 'register-io-provider';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerIoProvider: registerIoProvider = {
  apiName: 'registerIoProvider',
  type: 'action',
  unsanitizedApiName: 'register-io-provider',
  osdkMetadata: $osdkMetadata,
};
