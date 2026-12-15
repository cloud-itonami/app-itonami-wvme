import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DiagnosticSpecItem } from './DiagnosticSpecItem.js';
import type { ScanEvidence } from './ScanEvidence.js';
import type { OperatorProfile } from './OperatorProfile.js';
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

export namespace DispatchMethod {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isAsync'
    | 'methodName'
    | 'requestSchema'
    | 'responseSchema'
    | 'targetEndpoint'
    | 'timeoutMs'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveringSpecItems: $SingleLinkAccessor<DiagnosticSpecItem>;
    readonly managingProfiles: $SingleLinkAccessor<OperatorProfile>;
    readonly producedEvidence: ScanEvidence.ObjectSet;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'IsAsync'
     */
    readonly isAsync: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MethodName'
     */
    readonly methodName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestSchema'
     */
    readonly requestSchema: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResponseSchema'
     */
    readonly responseSchema: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetEndpoint'
     */
    readonly targetEndpoint: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TimeoutMs'
     */
    readonly timeoutMs: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DispatchMethod, DispatchMethod.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DispatchMethod.Props = keyof DispatchMethod.Props,
  > = $Osdk.Instance<DispatchMethod, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DispatchMethod.Props = keyof DispatchMethod.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DispatchMethod extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DispatchMethod';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DispatchMethod.ObjectSet;
    props: DispatchMethod.Props;
    linksType: DispatchMethod.Links;
    strictProps: DispatchMethod.StrictProps;
    requiredProps: 'entityId';
    apiName: 'DispatchMethod';
    description: 'An edge-layer method exposed by the appview worker that relays requests to the scanner orchestration service.';
    displayName: 'Dispatcher Method';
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
      coveringSpecItems: $ObjectMetadata.Link<DiagnosticSpecItem, false>;
      managingProfiles: $ObjectMetadata.Link<OperatorProfile, false>;
      producedEvidence: $ObjectMetadata.Link<ScanEvidence, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsAsync'
       */
      isAsync: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MethodName'
       */
      methodName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestSchema'
       */
      requestSchema: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResponseSchema'
       */
      responseSchema: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetEndpoint'
       */
      targetEndpoint: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TimeoutMs'
       */
      timeoutMs: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.DispatchMethod';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const DispatchMethod = {
  type: 'object',
  apiName: 'DispatchMethod',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DispatchMethod',
  },
} satisfies DispatchMethod & { internalDoNotUseMetadata: { rid: string } } as DispatchMethod;
