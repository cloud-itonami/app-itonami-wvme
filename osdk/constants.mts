export const REPO_FULL_NAME = "cloud-itonami/app-itonami-wvme" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-wvme-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.wvmevulnerabilitydiagnosis" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiWvme" as const;
export const ONTOLOGY_DISPLAY_NAME = "WVME Vulnerability Diagnosis Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the WVME web-application vulnerability diagnosis platform, covering diagnostic specifications, dispatch orchestration, scanner evidence, and operator profiles." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/wvme-vulnerability-diagnosis-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DiagnosticSpecItem": "entityId",
  "DispatchMethod": "entityId",
  "ScanEvidence": "entityId",
  "OperatorProfile": "entityId",
  "MigrationRecord": "entityId",
  "DesktopBundleArtifact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "confirm-scan-evidence": {
    "objectType": "ScanEvidence",
    "primaryKey": "entityId"
  },
  "activate-operator-profile": {
    "objectType": "OperatorProfile",
    "primaryKey": "entityId"
  },
  "advance-migration-step": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  },
  "register-desktop-bundle": {
    "objectType": "DesktopBundleArtifact",
    "primaryKey": "entityId"
  },
  "review-diagnostic-spec": {
    "objectType": "DiagnosticSpecItem",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
