import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDiagnosticSpecItem = defineObject({
  apiName: "DiagnosticSpecItem",
  displayName: "Diagnostic Specification Item",
  pluralDisplayName: "Diagnostic Specification Items",
  description: "A single diagnostic check item from SPEC.tsv aligned with OWASP Security Testing Guideline and IPA web health diagnosis specification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    categoryCode: str(),
    subcategoryCode: str(),
    diagnosisMethod: str(),
    severityWeight: dbl(),
    isEnabled: bool(),
    lastModifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispatchMethod = defineObject({
  apiName: "DispatchMethod",
  displayName: "Dispatch Method",
  pluralDisplayName: "Dispatch Methods",
  description: "An edge-layer method exposed by the appview worker that relays requests to the scanner orchestration service.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    methodName: str(),
    targetEndpoint: str(),
    timeoutMs: int(),
    isActive: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScanEvidence = defineObject({
  apiName: "ScanEvidence",
  displayName: "Scan Evidence",
  pluralDisplayName: "Scan Evidences",
  description: "Evidence artifact produced by the DAST scanner (zap-proxy) during vulnerability diagnosis execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scanType: str(),
    findingCount: int(),
    riskScore: dbl(),
    isConfirmed: bool(),
    capturedAt: ts(),
    evidenceDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "Record tracking migration progress for the WVME platform components across repository waves.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationStep: str(),
    waveNumber: int(),
    completionPercent: dbl(),
    isBlocked: bool(),
    startedAt: ts(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Operator Profile",
  pluralDisplayName: "Operator Profiles",
  description: "Profile defining an operator's permissions, cron jobs, and SOUL configuration for the WVME diagnosis platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    soulDigest: str(),
    cronJobCount: int(),
    isActive: bool(),
    activatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDesktopBundleArtifact = defineObject({
  apiName: "DesktopBundleArtifact",
  displayName: "Desktop Bundle Artifact",
  pluralDisplayName: "Desktop Bundle Artifacts",
  description: "Tauri desktop application bundle artifact containing the WVME diagnosis actor runtime and vendor assets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bundleVersion: str(),
    platformTarget: str(),
    bundleSizeBytes: int(),
    isSigned: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSpecItemHasEvidence = defineLink({
  apiName: "specItemHasEvidence",
  one: {
    object: objDiagnosticSpecItem,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScanEvidence,
    metadata: {
      apiName: "specItem",
      displayName: "specItem",
      pluralDisplayName: "specItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchMethodInvokesScan = defineLink({
  apiName: "dispatchMethodInvokesScan",
  one: {
    object: objDispatchMethod,
    metadata: {
      apiName: "scanResults",
      displayName: "scanResults",
      pluralDisplayName: "scanResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScanEvidence,
    metadata: {
      apiName: "dispatchMethod",
      displayName: "dispatchMethod",
      pluralDisplayName: "dispatchMethod",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorProfileManagesMigration = defineLink({
  apiName: "operatorProfileManagesMigration",
  one: {
    object: objOperatorProfile,
    metadata: {
      apiName: "migrationRecords",
      displayName: "migrationRecords",
      pluralDisplayName: "migrationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationRecord,
    metadata: {
      apiName: "operatorProfile",
      displayName: "operatorProfile",
      pluralDisplayName: "operatorProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationRecordProducesBundle = defineLink({
  apiName: "migrationRecordProducesBundle",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "bundleArtifacts",
      displayName: "bundleArtifacts",
      pluralDisplayName: "bundleArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesktopBundleArtifact,
    metadata: {
      apiName: "migrationRecord",
      displayName: "migrationRecord",
      pluralDisplayName: "migrationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSpecItemValidatedByOperator = defineLink({
  apiName: "specItemValidatedByOperator",
  one: {
    object: objDiagnosticSpecItem,
    metadata: {
      apiName: "validationOperators",
      displayName: "validationOperators",
      pluralDisplayName: "validationOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorProfile,
    metadata: {
      apiName: "specItem",
      displayName: "specItem",
      pluralDisplayName: "specItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "wvmeVulnerabilityDiagnosisToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "wvmeVulnerabilityDiagnosisGovernedRecords",
      displayName: "wvmeVulnerabilityDiagnosisGovernedRecords",
      pluralDisplayName: "wvmeVulnerabilityDiagnosisGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiagnosticSpecItem,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "wvmeVulnerabilityDiagnosisToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "wvmeVulnerabilityDiagnosisDomainItems",
      displayName: "wvmeVulnerabilityDiagnosisDomainItems",
      pluralDisplayName: "wvmeVulnerabilityDiagnosisDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiagnosticSpecItem,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterDesktopBundle = defineCreateObjectAction({
  objectType: objDesktopBundleArtifact,
  apiName: "register-desktop-bundle",
  displayName: "Register Desktop Bundle",
  description: "Registers a new Tauri desktop bundle artifact into the ontology with platform target and version metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bundleVersion: reqStr(),
    platformTarget: reqStr(),
    bundleSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmScanEvidence = defineCreateObjectAction({
  objectType: objScanEvidence,
  apiName: "confirm-scan-evidence",
  displayName: "Confirm Scan Evidence",
  description: "Marks a scan evidence record as manually confirmed by an operator, enabling downstream report generation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scanType: reqStr(),
    findingCount: reqInt(),
    riskScore: reqDbl(),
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
  description: "Advances the migration record to the next step in the wave plan, updating completion percentage and timestamps.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationStep: reqStr(),
    waveNumber: reqInt(),
    completionPercent: reqDbl(),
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
  description: "Activates an operator profile, enabling its cron jobs and SOUL configuration for the diagnosis platform.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    soulDigest: reqStr(),
    cronJobCount: reqInt(),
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
  displayName: "Review Diagnostic Spec",
  description: "Initiates a review of a diagnostic specification item against OWASP and IPA standards, toggling enabled state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    categoryCode: reqStr(),
    subcategoryCode: reqStr(),
    diagnosisMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
