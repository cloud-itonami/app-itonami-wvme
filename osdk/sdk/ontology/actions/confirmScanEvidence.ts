import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmScanEvidence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cvssScore: {
      displayName: 'CvssScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    detectedAt: {
      displayName: 'DetectedAt';
      multiplicity: false;
      nullable: true;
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
    evidencePayload: {
      displayName: 'EvidencePayload';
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
    findingTitle: {
      displayName: 'FindingTitle';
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
    scannerSource: {
      displayName: 'ScannerSource';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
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
   * Marks a scan evidence record as human-confirmed, updating the isConfirmed flag and recording the confirming operator.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cvssScore: ActionParam.PrimitiveType<'double'>;

    readonly detectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidencePayload?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingTitle: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly scannerSource?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a scan evidence record as human-confirmed, updating the isConfirmed flag and recording the confirming operator.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmScanEvidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmScanEvidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a scan evidence record as human-confirmed, updating the isConfirmed flag and recording the confirming operator.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} cvssScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [detectedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [evidencePayload]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} findingTitle
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [scannerSource]
 * @param {ActionParam.PrimitiveType<"string">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmScanEvidence extends ActionDefinition<confirmScanEvidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmScanEvidence';
    description: 'Marks a scan evidence record as human-confirmed, updating the isConfirmed flag and recording the confirming operator.';
    displayName: 'Confirm Scan Evidence';
    modifiedEntities: {
      ScanEvidence: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmScanEvidence.ParamsDefinition;
    rid: 'ri.action.confirm-scan-evidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-scan-evidence';

    signatures: confirmScanEvidence.Signatures;
  };
  apiName: 'confirmScanEvidence';
  type: 'action';
  unsanitizedApiName: 'confirm-scan-evidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmScanEvidence: confirmScanEvidence = {
  apiName: 'confirmScanEvidence',
  type: 'action',
  unsanitizedApiName: 'confirm-scan-evidence',
  osdkMetadata: $osdkMetadata,
};
