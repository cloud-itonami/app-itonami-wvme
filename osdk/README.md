<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-wvme — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-wvme-v1`
- **Display Name**: WVME Vulnerability Diagnosis Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `wvmeVulnerabilityDiagnosisToRepositoryAnchor` -> `gov.RepositoryAnchor`, `wvmeVulnerabilityDiagnosisToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 11 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DiagnosticSpecItem` (PK: `entityId`) — A single diagnostic check item from SPEC.tsv aligned with OWASP Security Testing Guideline and IPA web health diagnosis specification.
- `DispatchMethod` (PK: `entityId`) — An edge-layer method exposed by the appview worker that relays requests to the scanner orchestration service.
- `ScanEvidence` (PK: `entityId`) — Evidence artifact produced by the DAST scanner (zap-proxy) during vulnerability diagnosis execution.
- `MigrationRecord` (PK: `entityId`) — Record tracking migration progress for the WVME platform components across repository waves.
- `OperatorProfile` (PK: `entityId`) — Profile defining an operator's permissions, cron jobs, and SOUL configuration for the WVME diagnosis platform.
- `DesktopBundleArtifact` (PK: `entityId`) — Tauri desktop application bundle artifact containing the WVME diagnosis actor runtime and vendor assets.
