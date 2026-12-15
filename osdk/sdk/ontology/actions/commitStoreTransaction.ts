import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitStoreTransaction {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factCount: {
      displayName: 'FactCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isContractValid: {
      displayName: 'IsContractValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    lastTxAt: {
      displayName: 'LastTxAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    storeId: {
      displayName: 'StoreId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    storeName: {
      displayName: 'StoreName';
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
   * Commits a DataScript transaction to the market-entry store, updating fact count and last transaction timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isContractValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly iso3166Code?: ActionParam.PrimitiveType<'string'> | null;

    readonly lastTxAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly storeId: ActionParam.PrimitiveType<'string'>;

    readonly storeName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Commits a DataScript transaction to the market-entry store, updating fact count and last transaction timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitStoreTransaction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitStoreTransaction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Commits a DataScript transaction to the market-entry store, updating fact count and last transaction timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} factCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isContractValid]
 * @param {ActionParam.PrimitiveType<"string">} [iso3166Code]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastTxAt
 * @param {ActionParam.PrimitiveType<"string">} storeId
 * @param {ActionParam.PrimitiveType<"string">} storeName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commitStoreTransaction extends ActionDefinition<commitStoreTransaction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitStoreTransaction';
    description: 'Commits a DataScript transaction to the market-entry store, updating fact count and last transaction timestamp.';
    displayName: 'Commit Store Transaction';
    modifiedEntities: {
      MarketEntryStore: {
        created: true;
        modified: false;
      };
    };
    parameters: commitStoreTransaction.ParamsDefinition;
    rid: 'ri.action.commit-store-transaction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-store-transaction';

    signatures: commitStoreTransaction.Signatures;
  };
  apiName: 'commitStoreTransaction';
  type: 'action';
  unsanitizedApiName: 'commit-store-transaction';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitStoreTransaction: commitStoreTransaction = {
  apiName: 'commitStoreTransaction',
  type: 'action',
  unsanitizedApiName: 'commit-store-transaction',
  osdkMetadata: $osdkMetadata,
};
