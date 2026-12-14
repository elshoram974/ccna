// English for content-b.js (lessons 7 to 11) and exams 1 to 4.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, IMG, CODE }) => {
  const shot = (n, f, cap) => FIG(`<img src="../images/lesson${n}/${f}" alt="${cap}" loading="lazy">`, cap);
  return {
    '07-1': {
      title: 'Lesson 7, part 1: Window, Slow Start and RED',
      secs: {
        win: ['Windowing', P('`TCP` tracks every byte sent. The receiver must send an `ACK`, otherwise the sender resends.') +
          P('The sender sends a group of `segments` without waiting for an `ACK` for each. The allowed group size is the **window size**. The receiver holds data in a `receive buffer` until the application reads it, and advertises the free space.') +
          T([['Host 1 sends', 'Host 2 replies'], ['Segment 1', '`ACK 2`'], ['Segments 2, 3', '`ACK 4`'], ['Segments 4, 5, 6, 7', '`ACK 8`']]) +
          TIP('It starts small and grows with each success.')],
        slow: ['Congestion and Slow Start', P('**Congestion**: an interface receives more than it can send, `queues` fill and packets drop.') +
          P('There are two windows: the receiver window (`rwnd`) and the congestion window (`cwnd`) at the sender. The sender uses **the smaller**.') +
          OL(['**Slow Start**: the window doubles each round: 1, 2, 4, 8 (exponential).', 'A loss: back to **1 segment**.', 'It doubles again up to **half** the size where the loss happened.', 'After that it grows **one by one** (linear).'])],
        gs: ['Global synchronization', P('When a queue fills, **all** connections lose packets at once, so they all shrink together, grow together and fill it again. The average link use stays low.') +
          shot('07', 'img_4.jpg', 'all connections drop together')],
        red: ['The fix: RED and WRED', P('`RED` (`Random Early Detection`) drops **random packets early**, before the queue is full, so connections slow one at a time.') +
          L(['**Tail drop**: the queue is full, so everything new is dropped. This causes the synchronization.', '**WRED**: like RED but drops the lowest priority first (by `TOS`).']) + shot('07', 'img_5.jpg', 'with RED the average is much higher')],
      },
      cards: [['How does Slow Start grow?', 'exponential up to the threshold, then linear'], ['Global synchronization?', 'all connections shrink and grow together'], ['RED?', 'random early drop before the queue fills'], ['WRED?', 'RED by priority'], ['rwnd and cwnd?', 'the sender takes the smaller']],
      quiz: [['After a loss in Slow Start the window?', ['returns to 1 segment', 'doubles', 'stays the same'], ''], ['What prevents global synchronization?', ['RED', 'ARP', 'TTL'], '']],
    },
    '07-2': {
      title: 'Lesson 7, part 2: Window scaling in Wireshark',
      secs: {
        setup: ['The test', P('A fast PC `10.56.100.1` (Gigabit) copies a big file over `SSH` to a Raspberry Pi `10.56.100.164` (FastEthernet, low power).') + shot('07', 'img_7.jpg', 'the setup')],
        scale: ['Scaling factor', P('The `Window` field is 16 bits, maximum **65535** bytes. To go higher, both sides agree on a **Window Scale** multiplier in `SYN` and `SYN, ACK`.') +
          P('In the `SYN, ACK` the Pi asked for a window of `29200`. The PC advertised `8388480` with the multiplier, which does not matter here since data flows to the Pi.') + shot('07', 'img_10.jpg', 'SYN, ACK with the Window Scale option')],
        story: ['What happened over time', shot('07', 'img_9.jpg', 'IO graph: window over time') +
          T([['Time', 'Event'], ['second 6', 'transfer starts and the window grows fast (reaches `132,480`)'], ['second 10', 'it drops: the Pi cannot keep up and advertises `26752`'], ['', 'the PC sends 18 segments × 1460 + one of 472 = 26752, and `TCP Window Full` appears'], ['second 30', 'the Pi sends `Window = 0` (`ZeroWindow`): stop'], ['then', '`TCP Window Update`: window `25600`, transfer continues']]) +
          shot('07', 'img_11.jpg', 'window growing') + shot('07', 'img_12.jpg', 'TCP Window Full') + shot('07', 'img_13.jpg', 'ZeroWindow') + shot('07', 'img_14.jpg', 'Window Update')],
        udp: ['UDP has no window', P('`UDP` never slows down. In congestion `TCP` backs off and `UDP` does not, so UDP takes the link and TCP starves (**starvation**). That is why UDP is sometimes rate limited.') +
          P('**Exercise:** copy a file on your network, open `Statistics > I/O Graphs`, filter `tcp.analysis.zero_window`.')],
      },
      cards: [['Max window without scaling?', '65535 bytes'], ['When is Window Scale agreed?', 'in the handshake'], ['ZeroWindow?', 'the receiver says stop'], ['TCP starvation?', 'UDP takes the link since it never slows']],
      quiz: [['26752 = how many 1460-byte segments plus what?', ['18 and 472', '17 and 1460', '19 and 0'], '18×1460=26280.'], ['The receiver sends Window = 0. The sender?', ['pauses', 'closes the connection', 'sends faster'], '']],
    },
    '08-1': {
      title: 'Lesson 8, part 1: ICMP and ping',
      secs: {
        what: ['ICMP', P('`ICMP` (`Internet Control Message Protocol`, `RFC 792`) is for diagnosis and error reports: host not found, service unavailable.') +
          L(['It sits inside an `IP packet`, yet counts as **layer 3**, not 4.', 'Reason: it serves IP itself and carries no user data.']) +
          TIP('Like a postal notice "wrong address". It does not carry your letter, it reports the problem.')],
        hdr: ['The header: 8 bytes', T([['Field', 'Size', 'Role'], ['`Type`', '8 bits', 'message type'], ['`Code`', '8 bits', 'more detail about the type'], ['`Checksum`', '16 bits', 'integrity'], ['`Rest of header`', '32 bits', 'depends on type, then data']]) + shot('08', 'img_1.jpg', 'ICMP header')],
        types: ['Types and codes', T([['Type', 'Code', 'Meaning'], ['0', '0', 'Echo Reply'], ['3', '0', 'Network unreachable'], ['3', '1', 'Host unreachable'], ['3', '3', 'Port unreachable'], ['3', '4', 'fragmentation needed but DF set'], ['3', '13', 'administratively prohibited (`ACL`)'], ['5', '0', 'redirect for network'], ['5', '1', 'redirect for host'], ['8', '0', 'Echo Request'], ['11', '0', 'TTL expired in transit']])],
        ping: ['Ping', P('`ping` sends **type 8**, the target replies with **type 0**.') + shot('08', 'img_2.jpg', 'Echo Request and Reply') + shot('08', 'img_3.jpg', 'ping in Wireshark') +
          CODE('Router# ping 10.0.0.2\nSending 5, 100-byte ICMP Echos to 10.0.0.2, timeout is 2 seconds:\n!!!!!\nSuccess rate is 100 percent (5/5), round-trip min/avg/max = 1/2/4 ms') +
          T([['Symbol', 'Meaning'], ['`!`', 'reply received'], ['`.`', 'timeout'], ['`U`', 'Destination Unreachable message']]) +
          TIP('`.....` check cable, address and path. `U.U.U` means a router says it cannot get there.')],
      },
      cards: [['ICMP layer?', '3'], ['Ping types?', '8 request, 0 reply'], ['Type 3 code 13?', 'blocked by an ACL'], ['Type 11?', 'TTL expired'], ['! . U?', 'success / timeout / unreachable']],
      quiz: [['Echo Request type?', ['8', '0', '3'], ''], ['Port unreachable?', ['Type 3 code 3', 'Type 3 code 1', 'Type 5 code 3'], ''], ['Smallest ICMP header?', ['8 bytes', '20 bytes', '2 bytes'], '']],
    },
    '08-2': {
      title: 'Lesson 8, part 2: Traceroute, Redirect and Unreachable',
      secs: {
        tr: ['Traceroute', P('It shows every `router` (hop) on the way by playing with `TTL`:') +
          FIG(flow(['TTL=1 : R1 drops, sends Type 11', 'TTL=2 : R2 drops, sends Type 11', 'TTL=3 : reaches the Server']), 'TTL grows by one each time') + shot('08', 'img_5.jpg', 'the traceroute idea') +
          CODE('Router# traceroute 10.0.0.5\n 1 10.0.0.1 4 ms 2 ms 1 ms\n 2 10.0.0.3 8 ms 6 ms 5 ms\n 3 10.0.0.5 12 ms 10 ms 9 ms') +
          L(['Windows `tracert` sends `ICMP Echo`.', 'Cisco and Linux `traceroute` send `UDP`.', 'Both rely on the `Time Exceeded` replies.']) +
          TIP('If hop 2 is 5ms and hop 3 is 200ms, the delay is between them.')],
        redir: ['ICMP Redirect (type 5)', P('A host sends to Router A, and A knows Router B **on the same network** is a better path. A forwards the packet and tells the host: next time send to B.') + shot('08', 'img_10.jpg', 'Redirect') +
          TIP('It can be abused for `man-in-the-middle`. Disable with `no ip redirects`.')],
        unr: ['Destination Unreachable (type 3)', T([['Code', 'Meaning', 'Common cause'], ['0', 'Network', 'no route in the routing table'], ['1', 'Host', 'network known but the host does not answer ARP'], ['3', 'Port', 'no program on the port'], ['4', 'Fragmentation needed', 'large packet with DF'], ['13', 'Administratively prohibited', '`ACL` on the router']]) +
          P('**0 vs 1:** 0 = the area code does not exist. 1 = the number is right but the phone is off.') +
          TIP('A failed ping does not prove the device is off. A firewall may block ICMP.')],
        lab: ['Exercise', OL(['`ping 8.8.8.8`, capture with filter `icmp`, note the type in request and reply.', '`tracert 8.8.8.8` and count the hops.', '`ping -i 1 8.8.8.8`, read the message returned and who sent it.'])],
      },
      cards: [['Traceroute relies on?', 'growing TTL and Time Exceeded'], ['Windows tracert sends?', 'ICMP Echo'], ['Redirect type?', 'type 5'], ['Code 0 vs 1?', 'network / host']],
      quiz: [['ping -i 1 to a far address returns?', ['TTL expired from the first router', 'a normal reply', 'port unreachable'], ''], ['Command that stops redirects?', ['no ip redirects', 'no icmp', 'shutdown'], '']],
    },
    '09-1': {
      title: 'Lesson 9, part 1: DNS and names',
      secs: {
        what: ['DNS', P('`DNS` (`Domain Name System`) turns a name into an IP. You remember `networklessons.com`, the device needs `95.85.36.216`. Like phone contacts.') +
          L(['**Distributed**: thousands of servers, none holds every name.', '**Hierarchical**: an upside-down tree; a server that does not know asks another.'])],
        tree: ['The tree', IMG('dns_domain_names.svg', 'the DNS tree') + shot('09', 'img_1.jpg', 'the levels') +
          T([['Level', 'Example', 'Note'], ['`Root`', '`.`', '13 logical addresses (`a` to `m.root-servers.net`), run by 12 organizations, hundreds of machines behind them via `Anycast`'], ['`TLD`', '`.com` `.org` `.net` / `.eg` `.uk` `.de`', '`gTLD` generic, `ccTLD` country'], ['`Second-level`', '`cisco.com`', 'the registered name'], ['`Subdomain / Host`', '`tools.cisco.com`', 'a service or device']])],
        fqdn: ['FQDN', P('**Fully Qualified Domain Name** = the full name up to the root, ending in a dot: `vps.networklessons.com.` Browsers hide it.') +
          T([['Part', 'Role'], ['the last `.`', 'root'], ['`com`', 'TLD'], ['`networklessons`', 'domain'], ['`vps`', 'host']]) +
          TIP('In `zone` files, forget the dot and the server adds the domain again: `mail.example.com.example.com.`')],
      },
      cards: [['What does DNS do?', 'name to IP'], ['FQDN?', 'the full name up to the root'], ['.eg is a?', 'ccTLD'], ['Logical root servers?', '13']],
      quiz: [['Top of the tree?', ['Root (.)', '.com', 'the host name'], ''], ['In vps.networklessons.com the TLD is?', ['com', 'vps', 'networklessons'], '']],
    },
    '09-2': {
      title: 'Lesson 9, part 2: Query steps, UDP/TCP and Wireshark',
      secs: {
        cfg: ['Whom does your device ask?', CODE('C:\\> ipconfig /all\n IPv4 Address . . : 10.56.100.1\n Subnet Mask  . . : 255.255.255.0\n Default Gateway  : 10.56.100.254\n DNS Servers  . . : 10.56.100.253\n DNS Suffix . . . : networklessons.local')],
        res: ['The steps', FIG(flow(['PC asks local DNS 10.56.100.253', 'Local DNS asks Root', 'then TLD (.com)', 'then Authoritative server', 'answer: 95.85.36.216']), 'the trip of a question') + shot('09', 'img_2.jpg', 'Query and Reply') +
          L(['**Recursive**: your device to the local server: bring me the final answer.', '**Iterative**: the local server to the others: each says "ask the next one".', 'The local server owns internal names, and asks the root or the `ISP` server for the Internet.'])],
        port: ['Port 53: both', T([['Protocol', 'When', 'Why'], ['`UDP 53`', 'normal queries', 'fast, no handshake'], ['`TCP 53`', '`zone transfer`, replies over 512 bytes, `DNSSEC`', 'must arrive complete']]) +
          P('For a large reply the server sets the `TC bit` and the client retries over TCP. (With `EDNS0`, UDP can carry more than 512.)')],
        ws: ['Wireshark', shot('09', 'img_3.jpg', 'Query') + CODE('IPv4 10.56.100.1 -> 10.56.100.253\nUDP  54821 -> 53\nTransaction ID 0x2b4c, Flags 0x0100 (query)\nQuery: networklessons.com type A class IN') +
          shot('09', 'img_4.jpg', 'Response') + CODE('IPv4 10.56.100.253 -> 10.56.100.1\nUDP  53 -> 54821\nTransaction ID 0x2b4c, Flags 0x8180 (no error)\nAnswer: A 95.85.36.216') +
          P('The `Transaction ID` matches reply to query, since UDP has no connection. Then the `3-way handshake` starts on `80` or `443`.')],
      },
      cards: [['DNS port?', '53'], ['When TCP?', 'zone transfer or a large reply'], ['Recursive?', 'bring the final answer'], ['Transaction ID?', 'matches reply to query']],
      quiz: [['A normal query uses?', ['UDP 53', 'TCP 80', 'UDP 67'], ''], ['Zone transfer?', ['TCP 53', 'UDP 53', 'ICMP'], '']],
    },
    '09-3': {
      title: 'Lesson 9, part 3: Records, Cisco and troubleshooting',
      secs: {
        rec: ['Record types', T([['Record', 'Does'], ['`A`', 'name to IPv4'], ['`AAAA`', 'name to IPv6 (128 bits)'], ['`CNAME`', 'alias for another name'], ['`MX`', 'mail server, with a priority'], ['`PTR`', 'reverse: IP to name'], ['`NS`', 'servers responsible for the zone'], ['`SOA`', 'admin data, version number and timers'], ['`TXT`', 'text, such as mail protection']])],
        cisco: ['On Cisco', CODE('Router(config)# no ip domain-lookup') + P('Without it, a typo like `shwo` is treated as a host name and the router keeps trying to resolve it.') +
          CODE('Router(config)# ip domain-lookup\nRouter(config)# ip name-server 8.8.8.8 1.1.1.1\nRouter(config)# ip domain-name mycompany.local')],
        tools: ['Diagnostic commands', T([['Command', 'System', 'Does'], ['`ipconfig /displaydns`', 'Windows', 'shows the cache'], ['`ipconfig /flushdns`', 'Windows', 'clears it'], ['`nslookup google.com`', 'Windows', 'asks DNS'], ['`dig google.com`', 'Linux / macOS', 'more detail']])],
        fix: ['"The Internet is down": diagnose', OL(['`ping 8.8.8.8`. Works? Cabling and routing are fine.', '`ping google.com`. `could not find host`? It is DNS.', 'Check the DNS server with `ipconfig /all`, run `ipconfig /flushdns`, try `8.8.8.8` or `1.1.1.1`.']) +
          TIP('Normal DNS is **cleartext**. `DoH` (443) and `DoT` (853) encrypt it.')],
      },
      cards: [['AAAA?', 'IPv6'], ['MX?', 'mail'], ['PTR?', 'IP to name'], ['CNAME?', 'alias'], ['Stops the hang on a typo?', 'no ip domain-lookup']],
      quiz: [['ping 8.8.8.8 works but google.com does not?', ['DNS', 'cable', 'switch'], ''], ['Mail record?', ['MX', 'A', 'PTR'], '']],
    },
    '10-1': {
      title: 'Lesson 10, part 1: Console and CLI modes',
      secs: {
        con: ['Console cable', P('`CLI` means typing commands; `show` inspects. A new device has no IP, so you connect **physically** to the `console port` (light blue) with a `rollover` cable (RJ-45 to DB9 or USB), or a mini/micro-USB port.') +
          shot('10', 'img_1.jpg', 'console ports') + shot('10', 'img_2.png', 'rollover cable')],
        putty: ['PuTTY settings', T([['Setting', 'Value'], ['Speed', '`9600`'], ['Data bits', '8'], ['Parity', 'None'], ['Stop bits', '1'], ['Flow control', 'None']]) + shot('10', 'img_5.jpg', 'PuTTY') +
          P('Programs: `PuTTY`, `Tera Term` or `SecureCRT`.') +
          TIP('Strange characters? The speed is wrong.')],
        modes: ['The modes', T([['Mode', 'Prompt', 'Enter with', 'What you do'], ['User EXEC', '`Switch>`', 'on connect', 'ping and limited show'], ['Privileged EXEC', '`Switch#`', '`enable`', 'all show, copy and reload'], ['Global config', '`Switch(config)#`', '`configure terminal`', 'device-wide settings'], ['Interface', '`(config-if)#`', '`interface FastEthernet 0/1`', 'one port'], ['Line', '`(config-line)#`', '`line console 0`', 'console and VTY'], ['Router', '`(config-router)#`', '`router ospf 1`', 'routing']]) +
          L(['`disable` goes from `#` back to `>`.', '`exit` goes one step back.', '`end` or `Ctrl+Z` goes straight to `#`.'])],
        try: ['Exercise (Packet Tracer)', CODE('Switch> enable\nSwitch# configure terminal\nSwitch(config)# interface FastEthernet 0/1\nSwitch(config-if)# description LAN_UPLINK\nSwitch(config-if)# exit\nSwitch(config)# exit\nSwitch# disable') + P('Get `Cisco Packet Tracer` from `netacad.com`, place a switch and run line by line.')],
      },
      cards: [['Console settings?', '9600 8-N-1, no flow control'], ['Privileged prompt?', '#'], ['exit vs end?', 'one step / straight to #'], ['Console cable?', 'rollover']],
      quiz: [['From > to # with?', ['enable', 'configure terminal', 'exit'], ''], ['At (config-if)#, want # at once?', ['end', 'exit', 'disable'], '']],
    },
    '10-2': {
      title: 'Lesson 10, part 2: Memory and saving',
      secs: {
        mem: ['Memory types', T([['Memory', 'Lost on power off?', 'Holds', 'View with'], ['`RAM`', 'yes', '`running-config`, routing table, ARP', '`show running-config`'], ['`NVRAM`', 'no', '`startup-config`, register', '`show startup-config`'], ['`Flash`', 'no', 'the `IOS` image (.bin) and copies', '`show flash:`'], ['`ROM`', 'no (read only)', 'bootstrap, `POST`, `ROMMON`', '`show version`']]) + shot('10', 'img_9.jpg', 'RAM and NVRAM')],
        save: ['Saving', P('Every command takes effect at once in `running-config`. Unsaved, it is lost at reload.') + CODE('Switch# copy running-config startup-config\nDestination filename [startup-config]?\nBuilding configuration...\n[OK]\nSwitch# write memory        ! or: wr')],
        erase: ['Factory reset', CODE('Switch# write erase         ! or: erase startup-config\nSwitch# reload\nSwitch# delete flash:vlan.dat') + TIP('Erasing `startup-config` **does not erase VLANs**. They live in `vlan.dat` on flash.')],
      },
      cards: [['Where is running-config?', 'RAM'], ['Where is startup-config?', 'NVRAM'], ['Where is IOS?', 'Flash'], ['Where are VLANs?', 'vlan.dat in flash'], ['Save command?', 'copy run start or wr']],
      quiz: [['Power fails before saving?', ['changes are lost', 'they stay', 'IOS is erased'], ''], ['POST lives in?', ['ROM', 'RAM', 'NVRAM'], '']],
    },
    '10-3': {
      title: 'Lesson 10, part 3: Help, shortcuts and filtering',
      secs: {
        help: ['? and Tab', L(['`?` alone: all commands of the mode.', '`c?` without a space: commands starting with c.', '`clock ?` with a space: the next word.', '`Tab` completes a word when unique: `conf` then Tab.']) +
          CODE('Switch# clock ?\n  set  Set the time and date\nSwitch# clock set ?\n  hh:mm:ss  Current Time\nSwitch# clock set 15:30:00 ?\n  <1-31>  Day of the month\n  MONTH   Month of the year')],
        err: ['Error messages', T([['Message', 'Means', 'Fix'], ['`% Ambiguous command`', 'letters match several commands (`c`)', 'type more'], ['`% Incomplete command`', 'something missing', 'use `?`'], ['`% Invalid input detected at \'^\' marker`', 'typo', 'look at the letter above `^`']])],
        keys: ['Shortcuts', T([['Shortcut', 'Does'], ['`Ctrl+A` / `Ctrl+E`', 'start / end of line'], ['`Ctrl+Z`', 'back to `#`'], ['`Ctrl+C`', 'cancel, or leave Setup'], ['up / down arrows', 'previous commands'], ['`Ctrl+Shift+6`', 'stop a ping, traceroute or hung lookup']]) +
          P('History keeps 10 commands by default: `show history`; enlarge with `terminal history size 50` (max 256).')],
        do: ['The do command', P('`show` and `ping` are `#` commands. Inside config, put `do` in front.') + CODE('Switch(config-if)# do show ip interface brief\nFastEthernet0/1  unassigned  YES unset  up    up\nFastEthernet0/2  unassigned  YES unset  down  down\nSwitch(config)# do ping 10.1.1.1\n!!!!!') + TIP('On old IOS `?` did not work after `do`.')],
        pipe: ['Filtering with |', T([['Filter', 'Shows', 'Example'], ['`include`', 'lines with the word', '`show ip int br | include up`'], ['`exclude`', 'everything else', '`show ip int br | exclude unassigned`'], ['`begin`', 'from the first match', '`show run | begin line vty`'], ['`section`', 'the whole block', '`show run | section line`']]) + P('`append` and `redirect` save the output.')],
      },
      cards: [['c? vs clock ?', 'commands starting with c / what follows clock'], ['% Incomplete?', 'missing arguments'], ['Ctrl+Shift+6?', 'stops the operation'], ['do?', '# commands from config mode'], ['| section?', 'the whole block']],
      quiz: [['^ points to?', ['the error position', 'end of command', 'success'], ''], ['Hide ports without an IP?', ['| exclude unassigned', '| include unassigned', '| begin ip'], '']],
    },
    '11-1': {
      title: 'Lesson 11, part 1: Protecting the console',
      secs: {
        why: ['The problem', P('Out of the box, anyone who plugs in the cable and presses Enter gets `Switch>` with no password.') + IMG('cisco_console_cable.jpg', 'console cable')],
        pw: ['Method 1: one password', CODE('Switch(config)# line console 0\nSwitch(config-line)# password cisco\nSwitch(config-line)# login') + TIP('`password` alone is **not enough**. `login` makes it ask.')],
        local: ['Method 2: user accounts', P('A shared password does not tell you who logged in.') + CODE('Switch(config)# username admin password cisco\nSwitch(config)# line console 0\nSwitch(config-line)# login local') +
          T([['Command', 'Checks'], ['`login`', 'the line password'], ['`login local`', 'the `username` entries on the device']]) +
          TIP('Create the `username` **before** `login local`, or you may lock yourself out.') + P('`cisco` is for practice only. Use strong passwords at work.')],
      },
      cards: [['login?', 'line password'], ['login local?', 'username on the device'], ['Command to enter console config?', 'line console 0']],
      quiz: [['You set password but forgot login?', ['it will not ask for a password', 'it asks as usual', 'the device locks'], ''], ['You want username and password?', ['login local', 'login', 'enable'], '']],
    },
    '11-2': {
      title: 'Lesson 11, part 2: Protecting enable and password types',
      secs: {
        en: ['enable password', P('Unprotected, `enable` gives full rights.') + CODE('Switch(config)# enable password cisco') + P('Now it asks, but it is stored **in clear**.')],
        t7: ['Type 0 and type 7', CODE('Switch# show running-config | include password\nno service password-encryption\nenable password cisco\nusername admin password 0 cisco') + P('`0` = clear text. This command obscures them:') +
          CODE('Switch(config)# service password-encryption\n! result:\nenable password 7 13061E010803\nusername admin password 7 110A1016141D') +
          TIP('**Type 7 is not real encryption** (`Vigenère XOR` with a known key). It is broken instantly. It only stops shoulder surfing.')],
        sec: ['enable secret (hash)', P('`secret` is stored as a `hash`: one way, cannot be reversed.') + CODE('Switch(config)# enable secret cisco\nenable secret 5 $1$CANW$U9Y8O6KeFhrFR4l1Qo07h/') +
          P('When both exist, **`enable secret` wins** and `enable password` is ignored.')],
        t89: ['Types 8 and 9', CODE('Switch(config)# enable secret ?\n  0  UNENCRYPTED password will follow\n  5  MD5 HASHED secret will follow\n  8  PBKDF2 HASHED secret will follow\n  9  SCRYPT HASHED secret will follow\n\nSwitch(config)# enable algorithm-type sha256 secret cisco\nSwitch(config)# username rene algorithm-type sha256 secret cisco') +
          T([['Type', 'Algorithm', 'Command', 'Strength'], ['0', 'clear text', '`password`', 'none'], ['7', 'Vigenère', '`service password-encryption`', 'very weak'], ['5', 'MD5 + salt', '`enable secret`', 'old, guessed quickly'], ['8', 'PBKDF2 SHA-256', '`algorithm-type sha256 secret`', 'strong (recommended)'], ['9', 'Scrypt', '`algorithm-type scrypt secret`', 'strongest, costs the attacker memory']])],
      },
      cards: [['Type 7?', 'reversible obscuring'], ['Type 5?', 'MD5'], ['Types 8 and 9?', 'PBKDF2 and Scrypt'], ['secret and password together?', 'secret wins']],
      quiz: [['The weakest of these?', ['Type 7', 'Type 5', 'Type 9'], ''], ['service password-encryption produces type?', ['7', '5', '8'], '']],
    },
    '11-3': {
      title: 'Lesson 11, part 3: SSH, AAA and hardening',
      secs: {
        vty: ['VTY and SSH', P('Remote management uses the `VTY` lines (often 16: 0 to 15). With no password or authentication the device **refuses** the connection.') +
          CODE('Switch(config)# hostname SW1\nSW1(config)# ip domain-name mynetwork.com\nSW1(config)# username admin secret StrongPass123\nSW1(config)# crypto key generate rsa modulus 2048\nSW1(config)# ip ssh version 2\nSW1(config)# line vty 0 15\nSW1(config-line)# transport input ssh\nSW1(config-line)# login local') +
          T([['', 'Telnet', 'SSH'], ['Port', '23', '22'], ['Encryption', 'none', 'yes (e.g. AES)'], ['In Wireshark', '`Follow TCP Stream` shows the password', 'unreadable']]) + TIP('`transport input ssh` disables Telnet.')],
        aaa: ['AAA', P('500 devices: when an employee leaves, do you edit 500 times? Use a central server. **AAA** = `Authentication` (who you are), `Authorization` (what you may do), `Accounting` (what you did).') +
          FIG(flow(['Admin logs in (SSH)', 'Switch = AAA client', 'TACACS+ / RADIUS server', 'allow or deny']), 'ISE or FreeRADIUS') + IMG('radius_authentication.png', 'RADIUS') +
          T([['', 'TACACS+', 'RADIUS'], ['Origin', 'Cisco', 'open IETF standard'], ['Transport', '`TCP 49`', '`UDP 1812/1813` (or 1645/1646)'], ['AAA', 'each separate', 'authentication and authorization together'], ['Encryption', 'whole payload', 'password only'], ['Used for', 'managing network devices', 'user access and Wi-Fi']]) +
          CODE('Switch(config)# aaa new-model\nSwitch(config)# tacacs server ISE_SERVER\nSwitch(config-server-tacacs)# address ipv4 10.1.1.50\nSwitch(config-server-tacacs)# key MySecretKey123')],
        harden: ['Hardening checklist', OL(['`enable algorithm-type sha256 secret <pass>`', '`username <user> algorithm-type sha256 secret <pass>`', '`line con 0` then `login local`', '`line vty 0 15` then `transport input ssh` and `login local`', '`service password-encryption`']) + P('Above all, long passwords: upper and lower case, digits and symbols.')],
      },
      cards: [['Telnet and SSH ports?', '23 and 22'], ['AAA?', 'Authentication, Authorization, Accounting'], ['TACACS+ transport and encryption?', 'TCP 49, whole payload'], ['RADIUS transport and encryption?', 'UDP 1812/1813, password only']],
      quiz: [['Allow SSH only?', ['transport input ssh', 'login local', 'ip ssh version 2'], ''], ['Which encrypts the whole payload?', ['TACACS+', 'RADIUS', 'Telnet'], '']],
    },
    'exam-1': {
      title: 'Exam 1: Lessons 1 to 3',
      q: `
How many layers does OSI have? | 7 | 4 | 5
A switch works at layer | 2 | 3 | 1
TCP and UDP are at layer | 4 | 3 | 7
Encapsulation order when sending | Segment, Packet, Frame, Bits | Frame, Packet, Segment, Bits | Packet, Segment, Frame, Bits
Layer 3 PDU | Packet | Frame | Segment
Layer for encryption and compression | Presentation | Session | Transport
IPv4 length | 32 bit | 48 bit | 128 bit
11000000 in decimal | 192 | 128 | 224
172 in binary | 10101100 | 11001010 | 10110100
10.200.3.4 is class | A | B | C
Which address is private? | 192.168.50.1 | 192.169.1.1 | 172.40.1.1
Broadcast of 10.0.0.0/8 | 10.255.255.255 | 10.0.0.255 | 255.0.0.0
127.0.0.1 | Loopback | Broadcast | Multicast
Smallest IPv4 header | 20 byte | 8 byte | 60 byte
TTL reaches 0 | the router drops and sends ICMP | the packet is resent | it is renewed
Protocol = 6 | TCP | UDP | ICMP
DF set and packet larger than MTU | dropped with ICMP | fragmented | compressed
Fragments of one packet share the | Identification | TTL | Checksum
What changes at every hop? | MAC | source IP | the data`,
      task: 'Address 192.168.10.77 with mask 255.255.255.0: write its class, type, network, broadcast, first and last host, and the last octet in binary.',
      answer: 'Class C, private, network 192.168.10.0, broadcast 192.168.10.255, first 192.168.10.1, last 192.168.10.254, 77 = 01001101.',
    },
    'exam-2': {
      title: 'Exam 2: Lessons 4 to 6',
      q: `
ARP converts | IP to MAC | MAC to port | name to IP
ARP Request is | Broadcast | Unicast | Multicast
ARP Reply opcode | 2 | 1 | 0
Windows command for the ARP table | arp -a | ipconfig /arp | show arp -w
Destination outside the network: ARP for | the default gateway | the destination | DNS
Does ARP cross a router? | No | Yes | only if broadcast
UDP header | 8 byte | 20 byte | 4 byte
Which is a UDP trait? | connectionless | guaranteed order | retransmission
A voice call uses | UDP | TCP | ARP
Handshake order | SYN, SYN-ACK, ACK | ACK, SYN, FIN | SYN, ACK, SYN-ACK
SYN number 100, reply ACK | 101 | 100 | 200
500 bytes sent from SEQ 1000, ACK | 1500 | 1001 | 500
Flow control field | Window | TTL | Urgent pointer
Normal close | FIN | RST | PSH
Immediate cut | RST | FIN | URG
Smallest TCP header | 20 byte | 8 byte | 32 byte
Sequence number size | 32 bit | 16 bit | 8 bit
Data Offset gives the | header length | file length | port number
Telnet port | 23 | 22 | 80`,
      task: 'H1 wants to open a site outside its network and its ARP table is empty. Write about the first 5 messages in order (ignore DNS).',
      answer: 'ARP Request for the gateway (broadcast), ARP Reply from the router, TCP SYN, SYN-ACK, ACK. Then the HTTP request.',
    },
    'exam-3': {
      title: 'Exam 3: Lessons 7 to 9',
      q: `
Max window without scaling | 65535 | 1460 | 8388480
Slow Start first grows | exponentially | linearly | not at all
After a loss the window | returns to one segment | doubles | stays zero forever
RED drops | random packets early | all new packets when full | UDP only
A receiver that cannot keep up at all sends | Window = 0 | RST | TTL = 0
Why can UDP starve TCP? | UDP never slows | UDP is safer | TCP is older
Ping uses types | 8 and 0 | 3 and 5 | 11 and 3
Traceroute relies on | TTL and Time Exceeded | ARP | Window
Host unreachable | Type 3 code 1 | Type 3 code 0 | Type 11 code 1
An ACL blocked the traffic | Type 3 code 13 | Type 5 code 1 | Type 8
ICMP Redirect | Type 5 | Type 3 | Type 0
Windows tracert sends | ICMP Echo | TCP SYN | ARP
DNS port | 53 | 80 | 25
A normal query uses | UDP | TCP | ICMP
IPv6 record | AAAA | A | MX
IP to name | PTR | CNAME | NS
Alias | CNAME | SOA | TXT
An FQDN ends with | a dot | a dash | com/
Clear the DNS cache | ipconfig /flushdns | ipconfig /release | arp -d`,
      task: 'A user says sites do not open. ping 8.8.8.8 works. Where is the likely problem, and give two steps to confirm and fix it.',
      answer: 'DNS. Try ping google.com or nslookup, check ipconfig /all, run ipconfig /flushdns or change DNS to 8.8.8.8 / 1.1.1.1.',
    },
    'exam-4': {
      title: 'Exam 4: Lessons 10 and 11',
      q: `
Console speed | 9600 | always 115200 | 1200
Global config prompt | Switch(config)# | Switch# | Switch>
Command to enter config | configure terminal | enable | line config
running-config is in | RAM | NVRAM | Flash
startup-config is in | NVRAM | RAM | ROM
The IOS image is in | Flash | RAM | NVRAM
Save command | copy running-config startup-config | copy startup-config running-config | reload
VLANs are stored in | vlan.dat | startup-config | ROM
Stop a hung ping | Ctrl+Shift+6 | Ctrl+A | Ctrl+E
show from inside config | do show | run show | ! show
Console login with user accounts | login local | login | password local
Weakest type | Type 7 | Type 8 | Type 9
Strongest | Type 9 | Type 5 | Type 7
Both secret and password exist | secret is used | password is used | both required
SSH port | 22 | 23 | 443
Block Telnet | transport input ssh | no login | service password-encryption
TACACS+ uses | TCP 49 | UDP 1812 | TCP 23
RADIUS encrypts | the password only | the whole packet | nothing
The last A of AAA | Accounting | Access | Address`,
      task: 'Write the commands for a new switch: hostname SW1, enable secret, an admin user, console with login local, VTY with SSH only, then save. Try it in Packet Tracer.',
      answer: 'enable > configure terminal > hostname SW1 > enable secret X > username admin secret Y > ip domain-name lab.local > crypto key generate rsa modulus 2048 > ip ssh version 2 > line console 0 > login local > line vty 0 15 > transport input ssh > login local > end > copy running-config startup-config',
    },
  };
};
