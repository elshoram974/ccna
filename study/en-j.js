// English text for content-j.js (Gateway Redundancy, DHCP, SNMP). Keyed by page id and section id.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => {
  const DRILL = (question, answer) => P(`✏️ **Try it:** ${question}`) + `<details><summary>Answer</summary>${P(answer)}</details>`;

  return {
    'j-01': {
      title: 'Lesson 74: Gateway Redundancy: HSRP, VRRP and GLBP',
      secs: {
        why: ['The problem', P('A PC has only **one** default gateway. If that gateway fails, the PC cannot leave its network even though another router is working.') +
          FIG(flow(['PC: gateway = 192.168.1.3 (virtual)', 'SW1 and SW2 share that address', 'the rest reaches other networks']), 'The fix: a virtual gateway')],
        how: ['The fix', P('Two routers (or multilayer switches) share one **virtual IP address** with a `virtual MAC`. One is the `active` router and the other is the backup. If the active one fails, the other takes the address and the PC notices nothing.')],
        proto: ['The three protocols', T([['Protocol', 'Made by', 'Roles', 'Notes'], ['`HSRP`', 'Cisco', 'Active / Standby', 'the most common'], ['`VRRP`', 'IEEE (standard)', 'Master / Backup', 'works with other vendors'], ['`GLBP`', 'Cisco', 'AVG + AVFs', 'shares the load across routers']])],
        cfg: ['HSRP configuration', CODE('SW1(config-if)# standby 1 ip 192.168.1.3\nSW1(config-if)# standby 1 priority 110\nSW1(config-if)# standby 1 preempt\n\nSW1# show standby brief') +
          L(['The default `priority` is `100`, and the highest becomes active.', 'Without `preempt`, the stronger router does not take the role back when it returns after the other took over.', 'The `hello` is every 3 seconds and the `hold` is 10.'])],
      },
      cards: [['Why a virtual gateway?', 'if a gateway fails the PC keeps working'], ['HSRP is?', 'Cisco'], ['VRRP?', 'the IEEE standard'], ['GLBP?', 'Cisco, and it shares load'], ['The default priority?', '100']],
      quiz: [['The PC uses as its gateway?', ['the virtual address', 'the SW1 address', 'the SW2 address'], 'Both share it.'], ['The standard protocol?', ['VRRP', 'HSRP', 'GLBP'], 'The others are Cisco.'], ['Which one shares the load?', ['GLBP', 'HSRP', 'VRRP'], 'It uses several gateways at the same time.']],
    },
    'j-02': {
      title: 'Lesson 75: Introduction to DHCP',
      secs: {
        what: ['What is DHCP', P('`DHCP` gives a device its **settings automatically**: IP, mask, default gateway and DNS. Without it you would type all of that by hand on every device.')],
        dora: ['DORA', FIG(flow(['Discover: the device shouts: who is the DHCP server?', 'Offer: the server offers an address', 'Request: the device says: I want that address', 'Acknowledge: the server confirms']), 'The 4 steps') +
          P('The first two messages are broadcasts, because the device has no IP yet. They use `UDP` port `67` (server) and `68` (client).')],
        lease: ['The lease', P('The address is **rented** for a period (one day by default on Cisco). Before it ends the device renews it. If there is no DHCP server, Windows takes an address from `169.254.x.x` (`APIPA`) and can only talk to its own network.') +
          TIP('If you see `169.254` on a device, no DHCP reached it.')],
        opts: ['What the server gives', T([['Setting', 'Example'], ['`IP` and `mask`', '192.168.1.50 / 255.255.255.0'], ['`Default gateway`', '192.168.1.1'], ['`DNS`', '8.8.8.8'], ['`Lease time`', '24 hours']])],
      },
      cards: [['DORA?', 'Discover, Offer, Request, Acknowledge'], ['DHCP ports?', 'UDP 67 and 68'], ['APIPA?', '169.254.x.x'], ['The lease?', 'how long the address is rented']],
      quiz: [['The first message?', ['Discover', 'Offer', 'Request'], 'The device looks for a server.'], ['What does 169.254.x.x mean?', ['no DHCP', 'DHCP works', 'a static IP'], 'An APIPA address.'], ['Discover is sent as?', ['a broadcast', 'a unicast', 'multicast only'], 'The device has no IP yet.']],
    },
    'j-03': {
      title: 'Lesson 76: DHCP Server on Cisco',
      secs: {
        cfg: ['Configuration', CODE('R1(config)# ip dhcp excluded-address 192.168.1.1 192.168.1.10\nR1(config)# ip dhcp pool LAN\nR1(dhcp-config)# network 192.168.1.0 255.255.255.0\nR1(dhcp-config)# default-router 192.168.1.1\nR1(dhcp-config)# dns-server 8.8.8.8\nR1(dhcp-config)# lease 1') +
          T([['Command', 'What it does'], ['`excluded-address`', 'addresses the server must not hand out (the gateway, for example)'], ['`pool`', 'the name of the group'], ['`network`', 'the network to hand out from'], ['`default-router`', 'the gateway sent to the client'], ['`lease`', 'one day']]) +
          TIP('Add the `excluded-address` **before** the pool so the server does not give out the gateway address by mistake.')],
        verify: ['Verifying', CODE('R1# show ip dhcp binding\nR1# show ip dhcp pool\nR1# show ip dhcp conflict') +
          L(['`binding`: who got which address.', '`pool`: how many addresses were given out.', '`conflict`: addresses found already in use by someone else.'])],
        lab: ['Exercise', DRILL('You want the pool to hand out from `10.0.0.0/24` but skip `10.0.0.1` to `10.0.0.20`. Write the first two lines.', '`ip dhcp excluded-address 10.0.0.1 10.0.0.20`, then `ip dhcp pool X` and `network 10.0.0.0 255.255.255.0`.')],
      },
      cards: [['Command to exclude addresses?', 'ip dhcp excluded-address'], ['Command to see what was handed out?', 'show ip dhcp binding'], ['What is default-router?', 'the gateway for the client']],
      quiz: [['excluded-address prevents?', ['handing out those addresses', 'the DNS', 'the lease'], 'It protects static devices.'], ['Which command shows the addresses given out?', ['show ip dhcp binding', 'show ip route', 'show dhcp'], 'It is the lease table.'], ['The network in the pool?', ['the network to hand out from', 'the gateway', 'the DNS'], 'Together with the mask.']],
    },
    'j-04': {
      title: 'Lesson 77: DHCP Relay Agent',
      secs: {
        why: ['The problem', P('The DHCP Discover is a **broadcast**, and a router does not forward broadcasts. If the DHCP server is on another network, the request never reaches it.') +
          FIG(flow(['PC (network A)', 'the router + helper-address', 'DHCP Server (network B)']), '')],
        fix: ['The fix', CODE('R1(config)# interface gigabitEthernet 0/0\nR1(config-if)# ip helper-address 192.168.20.5') +
          P('Type it on the interface **facing the clients**. The router turns the broadcast into a **unicast** to the server `192.168.20.5`.') +
          TIP('The helper-address is not only for DHCP: it also forwards TFTP, DNS and others.')],
        pool: ['The pool', P('The server must have a `pool` for the clients network, or it cannot answer.')],
        lab: ['Exercise', DRILL('Why is `ip helper-address` on the clients interface and not on the server interface?', 'Because the broadcast comes from the clients side, and the router has to catch it there.')],
      },
      cards: [['What does a relay do?', 'turns a broadcast into a unicast to the server'], ['The command?', 'ip helper-address'], ['Written on?', 'the interface facing the clients']],
      quiz: [['Why do we need a relay?', ['routers do not forward broadcasts', 'the server is slow', 'DNS'], 'The Discover is a broadcast.'], ['The command?', ['ip helper-address', 'ip dhcp relay', 'dhcp server'], 'That is what converts it.'], ['On which interface?', ['facing the clients', 'facing the server', 'any one'], 'The request comes from there.']],
    },
    'j-05': {
      title: 'Lesson 78: A Router as a DHCP Client',
      secs: {
        why: ['The case', P('Sometimes the router itself needs an address from the ISP, like a home router that gets its IP from the internet provider.')],
        cfg: ['Configuration', CODE('R1(config)# interface gigabitEthernet 0/1\nR1(config-if)# ip address dhcp\nR1(config-if)# no shutdown\n\nR1# show ip interface brief\nR1# show dhcp lease') +
          P('After that the router sends a Discover and gets an IP, and it can also receive a default route from the DHCP.')],
        check: ['If no address arrives', L(['Make sure the interface is `up`.', 'Make sure the cable goes to the ISP.', 'Look at `show dhcp lease` for the current lease.', 'Try `shutdown` then `no shutdown`.']) +
          DRILL('Which command makes an interface take its IP from DHCP?', '`ip address dhcp` under the interface.')],
      },
      cards: [['A router as a DHCP client?', 'ip address dhcp'], ['Show the lease?', 'show dhcp lease']],
      quiz: [['The command?', ['ip address dhcp', 'ip dhcp client', 'dhcp enable'], 'Under the interface.'], ['If the interface is down?', ['it will not get an IP', 'it gets one normally', 'it gets APIPA'], 'You need no shutdown.'], ['The command to show the lease?', ['show dhcp lease', 'show ip lease', 'show ip dhcp'], 'It shows the rental.']],
    },
    'j-06': {
      title: 'Lesson 79: Introduction to SNMP',
      secs: {
        what: ['Why SNMP', P('`SNMP` (`Simple Network Management Protocol`) lets a server **monitor** devices: CPU, interfaces, traffic, and warn you when something fails. Without it you would log in to every device one by one.')],
        parts: ['The parts', T([['Part', 'What it is'], ['`NMS` (Manager)', 'the server that monitors'], ['`Agent`', 'software on the device that answers'], ['`MIB`', 'a database of all the values'], ['`OID`', 'a number that identifies one value']])],
        msg: ['The messages', T([['Message', 'From to', 'What it does'], ['`Get`', 'Manager to Agent', 'read a value'], ['`Set`', 'Manager to Agent', 'change a value'], ['`Trap`', 'Agent to Manager', 'an instant alert, no confirmation'], ['`Inform`', 'Agent to Manager', 'an alert with confirmation']]) +
          P('The Agent port is `UDP 161`, and the Traps port is `UDP 162`.')],
        ver: ['The versions', T([['Version', 'Security'], ['`v1`', 'plain-text community string'], ['`v2c`', 'plain-text community string'], ['`v3`', 'authentication and encryption']]) +
          TIP('A community string is like a password but it travels **without encryption** in v1 and v2c. For security use v3.')],
      },
      cards: [['What does SNMP do?', 'monitors devices'], ['A Trap?', 'an alert from the device to the server'], ['SNMP ports?', '161 and 162'], ['The secure version?', 'v3']],
      quiz: [['An instant alert from the device?', ['Trap', 'Get', 'Set'], 'Sent when an event happens.'], ['The MIB?', ['a database of values', 'a cable type', 'a protocol'], 'It holds the OIDs.'], ['Which version has encryption?', ['v3', 'v2c', 'v1'], 'v1 and v2c are plain text.']],
    },
    'j-07': {
      title: 'Lesson 80: SNMPv2 Configuration',
      secs: {
        cfg: ['Configuration', CODE('R1(config)# snmp-server community SECRET1 ro\nR1(config)# snmp-server community SECRET2 rw\nR1(config)# snmp-server host 192.168.1.100 version 2c SECRET1\nR1(config)# snmp-server enable traps') +
          T([['Command', 'What it does'], ['`community ... ro`', 'read only'], ['`community ... rw`', 'read and write'], ['`host`', 'the traps server'], ['`enable traps`', 'turn the alerts on']]) +
          TIP('`rw` is dangerous: anyone who knows the community can **change** the device settings. Use `ro` unless you must.')],
        verify: ['Verifying', CODE('R1# show snmp\nR1# show snmp community') +
          DRILL('You want the server `10.0.0.9` to be able to read only, with the community `MON`. Write the command.', '`snmp-server community MON ro`')],
      },
      cards: [['A read-only community?', 'ro'], ['Read and write?', 'rw'], ['Send traps to?', 'snmp-server host']],
      quiz: [['A community with ro allows?', ['reading', 'writing', 'both'], 'It is read-only.'], ['The most dangerous?', ['rw', 'ro', 'trap'], 'It can change the settings.'], ['The command to see the setup?', ['show snmp', 'show ip snmp', 'show monitor'], 'That is the main one.']],
    },
    'j-08': {
      title: 'Lesson 81: SNMPv3 Configuration',
      secs: {
        why: ['Why v3', P('In v3 there is no plain-text community string. There are **users** and three security levels:') +
          T([['Level', 'Authentication', 'Encryption'], ['`noAuthNoPriv`', 'no', 'no'], ['`authNoPriv`', 'yes', 'no'], ['`authPriv`', 'yes', 'yes']])],
        cfg: ['Configuration', CODE('R1(config)# snmp-server group ADMINS v3 priv\nR1(config)# snmp-server user BOB ADMINS v3 auth sha AuthPass1 priv aes 128 PrivPass1\nR1(config)# snmp-server host 192.168.1.100 version 3 priv BOB') +
          OL(['Create a `group` with the `priv` level.', 'Create a `user` inside the group, with an authentication password (`auth`) and an encryption password (`priv`).', 'Tell the device to send traps to a server with that user.']) +
          TIP('`priv` means auth plus encryption. It is the most secure.')],
        lab: ['Exercise', DRILL('Which level provides encryption?', '`authPriv`, written as `priv` in the group.')],
      },
      cards: [['The most secure level in v3?', 'authPriv'], ['How do you add a user?', 'snmp-server user'], ['v3 instead of community?', 'users and groups']],
      quiz: [['What does priv mean?', ['encryption', 'read only', 'a trap'], 'Encryption on top of authentication.'], ['v3 uses?', ['users', 'community', 'ACL'], 'Instead of the community string.'], ['The first step?', ['the group', 'the host', 'a trap'], 'The user goes inside a group.']],
    },
  };
};
