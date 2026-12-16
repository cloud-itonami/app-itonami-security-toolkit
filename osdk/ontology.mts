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

export const objScanTarget = defineObject({
  apiName: "ScanTarget",
  displayName: "Scan Target",
  pluralDisplayName: "Scan Targets",
  description: "A network host or IP range designated for port scanning via sec.scan.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hostAddress: str(),
    portRangeStart: int(),
    portRangeEnd: int(),
    scanApproved: bool(),
    lastScanTimestamp: ts(),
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

export const objScanPolicy = defineObject({
  apiName: "ScanPolicy",
  displayName: "Scan Policy",
  pluralDisplayName: "Scan Policys",
  description: "Policy gate controlling whether active network connections are permitted for a given scan target.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    approvalRequired: bool(),
    statusLabel: str(),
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

export const objPacketCapture = defineObject({
  apiName: "PacketCapture",
  displayName: "Packet Capture",
  pluralDisplayName: "Packet Captures",
  description: "A captured pcap file or stream subject to protocol dissection via sec.pkt.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    captureSource: str(),
    packetCount: int(),
    captureDurationMs: dbl(),
    dissected: bool(),
    capturedAt: ts(),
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

export const objHttpRequestRecord = defineObject({
  apiName: "HttpRequestRecord",
  displayName: "HTTP Request Record",
  pluralDisplayName: "HTTP Request Records",
  description: "An analyzed HTTP request captured or replayed via sec.http for inspection and repeat configuration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestMethod: str(),
    requestUrl: str(),
    responseStatusCode: int(),
    responseTimeMs: dbl(),
    replayable: bool(),
    recordedAt: ts(),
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

export const objIoProvider = defineObject({
  apiName: "IoProvider",
  displayName: "IO Provider",
  pluralDisplayName: "IO Providers",
  description: "A registered IO provider implementing the sec.io protocol for socket, capture, or TLS upstream injection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerName: str(),
    providerType: str(),
    active: bool(),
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

export const objDissectResult = defineObject({
  apiName: "DissectResult",
  displayName: "Dissect Result",
  pluralDisplayName: "Dissect Results",
  description: "Output of protocol dissection on a PacketCapture, containing parsed Ethernet/IPv4/TCP/UDP layers as structured data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    protocolLayers: str(),
    malformedPacketCount: int(),
    totalBytesAnalyzed: int(),
    dissectedAt: ts(),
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

export const linkScanTargetHasPolicy = defineLink({
  apiName: "scanTargetHasPolicy",
  one: {
    object: objScanTarget,
    metadata: {
      apiName: "policies",
      displayName: "policies",
      pluralDisplayName: "policies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScanPolicy,
    metadata: {
      apiName: "target",
      displayName: "target",
      pluralDisplayName: "target",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPacketCaptureHasDissectResult = defineLink({
  apiName: "packetCaptureHasDissectResult",
  one: {
    object: objPacketCapture,
    metadata: {
      apiName: "dissectResults",
      displayName: "dissectResults",
      pluralDisplayName: "dissectResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDissectResult,
    metadata: {
      apiName: "capture",
      displayName: "capture",
      pluralDisplayName: "capture",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHttpRequestUsesIoProvider = defineLink({
  apiName: "httpRequestUsesIoProvider",
  one: {
    object: objHttpRequestRecord,
    metadata: {
      apiName: "providers",
      displayName: "providers",
      pluralDisplayName: "providers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIoProvider,
    metadata: {
      apiName: "request",
      displayName: "request",
      pluralDisplayName: "request",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScanTargetUsesIoProvider = defineLink({
  apiName: "scanTargetUsesIoProvider",
  one: {
    object: objScanTarget,
    metadata: {
      apiName: "providers",
      displayName: "providers",
      pluralDisplayName: "providers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIoProvider,
    metadata: {
      apiName: "target",
      displayName: "target",
      pluralDisplayName: "target",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPacketCaptureUsesIoProvider = defineLink({
  apiName: "packetCaptureUsesIoProvider",
  one: {
    object: objPacketCapture,
    metadata: {
      apiName: "providers",
      displayName: "providers",
      pluralDisplayName: "providers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIoProvider,
    metadata: {
      apiName: "capture",
      displayName: "capture",
      pluralDisplayName: "capture",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "securityToolkitToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "securityToolkitGovernedRecords",
      displayName: "securityToolkitGovernedRecords",
      pluralDisplayName: "securityToolkitGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScanTarget,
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
  apiName: "securityToolkitToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "securityToolkitDomainItems",
      displayName: "securityToolkitDomainItems",
      pluralDisplayName: "securityToolkitDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScanTarget,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionApproveScanTarget = defineCreateObjectAction({
  objectType: objScanTarget,
  apiName: "approve-scan-target",
  displayName: "Approve Scan Target",
  description: "Grant approval for active scanning on a scan target, satisfying the :approval-required policy gate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hostAddress: reqStr(),
    portRangeStart: reqInt(),
    portRangeEnd: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeScanApproval = defineCreateObjectAction({
  objectType: objScanTarget,
  apiName: "revoke-scan-approval",
  displayName: "Revoke Scan Approval",
  description: "Remove scan approval from a target, reverting it to deny-by-default posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hostAddress: reqStr(),
    portRangeStart: reqInt(),
    portRangeEnd: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiatePacketDissect = defineCreateObjectAction({
  objectType: objPacketCapture,
  apiName: "initiate-packet-dissect",
  displayName: "Initiate Packet Dissect",
  description: "Trigger protocol dissection on a packet capture using sec.pkt dissect pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    captureSource: reqStr(),
    packetCount: reqInt(),
    captureDurationMs: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterIoProvider = defineCreateObjectAction({
  objectType: objIoProvider,
  apiName: "register-io-provider",
  displayName: "Register IO Provider",
  description: "Register a new IO provider implementing the sec.io protocol for socket, capture, or TLS upstream injection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerName: reqStr(),
    providerType: reqStr(),
    active: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReplayHttpRequest = defineCreateObjectAction({
  objectType: objHttpRequestRecord,
  apiName: "replay-http-request",
  displayName: "Replay HTTP Request",
  description: "Replay or repeat a recorded HTTP request through the configured IO provider for analysis.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestMethod: reqStr(),
    requestUrl: reqStr(),
    responseStatusCode: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
