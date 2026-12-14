// English for content-f.js (Wireless) and exam 8.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => ({
  'w-01a': {
    title: 'Lesson 29, part 1: The wireless network',
    secs: {
      diff: ['What differs from a cable', P('Data travels through the air as `radio` waves. Sending and receiving use the **same frequency**, so `Wi-Fi` is `half-duplex`: only one talks at a time.') +
        T([['', '`half-duplex` cable', '`Wi-Fi`'], ['Protocol', '`CSMA/CD`: detects collisions', '`CSMA/CA`: **avoids** them (listen and wait your turn)']]) +
        P('In the air it is hard to detect that two signals collided, so we avoid it up front.')],
      issues: ['The challenges', T([['Challenge', 'Meaning'], ['`Coverage`', 'where to place access points and on which frequency'], ['`Interference`', 'many devices on the same frequency'], ['`Privacy`', 'anyone nearby can listen, so you need authentication and encryption'], ['`Regulations`', 'each country has rules for power and frequencies']])],
      signal: ['What hurts the signal', T([['Effect', 'Meaning', 'Example'], ['`Reflection`', 'the signal bounces', 'metal, elevators'], ['`Scattering`', 'it breaks into weak parts', 'a rough surface'], ['`Absorption`', 'the material soaks it up', 'water and the human body']]) +
        TIP('Higher frequency = higher speed but shorter range.')],
      orgs: ['The organizations', T([['Organization', 'Job'], ['`ITU-R`', 'regulates radio frequencies worldwide'], ['`IEEE`', 'writes standards; Wi-Fi is `802.11`'], ['`Wi-Fi Alliance`', 'a non-profit that tests devices and grants the `Wi-Fi` certification']])],
    },
    cards: [['Is Wi-Fi full or half duplex?', 'half duplex'], ['CSMA/CA?', 'collision avoidance'], ['Example of absorption?', 'water and the human body'], ['Who writes 802.11?', 'IEEE']],
    quiz: [['Wi-Fi uses?', ['CSMA/CA', 'CSMA/CD', 'Token Ring'], 'It avoids collisions.'], ['The signal bouncing off metal is called?', ['Reflection', 'Absorption', 'Scattering'], '']],
  },
  'w-01b': {
    title: 'Lesson 29, part 2: Frequencies and channels',
    secs: {
      ism: ['ISM bands', P('`ISM` (`Industrial, Scientific, Medical`) bands can be used by anyone **without a license**. The downside: crowding and interference. `Wi-Fi` uses `2.4 GHz` and `5 GHz`.')],
      std: ['Standards', T([['Standard', 'Band', 'Max speed'], ['`802.11a`', '5 GHz', '54 Mbit'], ['`802.11b`', '2.4 GHz', '11 Mbit'], ['`802.11g`', '2.4 GHz', '54 Mbit'], ['`802.11n`', '2.4 and 5 GHz', '600 Mbit'], ['`802.11ac`', '5 GHz', 'above Gigabit (in theory)']]) +
        L(['`b` and `g` are compatible since they share a band.', 'These are theoretical layer 1 speeds. Real speed is much lower due to headers and half-duplex.'])],
      ch: ['Channels', P('In `2.4 GHz` channels overlap. Only 3 do **not**:') + P('<b>1 — 6 — 11</b>') +
        L(['`5 GHz` has many more channels, but less coverage than `2.4 GHz`.', '`Channel bonding`: merge two channels for double width and more speed. In `2.4 GHz` this leaves you no clean channel.'])],
      old: ['Old protections that do not work', T([['Method', 'Why it fails'], ['`MAC filtering`', 'the MAC is sent unencrypted even with WPA2, and is easy to copy'], ['hiding the `SSID`', 'it leaves the `beacon` only; still visible in `probe request/response`'], ['`WEP`', 'cracked in minutes']]) +
        TIP('Do not sniff a network that is not yours or without permission.')],
    },
    cards: [['Non-overlapping channels in 2.4?', '1, 6 and 11'], ['802.11g max speed?', '54 Mbit'], ['802.11a band?', '5 GHz'], ['Why is hiding the SSID not protection?', 'it shows in probe frames']],
    quiz: [['Non-overlapping 2.4 channels?', ['1, 6, 11', '1, 2, 3', '1, 5, 10'], ''], ['Which has better coverage?', ['2.4 GHz', '5 GHz', 'same'], ''], ['The fastest of these?', ['802.11n', '802.11g', '802.11b'], '']],
  },
  'w-02': {
    title: 'Lesson 30: Wireless LAN at home and at work',
    secs: {
      soho: ['At home (SOHO)', P('A home router is one box holding a `router`, a `switch`, an `access point` and maybe a `modem`.') +
        P('An `AP` that does everything by itself is an **autonomous AP**. It talks to phones with `802.11` and to the wired network with `Ethernet`.')],
      ent: ['In a company', L(['One `AP` is not enough: coverage and speed are limited.', 'We spread many APs at the `access layer`, close to users.', '**Roaming**: move from one AP to another without disconnecting.'])],
      wlc: ['The WLC', P('To make the APs one network we use a `WLC` (`Wireless LAN Controller`). It manages; the APs become light (`Lightweight AP`) and just pass traffic.') +
        FIG(flow(['Wireless client', 'Lightweight AP', 'CAPWAP tunnel', 'WLC', 'Wired network']), 'traffic passes through the WLC') +
        T([['', '`Autonomous AP`', '`Lightweight AP` + `WLC`'], ['Configuration', 'each AP alone', 'once on the WLC'], ['New SSID', 'add it on every AP', 'pushed to all'], ['Fits', 'homes and small places', 'companies']])],
    },
    cards: [['Autonomous AP?', 'does everything alone'], ['Roaming?', 'moving between APs without disconnecting'], ['WLC?', 'manages APs centrally'], ['Tunnel between AP and WLC?', 'CAPWAP']],
    quiz: [['Who authenticates in a network with lightweight APs?', ['WLC', 'the switch', 'each AP alone'], ''], ['A home router contains?', ['autonomous AP', 'lightweight AP', 'WLC'], '']],
  },
  'w-03a': {
    title: 'Lesson 31, part 1: Service sets',
    secs: {
      ssid: ['SSID and BSSID', P('A `service set` is a group of wireless devices that talk in a certain arrangement.') +
        T([['', 'Meaning'], ['`SSID`', 'the network name you see. **Need not be unique**'], ['`BSSID`', 'the `MAC address` of the AP radio. **Unique**']])],
      types: ['The types', T([['Type', 'Meaning'], ['`IBSS` (ad hoc)', 'devices connected to each other **without an AP**'], ['`BSS`', 'one `AP` and all devices go through it'], ['`ESS`', 'several APs with the same `SSID`, connected by wire'], ['`MBSS` (mesh)', 'APs connected to each other wirelessly']])],
      bss: ['The BSS', L(['The device sends an `association request`; the AP accepts or rejects. Once accepted it is a `client` or `STA`.', 'All traffic passes the AP, **even between two devices side by side**.', 'The AP coverage area is the `BSA` (`Basic Service Area`).', 'The whole BSS is on **one channel**.'])],
      ds: ['The DS', P('The wired network behind the AP is the `Distribution System`. The AP connects to the switch with an `802.1Q trunk`, each `SSID` maps to a `VLAN`, and each has its own `BSSID` (often the MAC + 1).') +
        FIG(flow(['SSID Staff = VLAN 20 / SSID Guest = VLAN 30', 'Access Point', '802.1Q trunk', 'Switch']), 'same radio, two networks')],
    },
    cards: [['IBSS?', 'ad hoc, no AP'], ['BSSID?', 'MAC of the AP radio'], ['BSA?', 'AP coverage area'], ['DS?', 'the wired network behind the AP']],
    quiz: [['A network without an AP?', ['IBSS', 'BSS', 'ESS'], ''], ['Two devices in one BSS talk?', ['through the AP', 'directly', 'through the router only'], ''], ['The link between an AP with several SSIDs and a switch?', ['trunk', 'access', 'console'], '']],
  },
  'w-03b': {
    title: 'Lesson 31, part 2: ESS, mesh and other modes',
    secs: {
      ess: ['ESS', P('Needed for two reasons: **coverage** (one AP cannot cover a floor) and **speed** (one half-duplex channel: more users means less speed, and a far device sends slowly, using more air time).') +
        L(['Same `SSID`, each AP a different `BSSID`.', 'APs need **overlap** for `roaming`.', 'Neighboring APs on **different channels** to avoid interference.'])],
      mesh: ['Mesh (MBSS)', P('When cabling every AP is hard (a city, for example).') +
        FIG(flow(['Wired network', 'RAP (Root AP)', 'MAP (wireless backhaul)', 'MAP', 'Clients']), 'at least one is cabled') +
        L(['Usually one radio for the `backhaul` between APs and one for clients.', 'Needs a protocol to pick the best loop-free path: the `802.11s` standard; Cisco has `AWPP`.'])],
      modes: ['Other modes', T([['Mode', 'Job', 'Note'], ['`Repeater`', 'retransmits the signal to reach further', 'about 50% overlap; with one radio speed **halves**'], ['`Workgroup Bridge`', 'connects a wired device (old printer) to Wi-Fi', '`uWGB` for one device, `WGB` (Cisco) for several'], ['`Outdoor Bridge`', 'links two buildings without cable', '`point-to-point` or `point-to-multipoint`']]) +
        TIP('In `point-to-point` we use `directional` antennas. The central site in `multipoint` gets an `omnidirectional` one.')],
    },
    cards: [['Why ESS?', 'coverage and speed'], ['RAP?', 'a mesh AP with a cable'], ['Single radio repeater?', 'speed drops to about half'], ['WGB?', 'connects wired devices to a wireless network']],
    quiz: [['Neighboring APs in an ESS use?', ['different channels', 'the same channel', 'the same BSSID'], ''], ['Link two buildings without cable?', ['Outdoor Bridge', 'Repeater', 'IBSS'], ''], ['Mesh standard?', ['802.11s', '802.11i', '802.1X'], '']],
  },
  'w-04': {
    title: 'Lesson 32: Cisco wireless architectures',
    secs: {
      auto: ['Autonomous (local MAC)', P('All the intelligence is in the AP. It connects with a `trunk` carrying, say, `VLAN 10` for management and `20` and `30` for SSIDs, and you `SSH` in to set channel, power and SSIDs.') +
        L(['Every AP is configured **alone**.', 'VLANs must stretch across the network (`stretched VLANs`) for roaming.', 'No central point for `QoS` or `IDS`.', 'Fine for a small network, does not scale well. (`Cisco Prime` eases management a bit.)'])],
      split: ['Split-MAC', P('Split the work: what **must be immediate** stays in the AP, management goes to the `WLC`.') +
        T([['`Lightweight AP` (real-time)', '`WLC` (management)'], ['sending 802.11 frames', '`authentication`'], ['`MAC management`', '`association` and `roaming`'], ['encryption', 'security and `QoS`']]) +
        L(['The AP does not work without a WLC (the exception is `FlexConnect`).', 'Both verify each other with `X.509` certificates, so nobody adds a foreign AP.'])],
      capwap: ['CAPWAP', P('A tunnel between AP and WLC (standard `RFC 5415`, from Cisco\'s `LWAPP`).') +
        T([['Tunnel', 'Carries', 'UDP port', 'Encrypted?'], ['`Control`', 'AP configuration and management', '`5246`', 'yes'], ['`Data`', 'client traffic', '`5247`', 'no by default']]) +
        L(['The AP sits on an `access port` in any VLAN, as long as it reaches the WLC by IP.', 'The WLC sits on a `trunk` with all SSID VLANs.'])],
      wlcf: ['What the WLC can do', L(['`RF monitoring` and detecting `rogue APs`.', '`WIPS`: blocks unauthorized access.', 'Picks channel and transmit power for each AP automatically.', 'Balances clients across APs, and fast roaming.', '`Self-healing`: if an AP dies, raises the power of those around it.'])],
      cloud: ['Cloud-based AP (Meraki)', P('Management is in the cloud (`Cisco Meraki`): the AP connects to the Internet, configures itself, and you watch from a `dashboard`.') +
        T([['', 'Goes to'], ['`Control plane` (management)', 'the cloud'], ['`Data plane` (user traffic)', 'stays on the local network, so the AP needs a `trunk`']])],
    },
    cards: [['Split-MAC?', 'real-time in the AP, management in the WLC'], ['CAPWAP ports?', '5246 control and 5247 data'], ['Encrypted by default?', 'the control tunnel'], ['Meraki?', 'cloud-based: only management is in the cloud']],
    quiz: [['In split-MAC, encryption happens in?', ['the AP', 'the WLC', 'the switch'], 'real-time.'], ['Switch port for a lightweight AP?', ['access', 'trunk', 'routed'], ''], ['In Meraki, user data?', ['stays local', 'goes to the cloud', 'passes a WLC'], '']],
  },
  'w-05': {
    title: 'Lesson 33: AP modes',
    secs: {
      modes: ['The modes', P('Many Cisco APs run `autonomous` or `lightweight` depending on the image. The default lightweight mode is `local`.') +
        T([['Mode', 'Job', 'Serves clients?'], ['`Local`', 'a BSS on a channel; when idle scans other channels (noise, rogues, IDS)', 'yes'], ['`Monitor`', 'sensor only: does not transmit. IDS, rogues, device location', 'no'], ['`FlexConnect`', 'for a remote branch: switches locally and keeps working if the WAN fails', 'yes'], ['`Sniffer`', 'captures frames and sends them to `Wireshark` or `Omnipeek`', 'no'], ['`Rogue Detector`', 'checks on the **wired** network for MACs seen over the air', 'no'], ['`Bridge/Mesh`', 'links sites or builds a mesh', 'no'], ['`Flex+Bridge`', 'mesh with FlexConnect abilities', 'depends on config'], ['`SE-Connect`', '`spectrum` analysis to find interference sources', 'no']])],
      flex: ['Why FlexConnect', FIG(flow(['Branch AP (FlexConnect)', 'WAN link', 'WLC at HQ']), 'if the WAN fails the branch keeps working') +
        P('A `local` mode AP in a branch: all user data crosses the WAN to HQ, and if the WAN fails the Wi-Fi fails.')],
    },
    cards: [['Default mode?', 'local'], ['Mode for a remote branch?', 'FlexConnect'], ['Mode for interference analysis?', 'SE-Connect'], ['Monitor mode?', 'a sensor that does not transmit']],
    quiz: [['An AP sending frames to Wireshark?', ['Sniffer', 'Monitor', 'Local'], ''], ['A branch whose WAN often fails?', ['FlexConnect', 'Local', 'SE-Connect'], ''], ['Does Monitor mode serve clients?', ['No', 'Yes', 'on 5 GHz only'], '']],
  },
  'w-06': {
    title: 'Lesson 34: WLC deployment options',
    secs: {
      models: ['The four ways', T([['Way', 'Where the WLC is', 'Max APs', 'Max clients'], ['`Unified` (centralized)', 'an appliance in the core', '6000', '64000'], ['`Cloud-based`', 'a VM in a data center (private cloud)', '3000', '32000'], ['`Embedded`', 'inside a switch stack', '200', '4000'], ['`Mobility Express`', 'inside an AP', '100', '2000']]) +
        TIP('`Cloud-based WLC` is **not** `Meraki`. Here there is still a WLC and CAPWAP tunnels.')],
      when: ['Which to pick', L(['`Unified`: a large campus with most traffic going to the Internet or a data center. Easy to apply security in one place.', '`Cloud-based`: a smaller campus with a data center.', '`Embedded`: a branch or small campus. APs may sit on other switches.', '`Mobility Express`: a branch with few APs. Fewer features.', 'Need more than the limit? Add another WLC.'])],
    },
    cards: [['Unified WLC max APs?', '6000'], ['Cloud-based?', '3000'], ['Embedded?', '200'], ['Mobility Express?', '100']],
    quiz: [['A WLC inside an AP?', ['Mobility Express', 'Embedded', 'Unified'], ''], ['A WLC inside a switch stack?', ['Embedded', 'Cloud-based', 'Meraki'], ''], ['The biggest one?', ['Unified', 'Cloud-based', 'Embedded'], '']],
  },
  'w-07a': {
    title: 'Lesson 35, part 1: Preparing the switch for the WLC',
    secs: {
      plan: ['The plan', T([['VLAN', 'Use', 'Subnet'], ['10', 'management (WLC and APs)', '`192.168.10.0/24`'], ['20', 'SSID1', '`192.168.20.0/24`'], ['30', 'SSID2 (e.g. guests)', '`192.168.30.0/24`']]) +
        P('`WLC1` = `192.168.10.100`, `SW1` = `.254` in every VLAN. The L3 switch is the gateway and `DHCP`.')],
      vlan: ['1) VLANs and ports', CODE('SW1(config)# vlan 10\nSW1(config-vlan)# name MANAGEMENT\nSW1(config)# vlan 20\nSW1(config-vlan)# name SSID1\nSW1(config)# vlan 30\nSW1(config-vlan)# name SSID2\n\n! to the WLC: trunk\nSW1(config)# interface gi0/6\nSW1(config-if)# switchport trunk encapsulation dot1q\nSW1(config-if)# switchport mode trunk\nSW1(config-if)# switchport trunk allowed vlan 10,20,30\n\n! to the APs: access\nSW1(config)# interface range gi0/7 - 8\nSW1(config-if-range)# switchport mode access\nSW1(config-if-range)# switchport access vlan 10\nSW1(config-if-range)# spanning-tree portfast')],
      l3: ['2) Routing and DHCP', CODE('SW1(config)# ip routing\nSW1(config)# interface vlan 10\nSW1(config-if)# ip address 192.168.10.254 255.255.255.0\nSW1(config)# interface vlan 20\nSW1(config-if)# ip address 192.168.20.254 255.255.255.0\nSW1(config)# interface vlan 30\nSW1(config-if)# ip address 192.168.30.254 255.255.255.0\n\nSW1(config)# ip dhcp pool VLAN10\nSW1(dhcp-config)# network 192.168.10.0 255.255.255.0\nSW1(dhcp-config)# default-router 192.168.10.254\n! repeat for VLAN20 and VLAN30') +
        P('The APs are in the same VLAN as the WLC, so they find it **by themselves**.')],
    },
    cards: [['WLC port?', 'trunk'], ['Lightweight AP port?', 'access in the management VLAN'], ['Enable routing on an L3 switch?', 'ip routing']],
    quiz: [['Why is the WLC on a trunk?', ['it needs all SSID VLANs', 'for PoE', 'because CAPWAP is encrypted'], ''], ['DHCP command that sets the gateway?', ['default-router', 'ip gateway', 'network'], '']],
  },
  'w-07b': {
    title: 'Lesson 35, part 2: The wizard and verification',
    secs: {
      boot: ['First boot', P('The example uses a `WLC 2504` and `2702` APs. To reset: press `ESC` while booting and choose `Clear configuration`. Then the wizard starts. What is inside `[ ]` is the default; press Enter to take it.')],
      wiz: ['Wizard answers', T([['Question', 'Answer'], ['`Terminate autoinstall?`', '`yes` (Enter)'], ['`System Name`', '`WLC1`'], ['`Administrative User / Password`', '`admin` and a strong password'], ['`Link Aggregation`', '`NO`'], ['`Management IP / Netmask / Router`', '`192.168.10.100` / `255.255.255.0` / `192.168.10.254`'], ['`Management VLAN / Port`', '`10` / `1`'], ['`DHCP Server`', '`192.168.10.254`'], ['`Virtual Gateway IP`', '`192.0.2.1`'], ['`Multicast IP`', '`239.1.1.1`'], ['`Mobility/RF Group Name`', '`mobility`'], ['`Network Name (SSID)`', '`lab`'], ['`Configure a RADIUS Server now?`', '`no`'], ['`Country Code`', 'your country code'], ['`802.11a / b / g` and `Auto-RF`', 'leave them `YES`'], ['Time', '`NTP` or manual'], ['`Configuration correct?`', '`yes`, then it reboots']]) +
        L(['`Virtual IP`: used only between the WLC and clients (mobility, DHCP relay, guest web login). `192.0.2.0/24` is reserved for documentation, so it is safe. People used `1.1.1.1`, which is now Cloudflare DNS.', 'Same `Mobility group` = WLCs roam and back each other up. Same `RF group` = they calculate channels together.'])],
      ver: ['Verify', CODE('SW1# show ip dhcp binding\n192.168.10.22   01d4.6d50.fa18.64   Automatic\n192.168.10.23   0188.1dfc.af4e.58   Automatic') +
        OL(['Check the APs got an IP (command above).', 'Open the browser at `https://192.168.10.100`.', 'Log in with the user and password.', 'On the dashboard check the APs joined.', 'For configuration click `Advanced` at the top right.'])],
    },
    cards: [['Virtual interface IP?', '192.0.2.1'], ['How do you know APs got an IP?', 'show ip dhcp binding'], ['The full settings screen?', 'Advanced']],
    quiz: [['Why not use 1.1.1.1 as the virtual IP?', ['it is a public DNS', 'it is private', 'it is multicast'], ''], ['Auto-RF does?', ['picks channel and power', 'encrypts', 'assigns IPs'], '']],
  },
  'w-08': {
    title: 'Lesson 36: Introduction to wireless security',
    secs: {
      why: ['The problem', P('On a cable you only see your own traffic (and broadcasts). In the air **anyone nearby can capture everything** without you noticing.') +
        T([['We need', 'It solves'], ['`Authentication`', 'who may join, and whether the AP is real'], ['`Encryption`', 'nobody else can read'], ['`Integrity`', 'nobody changed the message on the way']])],
      auth: ['Authentication', L(['The default is `open`: anyone joins.', '`Pre-shared key` (`PSK`): one password for all. If a device is stolen you must change it on **all** devices.', 'A username and password per person: stronger, and you disable only the stolen account.', 'For guests: another `SSID` on a limited VLAN.']) +
        P('The **client must also verify the AP**. Someone can set up a `rogue AP` with the same name; you join it and they read everything (`man in the middle`).')],
      enc: ['Encryption', L(['Each `client` has its own key, so one cannot read another\'s traffic.', '`broadcast` and `multicast` share a `group key`.', 'Each `SSID` has **one** authentication and encryption method. Want another? Create another SSID.'])],
      mic: ['MIC', P('`Message Integrity Check`: the sender makes a "seal" from the data and puts it inside the encrypted frame. The receiver recalculates it; if different, the message was tampered with.') +
        FIG(flow(['Data + MIC', 'Encrypt', 'Air', 'Decrypt', 'Recalculate MIC and compare']), 'detecting changes')],
    },
    cards: [['The 3 pillars of security?', 'authentication, encryption, integrity'], ['rogue AP?', 'a fake AP with the same SSID'], ['MIC?', 'a seal that reveals changes'], ['group key?', 'for broadcast and multicast']],
    quiz: [['Prevent eavesdropping with?', ['encryption', 'MIC', 'a hidden SSID'], ''], ['Detect message changes with?', ['MIC', 'PSK', 'BSSID'], ''], ['The main weakness of PSK?', ['one key for all', 'it is slow', 'it needs RADIUS'], '']],
  },
  'w-09': {
    title: 'Lesson 37: Authentication methods',
    secs: {
      open: ['Open', P('The AP accepts any request. A **web page** may sit on top asking for details (airport, hotel), with all traffic blocked until you fill it in.')],
      wep: ['WEP', P('`Wired Equivalent Privacy`: encrypts with `RC4`. **Broken and retired since 2004**.') +
        L(['`Open`: no proof; the key is for encryption only.', '`Shared key`: the AP sends a `challenge`, the client encrypts it with the key and returns it.', 'The key is 64 or 128 bits (10 or 26 hex digits), of which 24 bits are the `IV`, sent in clear.'])],
      x: ['802.1X / EAP', P('`EAP` is a general framework for authentication methods, and `802.1X` keeps the port closed until you succeed.') +
        FIG(flow(['Supplicant (client)', 'Authenticator (AP / WLC)', 'Authentication Server (RADIUS)']), 'the three roles') +
        P('The client does `open auth` and `associate`; the authenticator blocks everything except authentication messages until the RADIUS server approves.')],
      eap: ['EAP types', T([['Type', 'Relies on', 'Certificates', 'Note'], ['`LEAP` (Cisco)', 'username and password, changing WEP keys', 'no', 'weak, do not use'], ['`EAP-FAST` (Cisco)', '`PAC` then a `TLS tunnel`', 'no', 'needs ISE or ACS'], ['`PEAP`', 'server certificate, password (`MS-CHAPv2` or `GTC`) inside the tunnel', 'on the **server** only', 'the most common'], ['`EAP-TLS`', 'certificates on both sides', 'server **and clients**', 'strongest and hardest (needs `PKI`)']]) +
        L(['`EAP-FAST` phases: `0` distribute the PAC, `1` build the tunnel, `2` authenticate the user inside it.', 'With `PEAP`, set clients to trust specific certificates only; do not leave it to the user.'])],
    },
    cards: [['802.1X roles?', 'supplicant, authenticator, authentication server'], ['The server is usually?', 'RADIUS'], ['EAP-TLS needs?', 'certificates on server and clients'], ['Where does PEAP need a certificate?', 'server only']],
    quiz: [['The strongest?', ['EAP-TLS', 'PEAP', 'LEAP'], ''], ['The authenticator in wireless?', ['AP or WLC', 'the laptop', 'RADIUS'], ''], ['A PAC belongs to?', ['EAP-FAST', 'PEAP', 'WEP'], '']],
  },
  'w-10': {
    title: 'Lesson 38: Encryption and integrity',
    secs: {
      sum: ['The full picture', T([['Protocol', 'Encryption', 'Integrity', 'Belongs to'], ['`WEP`', '`RC4`', 'weak', 'the original'], ['`TKIP`', '`RC4`', '`Michael` MIC', '`WPA`'], ['`CCMP`', '`AES` counter mode', '`CBC-MAC`', '`WPA2`'], ['`GCMP`', '`AES` counter mode', '`GMAC`', '`WPA3`']])],
      tkip: ['TKIP', P('A **temporary** fix for old devices whose hardware only does `RC4`.') +
        L(['Its `MIC` is called `Michael`.', 'A `sequence counter` and `timestamp` against `replay attacks` (resending an old frame).', 'A different key per frame (`key mixing`).', 'The `IV` grew to 48 bits from 24.', 'The MIC includes the sender MAC.']) +
        TIP('`TKIP` is now weak and deprecated since `802.11-2012`.')],
      ccmp: ['CCMP', P('`AES` is the strongest widespread cipher. `CCMP` = `AES` counter mode for encryption + `CBC-MAC` for integrity. Needs hardware with `AES`.')],
      gcmp: ['GCMP', P('Faster than `CCMP` because it works in parallel. It came with `802.11ad` speeds. Supports `AES` 128 or 256.')],
    },
    cards: [['TKIP uses?', 'RC4'], ['CCMP uses?', 'AES + CBC-MAC'], ['GCMP integrity?', 'GMAC'], ['replay attack?', 'resending an old frame']],
    quiz: [['WPA2 uses?', ['CCMP', 'TKIP only', 'WEP'], ''], ['Which is built on RC4?', ['TKIP', 'CCMP', 'GCMP'], '']],
  },
  'w-11': {
    title: 'Lesson 39: WPA, WPA2 and WPA3',
    secs: {
      modes: ['Personal and Enterprise', P('`WPA` is a `Wi-Fi Alliance` certification with two modes:') +
        T([['`Personal`', '`Enterprise`'], ['`PSK`', '`802.1X` + `RADIUS`'], ['the key is never sent; keys are derived from it with a `4-way handshake`', 'any `EAP` method']])],
      ver: ['Versions', T([['', '`WPA` (2003)', '`WPA2` (2004)', '`WPA3` (2018)'], ['Encryption', '`TKIP` (RC4)', '`AES-CCMP`', '`AES` (CCMP / GCMP)'], ['`PMF`', 'no', 'optional', '**mandatory**']]) +
        L(['`WPA` was a quick rescue for `WEP` without changing hardware.', '`WPA2` is based on `802.11i`. `TKIP` may be a fallback for old devices.', '`WPS` (button or PIN) has a 2011 flaw that reveals the key: **turn it off**.', '`PMF` (`Protected Management Frames`) protects management messages from forgery.'])],
      wpa3: ['New in WPA3', T([['Feature', 'Does'], ['`SAE`', 'replaces the old handshake, resists `offline dictionary attacks`'], ['`Forward secrecy`', 'if the password leaks later, old traffic cannot be decrypted'], ['`OWE` (Enhanced Open)', 'encryption for open networks, without authentication'], ['`DPP` (Easy Connect)', '`WPS` replacement: add IoT devices with `QR` or `NFC`']]) +
        TIP('For the exam: `WPA3` = `GCMP`. In reality `WPA3-Personal` still mainly uses `AES-128 CCMP`, and `192-bit` is an `Enterprise` mode.')],
      choose: ['What to choose', P('The highest version all your devices support. With `PSK` make the password long and not a dictionary word.')],
    },
    cards: [['WPA2 encryption?', 'AES-CCMP'], ['What does WPA3 use to verify instead of the old handshake?', 'SAE'], ['PMF in WPA3?', 'mandatory'], ['OWE?', 'encryption for open networks']],
    quiz: [['Resists offline attacks?', ['SAE', 'PSK with WPA2', 'WPS'], ''], ['Enterprise mode uses?', ['802.1X', 'PSK', 'MAC filter'], ''], ['WPS should be?', ['turned off', 'turned on', 'on for guests'], '']],
  },
  'w-12': {
    title: 'Lesson 40: WPA2-PSK on the WLC',
    secs: {
      plan: ['Given', T([['Device', 'VLAN', 'IP'], ['`WLC1`', '10', '`192.168.10.100`'], ['`SW1`', '10', '`192.168.10.254`'], ['`WLC1`', '20', '`192.168.20.100`'], ['`SW1`', '20', '`192.168.20.254`']]) +
        P('Same setup as lesson 35. The new network is called `VLAN20`.')],
      if: ['1) Dynamic interface', OL(['Open the GUI and click `Advanced`.', '`Controller > Interfaces > New`.', 'Name `VLAN20`, VLAN `20`, then `Apply`.', '`Port Number` = `1`.', 'IP `192.168.20.100`, mask `255.255.255.0`, gateway `192.168.20.254`.', '`DHCP server` = `192.168.20.254`, then `Apply`.']) +
        P('The `management interface` is for logging in to the WLC; a `dynamic interface` connects a WLAN to a VLAN.')],
      wlan: ['2) The WLAN', OL(['`WLANs > Create New > Go`.', '`Profile Name` and `SSID` = `VLAN20`, then `Apply`.', '`General`: tick `Status: Enabled` and choose `Interface: VLAN20`.', '`Security > Layer 2`: keep `WPA2` and `AES`.', 'In `Authentication Key Management`: untick `802.1X`, tick `PSK`, type an `ASCII` key (8 characters minimum).', '`Apply`.'])],
      ver: ['3) Verify', P('Connect a laptop with the key, then:') +
        CODE('C:\\> ipconfig\nWireless LAN adapter Wi-Fi:\n   IPv4 Address . . . : 192.168.20.1\n   Default Gateway  . : 192.168.20.254\n\nSW1# show ip dhcp binding | include 192.168.20.\n192.168.20.1   017c.dd90.9eec.54   Automatic') +
        P('On the WLC: `Monitor > Clients`, click the client to see its IP, VLAN and AP.') +
        TIP('✅ **Correct** if the client gets an IP from `192.168.20.0/24`. If from `.10`, the WLAN is bound to the management interface.')],
    },
    cards: [['What binds a WLAN to a VLAN?', 'dynamic interface'], ['Where do you choose PSK?', 'Security > Layer 2 > Authentication Key Management'], ['Default for a new WLAN?', 'WPA2 AES with 802.1X'], ['Check the client on the WLC?', 'Monitor > Clients']],
    quiz: [['You forgot to tick Status Enabled?', ['the SSID will not appear', 'it appears without a password', 'no difference'], ''], ['The client must get an IP from?', ['192.168.20.0/24', '192.168.10.0/24', '192.0.2.0/24'], '']],
  },
  'exam-8': {
    title: 'Exam 8: Wireless',
    q: `
Wi-Fi uses | CSMA/CA | CSMA/CD | Token passing
Non-overlapping 2.4 channels | 1, 6 and 11 | 1, 2 and 3 | 2, 7 and 12
802.11b max speed | 11 Mbit | 54 Mbit | 600 Mbit
The IEEE Wi-Fi standard | 802.11 | 802.3 | 802.1Q
A BSSID is | the AP radio MAC | the network name | the AP IP
An ad hoc network | IBSS | BSS | ESS
Several APs with one SSID | ESS | IBSS | BSA
In split-MAC encryption is in the | AP | WLC | RADIUS
CAPWAP control port | UDP 5246 | TCP 443 | UDP 67
A lightweight AP connects to an | access port | trunk port | console
AP mode for a remote branch | FlexConnect | Local | Sniffer
Max APs for Embedded WLC | 200 | 6000 | 100
The supplicant is | the user device | RADIUS | the WLC
Certificates on server and clients | EAP-TLS | PEAP | LEAP
WPA2 encrypts with | AES-CCMP | RC4 | DES
TKIP is built on | RC4 | AES | 3DES
WPA3 Personal authentication | SAE | open | WEP shared key
The MIC | detects changes | encrypts | assigns IPs
Hiding the SSID | is not real protection | is the strongest protection | encrypts data
A dynamic interface on the WLC | binds a WLAN to a VLAN | is for SSH login | connects the APs`,
    task: 'A company wants two networks: Staff on VLAN 20 and Guest on VLAN 30, with one WLC at IP 192.168.10.100 on VLAN 10. Give the switch port type for the WLC and the AP, the number of SSIDs and dynamic interfaces, and suitable security for each network.',
    answer: 'WLC port: trunk with 10, 20 and 30. AP port: access in VLAN 10 with portfast. 2 SSIDs and 2 dynamic interfaces (20 and 30). Staff: WPA2 or WPA3 Enterprise (802.1X + RADIUS). Guest: PSK or open with web authentication, on a limited VLAN.',
  },
});
