import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyVatRegistration {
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
    entityType: {
      displayName: 'EntityType';
      multiplicity: false;
      nullable: true;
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
    incorporationDate: {
      displayName: 'IncorporationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    legalName: {
      displayName: 'LegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAddress: {
      displayName: 'RegisteredAddress';
      multiplicity: false;
      nullable: true;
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
    vatNumber: {
      displayName: 'VatNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vatVerified: {
      displayName: 'VatVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Run the vat-unverified HARD check against HMRC records and update the entity's verification status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entityType?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incorporationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly legalName: ActionParam.PrimitiveType<'string'>;

    readonly registeredAddress?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vatNumber: ActionParam.PrimitiveType<'string'>;

    readonly vatVerified?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the vat-unverified HARD check against HMRC records and update the entity's verification status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyVatRegistration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyVatRegistration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the vat-unverified HARD check against HMRC records and update the entity's verification status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [entityType]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} incorporationDate
 * @param {ActionParam.PrimitiveType<"string">} legalName
 * @param {ActionParam.PrimitiveType<"string">} [registeredAddress]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vatNumber
 * @param {ActionParam.PrimitiveType<"boolean">} [vatVerified]
 */
export interface verifyVatRegistration extends ActionDefinition<verifyVatRegistration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyVatRegistration';
    description: "Run the vat-unverified HARD check against HMRC records and update the entity's verification status.";
    displayName: 'Verify VAT Registration';
    modifiedEntities: {
      MarketEntryEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyVatRegistration.ParamsDefinition;
    rid: 'ri.action.verify-vat-registration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-vat-registration';

    signatures: verifyVatRegistration.Signatures;
  };
  apiName: 'verifyVatRegistration';
  type: 'action';
  unsanitizedApiName: 'verify-vat-registration';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyVatRegistration: verifyVatRegistration = {
  apiName: 'verifyVatRegistration',
  type: 'action',
  unsanitizedApiName: 'verify-vat-registration',
  osdkMetadata: $osdkMetadata,
};
