// English for content-c.js (LAN) and exam 5.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => ({
  'u3-01': {
    title: 'Lesson 1: Introduction to LANs',
    secs: {
      lan: ['LAN and WAN', P('**LAN** (`Local Area Network`) is a local network. It can be two devices or thousands. The key word is **local**.') +
        L(['One building = `LAN`.', 'Several buildings in one place = `campus network`.', '**WAN**: when you reach a remote network or the Internet.']) +
        P('The dominant wired technology is `Ethernet`, an `IEEE` standard. All wireless is `802.11` (a, b, g, n...).')],
      soho: ['SOHO LAN', P('`Small Office Home Office`: a home network. Simplest form: a `switch` and two PCs with `UTP` cables. Add an `access point` for Wi-Fi and a `router` to get outside.') +
        FIG(flow(['PCs + Wi-Fi devices', 'Switch + Access Point', 'Router', 'ISP (DSL, cable, 4G)']), 'a home network') +
        TIP('The home "router" is really 3 in 1: router, switch and access point.')],
      ent: ['Enterprise LAN', P('Same technology, bigger: each floor has a `switch` and an `access point`, and all floors connect to a **core switch**. We use more than one cable between switches for **redundancy** and **speed**. With two buildings, the core switches connect to each other, and on to a router for the WAN.')],
    },
    cards: [['LAN?', 'a local network'], ['Campus network?', 'several buildings in one place'], ['Wireless standard?', 'IEEE 802.11'], ['What is inside a home router?', 'router + switch + AP']],
    quiz: [['To leave the LAN for the Internet you need?', ['Router', 'Hub', 'Access point only'], ''], ['The central switch is called?', ['Core switch', 'Edge router', 'Modem'], '']],
  },
  'u3-02a': {
    title: 'Lesson 2, part 1: Ethernet cables',
    secs: {
      std: ['Ethernet standards', P('`Ethernet` is a family of standards starting with `802.3`. They describe two layers: **Physical** and **Data Link**. Speeds differ but the **frame format is the same**, so you can mix them.') +
        T([['Speed', 'Name', 'IEEE', 'Cable / distance'], ['10 Mbps', '`10BASE-T`', '`802.3i`', 'UTP, 100m'], ['100 Mbps', '`100BASE-TX` (Fast)', '`802.3u`', 'UTP, 100m'], ['1 Gbps', '`1000BASE-T`', '`802.3ab`', 'UTP, 100m'], ['1 Gbps', '`1000BASE-LX`', '`802.3z`', 'Fiber, 5000m'], ['10 Gbps', '`10GBASE-T`', '`802.3an`', 'UTP, 100m']])],
      utp: ['UTP', P('`Unshielded Twisted Pair`: copper carrying an electrical signal. Cheap and easy, maximum **100 meters**. A 1 is sent as a high voltage and a 0 as a low one.') +
        L(['4 pairs (8 wires), each pair in matching colors.', 'The wires are **twisted** to reduce interference (`EMI` and `crosstalk`).', 'The connector is `RJ45` with 8 `pins`.'])],
      cable: ['Straight or crossover?', P('In `10/100`: one pair sends and one receives, on pins `1,2` and `3,6`. PCs, routers and APs send on `1,2`. A switch sends on `3,6`.') +
        T([['Connecting', 'Cable'], ['PC to switch', 'Straight-through'], ['Router to switch', 'Straight-through'], ['Switch to switch', 'Crossover'], ['PC to PC', 'Crossover'], ['PC to router', 'Crossover']]) +
        P('In a crossover: `1↔3` and `2↔6`.') + TIP('Rule: **two devices of the same kind = crossover**. Modern devices have `auto-MDIX` and adjust by themselves.')],
      gig: ['Gigabit', P('`1000BASE-T` uses **all four pairs**, each sending and receiving at once. Its crossover also swaps `4↔7` and `5↔8`.')],
      fiber: ['Fiber', P('Carries **light** in glass or plastic. Less loss, kilometers of distance, no `EMI`. Switches have `SFP` slots for a fiber or UTP module, swappable while the device runs.')],
    },
    cards: [['Maximum UTP length?', '100 meters'], ['Why twist the wires?', 'to reduce EMI and crosstalk'], ['Switch to switch?', 'crossover (or auto-MDIX)'], ['Gigabit uses how many pairs?', '4'], ['SFP?', 'a slot for a fiber or UTP module']],
    quiz: [['PC to switch?', ['Straight-through', 'Crossover', 'Rollover'], 'Two different kinds.'], ['A 2 km distance?', ['Fiber', 'UTP Cat5', 'Crossover'], '']],
  },
  'u3-02b': {
    title: 'Lesson 2, part 2: Duplex, frame and MAC',
    secs: {
      hub: ['Hubs and collisions', P('A `hub` is a dumb device: whatever arrives on a port is repeated on **all the others**. If two send at once there is a **collision** and both are lost.') +
        L(['**Half duplex**: either send or receive.', '**Full duplex**: both at once (switch).'])],
      csma: ['CSMA/CD', P('`Carrier Sense` = listen to the line. `Multi Access` = everyone shares. `Collision Detection` = notice the collision.') +
        OL(['Line free? Send.', 'Collision: send a `jam` signal so nobody transmits.', 'Each device waits a **random** time.', 'Retransmit.']) +
        P('With a switch and full duplex there are no collisions, so the protocol is off. Wi-Fi is still half duplex and uses `CSMA/CA` (collision **avoidance**).')],
      frame: ['The frame', T([['Field', 'Role'], ['`Preamble` (7 bytes)', 'synchronization'], ['`SFD`', 'the frame starts now'], ['`Destination`', 'receiver MAC'], ['`Source`', 'sender MAC'], ['`Type`', '`0800` IPv4, `86DD` IPv6, `0806` ARP'], ['`Data`', 'the payload, e.g. an IP packet'], ['`FCS`', 'integrity check']]) +
        P('`FCS`: the sender calculates a value and the receiver calculates it again. Different? The frame is **dropped**. There is no retransmission here; that is the job of `TCP`.')],
      mac: ['MAC address', P('48 bits (6 bytes) in hex. The same address in 3 formats: `0000.0c12.3456` (Cisco), `00:00:0c:12:34:56`, `00-00-0c-12-34-56` (Windows).') +
        L(['First 24 bits = `OUI`: the vendor code from `IEEE` (`0000.0c` = Cisco).', 'Last 24 bits: assigned by the vendor. The burned-in address = `BIA`.', 'Broadcast = `FFFF.FFFF.FFFF`.', 'Types: unicast (one), multicast (a group), broadcast (all).']) +
        P('**Exercise:** run `ipconfig /all`, find `Physical Address`; the first 6 hex digits are your card vendor.')],
    },
    cards: [['Where is CSMA/CD used?', 'half duplex'], ['Wi-Fi uses?', 'CSMA/CA'], ['MAC length?', '48 bits'], ['OUI?', 'first 24 bits, vendor code'], ['Bad FCS?', 'the frame is dropped'], ['Type = 0800?', 'IPv4']],
    quiz: [['After a collision each device?', ['waits a random time', 'sends at once', 'shuts the port'], ''], ['Who retransmits a damaged frame?', ['a higher layer like TCP', 'FCS', 'Preamble'], '']],
  },
  'u3-03': {
    title: 'Lesson 3: Collision domains',
    secs: {
      what: ['What it is', P('**Collision domain** = the area where two devices sending at the same time collide.')],
      hist: ['How it evolved', T([['Device', 'What it does', 'Collision domains'], ['coax cable (`10BASE2`)', 'all devices on one wire', 'one'], ['`Hub` (`10BASE-T`, star)', 'repeats the signal to all', 'one for all'], ['`Bridge`', 'learns MACs and stores the frame', 'splits into two'], ['`Switch`', 'a faster bridge with many ports', '**one per port**'], ['`Router`', 'does not forward frames between interfaces', 'also splits']])],
      why: ['Why it still matters', P('If you connect a `hub` to a switch, that area has collisions and the port must be **half duplex** with `CSMA/CD`. A faulty NIC or port can also cause collisions.') +
        TIP('Exam: the number of collision domains = the number of used ports on switches and routers. Everything on a hub = one.')],
    },
    cards: [['A switch with 8 devices?', '8 collision domains'], ['A hub with 8 devices?', 'one'], ['The ancestor of the switch?', 'bridge']],
    quiz: [['A hub with 3 devices connected to one switch port: how many domains is that area?', ['1', '3', '4'], ''], ['A port connected to a hub runs?', ['Half duplex', 'Full duplex', 'shut down'], '']],
  },
  'u3-04': {
    title: 'Lesson 4: Broadcast domains',
    secs: {
      bc: ['Broadcast', P('Something everyone receives. A switch sends it out **all ports except the one it came in on**. Example: an `ARP Request` with destination `FF:FF:FF:FF:FF:FF`.') +
        P('A switch also floods when it does not yet know the wanted MAC.')],
      dom: ['Broadcast domain', P('The group of devices that receive each other\'s broadcasts.') +
        T([['Device', 'Forwards broadcasts?'], ['Hub / Switch', 'yes'], ['**Router**', '**no**, it splits the domain'], ['`VLAN` on a switch', 'each VLAN is its own domain']]) +
        P('For example ports 1-9 in one VLAN and 10-19 in another cannot talk without routing. By default all ports are in `VLAN 1`.')],
      why: ['Why keep it small?', P('Broadcasts waste bandwidth, and every device spends CPU looking at them even when not meant for it. 1 to 1000 devices in a domain is normal today, but one noisy device affects everyone.')],
    },
    cards: [['What splits a broadcast domain?', 'router and VLAN'], ['What does a switch do with a broadcast?', 'floods all ports except the source'], ['Default VLAN?', '1']],
    quiz: [['A router with 3 used interfaces: how many broadcast domains?', ['3', '1', '0'], ''], ['A switch without VLANs: how many broadcast domains?', ['1', 'one per port', '2'], '']],
  },
  'u3-05': {
    title: 'Lesson 5: How a switch learns MACs',
    secs: {
      rule: ['The two rules', L(['It **learns** from the **source** address: records (MAC, port).', 'It **forwards** by the **destination** address: known? Send out its port. Unknown? **Flood**.'])],
      story: ['Example', OL(['H1 (`AAA`) sends to H2 (`BBB`). The switch records `AAA` on port 1.', '`BBB` is unknown: it sends to H2 and H3.', 'H2 accepts, H3 drops.', 'H2 replies: the switch records `BBB` on port 2.', 'From now on the frames go only between them, and H3 does not see them.'])],
      show: ['On the switch', CODE('SW1# show interfaces status\nSW1# show mac address-table dynamic\nVlan  Mac Address      Type     Ports\n1     fa16.3e15.d86d   DYNAMIC  Gi0/1\n1     fa16.3e5c.bc0f   DYNAMIC  Gi0/2\n1     fa16.3ed2.c7c2   DYNAMIC  Gi0/3\n\nSW1# show mac address-table dynamic address fa16.3e15.d86d\nSW1# show mac address-table dynamic interface Gi0/2')],
      age: ['Aging and clearing', P('If the switch does not see an address for **300 seconds**, it removes it.') + CODE('SW1# show mac address-table aging-time\nGlobal Aging Time: 300\nSW1# clear mac address-table dynamic        ! or: address / interface / vlan')],
      two: ['Two switches', P('If SW1 and SW2 connect on `Gi0/3`, SW1 records **all** of SW2\'s devices on `Gi0/3`. So one port can have many MACs.') +
        P('**Exercise (Packet Tracer):** a switch and 3 PCs, `ping`, then show the table before and after.')],
    },
    cards: [['It learns from?', 'source MAC'], ['It forwards by?', 'destination MAC'], ['Unknown destination?', 'flood'], ['Default aging?', '300 seconds']],
    quiz: [['A frame for a destination not in the table?', ['sent out all ports except the source', 'dropped', 'sent to the router only'], ''], ['Command that shows the table?', ['show mac address-table', 'show arp', 'show ip route'], '']],
  },
  'u3-06': {
    title: 'Lesson 6: Power over Ethernet',
    secs: {
      what: ['PoE', P('Power reaches the device **through the network cable itself**. It started with `VoIP` phones, then access points, cameras, `IoT` and `PoS` devices.') +
        L(['**PD** (`Powered Device`): the device that takes power.', '**PSE** (`Power Sourcing Equipment`): the one that gives it.'])],
      span: ['Endspan and midspan', T([['', 'Endspan', 'Midspan'], ['What it is', 'a PoE switch', 'a `PoE injector` in the middle'], ['Advantage', 'one device to manage', 'keep the old switch'], ['Drawback', 'limited power budget, not every port may get the maximum', 'more devices, space and failures']]) +
        TIP('`Passive PoE` is not a standard: it sends power without negotiation and can **burn** a device that does not support PoE.')],
      types: ['The types', T([['Type', 'Standard', 'From the PSE', 'Reaches the PD'], ['1 (PoE)', '`802.3af` (2003)', '15.4 W', '12.95 W'], ['2 (PoE+)', '`802.3at` (2009)', '30 W', '25.5 W'], ['3 (PoE++ / UPOE)', '`802.3bt` (2018)', '60 W', '~51 W'], ['4 (UPOE+)', '`802.3bt`', '99 W', '~71 W']]) +
        P('The gap between the columns is **loss in the cable**. Type 1 works on `CAT3/5`; Type 2 needs `CAT5` or better and is compatible with Type 1. Types 3 and 4 use all four pairs. Cisco started its own PoE around 2000.') +
        L(['Type 1: phones, a basic AP, a fixed camera.', 'Type 2: a `PTZ` camera, a stronger AP, a screen.', 'Type 3: `thin client`, `PoS`, a small switch.', 'Type 4: a laptop or TV.'])],
      modes: ['Modes', T([['Mode', 'Power on'], ['A', 'the data pairs (usually endspan)'], ['B', 'the spare pairs in 10/100 (usually an injector)'], ['4-pair', 'all four (Gigabit and up has no spare pair)']]) +
        P('The `PSE` chooses. If the PD stops drawing the minimum (5-10mA) for 400ms, power is removed.')],
      class: ['Classification', OL(['**Detection**: a low voltage looks for a `25kΩ` resistance. Found? The device supports PoE.', '**Classification**: a pulse, and the device\'s draw sets the class.', 'Type 2 with class 4: a second classification, either in hardware with a second pulse (injectors) or in software with `LLDP`.']) +
        T([['Class', '0', '1', '2', '3', '4', '5', '6', '7', '8'], ['PSE (W)', '15.4', '4', '7', '15.4', '30', '45', '60', '75', '99']]) +
        P('`802.3af` has classes 0-3 (0 is the default), `802.3at` added 4 and `802.3bt` added 5-8. bt also has `auto-class`: the PSE measures the device\'s real consumption.')],
      pc: ['Pros and cons', L(['**Pros**: fewer power cables, one `UPS` feeds everything, overload protection, put the device anywhere.', '**Cons**: heat in the cables, more cooling, insulation may melt, devices age faster, and the distance may drop below 100m.'])],
    },
    cards: [['PSE vs PD?', 'gives power / takes power'], ['802.3af?', '15.4 W'], ['802.3at?', 'PoE+ up to 30 W'], ['Midspan?', 'PoE injector'], ['Software negotiation with?', 'LLDP']],
    quiz: [['A camera needs 25 W?', ['Type 2', 'Type 1', 'Passive'], ''], ['An old switch without PoE and one device needing power?', ['Injector', 'Crossover', 'Hub'], '']],
  },
  'u3-07': {
    title: 'Lesson 7: Network topologies',
    secs: {
      all: ['The types', T([['Topology', 'Shape', 'Pro / con'], ['**Star**', 'all connect to a central switch', 'simple / if the center fails all stops'], ['**Full mesh**', 'every device connects to every other', 'full redundancy / expensive, many interfaces'], ['**Partial mesh**', 'only the important ones connect to all', 'balance of price and redundancy'], ['**Hub and spoke**', 'a center (HQ) and branches', 'branch-to-branch traffic passes the center, where a firewall can inspect it'], ['**Hybrid**', 'a mix', 'this is real life']]) +
        FIG(flow(['Core', 'Distribution (full mesh)', 'Access (partial mesh)', 'Users (star)']), 'a hybrid example in a company')],
      calc: ['Counting a full mesh', P('Number of links = `n(n-1)/2`. 4 devices = 6 links. 10 devices = 45.')],
      ex: ['A partial example', P('In the building, access switches `A1` and `A2` connect to `D1` and `D2`, with no link between A1 and A2. D1 and D2 are connected to each other.')],
    },
    cards: [['Full mesh links for 5?', '10'], ['Hub and spoke?', 'center and branches'], ['Why partial mesh?', 'cheaper and still redundant']],
    quiz: [['6 routers in a full mesh: how many links?', ['15', '12', '30'], '6×5÷2.'], ['Branches must pass through HQ?', ['Hub and spoke', 'Full mesh', 'Bus'], '']],
  },
  'u3-08a': {
    title: 'Lesson 8, part 1: Speed and duplex faults',
    secs: {
      start: ['First step', P('A ping fails between two devices on a switch? Start with the interfaces.') + CODE('SW1# show ip interface brief\nSW1# show interfaces fa0/1\nFastEthernet0/1 is down, line protocol is down (notconnect)\n  Half-duplex, Auto-speed') +
        T([['State', 'Means'], ['`up / up`', 'working'], ['`down / down` (notconnect)', 'layer 1: cable, cable type, NIC, speed'], ['`up / down`', 'layer 2: e.g. encapsulation'], ['`err-disabled`', 'the switch shut it for a reason'], ['`administratively down`', '`shutdown` is configured']])],
      dup: ['Duplex', CODE('SW1(config)# interface fa0/1\nSW1(config-if)# duplex auto') + P('`Gigabit` has no half duplex. `CDP` may show a `duplex mismatch` message.') +
        TIP('A duplex mismatch usually does not drop the link: it runs slowly with `late collisions` and `CRC`. Watch the counters.')],
      spd: ['Speed', P('A port set to `10Mb/s` while the other side differs may go down.') + CODE('SW1(config)# interface fa0/3\nSW1(config-if)# speed auto\n%LINK-3-UPDOWN: Interface FastEthernet0/3, changed state to up')],
      cnt: ['Counters to watch', T([['Counter', 'Usually'], ['`CRC` / `input errors`', 'bad cable or interference'], ['`collisions` / `late collision`', 'a duplex problem'], ['`runts` / `giants`', 'frames smaller or larger than normal']])],
    },
    cards: [['down/down?', 'layer 1'], ['up/down?', 'layer 2'], ['late collision?', 'usually duplex mismatch'], ['Sets speed automatically?', 'speed auto']],
    quiz: [['Status is administratively down. Fix?', ['no shutdown', 'duplex auto', 'change the cable'], ''], ['CRC keeps growing?', ['cable or interference', 'DNS', 'VLAN'], '']],
  },
  'u3-08b': {
    title: 'Lesson 8, part 2: err-disabled and encapsulation',
    secs: {
      ed: ['Port security', CODE('SW1# show interfaces fa0/1\nFastEthernet0/1 is down, line protocol is down (err-disabled)\n\nSW1# show interfaces status err-disabled\nPort   Status        Reason\nFa0/1  err-disabled  psecure-violation\n\nSW1# show port-security interface fa0/1\nPort Status            : Secure-shutdown\nMaximum MAC Addresses  : 1\nLast Source Address    : 000c.2928.5c6c\n\nSW1# show port-security interface fa0/1 address\n1  0019.569d.5742  SecureConfigured  Fa0/1') +
        P('The port allows one MAC (`0019.569d.5742`); another device appeared, so it was shut.')],
      fix: ['The fix', P('Remove the cause (change the allowed MAC or remove port security), then **shut and re-open** the port.') + CODE('SW1(config)# interface fa0/1\nSW1(config-if)# no switchport port-security\nSW1(config-if)# shutdown\nSW1(config-if)# no shutdown') +
        TIP('At work, better to change the allowed address than to remove the protection.')],
      vio: ['Violation modes', T([['Mode', 'Port', 'Log'], ['`shutdown` (default)', 'err-disabled', 'yes'], ['`restrict`', 'stays up, drops the foreign traffic', 'yes'], ['`protect`', 'stays up and drops', 'no']]) + P('So no err-disabled does **not** mean there is no port security problem. Also check `show mac address-table`.')],
      enc: ['Protocol mismatch', P('A `serial` link between two routers shows `up / down`.') + CODE('R1# show ip interface brief | include 1/0\nSerial1/0  192.168.12.1  YES manual up  down\nR1# show interfaces serial 1/0\n  Encapsulation HDLC\nR2# show interfaces serial 1/0\n  Encapsulation PPP\n\nR1(config)# interface serial 1/0\nR1(config-if)# encapsulation ppp') +
        P('Both ends need the same encapsulation. Most problems show up in `show interfaces` on both ends when compared.')],
    },
    cards: [['Cause of err-disabled here?', 'psecure-violation'], ['Recover a port from err-disabled?', 'fix the cause, then shutdown / no shutdown'], ['Default violation?', 'shutdown'], ['restrict vs protect?', 'both stay up, restrict logs']],
    quiz: [['Serial up/down with different encapsulation: which layer?', ['2', '1', '4'], ''], ['Shows the err-disabled reason?', ['show interfaces status err-disabled', 'show ip route', 'show vlan'], '']],
  },
  'exam-5': {
    title: 'Exam 5: Network Access (LAN)',
    q: `
Maximum UTP length | 100 m | 500 m | 10 m
Switch to switch without auto-MDIX | Crossover | Straight-through | Rollover
The first PoE standard | 802.3af | 802.3z | 802.11n
CSMA/CD is required with | Half duplex | Full duplex | Fiber only
MAC length | 48 bit | 32 bit | 128 bit
First 24 bits of a MAC | OUI | TTL | FCS
A switch with 12 devices, collision domains | 12 | 1 | 2
What splits a broadcast domain | Router | Hub | Repeater
A switch learns from | Source MAC | Destination MAC | Source IP
Unknown unicast destination | Flood | Drop | ARP
Default aging time | 300 seconds | 30 seconds | 4 hours
PoE+ from the PSE | 30 W | 15.4 W | 99 W
A PoE injector is | Midspan | Endspan | SFP
Full mesh links for 8 | 28 | 56 | 16
down/down points to | layer 1 | layer 3 | DNS
err-disabled by port security, recover with | shutdown then no shutdown | reload only | clear arp
Default violation mode | shutdown | protect | restrict
Late collisions usually mean | duplex mismatch | duplicate IP | DNS`,
    task: 'A company: 2 switches connected to each other, 5 devices on each, and a router connected to one of them. Without VLANs, how many collision domains and broadcast domains (assume the other side of the router is not connected)?',
    answer: 'Collision: 5 + 5 devices + 1 link between the switches + 1 router link = 12. Broadcast: 1.',
  },
});
