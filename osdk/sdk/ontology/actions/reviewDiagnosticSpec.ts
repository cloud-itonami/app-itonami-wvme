import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reviewDiagnosticSpec {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    diagnosisMethod: {
      displayName: 'DiagnosisMethod';
      multiplicity: false;
      nullable: false;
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
    ipaReference: {
      displayName: 'IpaReference';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    majorCategory: {
      displayName: 'MajorCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    minorCategory: {
      displayName: 'MinorCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    owaspReference: {
      displayName: 'OwaspReference';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityWeight: {
      displayName: 'SeverityWeight';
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
   * Updates the lastReviewedAt timestamp and optionally toggles isActive for a diagnostic specification item.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diagnosisMethod: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ipaReference?: ActionParam.PrimitiveType<'string'> | null;

    readonly majorCategory: ActionParam.PrimitiveType<'string'>;

    readonly minorCategory: ActionParam.PrimitiveType<'string'>;

    readonly owaspReference?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityWeight?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the lastReviewedAt timestamp and optionally toggles isActive for a diagnostic specification item.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reviewDiagnosticSpec.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reviewDiagnosticSpec.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the lastReviewedAt timestamp and optionally toggles isActive for a diagnostic specification item.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} diagnosisMethod
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ipaReference]
 * @param {ActionParam.PrimitiveType<"string">} majorCategory
 * @param {ActionParam.PrimitiveType<"string">} minorCategory
 * @param {ActionParam.PrimitiveType<"string">} [owaspReference]
 * @param {ActionParam.PrimitiveType<"double">} [severityWeight]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reviewDiagnosticSpec extends ActionDefinition<reviewDiagnosticSpec.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reviewDiagnosticSpec';
    description: 'Updates the lastReviewedAt timestamp and optionally toggles isActive for a diagnostic specification item.';
    displayName: 'Review Diagnostic Spec Item';
    modifiedEntities: {
      DiagnosticSpecItem: {
        created: true;
        modified: false;
      };
    };
    parameters: reviewDiagnosticSpec.ParamsDefinition;
    rid: 'ri.action.review-diagnostic-spec';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'review-diagnostic-spec';

    signatures: reviewDiagnosticSpec.Signatures;
  };
  apiName: 'reviewDiagnosticSpec';
  type: 'action';
  unsanitizedApiName: 'review-diagnostic-spec';
  osdkMetadata: typeof $osdkMetadata;
}

export const reviewDiagnosticSpec: reviewDiagnosticSpec = {
  apiName: 'reviewDiagnosticSpec',
  type: 'action',
  unsanitizedApiName: 'review-diagnostic-spec',
  osdkMetadata: $osdkMetadata,
};
