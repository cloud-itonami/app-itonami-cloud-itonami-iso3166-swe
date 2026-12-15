import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketEntryEntity } from './MarketEntryEntity.js';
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

export namespace MarketEntryStore {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'factCount'
    | 'governanceStatus'
    | 'isContractValid'
    | 'iso3166Code'
    | 'lastTxAt'
    | 'storeId'
    | 'storeName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly storedEntities: MarketEntryEntity.ObjectSet;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FactCount'
     */
    readonly factCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsContractValid'
     */
    readonly isContractValid: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Iso3166Code'
     */
    readonly iso3166Code: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastTxAt'
     */
    readonly lastTxAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StoreId'
     */
    readonly storeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StoreName'
     */
    readonly storeName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MarketEntryStore, MarketEntryStore.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryStore.Props = keyof MarketEntryStore.Props,
  > = $Osdk.Instance<MarketEntryStore, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryStore.Props = keyof MarketEntryStore.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MarketEntryStore extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MarketEntryStore';
  primaryKeyApiName: 'storeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MarketEntryStore.ObjectSet;
    props: MarketEntryStore.Props;
    linksType: MarketEntryStore.Links;
    strictProps: MarketEntryStore.StrictProps;
    requiredProps: 'storeId';
    apiName: 'MarketEntryStore';
    description: 'The persistent DataScript-backed store (src/marketentry/store.cljk) holding market-entry facts, transactions, and derived state.';
    displayName: 'Market-Entry Store';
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
      storedEntities: $ObjectMetadata.Link<MarketEntryEntity, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'storeId';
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FactCount'
       */
      factCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsContractValid'
       */
      isContractValid: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Iso3166Code'
       */
      iso3166Code: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastTxAt'
       */
      lastTxAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StoreId'
       */
      storeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StoreName'
       */
      storeName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MarketEntryStore';
    status: 'ACTIVE';
    titleProperty: 'storeId';
    type: 'object';
    visibility: undefined;
  };
}

export const MarketEntryStore = {
  type: 'object',
  apiName: 'MarketEntryStore',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'storeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MarketEntryStore',
  },
} satisfies MarketEntryStore & { internalDoNotUseMetadata: { rid: string } } as MarketEntryStore;
