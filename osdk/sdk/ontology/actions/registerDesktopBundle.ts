import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerDesktopBundle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    builtAt: {
      displayName: 'BuiltAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    bundleVersion: {
      displayName: 'BundleVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    capabilityManifest: {
      displayName: 'CapabilityManifest';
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
    nativeBinaryPath: {
      displayName: 'NativeBinaryPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    platform: {
      displayName: 'Platform';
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
    webAssetManifest: {
      displayName: 'WebAssetManifest';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Registers a newly built Tauri desktop bundle artifact with its platform, version, and build metadata.
   */
  export interface Params {
    readonly builtAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly bundleVersion: ActionParam.PrimitiveType<'string'>;

    readonly capabilityManifest?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly nativeBinaryPath: ActionParam.PrimitiveType<'string'>;

    readonly platform: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly webAssetManifest?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a newly built Tauri desktop bundle artifact with its platform, version, and build metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerDesktopBundle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerDesktopBundle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a newly built Tauri desktop bundle artifact with its platform, version, and build metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [builtAt]
 * @param {ActionParam.PrimitiveType<"string">} bundleVersion
 * @param {ActionParam.PrimitiveType<"string">} [capabilityManifest]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} nativeBinaryPath
 * @param {ActionParam.PrimitiveType<"string">} platform
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [webAssetManifest]
 */
export interface registerDesktopBundle extends ActionDefinition<registerDesktopBundle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerDesktopBundle';
    description: 'Registers a newly built Tauri desktop bundle artifact with its platform, version, and build metadata.';
    displayName: 'Register Desktop Bundle';
    modifiedEntities: {
      DesktopBundleArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: registerDesktopBundle.ParamsDefinition;
    rid: 'ri.action.register-desktop-bundle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-desktop-bundle';

    signatures: registerDesktopBundle.Signatures;
  };
  apiName: 'registerDesktopBundle';
  type: 'action';
  unsanitizedApiName: 'register-desktop-bundle';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerDesktopBundle: registerDesktopBundle = {
  apiName: 'registerDesktopBundle',
  type: 'action',
  unsanitizedApiName: 'register-desktop-bundle',
  osdkMetadata: $osdkMetadata,
};
