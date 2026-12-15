import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-wvme under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDiagnosticSpecItem = defineObject({
  apiName: "DiagnosticSpecItem",
  displayName: "Diagnostic Specification Item",
  pluralDisplayName: "Diagnostic Specification Items",
  description: "A single row in SPEC.tsv representing one diagnostic check aligned with IPA web-health or OWASP guidelines.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    majorCategory: str(),
    minorCategory: str(),
    diagnosisMethod: str(),
    owaspReference: str(),
    ipaReference: str(),
    severityWeight: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispatchMethod = defineObject({
  apiName: "DispatchMethod",
  displayName: "Dispatcher Method",
  pluralDisplayName: "Dispatcher Methods",
  description: "An edge-layer method exposed by the appview worker that relays requests to the scanner orchestration service.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    methodName: str(),
    targetEndpoint: str(),
    requestSchema: str(),
    responseSchema: str(),
    isAsync: bool(),
    timeoutMs: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScanEvidence = defineObject({
  apiName: "ScanEvidence",
  displayName: "Scan Evidence Record",
  pluralDisplayName: "Scan Evidence Records",
  description: "A single finding or evidence artifact produced by the DAST scanner during a vulnerability diagnosis run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    findingTitle: str(),
    severityLevel: str(),
    cvssScore: dbl(),
    evidencePayload: str(),
    scannerSource: str(),
    detectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Operator Profile",
  pluralDisplayName: "Operator Profiles",
  description: "A Hermes profile defining an operator's role, scheduled jobs, and permissions within the WVME platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    soulDirective: str(),
    cronSchedule: str(),
    evidenceScriptPath: str(),
    isActive: bool(),
    lastActivatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A tracked migration step or status entry from MIGRATION_STATUS.md or migration.edn.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationStep: str(),
    status: str(),
    targetWave: int(),
    completedAt: ts(),
    isBlocking: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDesktopBundleArtifact = defineObject({
  apiName: "DesktopBundleArtifact",
  displayName: "Desktop Bundle Artifact",
  pluralDisplayName: "Desktop Bundle Artifacts",
  description: "A Tauri desktop application bundle artifact including native binaries, web assets, and capability manifests.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bundleVersion: str(),
    platform: str(),
    nativeBinaryPath: str(),
    webAssetManifest: str(),
    capabilityManifest: str(),
    builtAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSpecItemCoversDispatchMethod = defineLink({
  apiName: "specItemCoversDispatchMethod",
  one: {
    object: objDiagnosticSpecItem,
    metadata: {
      apiName: "coveredByMethods",
      displayName: "coveredByMethods",
      pluralDisplayName: "coveredByMethods",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispatchMethod,
    metadata: {
      apiName: "coveringSpecItems",
      displayName: "coveringSpecItems",
      pluralDisplayName: "coveringSpecItems",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchMethodProducesEvidence = defineLink({
  apiName: "dispatchMethodProducesEvidence",
  one: {
    object: objDispatchMethod,
    metadata: {
      apiName: "producedEvidence",
      displayName: "producedEvidence",
      pluralDisplayName: "producedEvidence",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScanEvidence,
    metadata: {
      apiName: "producingMethod",
      displayName: "producingMethod",
      pluralDisplayName: "producingMethod",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorProfileManagesDispatch = defineLink({
  apiName: "operatorProfileManagesDispatch",
  one: {
    object: objOperatorProfile,
    metadata: {
      apiName: "managedMethods",
      displayName: "managedMethods",
      pluralDisplayName: "managedMethods",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispatchMethod,
    metadata: {
      apiName: "managingProfiles",
      displayName: "managingProfiles",
      pluralDisplayName: "managingProfiles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationRecordTracksBundle = defineLink({
  apiName: "migrationRecordTracksBundle",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "trackedArtifacts",
      displayName: "trackedArtifacts",
      pluralDisplayName: "trackedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesktopBundleArtifact,
    metadata: {
      apiName: "trackingMigrations",
      displayName: "trackingMigrations",
      pluralDisplayName: "trackingMigrations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScanEvidenceMapsToSpecItem = defineLink({
  apiName: "scanEvidenceMapsToSpecItem",
  one: {
    object: objScanEvidence,
    metadata: {
      apiName: "mappedSpecItems",
      displayName: "mappedSpecItems",
      pluralDisplayName: "mappedSpecItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiagnosticSpecItem,
    metadata: {
      apiName: "mappedEvidence",
      displayName: "mappedEvidence",
      pluralDisplayName: "mappedEvidence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionConfirmScanEvidence = defineCreateObjectAction({
  objectType: objScanEvidence,
  apiName: "confirm-scan-evidence",
  displayName: "Confirm Scan Evidence",
  description: "Marks a scan evidence record as human-confirmed, updating the isConfirmed flag and recording the confirming operator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    findingTitle: reqStr(),
    severityLevel: reqStr(),
    cvssScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateOperatorProfile = defineCreateObjectAction({
  objectType: objOperatorProfile,
  apiName: "activate-operator-profile",
  displayName: "Activate Operator Profile",
  description: "Enables an operator profile by setting isActive to true and recording the activation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    soulDirective: reqStr(),
    cronSchedule: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMigrationStep = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "advance-migration-step",
  displayName: "Advance Migration Step",
  description: "Transitions a migration record from in-progress to completed, stamping the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationStep: reqStr(),
    status: reqStr(),
    targetWave: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterDesktopBundle = defineCreateObjectAction({
  objectType: objDesktopBundleArtifact,
  apiName: "register-desktop-bundle",
  displayName: "Register Desktop Bundle",
  description: "Registers a newly built Tauri desktop bundle artifact with its platform, version, and build metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bundleVersion: reqStr(),
    platform: reqStr(),
    nativeBinaryPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReviewDiagnosticSpec = defineCreateObjectAction({
  objectType: objDiagnosticSpecItem,
  apiName: "review-diagnostic-spec",
  displayName: "Review Diagnostic Spec Item",
  description: "Updates the lastReviewedAt timestamp and optionally toggles isActive for a diagnostic specification item.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    majorCategory: reqStr(),
    minorCategory: reqStr(),
    diagnosisMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
