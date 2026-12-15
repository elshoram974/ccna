// English text for content-m.js (Security Fundamentals). Keyed by page id and section id.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => {
  const DRILL = (question, answer) => P(`✏️ **Try it:** ${question}`) + `<details><summary>Answer</summary>${P(answer)}</details>`;

  return {
    'm-01': {
      title: 'Lesson 107: The Wildcard Mask',
      secs: {
        what: ['The idea', P('A `wildcard mask` is the **reverse** of a subnet mask. We use it in `ACL`s and in the OSPF `network` command.') +
          T([['Bit', 'Meaning'], ['`0`', 'must **match**'], ['`1`', '**any value** (does not matter)']]) +
          CODE('subnet mask   255.255.255.0\nwildcard      0.0.0.255   (255 minus each number)')],
        ex: ['Examples', T([['You want', 'wildcard'], ['one host `192.168.1.5`', '`0.0.0.0` (or `host`)'], ['any address', '`255.255.255.255` (or `any`)'], ['a `/24` network', '`0.0.0.255`'], ['a `/26` network (64 addresses)', '`0.0.0.63`'], ['a `/30` network', '`0.0.0.3`']]) +
          TIP('The wildcard = `255.255.255.255` minus the subnet mask.')],
        range: ['A bigger range', P('The four networks `10.1.4.0` to `10.1.7.0` (each a /24) are written as:') + CODE('10.1.4.0  0.0.3.255') +
          P('Because the 3 in the third octet means the last 2 bits can change: 4 to 7.') +
          DRILL('The wildcard for `172.16.0.0/16`?', '`0.0.255.255`')],
      },
      cards: [['A 0 in a wildcard?', 'must match'], ['A 1 in a wildcard?', 'any value'], ['One host?', '0.0.0.0 or host'], ['Anything?', 'any']],
      quiz: [['The wildcard for /24?', ['0.0.0.255', '255.255.255.0', '0.0.0.0'], 'The reverse of the mask.'], ['The wildcard for /30?', ['0.0.0.3', '0.0.0.4', '0.0.0.255'], '255-252=3.'], ['any equals?', ['255.255.255.255 as a wildcard', '0.0.0.0', '0.0.0.255'], 'All bits are any value.']],
    },
    'm-02': {
      title: 'Lesson 108: Introduction to Access-Lists',
      secs: {
        what: ['The idea', P('An `ACL` is a list of `permit` / `deny` rules that filters traffic. The router compares each packet with the list.')],
        rules: ['Important rules', OL(['**Top to bottom**: the first rule that matches is applied, then it stops.', 'At the **end of every ACL** there is a hidden rule: `deny any` (the `implicit deny`).', 'It is applied to an interface in **one direction**: `in` or `out`.', 'One ACL per protocol, per direction, per interface.']) +
          TIP('If you write only `deny` lines without a `permit any` at the end, everything is blocked.')],
        types: ['The types', T([['Type', 'Numbers', 'Filters by'], ['`Standard`', '1-99 and 1300-1999', 'the source IP only'], ['`Extended`', '100-199 and 2000-2699', 'protocol, source, destination, port'], ['`Named`', 'a name', 'standard or extended']])],
        place: ['Where to place it', L(['`Standard`: **close to the destination** (because it does not know the destination).', '`Extended`: **close to the source** (to stop the traffic early).']) +
          DRILL('An ACL has only `deny 10.1.1.0 0.0.0.255`. What happens to the rest of the traffic?', 'All of it is blocked: the `implicit deny` at the end.')],
      },
      cards: [['implicit deny?', 'a hidden rule at the end of the ACL'], ['standard filters by?', 'the source IP'], ['extended is placed?', 'close to the source'], ['standard is placed?', 'close to the destination']],
      quiz: [['Rules are read?', ['top to bottom', 'bottom to top', 'randomly'], 'And the first match wins.'], ['The end of every ACL has?', ['a hidden deny any', 'permit any', 'nothing'], 'The implicit deny.'], ['Standard filters by?', ['the source only', 'the port', 'the MAC'], 'No destination.']],
    },
    'm-03': {
      title: 'Lesson 109: Standard ACL',
      secs: {
        num: ['Configuration (numbered)', CODE('R1(config)# access-list 1 deny 192.168.1.10\nR1(config)# access-list 1 permit 192.168.1.0 0.0.0.255\nR1(config)# interface g0/1\nR1(config-if)# ip access-group 1 out') +
          P('The first line blocks one host, the second allows the rest of the network, and the rest hits the `implicit deny`.')],
        named: ['Configuration (named)', CODE('R1(config)# ip access-list standard BLOCK-PC\nR1(config-std-nacl)# deny host 192.168.1.10\nR1(config-std-nacl)# permit 192.168.1.0 0.0.0.255\nR1(config)# interface g0/1\nR1(config-if)# ip access-group BLOCK-PC out') +
          TIP('With a named ACL you can **delete a line** or insert one in the middle. With a numbered one you must delete it all and write it again.')],
        vty: ['Protecting SSH/Telnet', CODE('R1(config)# access-list 5 permit 192.168.1.100\nR1(config)# line vty 0 4\nR1(config-line)# access-class 5 in') +
          P('We use `access-class` on the `vty`, not `ip access-group`.')],
        verify: ['Verifying', CODE('R1# show access-lists\nStandard IP access list 1\n    10 deny   192.168.1.10 (4 matches)\n    20 permit 192.168.1.0, wildcard bits 0.0.0.255\nR1# show ip interface g0/1') +
          DRILL('You want to block only `10.0.0.5` and allow the rest. Write the ACL.', '`access-list 2 deny host 10.0.0.5` then `access-list 2 permit any`.')],
      },
      cards: [['Apply an ACL?', 'ip access-group'], ['On the vty?', 'access-class'], ['Show the ACLs?', 'show access-lists'], ['host?', 'one device']],
      quiz: [['To apply an ACL on an interface?', ['ip access-group', 'access-class', 'ip acl'], 'in or out.'], ['To protect the vty?', ['access-class', 'ip access-group', 'access-list'], 'On the line.'], ['deny without permit?', ['everything is blocked', 'it works', 'an error'], 'The implicit deny.']],
    },
    'm-04': {
      title: 'Lesson 110: Extended ACL',
      secs: {
        syntax: ['The syntax', CODE('access-list 100 permit tcp <source> <dest> eq <port>') +
          T([['Part', 'Meaning'], ['`permit/deny`', 'the decision'], ['`tcp/udp/icmp/ip`', 'the protocol (`ip` = anything)'], ['source and dest', 'IP + wildcard, or `host`, or `any`'], ['`eq 80`', 'the port: `eq`, `gt`, `lt`, `range`']])],
        ex: ['An example', CODE('R1(config)# ip access-list extended WEB-ONLY\nR1(config-ext-nacl)# permit tcp 192.168.1.0 0.0.0.255 host 10.0.0.5 eq 80\nR1(config-ext-nacl)# permit tcp 192.168.1.0 0.0.0.255 host 10.0.0.5 eq 443\nR1(config-ext-nacl)# deny ip any any log\nR1(config)# interface g0/0\nR1(config-if)# ip access-group WEB-ONLY in') +
          P('The network can open the site on `10.0.0.5` only, and anything else is blocked and logged.')],
        icmp: ['Example: ping', CODE('permit icmp any any echo-reply\ndeny icmp any any echo') +
          TIP('Place it **close to the source**: there is no reason for the traffic to cross the network and be blocked later.')],
        lab: ['Exercise', DRILL('Allow `192.168.1.0/24` to use DNS (UDP 53) to `8.8.8.8`.', '`permit udp 192.168.1.0 0.0.0.255 host 8.8.8.8 eq 53`')],
      },
      cards: [['extended filters by?', 'protocol, IPs, ports'], ['extended numbers?', '100-199'], ['port 80?', 'eq 80'], ['log?', 'records the matches']],
      quiz: [['ip in an extended ACL means?', ['any protocol', 'IPv6', 'ICMP'], 'Wider than tcp/udp.'], ['extended is placed?', ['close to the source', 'close to the destination', 'in the middle'], 'It stops traffic early.'], ['eq 443?', ['HTTPS', 'HTTP', 'DNS'], 'Port 443.']],
    },
    'm-05': {
      title: 'Lesson 111: Time-Based ACL',
      secs: {
        what: ['The idea', P('An ACL that works **only at certain times**: for example, block social media during working hours.')],
        cfg: ['Configuration', CODE('R1(config)# time-range WORKHOURS\nR1(config-time-range)# periodic weekdays 8:00 to 17:00\nR1(config)# ip access-list extended NOWEB\nR1(config-ext-nacl)# deny tcp 192.168.1.0 0.0.0.255 any eq 80 time-range WORKHOURS\nR1(config-ext-nacl)# permit ip any any') +
          OL(['`time-range` sets the time.', 'Tie it to the rule with `time-range <name>`.', 'The rule works only during that time.'])],
        clock: ['The clock matters', TIP('The time-range depends on the router clock, so set it with `NTP` or the ACL will work at the wrong time.') +
          CODE('R1# show time-range\nR1# show clock') +
          DRILL('What if the router clock is two hours behind?', 'The ACL starts and ends two hours late.')],
      },
      cards: [['time-range?', 'sets when the rule is active'], ['periodic?', 'a repeating time'], ['Set the clock with?', 'NTP']],
      quiz: [['The rule works?', ['only inside the time-range', 'always', 'at night'], 'Outside it, it is ignored.'], ['What sets the time?', ['the router clock', 'the PC clock', 'the ISP'], 'It needs NTP.'], ['periodic weekdays?', ['weekdays', 'every day', 'once'], 'Monday to Friday.']],
    },
    'm-06': {
      title: 'Lesson 112: Port Security',
      secs: {
        what: ['The idea', P('`port-security` decides **who may use** the port: a set number of MAC addresses. If someone plugs in an unknown device, the port reacts.')],
        cfg: ['Configuration', CODE('SW1(config)# interface fa0/1\nSW1(config-if)# switchport mode access\nSW1(config-if)# switchport port-security\nSW1(config-if)# switchport port-security maximum 2\nSW1(config-if)# switchport port-security mac-address sticky\nSW1(config-if)# switchport port-security violation shutdown') +
          L(['`maximum`: how many MACs are allowed (default 1).', '`mac-address sticky`: saves the learned MAC in the config.', 'The port must be a fixed `access` or `trunk`, not `dynamic`.'])],
        viol: ['The violation modes', T([['Mode', 'What happens', 'Logs?'], ['`shutdown` (default)', 'the port closes (`err-disabled`)', 'yes'], ['`restrict`', 'drops the unknown frames', 'yes'], ['`protect`', 'drops the unknown frames', 'no']])],
        fix: ['Reopening an err-disabled port', CODE('SW1(config-if)# shutdown\nSW1(config-if)# no shutdown\n\nSW1# show port-security interface fa0/1\nSW1# show interfaces status err-disabled') +
          DRILL('Why use sticky?', 'So the switch learns the MACs by itself and saves them, without you typing each one.')],
      },
      cards: [['port-security limits?', 'the number of MACs on the port'], ['The default violation?', 'shutdown'], ['sticky?', 'saves the MAC'], ['The port closed?', 'shutdown then no shutdown']],
      quiz: [['The default violation?', ['shutdown', 'restrict', 'protect'], 'err-disabled.'], ['Does protect log?', ['no', 'yes', 'sometimes'], 'It only drops.'], ['To reopen an err-disabled port?', ['shutdown then no shutdown', 'reload', 'clear mac'], 'You restart it.']],
    },
    'm-07': {
      title: 'Lesson 113: DHCP Snooping',
      secs: {
        prob: ['The problem', P('Someone plugs in a router or a device that answers DHCP (a `rogue DHCP server`), giving victims a **wrong gateway** and stealing their traffic.')],
        how: ['The fix', P('The switch treats ports as:') + T([['Port', 'Allows'], ['`Trusted`', 'server messages (Offer, Ack), like the uplink to the real server'], ['`Untrusted`', 'client messages only. Any Offer from it is blocked']]) +
          P('The switch also builds a **binding table**: MAC, IP, VLAN and port for each device that got an address.')],
        cfg: ['Configuration', CODE('SW1(config)# ip dhcp snooping\nSW1(config)# ip dhcp snooping vlan 10\nSW1(config)# interface g0/1\nSW1(config-if)# ip dhcp snooping trust\nSW1(config)# interface range fa0/1-24\nSW1(config-if-range)# ip dhcp snooping limit rate 15\n\nSW1# show ip dhcp snooping binding') +
          TIP('All access ports are `untrusted` by default. You open only the port facing the real DHCP server.')],
      },
      cards: [['rogue DHCP?', 'a fake server'], ['trusted?', 'the port to the real server'], ['binding table?', 'MAC+IP+VLAN+port'], ['limit rate?', 'limits DHCP messages']],
      quiz: [['An Offer on an untrusted port?', ['is blocked', 'passes', 'is only logged'], 'It protects from the fake server.'], ['The binding table helps?', ['DAI', 'DNS', 'OSPF'], 'DAI is built on it.'], ['The default port state?', ['untrusted', 'trusted', 'down'], 'You must open the uplink.']],
    },
    'm-08': {
      title: 'Lesson 114: ARP Poisoning',
      secs: {
        arp: ['ARP trusts anyone', P('`ARP` has no verification: any device can send an `ARP reply` saying "that address is me", and the others believe it.')],
        attack: ['The attack', FIG(flow(['PC1 wants to talk to the gateway', 'The attacker sends a fake ARP: "I am the gateway"', 'PC1 sends to the attacker', 'The attacker reads it and forwards to the gateway']), 'Man-in-the-middle') +
          P('Now the attacker sees all the traffic, and can change it.')],
        fix: ['The defense', L(['`DAI` (next lesson): the switch checks every ARP.', 'Static ARP for important devices.', '`Port security` and `DHCP snooping` reduce the chance.']) +
          TIP('If the gateway MAC shows up on an odd port in `show mac address-table`, it is a sign of an attack.')],
      },
      cards: [['ARP poisoning?', 'a fake ARP reply'], ['The goal?', 'man-in-the-middle'], ['The defense?', 'DAI']],
      quiz: [['The attack abuses?', ['ARP having no verification', 'a weakness in DNS', 'TCP'], 'Anyone can answer.'], ['The attacker pretends to be?', ['the gateway', 'the DNS', 'the switch'], 'To take the traffic.'], ['The defense?', ['DAI', 'NAT', 'OSPF'], 'It checks ARP.']],
    },
    'm-09': {
      title: 'Lesson 115: DAI (Dynamic ARP Inspection)',
      secs: {
        what: ['The idea', P('`DAI` checks every `ARP` on untrusted ports and compares it with the **DHCP snooping binding table**. If the MAC/IP do not match, it is blocked.')],
        cfg: ['Configuration', CODE('SW1(config)# ip dhcp snooping\nSW1(config)# ip dhcp snooping vlan 10\nSW1(config)# ip arp inspection vlan 10\nSW1(config)# interface g0/1\nSW1(config-if)# ip dhcp snooping trust\nSW1(config-if)# ip arp inspection trust\n\nSW1# show ip arp inspection') +
          TIP('DAI depends on DHCP snooping. Without it there is no binding table to compare with.')],
        static: ['Devices with a fixed address', P('A device with a static address is not in the binding table, so we give it an `ARP ACL`:') + CODE('SW1(config)# arp access-list STATIC\nSW1(config-arp-nacl)# permit ip host 192.168.1.5 mac host 0011.2233.4455\nSW1(config)# ip arp inspection filter STATIC vlan 10')],
        rate: ['The rate limit', P('An untrusted port is limited to `15` ARPs per second by default, and going over it closes the port (`err-disabled`).') +
          DRILL('The port facing the other switch: trusted or untrusted?', 'Trusted, so the ARP passing between switches is not checked again.')],
      },
      cards: [['DAI compares with?', 'the DHCP snooping binding'], ['The command?', 'ip arp inspection vlan'], ['The uplink?', 'trusted'], ['The default limit?', '15 ARP/second']],
      quiz: [['DAI without snooping?', ['no binding table', 'works', 'faster'], 'It needs it.'], ['A fake ARP?', ['is blocked', 'passes', 'is logged'], 'If it does not match.'], ['Fixed-address devices?', ['ARP ACL', 'NAT', 'VLAN'], 'They have no binding.']],
    },
    'm-10': {
      title: 'Lesson 116: AAA and 802.1X',
      secs: {
        aaa: ['The three letters', T([['Letter', 'Meaning', 'The question'], ['`Authentication`', 'verifying', 'who are you?'], ['`Authorization`', 'permissions', 'what are you allowed to do?'], ['`Accounting`', 'recording', 'what did you do?']])],
        proto: ['RADIUS and TACACS+', T([['', 'RADIUS', 'TACACS+'], ['Standard', 'open', 'Cisco'], ['Protocol', 'UDP 1812/1813', 'TCP 49'], ['Encryption', 'the password only', 'the whole packet'], ['Separation', 'auth and authz together', 'AAA separate']]) +
          TIP('TACACS+ suits device administration, RADIUS suits users and wireless.')],
        dot1x: ['802.1X', P('It keeps the port **closed** until the device proves its identity. The three parties:') +
          T([['Party', 'What it is'], ['`Supplicant`', 'the device that wants to connect'], ['`Authenticator`', 'the switch or the AP'], ['`Authentication server`', 'the RADIUS server']]) +
          P('It uses `EAP` to carry the login data.')],
      },
      cards: [['AAA?', 'Authentication, Authorization, Accounting'], ['RADIUS port?', 'UDP 1812/1813'], ['TACACS+ port?', 'TCP 49'], ['supplicant?', 'the client device']],
      quiz: [['TACACS+ encrypts?', ['the whole packet', 'the password only', 'nothing'], 'RADIUS the password only.'], ['The Authenticator in 802.1X?', ['the switch', 'the PC', 'the server'], 'It guards the port.'], ['Accounting?', ['recording what happened', 'the login', 'the permissions'], 'What you did.']],
    },
    'm-11': {
      title: 'Lesson 117: AAA Authentication on a Router',
      secs: {
        local: ['With the local database', CODE('R1(config)# username admin secret MyPass1\nR1(config)# aaa new-model\nR1(config)# aaa authentication login default local\nR1(config)# line vty 0 4\nR1(config-line)# login authentication default') +
          P('`aaa new-model` turns AAA on. After that `login authentication` works from the method list.')],
        radius: ['With RADIUS', CODE('R1(config)# radius server RAD1\nR1(config-radius-server)# address ipv4 192.168.1.50\nR1(config-radius-server)# key SharedKey1\nR1(config)# aaa authentication login default group radius local') +
          TIP('The `local` at the end is the **fallback**: if the RADIUS server is down you can still log in locally. Without it you might lock yourself out of the device.')],
        verify: ['Verifying', CODE('R1# show aaa servers\nR1# debug aaa authentication') +
          DRILL('Why write `local` after `group radius`?', 'So if the server goes down we can still log in with a local account.')],
      },
      cards: [['Turn on AAA?', 'aaa new-model'], ['The fallback?', 'local after group radius'], ['The RADIUS server?', 'radius server']],
      quiz: [['The first command?', ['aaa new-model', 'login local', 'radius'], 'It turns AAA on.'], ['Why is local last in the list?', ['fallback', 'speed', 'encryption'], 'If the server is down.'], ['The method list is applied to?', ['line vty', 'interface', 'router ospf'], 'login authentication.']],
    },
    'm-12': {
      title: 'Lesson 118: AAA on a Switch and 802.1X',
      secs: {
        login: ['Logging in to the switch', P('Same as the router: `aaa new-model` and `aaa authentication login default group radius local`.')],
        dot1x: ['802.1X on the ports', CODE('SW1(config)# aaa new-model\nSW1(config)# radius server RAD1\nSW1(config-radius-server)# address ipv4 192.168.1.50\nSW1(config-radius-server)# key SharedKey1\nSW1(config)# aaa authentication dot1x default group radius\nSW1(config)# dot1x system-auth-control\nSW1(config)# interface fa0/1\nSW1(config-if)# switchport mode access\nSW1(config-if)# authentication port-control auto\nSW1(config-if)# dot1x pae authenticator') +
          OL(['Turn on AAA and define the server.', 'Turn on 802.1X globally.', 'On each port: `access` and `port-control auto`.'])],
        verify: ['Verifying', CODE('SW1# show dot1x all\nSW1# show authentication sessions') +
          TIP('Until the device proves its identity, the port allows `EAPOL` only: no other traffic.')],
      },
      cards: [['Turn on 802.1X?', 'dot1x system-auth-control'], ['The port?', 'authentication port-control auto'], ['Before auth?', 'EAPOL only']],
      quiz: [['802.1X is applied?', ['on the port', 'on the VLAN', 'on the router'], 'An access port.'], ['port-control auto means?', ['authentication is needed', 'open', 'closed'], 'It verifies first.'], ['Before auth what passes?', ['EAPOL', 'everything', 'DNS'], 'Only that.']],
    },
    'm-13': {
      title: 'Lesson 119: Introduction to Firewalls',
      secs: {
        what: ['The idea', P('A `firewall` controls traffic between networks using rules, and protects the inside network from the outside.')],
        types: ['The types', T([['Type', 'What it inspects'], ['`Packet filter` (like an ACL)', 'each packet alone'], ['`Stateful`', 'the connection state: a reply to an outgoing request passes'], ['`Application / proxy`', 'the application content'], ['`NGFW`', 'stateful + IPS + applications + threats']])],
        zones: ['The zones', FIG(flow(['Outside: the Internet', 'Firewall', 'DMZ: public servers', 'Inside: the internal network']), '') +
          L(['`Outside` to `Inside`: usually blocked.', '`Inside` to `Outside`: allowed, and the reply returns automatically (stateful).', '`DMZ`: the servers the Internet must reach.'])],
        ips: ['IPS', P('An `IPS` detects attacks and blocks them at once, unlike an `IDS`, which only alerts.') +
          DRILL('The difference between Stateful and Packet filter?', 'A stateful firewall remembers connections, so the reply to an outgoing request passes without a rule. A packet filter checks each packet alone.')],
      },
      cards: [['stateful?', 'remembers the connection state'], ['DMZ?', 'the zone for public servers'], ['IPS?', 'detects and blocks'], ['NGFW?', 'an advanced firewall']],
      quiz: [['Stateful allows?', ['the reply to an outgoing request', 'everything', 'nothing'], 'It remembers the session.'], ['IPS versus IDS?', ['IPS blocks', 'IDS blocks', 'the same'], 'IDS only alerts.'], ['The DMZ holds?', ['public servers', 'internal devices', 'routers'], 'The Internet can reach them.']],
    },
    'm-14': {
      title: 'Lesson 120: Introduction to VPNs',
      secs: {
        what: ['The idea', P('A `VPN` builds an **encrypted tunnel** across the Internet, so you connect to a remote network as if you were in it, and the traffic cannot be read on the way.')],
        types: ['Two kinds', T([['Kind', 'Who connects', 'Example'], ['`Site-to-site`', 'network to network', 'two company branches'], ['`Remote access`', 'a user to a network', 'an employee from home']])],
        ipsec: ['IPsec', T([['Part', 'What it does'], ['`IKE`', 'agrees on the keys and settings'], ['`ESP`', 'encrypts and verifies'], ['`AH`', 'verifies only, does not encrypt'], ['`AES`', 'the encryption algorithm'], ['`SHA`', 'checks data integrity'], ['`DH`', 'key exchange']]) +
          TIP('`GRE` makes a tunnel but **without encryption**. It needs IPsec with it.')],
        ssl: ['SSL VPN', P('The employee connects with a browser or a `client`, with no complicated setup. Common for remote access. Site-to-site is usually IPsec.') +
          DRILL('Two branches need a permanent encrypted link. Which VPN?', '`Site-to-site` with `IPsec`.')],
      },
      cards: [['VPN?', 'an encrypted tunnel over the Internet'], ['site-to-site?', 'network to network'], ['ESP?', 'encrypts'], ['GRE?', 'a tunnel without encryption']],
      quiz: [['An employee from home?', ['remote access', 'site-to-site', 'GRE'], 'A user to a network.'], ['Does GRE encrypt?', ['no', 'yes', 'sometimes'], 'It needs IPsec.'], ['IKE does?', ['agrees on the keys', 'encrypts', 'routes'], 'The negotiation phase.']],
    },
  };
};
