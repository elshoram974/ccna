// English for content-d.js (VLANs and trunks) and exam 6.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => ({
  'v-01': {
    title: 'Lesson 9: Introduction to VLANs',
    secs: {
      problem: ['The problem', P('A company with a switch per department. The problems:') +
        L(['Any `broadcast` or `unknown unicast` travels the **whole network**.', 'If a switch in the middle fails, those behind it are cut off.', 'Everyone uses the same path: less performance.', 'Weak security, and `MAC` addresses are easy to spoof.'])],
      vlan: ['The solution', P('A `VLAN` is a virtual switch inside the switch. **Each VLAN = its own broadcast domain**.') +
        T([['Physical topology', 'Logical topology'], ['how the cables are connected', 'how we divided it']]) +
        L(['Broadcasts stay inside the VLAN.', 'Devices in different VLANs **talk only through a router**.', 'Members of one VLAN can be on different floors.']) +
        FIG(flow(['VLAN 10 Research', 'Router (needed between VLANs)', 'VLAN 20 Sales']), 'between VLANs you need routing')],
    },
    cards: [['VLAN?', 'a logical broadcast domain on a switch'], ['How does VLAN 10 reach VLAN 20?', 'router']],
    quiz: [['3 VLANs = how many broadcast domains?', ['3', '1', 'one per device'], '']],
  },
  'v-02': {
    title: 'Lesson 10: Configuring VLANs on a switch',
    secs: {
      def: ['Default state', CODE('SW1# show vlan\n1    default              active     Fa0/1, Fa0/2, ... Gi0/2\n1002 fddi-default         act/unsup\n1003 token-ring-default   act/unsup\n1004 fddinet-default      act/unsup\n1005 trnet-default        act/unsup') +
        P('All ports are in `VLAN 1`. VLAN information is stored in `vlan.dat` on flash, not in startup-config.')],
      make: ['Create and assign', CODE('SW1(config)# vlan 50\nSW1(config-vlan)# name Computers\nSW1(config-vlan)# exit\nSW1(config)# interface fa0/1\nSW1(config-if)# switchport mode access\nSW1(config-if)# switchport access vlan 50') +
        P('`name` is optional. Repeat for `fa0/2`, then `ping` between the two devices.')],
      ver: ['Verify', CODE('SW1# show vlan\n50   Computers  active  Fa0/1, Fa0/2\n\nSW1# show interfaces fa0/1 switchport\nAdministrative Mode: static access\nOperational Mode: static access\nNegotiation of Trunking: Off\nAccess Mode VLAN: 50 (Computers)') +
        TIP('`Administrative` = what you configured. `Operational` = what is actually running.')],
    },
    cards: [['Where are VLANs stored?', 'vlan.dat'], ['Put a port in VLAN 50?', 'switchport access vlan 50'], ['Shows ports per VLAN?', 'show vlan']],
    quiz: [['Default VLAN?', ['1', '0', '1002'], ''], ['Deletes all VLANs?', ['delete flash:vlan.dat', 'write erase', 'no vlan 1'], '']],
  },
  'v-03a': {
    title: 'Lesson 11, part 1: VTP',
    secs: {
      what: ['Why VTP', P('20 switches and 50 VLANs? With `VTP` (`VLAN Trunking Protocol`) you create the VLAN on one switch and the rest synchronize.') +
        OL(['You change a VLAN on the `server`.', 'The `revision` number goes up.', 'An advertisement goes out the trunks.', 'Switches with a lower number synchronize.'])],
      modes: ['The modes', T([['', 'Server', 'Client', 'Transparent'], ['Create and delete VLANs', 'yes', 'no', 'locally only'], ['Synchronizes', 'yes', 'yes', 'no'], ['Forwards advertisements', 'yes', 'yes', 'yes']]) +
        P('The default is `server`. `transparent` keeps VLANs in `running-config`, the others in `vlan.dat`.')],
      risk: ['⚠️ The danger', P('Any switch with a **higher** revision number wins, even a `client`.') +
        OL(['You take a lab switch and play with it; its number climbs.', 'You delete the VLANs on it.', 'You plug it into the work network.', 'All VLANs in the company are **deleted**, and the ports stay orphaned (they do not return to VLAN 1).'])],
      prune: ['VTP pruning', P('A VLAN 10 broadcast crosses every trunk even if the switch there has no VLAN 10 devices. `pruning` stops that.')],
    },
    cards: [['What does VTP do?', 'synchronizes VLANs'], ['Who wins?', 'the highest revision'], ['Transparent?', 'forwards but does not synchronize'], ['Pruning?', 'stops broadcasts on a trunk that does not need them']],
    quiz: [['Can a client create a VLAN?', ['No', 'Yes', 'locally only'], ''], ['Default mode?', ['server', 'client', 'transparent'], '']],
  },
  'v-03b': {
    title: 'Lesson 11, part 2: Trying VTP',
    secs: {
      cfg: ['Configuration', CODE('SW1# show vtp status\nConfiguration Revision : 0\nVTP Operating Mode     : Server\nVTP Domain Name        :\n\nSW1(config)# vlan 10\nSW1(config-vlan)# name Printers\nSW1(config)# vtp domain NETWORKLESSONS') +
        P('Without a **domain name** there is no synchronization. A switch with an empty domain takes the first name it hears. To watch: `debug sw-vlan vtp events`, then `no debug all`.')],
      modes: ['Changing modes', CODE('SW2(config)# vtp mode client\nSW2(config)# vlan 50\n%VTP VLAN configuration not allowed when device is in CLIENT mode.\n\nSW2(config)# vtp mode transparent') +
        T([['SW2 mode', 'VLAN created on SW1', 'Result'], ['client', '40', 'SW2 learns it and passes it to SW3'], ['transparent', '50', 'it does **not appear** on SW2, but does on SW3'], ['transparent', '60 on SW2', 'stays local; SW1 and SW3 do not see it']]) +
        TIP('Every VLAN change = revision + 1.')],
    },
    cards: [['Needed to synchronize?', 'same domain name and a trunk'], ['Shows the revision number?', 'show vtp status']],
    quiz: [['Transparent in the middle, new VLAN on the server?', ['reaches the switch after it', 'stops at it', 'is added on it'], '']],
  },
  'v-04': {
    title: 'Lesson 12: 802.1Q encapsulation',
    secs: {
      why: ['The problem', P('A normal frame has **no** field saying which VLAN it belongs to. To carry several VLANs on one cable we need a `trunk` and a protocol that tags frames.') +
        T([['`802.1Q`', '`ISL`'], ['open standard, the common one', 'Cisco only, old, not on all switches']])],
      tag: ['The tag', T([['Dest', 'Source', '**802.1Q tag** (4 bytes)', 'Type', 'Data', 'FCS']]) +
        L(['`VLAN ID` (12 bits): which VLAN the frame belongs to.', '`Priority` (3 bits): priority, useful for `VoIP`.'])],
    },
    cards: [['Trunk?', 'a link carrying several VLANs'], ['802.1Q adds?', 'a tag with VLAN ID and priority'], ['ISL?', 'the old Cisco one']],
    quiz: [['The open standard?', ['802.1Q', 'ISL', 'VTP'], '']],
  },
  'v-05': {
    title: 'Lesson 13: Configuring a trunk',
    secs: {
      cfg: ['Steps', CODE('SW1(config)# interface fa0/14\nSW1(config-if)# switchport mode trunk\nCommand rejected: An interface whose trunk encapsulation is "Auto" can not be configured to "trunk" mode.\n\nSW1(config-if)# switchport trunk encapsulation dot1q\nSW1(config-if)# switchport mode trunk') + P('On both ends. Some models do not need the encapsulation line.')],
      ver: ['Verify', CODE('SW2# show interfaces fa0/14 trunk\nMode: on   Encapsulation: 802.1q   Status: trunking   Native vlan: 1\nVlans allowed on trunk: 1-4094\nVlans allowed and active: 1,50\nForwarding and not pruned: 50') + TIP('`show vlan` does **not** list trunk ports, only access ports.')],
      modes: ['Result from both ends', T([['', 'trunk', 'access', 'dynamic auto', 'dynamic desirable'], ['**trunk**', 'Trunk', '⚠️ wrong', 'Trunk', 'Trunk'], ['**access**', '⚠️ wrong', 'Access', 'Access', 'Access'], ['**dynamic auto**', 'Trunk', 'Access', '**Access**', 'Trunk'], ['**dynamic desirable**', 'Trunk', 'Access', 'Trunk', 'Trunk']]) +
        L(['`auto`: waits to be asked.', '`desirable`: does the asking.', 'One end access and one trunk: limited connectivity, spanning-tree messages, possibly shut down.'])],
    },
    cards: [['auto with auto?', 'access'], ['desirable with auto?', 'trunk'], ['Shows trunks?', 'show interfaces trunk']],
    quiz: [['dynamic auto on both sides?', ['Access', 'Trunk', 'err-disabled'], ''], ['Needed before mode trunk on some switches?', ['switchport trunk encapsulation dot1q', 'no shutdown', 'vtp domain'], '']],
  },
  'v-06': {
    title: 'Lesson 14: DTP',
    secs: {
      what: ['DTP', P('`Dynamic Trunking Protocol` (Cisco) negotiates whether a port is access or trunk. On by default (`dynamic auto` or `desirable`, by model).') + CODE('SW1# show interfaces fa0/24 switchport\nAdministrative Mode: dynamic auto\nNegotiation of Trunking: On')],
      off: ['How to turn it off', T([['Setting', 'DTP'], ['`switchport mode access`', 'off'], ['`switchport mode trunk`', '**still on**'], ['`switchport nonegotiate` on a trunk', 'off']]) +
        CODE('SW1(config-if)# switchport trunk encapsulation dot1q\nSW1(config-if)# switchport mode trunk\nSW1(config-if)# switchport nonegotiate\nSW1# show interfaces fa0/24 switchport | include Negotiation\nNegotiation of Trunking: Off') +
        TIP('Security: turn DTP off, or a rogue device can form a trunk and see all VLANs.')],
    },
    cards: [['Turn DTP off on a trunk?', 'switchport nonegotiate'], ['Does mode trunk turn DTP off?', 'no']],
    quiz: [['Turn DTP off on a port with a PC?', ['switchport mode access', 'switchport mode trunk', 'vtp mode off'], '']],
  },
  'v-07': {
    title: 'Lesson 15: Native VLAN',
    secs: {
      what: ['What it is', P('On an `802.1Q` trunk the `native VLAN` is sent **without a tag**. A frame arriving untagged is assigned to it. The default is `VLAN 1`, and it **must match on both ends**.') + P('Management protocols such as `CDP` use it.')],
      cfg: ['Changing it', P('For security, change it from 1:') + CODE('SW1(config)# interface fa0/24\nSW1(config-if)# switchport trunk native vlan 10\nSW1# show interfaces fa0/24 trunk\n... Native vlan 10') + P('To tag it too:') + CODE('SW1(config)# vlan dot1q tag native')],
    },
    cards: [['Native VLAN?', 'untagged'], ['Default?', '1'], ['Change it?', 'switchport trunk native vlan 10']],
    quiz: [['An untagged frame arrives on a trunk?', ['assigned to the native VLAN', 'always dropped', 'assigned to VLAN 1002'], '']],
  },
  'v-08': {
    title: 'Lesson 16: Voice VLAN',
    secs: {
      phone: ['Phone and PC', P('Two cables = an extra port and cable. The fix: an `IP phone` with a **3-port switch** inside (to the switch, to the PC, and internal to the phone).') +
        FIG(flow(['PC', 'IP Phone (3-port switch)', 'Switch Gi0/1']), 'one cable to the switch') +
        L(['PC traffic: **untagged** (data VLAN).', 'Phone traffic: **tagged** (voice VLAN, also called `AUX VLAN`).', 'Only these two are allowed.'])],
      cfg: ['Configuration', CODE('SW1(config)# vlan 100\nSW1(config-vlan)# name COMPUTER\nSW1(config)# vlan 101\nSW1(config-vlan)# name VOIP\nSW1(config)# interface gi0/1\nSW1(config-if)# switchport mode access\nSW1(config-if)# switchport access vlan 100\nSW1(config-if)# switchport voice vlan 101') +
        P('The phone learns the VLAN number from `CDP` (or `LLDP`).')],
      ver: ['Verify', CODE('SW1# show interfaces gi0/1 switchport\nAccess Mode VLAN: 100 (COMPUTER)\nVoice VLAN: 101 (VOIP)\nSW1# show interfaces gi0/1 trunk\nStatus: not-trunking   Vlans allowed: 100-101') + TIP('It says `not-trunking`, but in practice it is a small trunk.')],
    },
    cards: [['Voice VLAN command?', 'switchport voice vlan 101'], ['The phone learns the VLAN from?', 'CDP or LLDP'], ['PC traffic?', 'untagged']],
    quiz: [['A port with a phone and a PC is configured as?', ['access + voice vlan', 'trunk + nonegotiate', 'dynamic desirable'], '']],
  },
  'v-09': {
    title: 'Lesson 17: Troubleshooting VLANs and trunks',
    secs: {
      order: ['Order your checks', OL(['Interfaces: `show ip int brief`.', 'VLAN: `show vlan`.', 'Mode: `show interfaces fa0/3 switchport`.', 'Security: `show port-security`.', 'Filter: `show vlan filter`.', 'Trunks: encapsulation and allowed VLANs.'])],
      p1: ['1: Wrong VLAN', P('H1 in VLAN 1 and H2 in VLAN 2.') + CODE('SW1(config)# interface fa0/3\nSW1(config-if)# switchport access vlan 1')],
      p2: ['2: Wrong mode', P('`fa0/3` is missing from `show vlan` yet `up/up`: probably a **trunk**.') + CODE('SW1(config-if)# switchport mode access\nSW1(config-if)# switchport access vlan 10')],
      p3: ['3: VACL', P('All looks fine and ping fails? A `VLAN access-map` may be dropping inside the VLAN.') + CODE('SW1# show vlan filter\nVLAN Map BLOCKSTUFF is filtering VLANs: 10\nSW1# show vlan access-map\n  10: match ip address 1, action drop\n  20: action forward\nSW1# show access-lists\n  10 permit 192.168.1.0 0.0.0.255\n\nSW1(config)# vlan access-map BLOCKSTUFF 10\nSW1(config-access-map)# action forward') +
        TIP('`permit` here means "match"; the map is what decided to drop.')],
      p4: ['4: Encapsulation', P('SW1 uses `isl` and SW2 uses `dot1q`.') + CODE('SW1(config)# interface fa0/15\nSW1(config-if)# switchport trunk encapsulation dot1q')],
      p5: ['5: Allowed VLANs', CODE('SW1# show interfaces fa0/15 trunk\nVlans allowed on trunk: 20\n\nSW1(config-if)# switchport trunk allowed vlan all') + TIP('A working trunk does **not** mean your VLAN is allowed. To add one use `allowed vlan add 10`, not `allowed vlan 10`, which removes the rest.')],
    },
    cards: [['Port up but not in show vlan?', 'trunk'], ['A VACL is shown with?', 'show vlan filter'], ['Add a VLAN to a trunk?', 'switchport trunk allowed vlan add']],
    quiz: [['Trunk works but VLAN 10 does not pass?', ['allowed vlan', 'speed', 'DNS'], '']],
  },
  'v-10a': {
    title: 'Lesson 18, part 1: EtherChannel',
    secs: {
      why: ['The idea', P('A 1G link between two switches and you need 1.4G. With two plain links, `spanning-tree` blocks one. `EtherChannel` bundles them into **one logical link** (`Port-channel`).') +
        L(['Load balancing and redundancy.', 'A single flow does not exceed the speed of one link (more lanes, not a higher speed).', 'Up to 16 ports in a group (`LACP`), 8 active.']) +
        P('**They must match:** speed, duplex, mode (access/trunk), native and allowed VLANs.')],
      modes: ['3 methods', T([['Protocol', 'Modes', 'Forms if'], ['`PAgP` (Cisco)', 'desirable / auto', 'at least one is desirable'], ['`LACP` (IEEE)', 'active / passive', 'at least one is active'], ['Manual', 'on', 'on with on']])],
      cfg: ['Configuration', CODE('! PAgP\nSW1(config)# interface range gi0/1 - 2\nSW1(config-if-range)# channel-group 1 mode desirable\nSW2(config-if-range)# channel-group 1 mode auto\n\n! LACP\nSW1(config-if-range)# channel-group 1 mode active\nSW2(config-if-range)# channel-group 1 mode passive\n\n! Manual\nSW1(config-if-range)# channel-group 1 mode on') +
        P('Configure the `Port-channel` afterwards and it applies to the members:') + CODE('SW1(config)# interface port-channel 1\nSW1(config-if)# switchport trunk encapsulation dot1q\nSW1(config-if)# switchport mode trunk')],
    },
    cards: [['passive with passive?', 'no channel'], ['auto with auto?', 'no channel'], ['The open standard?', 'LACP'], ['Where do you edit?', 'Port-channel']],
    quiz: [['Cisco switch to another vendor\'s switch?', ['LACP', 'PAgP', 'DTP'], ''], ['STP sees the channel as?', ['one link', 'two links', 'it does not see it'], '']],
  },
  'v-10b': {
    title: 'Lesson 18, part 2: Verification and load balancing',
    secs: {
      ver: ['Verify', CODE('SW1# show etherchannel summary\nFlags: P - bundled, S - Layer2, R - Layer3, U - in use\nGroup  Port-channel  Protocol    Ports\n1      Po1(SU)       LACP        Gi0/1(P) Gi0/2(P)\n\nSW1# show etherchannel 1 port-channel\nSW1# show interfaces gi0/1 etherchannel\nSW1# show interfaces port-channel 1') + P('`Po1(SU)` = Layer 2 and in use. `(P)` = the member is bundled. With manual, the protocol column is `-`.')],
      lb: ['Load balancing', CODE('SW1# show etherchannel load-balance\n  src-mac\n\nSW2(config)# port-channel load-balance ?\n  src-mac dst-mac src-dst-mac src-ip dst-ip src-dst-ip') +
        P('With `src-mac`, all traffic from one source uses one link. If SW2 has **one router** behind it (one MAC), a link stays empty. Fix:') + CODE('SW2(config)# port-channel load-balance dst-mac')],
    },
    cards: [['(P) and (SU)?', 'bundled / Layer 2 in use'], ['One router behind the switch?', 'dst-mac']],
    quiz: [['The default in the example?', ['src-mac', 'dst-ip', 'round robin'], '']],
  },
  'v-11': {
    title: 'Lesson 19: Layer 3 EtherChannel',
    secs: {
      what: ['The difference', P('The `Port-channel` becomes like a router interface: it **routes** instead of switching, and takes an IP.')],
      cfg: ['Configuration', CODE('SW1(config)# interface range fa0/1 - 2\nSW1(config-if-range)# no switchport\nSW1(config-if-range)# channel-group 12 mode on\nSW1(config)# interface port-channel 12\nSW1(config-if)# ip address 192.168.12.1 255.255.255.0\n! SW2: same, with 192.168.12.2') +
        TIP('Forget `no switchport` **before** `channel-group` and you get Layer 2.')],
      ver: ['Verify', CODE('SW1# show etherchannel 12 summary\n12  Po12(RU)  -  Fa0/1(P) Fa0/2(P)\nSW1# ping 192.168.12.2\n!!!!!\nSW1# show ip route connected\nC 192.168.12.0/24 is directly connected, Port-channel12') + P('`(RU)` = Layer 3 and in use. The routing table needs `ip routing` enabled.')],
    },
    cards: [['An L3 channel needs?', 'no switchport'], ['(RU)?', 'routed and in use']],
    quiz: [['The IP goes on?', ['Port-channel', 'each port', 'VLAN 1'], '']],
  },
  'exam-6': {
    title: 'Exam 6: VLANs and trunks',
    q: `
A VLAN is a | broadcast domain | collision domain | routing protocol
VLANs are stored in | vlan.dat | startup-config | ROM
Default VLAN | 1 | 10 | 4094
A VTP client | cannot create a VLAN | creates a local VLAN | does not synchronize
The biggest VTP risk | a higher revision deletes VLANs | it slows the network | it shuts ports
transparent | forwards advertisements, does not synchronize | drops advertisements | deletes VLANs
802.1Q | adds a tag | encrypts the frame | does NAT
dynamic auto with dynamic auto | access | trunk | error
dynamic desirable with auto | trunk | access | down
Turn DTP off on a trunk | switchport nonegotiate | switchport mode trunk | no vtp
Native VLAN | untagged | encrypted | voice only
Voice VLAN | switchport voice vlan 101 | switchport mode voice | vtp voice
PAgP | Cisco proprietary | IEEE standard | manual
LACP passive with passive | no channel | a working channel | trunk
Channel changes go on the | Port-channel | each port alone | VLAN 1
Before an L3 channel | no switchport | switchport mode trunk | vtp off
(SU) means | Layer 2 in use | suspended | Layer 3 down
Trunk works but a VLAN does not pass | allowed VLANs | duplex | DNS`,
    task: 'Two switches. Create VLAN 10 and 20, assign ports, and build an LACP channel of two links as a trunk that allows only 10 and 20, with native 99. Try it in Packet Tracer.',
    answer: 'vlan 10 > vlan 20 > vlan 99 > interface fa0/1 > switchport mode access > switchport access vlan 10 > interface range gi0/1 - 2 > channel-group 1 mode active > interface port-channel 1 > switchport trunk encapsulation dot1q (if the model needs it) > switchport mode trunk > switchport trunk native vlan 99 > switchport trunk allowed vlan 10,20',
  },
});
