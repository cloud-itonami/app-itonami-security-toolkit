export const REPO_FULL_NAME = "cloud-itonami/app-itonami-security-toolkit" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-security-toolkit-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.securitytoolkitscan" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSecurityToolkit" as const;
export const ONTOLOGY_DISPLAY_NAME = "Security Toolkit Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the security-toolkit pure-Clojure tooling suite covering port scanning, packet dissection, and HTTP request analysis with provider-seam injection." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/security-toolkit-scan-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ScanTarget": "entityId",
  "PacketCapture": "entityId",
  "HttpRequestRecord": "entityId",
  "IoProvider": "entityId",
  "ScanPolicy": "entityId",
  "DissectResult": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-scan-target": {
    "objectType": "ScanTarget",
    "primaryKey": "entityId"
  },
  "initiate-packet-dissect": {
    "objectType": "PacketCapture",
    "primaryKey": "entityId"
  },
  "replay-http-request": {
    "objectType": "HttpRequestRecord",
    "primaryKey": "entityId"
  },
  "register-io-provider": {
    "objectType": "IoProvider",
    "primaryKey": "entityId"
  },
  "revoke-scan-approval": {
    "objectType": "ScanTarget",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
