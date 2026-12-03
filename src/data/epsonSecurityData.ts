export interface FeatureItem {
  title: string;
  description: string;
  icon:
    | "Cpu"
    | "Lock"
    | "Shield"
    | "TriangleAlert"
    | "Globe"
    | "Key"
    | "RefreshCw"
    | "Terminal"
    | "Monitor"
    | "Activity"
    | "Zap"
    | "FileCheck"
    | "Network"
    | "Radio"
    | "Layers"
    | "Disc"
    | "Cloud"
    | "Gauge"
    | "LayoutDashboard"
    | "Database"
    | "House"
    | "Usb"
    | "ChartColumn"
    | "Clock";
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  subtext: string;
  moduleHeader: string;
  recommended?: boolean;
  features: string[];
}

export const EPSON_FEATURES: FeatureItem[] = [
  {
    title: "Hardware-Enforced IP Security",
    icon: "Cpu",
    description:
      "Protection starts at the hardware and silicon level, defending Epson enterprise printers, scanners, and connected workstations against attacks targeting bootloaders, firmware, and network interfaces.",
  },
  {
    title: "IPsec & Encrypted Tunneling",
    icon: "Lock",
    description:
      "Secures IP communication by encrypting and authenticating all traffic at the network layer with IKEv1/IKEv2, AES-CBC, AES-GCM, and SHA-2/SHA-3 between endpoints, print servers, and host systems.",
  },
  {
    title: "TLS 1.2 & TLS 1.3 Transport Security",
    icon: "Shield",
    description:
      "Enforces modern TLS 1.2 and TLS 1.3 encryption for Web Config administration and software-to-device data streams while allowing administrators to disable legacy TLS 1.0/1.1 protocols.",
  },
  {
    title: "Ransomware & Payload Interception",
    icon: "TriangleAlert",
    description:
      "Monitors suspicious file encryption behaviors, anomalous spooler requests, and unauthorized payload injections to stop ransomware before critical business documents are compromised.",
  },
  {
    title: "Isolated Web Config & Browser Defense",
    icon: "Globe",
    description:
      "Protects browser-based device management consoles and web interfaces via strict HTTPS enforcement, preventing man-in-the-middle interception and malicious script execution.",
  },
  {
    title: "Phishing & Credential Guard",
    icon: "Lock",
    description:
      "Blocks spoofed administrative portals, fraudulent authentication prompts, and malicious links designed to harvest LDAP directory credentials, PINs, or administrator keys.",
  },
  {
    title: "Epson Print Admin (EPA) Access Control",
    icon: "Key",
    description:
      "Secures document output with adjustable user authentication via username/password, PIN code, or integrated IC card/ID badge readers synced directly with Active Directory and LDAP.",
  },
  {
    title: "Secure Boot & Root-of-Trust Recovery",
    icon: "RefreshCw",
    description:
      "Verifies the cryptographic integrity of the bootloader and core system software at every startup, automatically blocking or restoring tampered boot environments.",
  },
  {
    title: "Firmware Signature Verification",
    icon: "Terminal",
    description:
      "Validates embedded digital signatures on every firmware package before installation, requiring administrator-level authentication to prevent rogue firmware or rootkit flashing.",
  },
  {
    title: "Enterprise Fleet & Endpoint Security",
    icon: "Monitor",
    description:
      "Delivers unified protection across networked MFPs, workgroup printers, and connected Windows/macOS endpoints through centralized Epson Device Admin policy enforcement.",
  },
  {
    title: "Real-Time Threat & Audit Monitoring",
    icon: "Activity",
    description:
      "Continuously tracks network handshakes, authentication attempts, and device state changes with real-time security alerts and tamper-resistant compliance audit logs.",
  },
  {
    title: "Zero-Day Exploit Mitigation",
    icon: "Zap",
    description:
      "Defends against previously unknown network and print-spooler vulnerabilities by locking down unused ports, external interfaces, and unverified execution paths.",
  },
  {
    title: "Pull Printing & Secure File Release",
    icon: "FileCheck",
    description:
      "Holds confidential print jobs in an encrypted queue until the authorized user physically authenticates at an EPA-enabled device, eliminating unattended sensitive documents.",
  },
  {
    title: "IP Filtering & Protocol Hardening",
    icon: "Network",
    description:
      "Restricts network access to whitelisted IPv4/IPv6 ranges and disables legacy protocols such as older SMB versions, Telnet, and SNMPv1/v2c in favor of encrypted SNMPv3.",
  },
  {
    title: "IEEE 802.1X & Firewall Integration",
    icon: "Radio",
    description:
      "Authenticates devices on enterprise wired and wireless networks via IEEE 802.1X certificates while coordinating with corporate firewalls to block unauthorized lateral movement.",
  },
  {
    title: "Automated Security Policy Updates",
    icon: "Layers",
    description:
      "Keeps certificate stores, NTP time synchronization, and threat signatures current across your fleet to maintain uninterrupted compliance with corporate security mandates.",
  },
  {
    title: "Network & Port Isolation",
    icon: "Disc",
    description:
      "Automatically isolates compromised network segments or non-compliant devices from corporate VLANs to contain threats before they spread across the enterprise.",
  },
  {
    title: "Cloud-Assisted Threat Intelligence",
    icon: "Cloud",
    description:
      "Leverages continuously updated global threat telemetry to identify emerging IP spoofing, credential stuffing, and print-infrastructure attack vectors.",
  },
  {
    title: "Zero-Overhead Performance Optimization",
    icon: "Gauge",
    description:
      "Hardware-accelerated AES encryption and lightweight packet inspection maintain full print, scan, and network throughput without degrading device responsiveness.",
  },
  {
    title: "Centralized Security Dashboard",
    icon: "LayoutDashboard",
    description:
      "Provides IT administrators with a single-pane console via Epson Device Admin to inspect certificate health, IPsec tunnel status, firmware compliance, and security alerts.",
  },
  {
    title: "Password-Protected PDF & Data Protection",
    icon: "Database",
    description:
      "Automatically encrypts scanned documents into password-protected PDFs and wipes temporary volatile storage buffers to prevent residual data leakage.",
  },
  {
    title: "Hybrid & Remote Work Security",
    icon: "House",
    description:
      "Secures remote print and scan workflows for distributed teams, ensuring encrypted end-to-end transmission over VPNs and untrusted external networks.",
  },
  {
    title: "USB & External Port Lockdown",
    icon: "Usb",
    description:
      "Restricts direct USB memory ports and unauthorized removable media interfaces to prevent malware payloads or data exfiltration via physical storage.",
  },
  {
    title: "Advanced Security & Cost Analytics",
    icon: "ChartColumn",
    description:
      "Aggregates user-level print/scan telemetry, blocked connection attempts, and rules-based enforcement metrics for enterprise governance and regulatory reporting.",
  },
  {
    title: "24/7 Continuous Infrastructure Protection",
    icon: "Clock",
    description:
      "Delivers around-the-clock autonomous defense against unauthorized access, network eavesdropping, firmware tampering, and evolving enterprise cyber threats.",
  },
];

export const EPSON_PRICING_TIERS: PricingTier[] = [
  {
    id: "3-year",
    name: "3-Year Protection Plan",
    price: "479.99",
    subtext: "Billed terms complete upfront",
    moduleHeader: "Core IP & Endpoint Defense Module",
    features: [
      "IPsec (IKEv1/IKEv2) Network Encryption",
      "TLS 1.2 & TLS 1.3 Protocol Enforcement",
      "Firmware Signature Verification",
      "Secure Boot Integrity Protection",
      "IP Filtering & SNMPv3 Hardening",
      "Epson Print Admin Pull Printing",
      "PIN & LDAP User Authentication",
      "Real-Time Security Monitoring",
      "Automatic Security Updates",
      "Priority Technical Support",
    ],
  },
  {
    id: "5-year",
    name: "5-Year Protection Plan",
    price: "639.99",
    subtext: "Optimal long-term commercial value",
    moduleHeader: "Everything in the 3-Year Plan, plus:",
    recommended: true,
    features: [
      "Advanced Threat & Audit Analytics",
      "IEEE 802.1X Network Access Control",
      "Zero-Day Port & Protocol Lockdown",
      "Secure Remote & Hybrid Print Tunneling",
      "IC Card & Badge Reader Integration",
      "Password-Protected PDF Scan Routing",
      "Fleet Device Health & Compliance Reports",
      "Premium Enterprise Support",
    ],
  },
  {
    id: "lifetime",
    name: "Lifetime Access Plan",
    price: "719.99",
    subtext: "Continuous hardware lifespan deployment",
    moduleHeader: "Everything in the 5-Year Plan, plus:",
    features: [
      "Lifetime Security & Certificate Updates",
      "Lifetime IPsec & TLS Protocol Protection",
      "Lifetime Firmware Integrity Guard",
      "Advanced Hardware & USB Port Shielding",
      "Unlimited Fleet Policy Deployments",
      "Premium Data & Residual Wipe Protection",
      "Exclusive Security Feature Upgrades",
      "Highest Priority 24/7 Support",
    ],
  },
];
