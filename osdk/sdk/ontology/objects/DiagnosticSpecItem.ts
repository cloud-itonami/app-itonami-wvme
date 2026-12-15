import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DispatchMethod } from './DispatchMethod.js';
import type { ScanEvidence } from './ScanEvidence.js';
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

export namespace DiagnosticSpecItem {
  export type PropertyKeys =
    | 'createdAt'
    | 'diagnosisMethod'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'ipaReference'
    | 'majorCategory'
    | 'minorCategory'
    | 'owaspReference'
    | 'severityWeight'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveredByMethods: DispatchMethod.ObjectSet;
    readonly mappedEvidence: $SingleLinkAccessor<ScanEvidence>;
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
     *   display name: 'DiagnosisMethod'
     */
    readonly diagnosisMethod: $PropType['string'] | undefined;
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
     *   display name: 'IpaReference'
     */
    readonly ipaReference: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MajorCategory'
     */
    readonly majorCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MinorCategory'
     */
    readonly minorCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OwaspReference'
     */
    readonly owaspReference: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeverityWeight'
     */
    readonly severityWeight: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DiagnosticSpecItem, DiagnosticSpecItem.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DiagnosticSpecItem.Props = keyof DiagnosticSpecItem.Props,
  > = $Osdk.Instance<DiagnosticSpecItem, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DiagnosticSpecItem.Props = keyof DiagnosticSpecItem.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DiagnosticSpecItem extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DiagnosticSpecItem';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DiagnosticSpecItem.ObjectSet;
    props: DiagnosticSpecItem.Props;
    linksType: DiagnosticSpecItem.Links;
    strictProps: DiagnosticSpecItem.StrictProps;
    requiredProps: 'entityId';
    apiName: 'DiagnosticSpecItem';
    description: 'A single row in SPEC.tsv representing one diagnostic check aligned with IPA web-health or OWASP guidelines.';
    displayName: 'Diagnostic Specification Item';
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
      coveredByMethods: $ObjectMetadata.Link<DispatchMethod, true>;
      mappedEvidence: $ObjectMetadata.Link<ScanEvidence, false>;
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
       *   display name: 'DiagnosisMethod'
       */
      diagnosisMethod: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IpaReference'
       */
      ipaReference: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MajorCategory'
       */
      majorCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MinorCategory'
       */
      minorCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OwaspReference'
       */
      owaspReference: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeverityWeight'
       */
      severityWeight: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.DiagnosticSpecItem';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const DiagnosticSpecItem = {
  type: 'object',
  apiName: 'DiagnosticSpecItem',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DiagnosticSpecItem',
  },
} satisfies DiagnosticSpecItem & { internalDoNotUseMetadata: { rid: string } } as DiagnosticSpecItem;
