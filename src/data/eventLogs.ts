export interface EventLogEntry {
	id: string;
	name: string;
	description: string;
	keywords?: string[];
	popular?: boolean;
	tags?: string[];
}

export interface EventLogTable {
	id?: string;
	title?: string;
	log: string;
	channel: string;
	tags: string[];
	entries: EventLogEntry[];
}

export interface EventLogSection {
	id: string;
	title: string;
	tables: EventLogTable[];
}

export const categoryLabels: Record<string, string> = {
	logon: "Logon & Auth",
	process: "Process & Execution",
	persistence: "Persistence",
	network: "Network",
	files: "Files & Install",
	powershell: "PowerShell",
	defender: "Defender",
	audit: "Audit & System",
	sysmon: "Sysmon",
};

export const filterCategories = [
	{ id: "all", label: "All" },
	...Object.entries(categoryLabels).map(([id, label]) => ({ id, label })),
];

export const eventLogSections: EventLogSection[] = [
	{
		id: "system-logs",
		title: "System Logs",
		tables: [
			{
				log: "System",
				channel: "System.evtx",
				tags: ["audit"],
				entries: [
					{
						id: "1074",
						name: "System Shutdown/Restart",
						description:
							"Monitors system shutdowns or restarts, potentially revealing unexpected activities such as malware infection or unauthorized access.",
					},
					{
						id: "6005",
						name: "The Event log service was started",
						description:
							"Marks the start of the Event Log Service, often indicating a system boot-up for investigating system performance or potential security incidents around that period, and can be used to detect unauthorized system reboots.",
					},
					{
						id: "6006",
						name: "The Event log service was stopped",
						description:
							"Signals when the Event Log Service was stopped, typically during a system shutdown. Abnormal occurrences could indicate intentional service disruption for covering illicit activities.",
					},
					{
						id: "6013",
						name: "Windows uptime",
						description:
							"Occurs daily and shows the system's uptime in seconds. A shorter-than-expected uptime could mean a potential reboot, which could signify intrusion or unauthorized activities on the system.",
					},
					{
						id: "7040",
						name: "Service status change",
						description:
							"Indicates a change in service startup type, which could be from manual to automatic or vice versa. If a crucial service's startup type is changed, it could be a sign of system tampering.",
					},
				],
			},
		],
	},
	{
		id: "security-logs",
		title: "Security Logs",
		tables: [
			{
				id: "logon",
				title: "Logon",
				log: "Security",
				channel: "Security.evtx",
				tags: ["logon"],
				entries: [
					{
						id: "4624",
						name: "Successful Logon",
						description:
							"Records successful logon events, vital for establishing normal user behavior. Abnormal behavior could signify a potential security threat.",
						popular: true,
					},
					{
						id: "4625",
						name: "Failed Logon",
						description:
							"Logs failed logon attempts, and multiple failed attempts could signify a brute-force attack in progress.",
						popular: true,
						keywords: ["brute force", "bruteforce"],
					},
					{
						id: "4648",
						name: "A logon was attempted using explicit credentials",
						description:
							"Triggered when a user logs on with explicit credentials to run a program. Anomalies can indicate lateral movement within a network.",
						tags: ["network"],
						keywords: ["lateral movement"],
					},
					{
						id: "4672",
						name: "Special Privileges Assigned to a New Logon",
						description:
							"Logged whenever an account logs on with superuser privileges. Tracking these events helps ensure that superuser privileges are not being abused or used maliciously.",
					},
				],
			},
			{
				id: "kerberos-active-directory",
				title: "Kerberos & Active Directory",
				log: "Security",
				channel: "Security.evtx",
				tags: ["logon"],
				entries: [
					{
						id: "4738",
						name: "A user account was changed",
						description:
							"Records any changes made to user accounts and unexpected account changes can be a sign of account takeover or insider threats.",
					},
					{
						id: "4768",
						name: "A Kerberos authentication ticket (TGT) was requested",
						description:
							"Logged on Domain Controllers when a TGT is requested. Unusual requests can indicate password spraying or Kerberos ticket abuse.",
						keywords: ["tgt", "password spraying", "kerberos"],
					},
					{
						id: "4769",
						name: "A Kerberos service ticket was requested",
						description:
							"Logged on Domain Controllers when a service ticket is requested. RC4 (`0x17`) requests for service accounts are a common Kerberoasting indicator.",
						popular: true,
						keywords: ["kerberoasting", "kerberoast", "rc4", "service ticket"],
					},
					{
						id: "4771",
						name: "Kerberos pre-authentication failed",
						description:
							"Similar to 4625 but specifically for Kerberos authentication, an unusual amount could indicate an attacker attempting to brute force your Kerberos service.",
					},
					{
						id: "4776",
						name: "The domain controller attempted to validate the credentials for an account",
						description:
							"Helps track both successful and failed attempts at credential validation by the domain controller, with multiple failures suggesting a brute-force attack.",
					},
				],
			},
			{
				id: "process-creation",
				title: "Process Creation",
				log: "Security",
				channel: "Security.evtx",
				tags: ["process"],
				entries: [
					{
						id: "4688",
						name: "A new process was created",
						description:
							"Logs process creation, including the process name, parent process, and (when enabled) the full command line. Requires process creation auditing.",
						popular: true,
						keywords: ["command line"],
					},
				],
			},
			{
				id: "persistence",
				title: "Persistence",
				log: "Security",
				channel: "Security.evtx",
				tags: ["persistence"],
				entries: [
					{
						id: "4698",
						name: "A scheduled task was created",
						description:
							"Triggered when a scheduled task is created, helping detect persistence mechanisms used by attackers to maintain access and run malicious code.",
						keywords: ["scheduled task"],
					},
					{
						id: "4700",
						name: "A scheduled task was enabled",
						description:
							"Records when a scheduled task is enabled, useful for spotting persistence being reactivated.",
						keywords: ["scheduled task"],
					},
					{
						id: "4701",
						name: "A scheduled task was disabled",
						description:
							"Records when a scheduled task is disabled, which can indicate tampering with scheduled tasks.",
						keywords: ["scheduled task"],
					},
					{
						id: "4702",
						name: "A scheduled task was updated",
						description:
							"Triggered when a scheduled task is updated and monitoring these updates can help detect changes that may signify malicious intent.",
						keywords: ["scheduled task"],
					},
					{
						id: "7045",
						name: "A service was installed in the system",
						description:
							"A sudden appearance of unknown services might suggest malware installation, as many types of malware install themselves as services.",
						popular: true,
						keywords: ["service", "malware"],
					},
				],
			},
			{
				id: "network-smb",
				title: "Network & SMB",
				log: "Security",
				channel: "Security.evtx",
				tags: ["network"],
				entries: [
					{
						id: "5140",
						name: "A network share object was accessed",
						description:
							"Logged whenever a network share is accessed, critical for identifying unauthorized access to network shares.",
						keywords: ["smb", "share"],
					},
					{
						id: "5142",
						name: "A network share object was added",
						description:
							"Signifies the creation of a new network share, with unauthorized network shares potentially used to exfiltrate data or spread malware across a network.",
						keywords: ["smb", "share", "exfiltration"],
					},
					{
						id: "5145",
						name: "A network share object was checked to see whether client can be granted desired access",
						description:
							"Indicates that someone attempted to access a network share, frequent checks might indicate a user or malware trying to map out the network shares for future exploits.",
						keywords: ["smb", "share"],
					},
					{
						id: "5157",
						name: "The Windows Filtering Platform has blocked a connection",
						description:
							"Logged when the Windows Filtering Platform blocks a connection attempt, helping identify malicious traffic on your network.",
						tags: ["audit"],
						keywords: ["firewall", "wfp"],
					},
				],
			},
			{
				id: "object-audit",
				title: "Object & Audit",
				log: "Security",
				channel: "Security.evtx",
				tags: ["audit"],
				entries: [
					{
						id: "1102",
						name: "The audit log was cleared",
						description:
							"Clearing the audit log can be a sign of an attempt to remove evidence of an intrusion or malicious activity.",
						popular: true,
						keywords: ["log cleared", "anti-forensics"],
					},
					{
						id: "4656",
						name: "A handle to an object was requested",
						description:
							"Triggered when a handle to an object (like a file, registry key, or process) is requested and can be useful for detecting attempts to access sensitive resources.",
						keywords: ["object access", "handle"],
					},
					{
						id: "4719",
						name: "System audit policy was changed",
						description:
							"Records changes to the audit policy on a computer, potentially indicating someone trying to cover their tracks by turning off auditing or changing what events get audited.",
						keywords: ["audit policy"],
					},
				],
			},
		],
	},
	{
		id: "defender-logs",
		title: "Defender Logs",
		tables: [
			{
				log: "Defender",
				channel: "Microsoft-Windows-Windows Defender/Operational",
				tags: ["defender"],
				entries: [
					{
						id: "1116",
						name: "Antivirus malware detection",
						description:
							"Logs when Defender detects malware, and a surge in these events could indicate a targeted attack or widespread malware infection.",
					},
					{
						id: "1118",
						name: "Antivirus remediation activity has started",
						description:
							"Signals that Defender has begun the process of removing or quarantining detected malware, and it's important to monitor these events to ensure successful remediation activities.",
					},
					{
						id: "1119",
						name: "Antivirus remediation activity has succeeded",
						description:
							"Indicates the success of the remediation process for detected malware, with regular monitoring ensuring identified threats are effectively neutralized.",
					},
					{
						id: "5001",
						name: "Antivirus real-time protection configuration has changed",
						description:
							"Indicates unauthorized changes to Defender's real-time protection settings, which could indicate an attempt to disable or undermine its functionality.",
						tags: ["audit"],
						keywords: ["tamper", "disable defender"],
					},
				],
			},
		],
	},
	{
		id: "powershell-logs",
		title: "PowerShell Logs",
		tables: [
			{
				id: "powershell-operational",
				title: "PowerShell Operational",
				log: "PowerShell Operational",
				channel: "Microsoft-Windows-PowerShell/Operational",
				tags: ["powershell", "process"],
				entries: [
					{
						id: "4100",
						name: "Executing Pipeline",
						description:
							"Logs a pipeline execution error, such as a script blocked by the execution policy; includes host and command details.",
						keywords: ["execution policy"],
					},
					{
						id: "4104",
						name: "Script Block Logging",
						description:
							"Records the content of PowerShell script blocks as they are executed, useful for detecting obfuscated or malicious scripts.",
						popular: true,
						keywords: ["script block", "obfuscated"],
					},
					{
						id: "53504",
						name: "PowerShell Named Pipe IPC",
						description:
							"Written when PowerShell starts an IPC listening thread, indicating a PowerShell host process started; can expose the account, process, and AppDomain.",
						keywords: ["named pipe", "ipc"],
					},
				],
			},
			{
				id: "windows-powershell",
				title: "Windows PowerShell",
				log: "Windows PowerShell",
				channel: "Windows PowerShell",
				tags: ["powershell", "process"],
				entries: [
					{
						id: "600",
						name: "Provider Lifecycle",
						description:
							"Records PowerShell provider start/stop events; the `HostApplication` field can reveal the command line used to launch PowerShell.",
						keywords: ["provider", "command line"],
					},
				],
			},
		],
	},
	{
		id: "application-logs",
		title: "Application Logs",
		tables: [
			{
				id: "windows-installer",
				title: "Windows Installer (MsiInstaller)",
				log: "Application",
				channel: "Application.evtx · MsiInstaller",
				tags: ["files"],
				entries: [
					{
						id: "1033",
						name: "Windows Installer installed the product",
						description:
							"Records the product name, version, manufacturer, and installation success or error status when an MSI is installed.",
						keywords: ["msi", "install"],
					},
					{
						id: "11707",
						name: "Installation completed successfully",
						description:
							"Logged when Windows Installer finishes installing a product successfully.",
						keywords: ["msi", "install"],
					},
				],
			},
		],
	},
	{
		id: "sysmon-logs",
		title: "Sysmon Logs",
		tables: [
			{
				id: "sysmon-process-thread",
				title: "Process & Threads",
				log: "Sysmon",
				channel: "Microsoft-Windows-Sysmon/Operational",
				tags: ["sysmon", "process"],
				entries: [
					{
						id: "1",
						name: "Process creation",
						description:
							"Logs newly created processes, includes extended information about the process and full command line.",
						popular: true,
						keywords: ["command line", "process"],
					},
					{
						id: "5",
						name: "Process termination",
						description:
							"Logs when a process terminates, providing UtcTime, ProcessGuid, and ProcessId of the terminated process.",
					},
					{
						id: "6",
						name: "Driver loaded",
						description:
							"Provides information on drivers loaded on the system and hashes and signature information.",
					},
					{
						id: "7",
						name: "Image loaded",
						description:
							"Logs when a module is loaded in a specific process.",
					},
					{
						id: "8",
						name: "CreateRemoteThread",
						description:
							"Detects when a process creates a thread in another process; used by malware to inject code and hide in other processes.",
						keywords: ["injection"],
					},
					{
						id: "9",
						name: "RawAccessRead",
						description:
							"Detects reading operations from the drive using the \\\\.\\ denotation, often used for data exfiltration or avoiding file access auditing tools.",
						keywords: ["exfiltration"],
					},
					{
						id: "10",
						name: "ProcessAccess",
						description:
							"Reports when a process opens another process, useful for detecting hacking tools that read memory contents of processes.",
						keywords: ["memory", "credential dumping"],
					},
					{
						id: "25",
						name: "ProcessTampering (Process image change)",
						description:
							'Logs process hiding techniques such as "hollow" or "herpaderp."',
						keywords: ["hollowing", "process hollowing"],
					},
				],
			},
			{
				id: "sysmon-network-dns",
				title: "Network & DNS",
				log: "Sysmon",
				channel: "Microsoft-Windows-Sysmon/Operational",
				tags: ["sysmon", "network"],
				entries: [
					{
						id: "3",
						name: "Network connection",
						description:
							"Logs TCP/UDP connections on the machine and links to processes through ProcessId and ProcessGuid fields.",
						popular: true,
					},
					{
						id: "22",
						name: "DNS query",
						description:
							"Generated when a process executes a DNS query, regardless of whether the result is successful or not.",
						popular: true,
					},
				],
			},
			{
				id: "sysmon-files",
				title: "File Events",
				log: "Sysmon",
				channel: "Microsoft-Windows-Sysmon/Operational",
				tags: ["sysmon", "files"],
				entries: [
					{
						id: "2",
						name: "File creation time modification",
						description:
							"Registered when a file creation time is changed by a process; may indicate malicious activity, but legitimately changed times are common.",
						keywords: ["timestomping"],
					},
					{
						id: "11",
						name: "FileCreate",
						description:
							"Logs file create or overwrite operations, especially useful for monitoring autostart locations and temporary directories.",
						popular: true,
						keywords: ["autostart", "persistence"],
					},
					{
						id: "15",
						name: "FileCreateStreamHash",
						description:
							"Logs hashes of named file streams and their contents, aimed at capturing malware configuration settings downloaded via browser.",
						keywords: ["mark of the web", "ads"],
					},
					{
						id: "23",
						name: "FileDelete (File Delete archived)",
						description:
							"Logs a file deletion and saves the deleted file in the ArchiveDirectory.",
					},
					{
						id: "26",
						name: "FileDeleteDetected (File Delete logged)",
						description: "Logs a file deletion.",
					},
					{
						id: "27",
						name: "FileBlockExecutable",
						description:
							"Blocks the creation of executable files and generates an event.",
					},
					{
						id: "28",
						name: "FileBlockShredding",
						description:
							"Blocks file shredding from tools such as SDelete and generates an event.",
					},
					{
						id: "29",
						name: "FileExecutableDetected",
						description:
							"Generates an event when a new executable file (PE format) is detected.",
					},
				],
			},
			{
				id: "sysmon-registry",
				title: "Registry Events",
				log: "Sysmon",
				channel: "Microsoft-Windows-Sysmon/Operational",
				tags: ["sysmon", "persistence"],
				entries: [
					{
						id: "12",
						name: "RegistryEvent (Object create/delete)",
						description:
							"Records key and value create/delete operations in the Registry; useful for monitoring specific malware registry modifications and autostart locations.",
						keywords: ["run key", "autostart"],
					},
					{
						id: "13",
						name: "RegistryEvent (Value Set)",
						description:
							"Identifies Registry value modifications, records DWORD and QWORD values written.",
					},
					{
						id: "14",
						name: "RegistryEvent (Key/Value Rename)",
						description: "Records key or value renames in the Registry.",
					},
				],
			},
			{
				id: "sysmon-wmi",
				title: "WMI Events",
				log: "Sysmon",
				channel: "Microsoft-Windows-Sysmon/Operational",
				tags: ["sysmon", "persistence"],
				entries: [
					{
						id: "19",
						name: "WmiEventFilter activity detected",
						description:
							"When a WMI event filter is registered, used by malware to execute.",
						keywords: ["wmi persistence"],
					},
					{
						id: "20",
						name: "WmiEventConsumer activity detected",
						description:
							"Logs registration of WMI consumers and records consumer name, log, and destination.",
					},
					{
						id: "21",
						name: "WmiEventConsumerToFilter activity detected",
						description:
							"When a consumer binds to a filter, recording the consumer name and filter path.",
					},
				],
			},
			{
				id: "sysmon-pipes",
				title: "Named Pipes",
				log: "Sysmon",
				channel: "Microsoft-Windows-Sysmon/Operational",
				tags: ["sysmon", "process"],
				entries: [
					{
						id: "17",
						name: "PipeEvent (Pipe Created)",
						description:
							"Generates when a named pipe is created, often used by malware for interprocess communication.",
						keywords: ["named pipe"],
					},
					{
						id: "18",
						name: "PipeEvent (Pipe Connected)",
						description:
							"Logs named pipe connections between a client and server.",
					},
				],
			},
			{
				id: "sysmon-other",
				title: "Service & Other",
				log: "Sysmon",
				channel: "Microsoft-Windows-Sysmon/Operational",
				tags: ["sysmon"],
				entries: [
					{
						id: "4",
						name: "Sysmon service state change",
						description:
							"Reports the state of the Sysmon service (started or stopped).",
						tags: ["audit"],
					},
					{
						id: "16",
						name: "ServiceConfigurationChange",
						description:
							"Logs changes in the Sysmon configuration - for example when filtering rules are updated.",
						tags: ["audit"],
					},
					{
						id: "24",
						name: "ClipboardChange",
						description:
							"Generated when the system clipboard contents change.",
					},
					{
						id: "255",
						name: "Error",
						description:
							"Generated when an error occurred within Sysmon, can happen due to heavy system load, bugs in the Sysmon service, or security and integrity conditions not being met.",
						tags: ["audit"],
					},
				],
			},
		],
	},
];

export interface FlatEventLogEntry extends EventLogEntry {
	tags: string[];
	log: string;
	channel: string;
	sectionTitle: string;
	tableTitle: string;
	search: string;
}

export const quickReferenceEntries: FlatEventLogEntry[] =
	eventLogSections.flatMap((section) =>
		section.tables.flatMap((table) => {
			const tableTitle = table.title ?? section.title;
			return table.entries.map((entry) => {
				const tags = [...new Set([...table.tags, ...(entry.tags ?? [])])];
				const search = [
					entry.id,
					entry.name,
					entry.description,
					...(entry.keywords ?? []),
					...tags.map((tag) => categoryLabels[tag] ?? tag),
					table.log,
					table.channel,
					section.title,
					tableTitle,
				]
					.join(" ")
					.toLowerCase();

				return {
					...entry,
					tags,
					log: table.log,
					channel: table.channel,
					sectionTitle: section.title,
					tableTitle,
					search,
				};
			});
		}),
	);

export const popularEntries = quickReferenceEntries.filter(
	(entry) => entry.popular,
);

export const eventLogToc = [
	{ depth: 2, slug: "quick-reference", text: "Quick Reference" },
	...eventLogSections.map((section) => ({
		depth: 2,
		slug: section.id,
		text: section.title,
	})),
];
