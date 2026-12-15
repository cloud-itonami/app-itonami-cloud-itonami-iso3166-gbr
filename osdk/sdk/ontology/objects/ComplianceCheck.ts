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

export namespace ComplianceCheck {
  export type PropertyKeys =
    | 'checkCode'
    | 'checkedAt'
    | 'checkId'
    | 'checkResult'
    | 'createdAt'
    | 'detailMessage'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hardCheck'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly entity: $SingleLinkAccessor<MarketEntryEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CheckCode'
     */
    readonly checkCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckedAt'
     */
    readonly checkedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckId'
     */
    readonly checkId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CheckResult'
     */
    readonly checkResult: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DetailMessage'
     */
    readonly detailMessage: $PropType['string'] | undefined;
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
    readonly entityId: $PropType['string'] | undefined;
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
     *   display name: 'HardCheck'
     */
    readonly hardCheck: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ComplianceCheck, ComplianceCheck.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceCheck.Props = keyof ComplianceCheck.Props,
  > = $Osdk.Instance<ComplianceCheck, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceCheck.Props = keyof ComplianceCheck.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ComplianceCheck extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ComplianceCheck';
  primaryKeyApiName: 'checkId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ComplianceCheck.ObjectSet;
    props: ComplianceCheck.Props;
    linksType: ComplianceCheck.Links;
    strictProps: ComplianceCheck.StrictProps;
    requiredProps: 'checkId';
    apiName: 'ComplianceCheck';
    description: 'An individual compliance verification performed by the market-entry governor, such as uk-entity-missing or vat-unverified.';
    displayName: 'Compliance Check';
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
      entity: $ObjectMetadata.Link<MarketEntryEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'checkId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CheckCode'
       */
      checkCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckedAt'
       */
      checkedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckId'
       */
      checkId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckResult'
       */
      checkResult: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DetailMessage'
       */
      detailMessage: $PropertyDef<'string', 'nullable', 'single'>;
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
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HardCheck'
       */
      hardCheck: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.ComplianceCheck';
    status: 'ACTIVE';
    titleProperty: 'checkId';
    type: 'object';
    visibility: undefined;
  };
}

export const ComplianceCheck = {
  type: 'object',
  apiName: 'ComplianceCheck',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'checkId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ComplianceCheck',
  },
} satisfies ComplianceCheck & { internalDoNotUseMetadata: { rid: string } } as ComplianceCheck;
