import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeComplianceCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkCode: {
      displayName: 'CheckCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkedAt: {
      displayName: 'CheckedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    checkId: {
      displayName: 'CheckId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkResult: {
      displayName: 'CheckResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detailMessage: {
      displayName: 'DetailMessage';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    hardCheck: {
      displayName: 'HardCheck';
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
   * Run a named compliance check (e.g. uk-entity-missing) against the entity and record the result.
   */
  export interface Params {
    readonly checkCode: ActionParam.PrimitiveType<'string'>;

    readonly checkedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly checkId: ActionParam.PrimitiveType<'string'>;

    readonly checkResult: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detailMessage?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hardCheck?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run a named compliance check (e.g. uk-entity-missing) against the entity and record the result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeComplianceCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeComplianceCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run a named compliance check (e.g. uk-entity-missing) against the entity and record the result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkCode
 * @param {ActionParam.PrimitiveType<"timestamp">} checkedAt
 * @param {ActionParam.PrimitiveType<"string">} checkId
 * @param {ActionParam.PrimitiveType<"string">} checkResult
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [detailMessage]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hardCheck]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeComplianceCheck extends ActionDefinition<executeComplianceCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeComplianceCheck';
    description: 'Run a named compliance check (e.g. uk-entity-missing) against the entity and record the result.';
    displayName: 'Execute Compliance Check';
    modifiedEntities: {
      ComplianceCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: executeComplianceCheck.ParamsDefinition;
    rid: 'ri.action.execute-compliance-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-compliance-check';

    signatures: executeComplianceCheck.Signatures;
  };
  apiName: 'executeComplianceCheck';
  type: 'action';
  unsanitizedApiName: 'execute-compliance-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeComplianceCheck: executeComplianceCheck = {
  apiName: 'executeComplianceCheck',
  type: 'action',
  unsanitizedApiName: 'execute-compliance-check',
  osdkMetadata: $osdkMetadata,
};
