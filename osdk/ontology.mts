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
  description: "Common governed interface for cloud-itonami/app-itonami-security-toolkit under ADR-2608130100 and ADR-0093.",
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

export const objScanTarget = defineObject({
  apiName: "ScanTarget",
  displayName: "Scan Target",
  pluralDisplayName: "Scan Targets",
  description: "A host or network entity designated as a target for port scanning operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hostAddress: str(),
    portRange: str(),
    scanApproved: bool(),
    lastScanTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPacketCapture = defineObject({
  apiName: "PacketCapture",
  displayName: "Packet Capture",
  pluralDisplayName: "Packet Captures",
  description: "A captured pcap dataset containing raw network frames for protocol dissection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    captureId: str(),
    frameCount: int(),
    protocolBreakdown: str(),
    capturedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHttpRequestRecord = defineObject({
  apiName: "HttpRequestRecord",
  displayName: "HTTP Request Record",
  pluralDisplayName: "HTTP Request Records",
  description: "An individual HTTP request analyzed or replayed through the sec.http namespace.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestMethod: str(),
    requestPath: str(),
    responseStatus: int(),
    replayCount: int(),
    mitmUpstream: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIoProvider = defineObject({
  apiName: "IoProvider",
  displayName: "IO Provider",
  pluralDisplayName: "IO Providers",
  description: "An injected IO provider implementing the sec.io protocol for ambient-authority-free network access.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerType: str(),
    connectionOpen: bool(),
    sendSupported: bool(),
    recvSupported: bool(),
    closeSupported: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScanPolicy = defineObject({
  apiName: "ScanPolicy",
  displayName: "Scan Policy",
  pluralDisplayName: "Scan Policys",
  description: "A policy gate governing whether active scanning is permitted against a target network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyId: str(),
    approvalRequired: bool(),
    capabilityBleScan: bool(),
    policyEffectiveFrom: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDissectResult = defineObject({
  apiName: "DissectResult",
  displayName: "Dissect Result",
  pluralDisplayName: "Dissect Results",
  description: "The output of protocol dissection on a packet capture, represented as an EDN map.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dissectId: str(),
    layerCount: int(),
    topProtocol: str(),
    dissectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkScanTargetHasPolicy = defineLink({
  apiName: "scanTargetHasPolicy",
  one: {
    object: objScanTarget,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScanPolicy,
    metadata: {
      apiName: "targetedTargets",
      displayName: "targetedTargets",
      pluralDisplayName: "targetedTargets",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScanTargetUsesProvider = defineLink({
  apiName: "scanTargetUsesProvider",
  one: {
    object: objScanTarget,
    metadata: {
      apiName: "injectedProviders",
      displayName: "injectedProviders",
      pluralDisplayName: "injectedProviders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIoProvider,
    metadata: {
      apiName: "targetedTargets",
      displayName: "targetedTargets",
      pluralDisplayName: "targetedTargets",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPacketCaptureYieldsDissect = defineLink({
  apiName: "packetCaptureYieldsDissect",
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
      apiName: "sourceCapture",
      displayName: "sourceCapture",
      pluralDisplayName: "sourceCapture",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHttpRequestUsesProvider = defineLink({
  apiName: "httpRequestUsesProvider",
  one: {
    object: objHttpRequestRecord,
    metadata: {
      apiName: "injectedProviders",
      displayName: "injectedProviders",
      pluralDisplayName: "injectedProviders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIoProvider,
    metadata: {
      apiName: "referencingRequests",
      displayName: "referencingRequests",
      pluralDisplayName: "referencingRequests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScanPolicyGatesHttpRequest = defineLink({
  apiName: "scanPolicyGatesHttpRequest",
  one: {
    object: objScanPolicy,
    metadata: {
      apiName: "gatedRequests",
      displayName: "gatedRequests",
      pluralDisplayName: "gatedRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHttpRequestRecord,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveScanTarget = defineCreateObjectAction({
  objectType: objScanTarget,
  apiName: "approve-scan-target",
  displayName: "Approve Scan Target",
  description: "Sets the scanApproved flag to true on a scan target, satisfying the policy gate requirement before active scanning.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hostAddress: reqStr(),
    portRange: reqStr(),
    scanApproved: reqBool(),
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
  description: "Triggers protocol dissection on a packet capture using the sec.pkt namespace, producing a DissectResult.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    captureId: reqStr(),
    frameCount: reqInt(),
    protocolBreakdown: reqStr(),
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
  description: "Increments the replayCount on an HTTP request record and dispatches the request through the injected IO provider.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestMethod: reqStr(),
    requestPath: reqStr(),
    responseStatus: reqInt(),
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
  description: "Registers a new IO provider implementation (jvm, node, or fake) for use by scan and HTTP operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerType: reqStr(),
    connectionOpen: reqBool(),
    sendSupported: reqBool(),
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
  description: "Sets the scanApproved flag to false, blocking further active scanning against the target.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hostAddress: reqStr(),
    portRange: reqStr(),
    scanApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
