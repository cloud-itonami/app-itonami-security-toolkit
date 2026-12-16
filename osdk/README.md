<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-security-toolkit — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-security-toolkit-v1`
- **Display Name**: Security Toolkit Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `securityToolkitToRepositoryAnchor` -> `gov.RepositoryAnchor`, `securityToolkitToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ScanTarget` (PK: `entityId`) — A network host or IP range designated for port scanning via sec.scan.
- `ScanPolicy` (PK: `entityId`) — Policy gate controlling whether active network connections are permitted for a given scan target.
- `PacketCapture` (PK: `entityId`) — A captured pcap file or stream subject to protocol dissection via sec.pkt.
- `HttpRequestRecord` (PK: `entityId`) — An analyzed HTTP request captured or replayed via sec.http for inspection and repeat configuration.
- `IoProvider` (PK: `entityId`) — A registered IO provider implementing the sec.io protocol for socket, capture, or TLS upstream injection.
- `DissectResult` (PK: `entityId`) — Output of protocol dissection on a PacketCapture, containing parsed Ethernet/IPv4/TCP/UDP layers as structured data.
