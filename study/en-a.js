// English for lesson 1 (inside build.js) and content-a.js.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, IMG, CODE, stack, wrap }) => {
  const pic = (f, cap) => FIG(`<img src="../images/${f}" alt="${cap}">`, cap);
  return {
    '01-1': {
      title: 'Lesson 1, part 1: What is a network and why a model',
      secs: {
        net: ['The network', P('A **network** is two or more connected devices that send data to each other. Your phone on home Wi-Fi is part of one.') +
          FIG(flow(['your phone', 'Wi-Fi router', 'Internet', 'web server']), 'your request when you open a site') +
          L(['**Host**: any device that sends or receives (phone, laptop, server).', '**Server**: a device that offers a service, such as a website.', '**Client**: the one asking for it, such as a browser.'])],
        proto: ['The protocol', P('A **protocol** is an agreed set of rules for talking, like a phone call: hello, a reply, then the message.') +
          P('Without shared rules one device sends one way and the other expects another, so nothing is understood.') +
          T([['Protocol', 'Job'], ['`HTTP`', 'requests web pages'], ['`TCP`', 'guaranteed delivery'], ['`IP`', 'an address for each device and delivery between networks'], ['`Ethernet`', 'delivery inside the local network over cable']]) +
          TIP('No need to memorize them now. They come back again and again.')],
        osi: ['The problem and its fix: OSI', P('Each `vendor` (Cisco, IBM) once built networks its own way, and devices from different vendors could not work together.') +
          P('The fix: split networking into **7 layers**, one job each. `ISO` published it in 1984 as the **OSI Model**.') +
          P('**The letter example:** you write it, someone puts it in an envelope, someone writes the address, someone carries it. Change the van and the letter stays the same.') +
          L(['**Benefit 1:** devices from different vendors work together.', '**Benefit 2:** troubleshoot layer by layer: cable? address? application?']) +
          TIP('OSI is a **model for understanding**. The Internet actually runs `TCP/IP`; part 2 shows the difference.')],
      },
      cards: [['What is a protocol?', 'agreed rules so devices can talk'], ['What is a vendor?', 'the manufacturer'], ['Who published OSI and when?', 'ISO, 1984'], ['Client vs server?', 'client asks, server serves'], ['Why layers?', 'compatibility and easier troubleshooting']],
      quiz: [['The device that provides a service is the?', ['Server', 'Client', 'Protocol'], 'A server answers client requests.'], ['Why was OSI created?', ['Vendor devices did not work together', 'The Internet was expensive', 'Cables were short'], 'Each company did it its own way.']],
    },
    '01-2': {
      title: 'Lesson 1, part 2: The seven layers',
      secs: {
        seven: ['The shape', P('Layer 1 is at the bottom (wire and signal), layer 7 at the top (the program you see).') + FIG(stack, 'layers from top to bottom')],
        low: ['The lower four: moving data', T([['Layer', 'Its question', 'Examples'], ['1 `Physical`', 'how does the signal travel?', 'cable, light, Wi-Fi wave, `Hub`'], ['2 `Data Link`', 'who is the device next to me?', '`MAC address`, `Ethernet`, `Switch`'], ['3 `Network`', 'where in the world, which path?', '`IP address`, `Router`'], ['4 `Transport`', 'which program? reliable or fast?', '`TCP`, `UDP`, `Port`']]) +
          L(['**MAC address**: the network card number, used only inside the local network.', '**IP address**: the device address, such as `192.168.1.10`. It gets you to other networks.', '**Port**: a number that picks the program. Web `80`, secure web `443`.', '**TCP** makes sure everything arrived. **UDP** sends fast with no confirmation.']) +
          TIP('Analogy: `IP` is the building address, `Port` is the flat number.')],
        up: ['The upper three: applications', T([['Layer', 'Job', 'Example'], ['5 `Session`', 'opens, closes and separates conversations', 'two sites open, replies do not mix'], ['6 `Presentation`', 'data format: encoding, compression, encryption', '`JPEG`, `ASCII` or `EBCDIC`'], ['7 `Application`', 'the network service a program asks for', '`HTTP`, email, `FTP`']]) +
          TIP('`Application` does not mean Chrome itself. It means the protocol Chrome uses, such as `HTTP`.')],
        memo: ['Memory trick', P('Top to bottom (7 to 1):') + P('**All People Seem To Need Data Processing**') + P('Bottom to top (1 to 7):') + P('**Please Do Not Throw Sausage Pizza Away**')],
        tcpip: ['Compared with TCP/IP', T([['OSI', 'TCP/IP'], ['7, 6 and 5', '`Application`'], ['4 Transport', '`Transport`'], ['3 Network', '`Internet`'], ['2 and 1', '`Network Access`']]) + P('`TCP/IP` has four layers and is what devices run. At work people use OSI numbers: a "Layer 1 problem" means cable or signal.')],
      },
      cards: [['Layer 1?', 'Physical: signal and cable'], ['Layer 2?', 'Data Link: MAC and switch'], ['Layer 3?', 'Network: IP and router'], ['Layer 4?', 'Transport: TCP, UDP, ports'], ['Layer 5?', 'Session: open and close conversations'], ['Layer 6?', 'Presentation: encoding, compression, encryption'], ['Layer 7?', 'Application: HTTP and friends'], ['Web ports, plain and secure?', '80 and 443'], ['TCP/IP layers?', 'Application, Transport, Internet, Network Access']],
      quiz: [['A router works mainly at which layer?', ['Network', 'Data Link', 'Physical'], 'It reads the IP address.'], ['A switch reads the?', ['MAC address', 'IP address', 'Port'], 'Layer 2.'], ['A cut cable is a problem at?', ['Layer 1', 'Layer 3', 'Layer 7'], 'Physical.'], ['Who makes sure all data arrived?', ['TCP', 'UDP', 'IP'], 'TCP resends what was lost.']],
    },
    '01-3': {
      title: 'Lesson 1, part 3: The journey of data and Wireshark',
      secs: {
        enc: ['Encapsulation', P('When you send, data goes down from 7 to 1 and each layer **wraps** it with its own `header`, like an envelope inside an envelope.') +
          FIG(wrap, 'each row adds a wrapper') +
          T([['Name (PDU)', 'Layer', 'What is added'], ['`Data`', '7, 6, 5', 'the request itself'], ['`Segment` (`Datagram` with UDP)', '4', 'ports'], ['`Packet`', '3', 'IP addresses'], ['`Frame`', '2', 'MAC addresses, plus `FCS` at the end for error detection'], ['`Bits`', '1', 'zeros and ones on the wire']]) +
          P('`PDU` is the unit name at each layer. The receiver does the reverse, 1 to 7, removing wrappers: **De-encapsulation**.')],
        web: ['Example: opening a site', OL(['The browser makes an `HTTP` request (layer 7).', '`TCP` adds a random source port and destination port `80`.', '`IP` adds your address and the server address.', '`Ethernet` adds your MAC and the **router** MAC (not the server).', 'It becomes a signal and travels.', 'The router removes the frame, reads the IP and builds a new frame for the next step.']) +
          TIP('Key point: **IP addresses stay for the whole trip** (without NAT), **MAC addresses change at every step**.')],
        shark: ['See it in Wireshark', pic('lesson01/img_6.jpg', 'each line in the lower pane is a layer') +
          T([['Line', 'Layer', 'What to read'], ['`Frame 39684`', '1', '908 bytes'], ['`Ethernet II`', '2', 'source and destination MAC'], ['`Internet Protocol`', '3', 'from `10.56.100.1` to `72.163.4.161`'], ['`Transmission Control Protocol`', '4', 'from port `60522` to `80`'], ['`Hypertext Transfer Protocol`', '7', '`GET /` means send the home page']])],
        lab: ['Exercise: do it yourself', OL(['Install Wireshark from `wireshark.org`.', 'Open it and double-click `Wi-Fi`.', 'In the browser open `http://neverssl.com` (an unencrypted site).', 'Type `http` in the filter bar and press Enter.', 'Click the `GET` line.', 'Expand each line below and note: source MAC, destination IP, destination port.', 'Press the red square to stop.']) +
          P('**Check yourself:** destination port is `80` and destination MAC is your router.') +
          TIP('Capture only on your own network.')],
      },
      cards: [['PDU name at layer 4?', 'Segment'], ['At layer 3?', 'Packet'], ['At layer 2?', 'Frame'], ['At layer 1?', 'Bits'], ['Encapsulation?', 'each layer adds a header on the way down'], ['What changes at every step?', 'MAC addresses'], ['What ends a frame?', 'FCS for error detection']],
      quiz: [['The correct order when sending?', ['Data, Segment, Packet, Frame, Bits', 'Bits, Frame, Packet', 'Data, Packet, Segment'], 'From 7 to 1.'], ['Destination MAC when opening a site outside your network?', ['the router MAC', 'the server MAC', 'your MAC'], 'MAC is local and the router is the first step.'], ['IP addresses are added at layer?', ['3', '2', '4'], 'Network.']],
    },
    '02-1': {
      title: 'Lesson 2, part 1: IP addresses and binary',
      secs: {
        why: ['Why IP?', P('`IP` (`Internet Protocol`) carries data in `IP packets`. Each packet stands alone, with data and a destination. The **destination IP** decides where it goes.') +
          L(['It works at **layer 3** (`Network`).', '**Connectionless**: no connection is set up first. Reliability is the job of `TCP` above it.', 'Every packet is handled alone, with no promise of order.', '**Hierarchical**: the address has two levels, like area code and phone number.']) +
          P('Every device needs an address **not repeated** on the network, like a phone number.')],
        parts: ['Structure of the address', P('The address is **32 bits** in 4 parts of 8 bits, each called an `octet` (or byte). It has a **network** part and a **host** part.') +
          T([['', 'Octet 1', 'Octet 2', 'Octet 3', 'Octet 4'], ['IP', '192', '168', '1', '1'], ['Mask', '255', '255', '255', '0'], ['Type', 'Network', 'Network', 'Network', 'Host']]) +
          P('The `subnet mask` tells the device where the line is: `255` means network, `0` means host. It hides nothing.') +
          TIP('Two devices with the same network part talk directly. Otherwise you need a `router`.')],
        bin: ['Binary to decimal', P('Each bit in an octet has a value. Add the values where the bit is `1`.') +
          T([['Value', '128', '64', '32', '16', '8', '4', '2', '1'], ['192', '1', '1', '0', '0', '0', '0', '0', '0'], ['168', '1', '0', '1', '0', '1', '0', '0', '0'], ['1', '0', '0', '0', '0', '0', '0', '0', '1']]) +
          L(['`192 = 128 + 64`', '`168 = 128 + 32 + 8`', '`255` means all bits `1`, `0` means all zero.']) +
          P('**The other way:** start at 128. If the number is at least that, write `1` and subtract, else write `0`, and continue.') +
          P('`200`: 128 (72 left), 64 (8 left), 8. So `11001000`.')],
        tr: ['Exercise', OL(['Convert `10.20.30.40` to binary on paper.', 'Answer: `00001010 . 00010100 . 00011110 . 00101000`.', 'Run `ipconfig` and convert your own address.'])],
      },
      cards: [['Length of an IPv4 address?', '32 bits = 4 octets'], ['Bit values in an octet?', '128 64 32 16 8 4 2 1'], ['What does a subnet mask do?', 'splits network from host'], ['Connectionless?', 'sends without setting up a connection'], ['11000000 = ?', '192']],
      quiz: [['10101000 equals?', ['168', '172', '160'], '128 + 32 + 8.'], ['With mask 255.255.255.0, the network of 192.168.5.9?', ['192.168.5', '192.168', '5.9'], 'First 3 octets.']],
    },
    '02-2': {
      title: 'Lesson 2, part 2: Classes and private addresses',
      secs: {
        class: ['Classes A, B and C', P('They differ in how many networks and how many hosts per network. The first bits of the first octet are fixed.') +
          T([['Class', 'First bits', 'First octet', 'Split', 'Default mask'], ['A', '`0`', '0 – 126', '`N.H.H.H`', '`255.0.0.0`'], ['B', '`10`', '128 – 191', '`N.N.H.H`', '`255.255.0.0`'], ['C', '`110`', '192 – 223', '`N.N.N.H`', '`255.255.255.0`']]) +
          L(['**A**: few networks, huge host count.', '**C**: many networks, only 254 hosts each. Common at home.', '`127.x.x.x` is reserved for **loopback**: the device talking to itself. Try `ping 127.0.0.1`.', '**Class D**, `224` to `239`: `multicast` (a message to a group).', '**Class E**, `240` to `255`: reserved for experiments.']) + IMG('ipv4_classes.svg', 'the classes')],
        priv: ['Public and private', P('**Public**: unique on the Internet. **Private**: only inside your network, never on the Internet, so it repeats in every home.') +
          T([['Class', 'Private range'], ['A', '`10.0.0.0` – `10.255.255.255`'], ['B', '`172.16.0.0` – `172.31.255.255`'], ['C', '`192.168.0.0` – `192.168.255.255`']]) +
          TIP('`172.15.x.x` and `172.32.x.x` are public. A frequent question.')],
        nb: ['Network and broadcast addresses', P('Two addresses in every network **cannot** be given to a device:') +
          L(['**Network address**: all host bits `0`. The name of the network.', '**Broadcast address**: all host bits `1`. A message to everyone.']) +
          T([['Network', 'Network addr', 'First host', 'Last host', 'Broadcast'], ['`192.168.1.x /24`', '`.0`', '`.1`', '`.254`', '`.255`']]) +
          P('Hosts = 2 to the number of host bits, minus 2. For class C: `2^8 - 2 = 254`.')],
      },
      cards: [['Ranges of class A / B / C?', '0-126 / 128-191 / 192-223'], ['127.0.0.1?', 'loopback'], ['Private B?', '172.16.0.0 - 172.31.255.255'], ['Class D?', '224-239, multicast'], ['Hosts in a /24?', '254']],
      quiz: [['172.20.1.5 is?', ['Private', 'Public', 'Loopback'], 'Inside 172.16 - 172.31.'], ['150.10.0.1 is which class?', ['B', 'A', 'C'], '150 is between 128 and 191.'], ['Broadcast of 192.168.7.0/24?', ['192.168.7.255', '192.168.7.0', '192.168.255.255'], 'All host bits are 1.']],
    },
    '03-1': {
      title: 'Lesson 3: The IPv4 header',
      secs: {
        map: ['Shape of the header', P('The `header` is the envelope information `IP` puts before the data. Minimum **20 bytes**, maximum **60 bytes**.') + IMG('ipv4_packet_header.svg', 'IPv4 header')],
        f1: ['Identification and length fields', T([['Field', 'Size', 'Meaning'], ['`Version`', '4 bits', 'always `4`'], ['`IHL`', '4 bits', 'header length in 4-byte units. `5` = 20 bytes, `15` = 60'], ['`Type of Service`', '8 bits', 'for `QoS`: priority for traffic such as calls'], ['`Total Length`', '16 bits', 'header + data, 20 to 65,535 bytes']])],
        f2: ['Fragmentation', P('A packet larger than the path allows (`MTU`, usually 1500 bytes) is cut into fragments.') +
          T([['Field', 'Size', 'Role'], ['`Identification`', '16 bits', 'same number on all fragments of one packet'], ['`Flags`', '3 bits', 'first always 0, then `DF`, then `MF`'], ['`Fragment Offset`', '13 bits', 'position of this fragment in the original']]) +
          L(['**DF** (`Don\'t Fragment`): do not cut. A router that must, drops it and sends `ICMP`.', '**MF** (`More Fragments`): more are coming. The last one is `0`.']) +
          P('`DF` is used in **Path MTU Discovery**: send with DF, and if a router says too big, send smaller.') +
          TIP('Like a big poster cut into numbered strips to fit envelopes.')],
        f3: ['TTL, Protocol and addresses', T([['Field', 'Size', 'Role'], ['`TTL`', '8 bits', 'minus 1 at each `router`. At 0 the packet is dropped and `ICMP Time Exceeded` returns'], ['`Protocol`', '8 bits', 'what is inside: `ICMP=1`, `TCP=6`, `UDP=17`'], ['`Header Checksum`', '16 bits', 'checks the header only, not the data'], ['`Source Address`', '32 bits', 'sender IP'], ['`Destination Address`', '32 bits', 'receiver IP'], ['`Options`', 'variable', 'rare, e.g. `source route`; makes the header longer'], ['`Data`', '', 'the payload']]) +
          P('**TTL** stops a packet looping forever during a `routing loop`.')],
        ws: ['In Wireshark', pic('lesson03/img_3.jpg', 'a real packet') +
          T([['Field', 'Value', 'Meaning'], ['Version', '4', 'IPv4'], ['Header Length', '20 bytes', 'IHL = 5'], ['Total Length', '1155', 'so data is 1135'], ['Identification', '`0x69de`', 'packet number'], ['Flags', 'Don\'t Fragment', 'DF = 1'], ['Fragment offset', '0', 'not fragmented'], ['TTL', '128', 'the Windows starting value'], ['Protocol', 'TCP (6)', ''], ['Source', '`192.168.82.147`', 'private'], ['Destination', '`192.243.232.2`', 'public']]) +
          P('**Exercise:** capture any packet and note TTL and Protocol. Then `ping 8.8.8.8` and check the TTL in the reply.')],
      },
      cards: [['Min and max IPv4 header?', '20 and 60 bytes'], ['What does TTL do?', 'drops at each router, stops loops'], ['Protocol numbers for TCP, UDP, ICMP?', '6, 17, 1'], ['DF and MF?', 'do not fragment / more fragments follow'], ['IHL = 5 means?', '20 bytes'], ['What does the checksum check?', 'the header only']],
      quiz: [['A packet with TTL 1 reaches a router it is not for.', ['It is dropped with ICMP Time Exceeded', 'It passes normally', 'It is fragmented'], 'TTL becomes 0.'], ['Fragments of one packet are matched by?', ['Identification', 'TTL', 'Version'], 'Same number.'], ['Protocol = 17 means?', ['UDP', 'TCP', 'ARP'], 'TCP is 6.']],
    },
    '04-1': {
      title: 'Lesson 4, part 1: ARP',
      secs: {
        why: ['The problem', P('To send to a device on the same network, the `IP packet` must sit inside an `Ethernet frame` with **source** and **destination MAC**.') +
          P('You know your MAC and the destination IP. **Where does the destination MAC come from?** `ARP` (`Address Resolution Protocol`) turns an IP into a MAC.')],
        ex: ['Example: H1 wants H2', T([['Device', 'IP', 'MAC'], ['H1', '`192.168.1.1`', '`00:0c:29:e7:0f:2e`'], ['H2', '`192.168.1.2`', '`00:0c:29:63:af:d0`']]) +
          P('On H1, `ping 192.168.1.2` returns:') + CODE('Reply from 192.168.1.2: bytes=32 time=15ms TTL=57\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)') +
          P('`ping` uses `ICMP`, and `ARP` must fetch the MAC before the first packet.')],
        steps: ['Request and reply', FIG(flow(['H1: who has 192.168.1.2?', 'Broadcast to everyone', 'H2: that is me, my MAC is ...', 'H1 saves it in ARP table', 'H1 sends the data']), 'ARP steps') +
          L(['**ARP Request**: a `broadcast` to `FF:FF:FF:FF:FF:FF`, reaching every device. "Who has `192.168.1.2`?"', '**ARP Reply**: a `unicast` from H2 to H1 only. "Me, here is my MAC".']) +
          pic('lesson04/img_2.jpg', 'ARP Request') + pic('lesson04/img_3.jpg', 'ARP Reply')],
        table: ['ARP table', P('On H1 type `arp -a`:') + CODE('Internet Address     Physical Address      Type\n192.168.1.2          00-0c-29-63-af-d0     dynamic\n192.168.1.255        ff-ff-ff-ff-ff-ff     static\n224.0.0.22           01-00-5e-00-00-16     static') +
          L(['**dynamic**: learned by ARP, removed after a while.', '**static**: added by the system (broadcast and multicast).', 'A `dynamic` entry proves ARP worked.'])],
      },
      cards: [['What does ARP do?', 'finds the MAC for a known IP'], ['ARP Request type?', 'broadcast'], ['ARP Reply type?', 'unicast'], ['Command to show the table?', 'arp -a'], ['Broadcast MAC?', 'FF:FF:FF:FF:FF:FF']],
      quiz: [['ARP starts from which information?', ['destination IP', 'destination MAC', 'destination port'], 'It returns the MAC.'], ['Who receives an ARP Request?', ['every device on the local network', 'only H2', 'the whole Internet'], 'Broadcast inside the network.']],
    },
    '04-2': {
      title: 'Lesson 4, part 2: ARP in Wireshark and with routers',
      secs: {
        ws: ['The two packets', CODE('1  Vmware_e7:0f:2e  Broadcast        ARP  42  Who has 192.168.1.2? Tell 192.168.1.1\n2  Vmware_63:af:d0  Vmware_e7:0f:2e  ARP  42  192.168.1.2 is at 00:0c:29:63:af:d0') +
          T([['Field', 'Request', 'Reply'], ['Frame size', '42 bytes', '42 bytes'], ['Ethernet Src', '`...e7:0f:2e`', '`...63:af:d0`'], ['Ethernet Dst', '`ff:ff:ff:ff:ff:ff`', '`...e7:0f:2e`'], ['Hardware type', 'Ethernet (1)', 'Ethernet (1)'], ['Protocol type', '`0x0800` (IP)', '`0x0800` (IP)'], ['Hardware / Protocol size', '6 / 4', '6 / 4'], ['**Opcode**', '**1** (request)', '**2** (reply)'], ['Sender MAC', 'H1', 'H2'], ['Sender IP', '`192.168.1.1`', '`192.168.1.2`'], ['Target MAC', '`00:00:00:00:00:00`', 'H1'], ['Target IP', '`192.168.1.2`', '`192.168.1.1`']]) +
          pic('lesson04/img_5.jpg', 'request details') + pic('lesson04/img_6.jpg', 'reply details')],
        zero: ['Why is Target MAC all zeros?', P('Two different places:') + L(['**Ethernet destination** = `FF:FF:...` so the frame reaches everyone.', '**Target MAC** inside the ARP message = zeros because it is the unknown being asked for.'])],
        router: ['With routers in between', P('`ARP` **does not cross a router**. It stays inside one `broadcast domain`.') +
          FIG(flow(['PC A  (ARP for gateway)', 'Switch 1', 'Router 1  (ARP for Router 2)', 'Router 2  (ARP for PC B)', 'Switch 2', 'PC B']), 'each step has its own ARP') +
          L(['PC A asks for the MAC of its `default gateway`, not of PC B.', '**IP** addresses stay the same end to end.', '**MAC** addresses change at every hop.'])],
        lab: ['Exercise', OL(['Open Command Prompt as administrator and run `arp -d *` to clear the table.', 'Start Wireshark with the filter `arp`.', '`ping` your router address (see `ipconfig`).', 'Find the Request and Reply and note the opcode and MAC.', 'Run `arp -a` and check the router shows as `dynamic`.'])],
      },
      cards: [['Request and reply opcodes?', '1 and 2'], ['Does ARP cross a router?', 'No'], ['Destination outside the network: ARP for whom?', 'the default gateway'], ['Target MAC in the request?', 'zeros, it is unknown']],
      quiz: [['Opening a site outside your network, ARP looks for the MAC of?', ['the router', 'the server', 'a global DNS'], 'Default gateway.'], ['Opcode = 2?', ['Reply', 'Request', 'Error'], '']],
    },
    '05-1': {
      title: 'Lesson 5, part 1: TCP or UDP',
      secs: {
        two: ['Why two?', P('Both are at **layer 4**. `TCP` is **reliable**. `UDP` is **best-effort** (no guarantee).') +
          P('**Story 1:** you download a 20 GB film and some packets are lost. The file breaks. You need `TCP` to resend them (`retransmission`).') +
          P('**Story 2:** a `VoIP` call. A resent packet would play a word from two seconds ago. Better to lose it. You need `UDP`.')],
        cmp: ['Comparison', T([['', 'TCP', 'UDP'], ['Connection', '`Connection-oriented`', '`Connectionless`'], ['Ordering', 'yes (`sequence number`)', 'no'], ['Delivery confirmation', 'yes (`ACK`)', 'no'], ['Used for', 'downloads, file sharing, printing, web', '`VoIP`, live video']]) +
          P('`VoIP` still needs ordering: it uses `RTP` on top of `UDP`.') +
          TIP('Much web video really runs on TCP. In the exam: real time = UDP.')],
        udp: ['UDP header: only 8 bytes', T([['Field', 'Size'], ['`Source port`', '16 bits'], ['`Destination port`', '16 bits'], ['`Length`', '16 bits'], ['`Checksum`', '16 bits']]) +
          IMG('udp_header.png', 'UDP header') + pic('lesson05/img_12.jpg', 'UDP in Wireshark') +
          L(['No connection setup.', 'Limited error detection through the checksum.', 'No recovery of lost data.'])],
      },
      cards: [['TCP is?', 'reliable and connection-oriented'], ['UDP is?', 'best-effort and connectionless'], ['UDP header length?', '8 bytes'], ['VoIP uses?', 'UDP with RTP'], ['UDP fields?', 'source port, destination port, length, checksum']],
      quiz: [['Downloading an important file?', ['TCP', 'UDP', 'ARP'], 'All of it must arrive.'], ['Why is voice on UDP?', ['a resend would arrive too late and annoy', 'UDP is safer', 'TCP cannot carry voice'], 'Real time.']],
    },
    '05-2': {
      title: 'Lesson 5, part 2: 3-way handshake and flow control',
      secs: {
        hs: ['The handshake', P('Before any data, `TCP` opens a connection with 3 messages:') +
          T([['#', 'From', 'Flags', 'SEQ', 'ACK', 'Meaning'], ['1', 'H1', '`SYN`', '1', '-', 'I want to talk'], ['2', 'H2', '`SYN, ACK`', '100', '2', 'agreed, me too'], ['3', 'H1', '`ACK`', '2', '101', 'done']]) +
          IMG('tcp_three_way_handshake.svg', '3-way handshake') +
          P('**ACK = the number of the next byte expected.** `SYN` counts as one byte, so the reply is `+1`. Real numbers are large and random.')],
        ws: ['In Wireshark', P('`192.168.1.2` connects to `174.143.213.184`: `SYN`, then `SYN, ACK`, then `ACK`. The `Flags` section shows the bit that is set.') +
          P('**Exercise:** capture while opening a site, filter `tcp.flags.syn==1`, and follow the numbers.')],
        flow: ['Flow control and window', P('A fast computer sending to a weak phone would drown it. So each `segment` from the receiver carries a **window size**: how many bytes it can take. The sender must not exceed it.') +
          P('H1 sends 10 bytes with `SEQ=1`. H2 replies `ACK=11`: got ten, send from 11.') +
          P('**A bigger window means more speed** (`throughput`), because you wait for fewer ACKs.')],
        tcp: ['What TCP provides', L(['A connection before sending.', '`ACK` for what arrives.', '`Retransmission` for what is lost.', 'Ordering by `sequence number`.', '`Flow control` by `window`.']) +
          TIP('`tcpdump` is a Linux capture tool without a GUI. Save a file and open it in Wireshark.')],
      },
      cards: [['Handshake steps?', 'SYN, SYN-ACK, ACK'], ['What is the ACK number?', 'the next byte expected'], ['Window size?', 'bytes allowed before an ACK'], ['SYN with SEQ=500, reply ACK = ?', '501']],
      quiz: [['First message of a connection?', ['SYN', 'ACK', 'FIN'], ''], ['You sent 20 bytes from SEQ=1. ACK?', ['21', '20', '2'], '1 + 20.'], ['Flow control is done with?', ['window size', 'TTL', 'port'], '']],
    },
    '06-1': {
      title: 'Lesson 6: The TCP header',
      secs: {
        map: ['Its shape', P('Minimum **20 bytes** (`Data Offset = 5`), maximum **60 bytes** with `Options`.') + IMG('tcp_header.png', 'TCP header')],
        f: ['The fields', T([['Field', 'Bits', 'Role'], ['`Source port`', '16', 'sender port'], ['`Destination port`', '16', 'port of the wanted program'], ['`Sequence number`', '32', 'data order. Starts random; Wireshark shows `0` (relative)'], ['`Acknowledgment number`', '32', 'next byte expected'], ['`Data Offset` (DO)', '4', 'header length'], ['`Reserved`', '3', 'always 0'], ['`Flags`', '9', 'message type'], ['`Window`', '16', 'flow control'], ['`Checksum`', '16', 'error check'], ['`Urgent pointer`', '16', 'end of urgent data when `URG`'], ['`Options`', '0 – 320', 'optional, such as `MSS`']])],
        flags: ['The six important flags', T([['Flag', 'Meaning'], ['`SYN`', 'start, with the starting number'], ['`ACK`', 'received'], ['`PSH`', 'hand to the application now'], ['`FIN`', 'finished. The **normal** close; each side sends FIN since TCP is `full duplex`'], ['`RST`', 'cut now, on errors'], ['`URG`', 'urgent data present']]) +
          TIP('The field is 9 bits: these six plus 3 for congestion control (`NS`, `CWR`, `ECE`).')],
        ws: ['Wireshark example', pic('lesson06/img_2.jpg', 'the first SYN') +
          T([['Field', 'Value', 'Meaning'], ['Source Port', '41417', 'random'], ['Destination Port', '23', 'Telnet'], ['Sequence', '0', 'relative'], ['Header Length', '24 bytes', 'has options'], ['Flags', '`0x002`', 'SYN'], ['Window', '4128', ''], ['Options', 'MSS 1460', 'largest data per segment']])],
      },
      cards: [['Min and max TCP header?', '20 and 60 bytes'], ['FIN vs RST?', 'normal close / immediate cut'], ['PSH?', 'deliver to the application now'], ['MSS?', 'largest data in a segment'], ['Size of Seq and Ack?', '32 bits']],
      quiz: [['The normal way to close?', ['FIN', 'RST', 'SYN'], ''], ['Telnet uses port?', ['23', '80', '443'], ''], ['The receiver says slow down through?', ['Window', 'Checksum', 'Urgent pointer'], '']],
    },
  };
};
