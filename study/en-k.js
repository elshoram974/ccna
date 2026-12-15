// English text for content-k.js (NAT and QoS). Keyed by page id and section id.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => {
  const DRILL = (question, answer) => P(`✏️ **Try it:** ${question}`) + `<details><summary>Answer</summary>${P(answer)}</details>`;

  return {
    'k-01': {
      title: 'Lesson 82: Introduction to NAT and PAT',
      secs: {
        why: ['Why NAT', P('`IPv4` addresses are running out, so internal networks use **private** addresses (`10.x`, `172.16-31.x`, `192.168.x`) that are not routed on the Internet. `NAT` translates a private address to a **public** one on the way out.') +
          FIG(flow(['PC 192.168.1.10', 'Router (NAT)', 'the Internet: 203.0.113.5']), 'The address is swapped at the router')],
        terms: ['The four terms', T([['Term', 'Meaning'], ['`Inside local`', 'the real address of the internal device (192.168.1.10)'], ['`Inside global`', 'the same device as the Internet sees it (203.0.113.5)'], ['`Outside local`', 'the destination as it appears inside your network'], ['`Outside global`', 'the real address of the destination']]) +
          TIP('In most cases outside local = outside global.')],
        types: ['Three types', T([['Type', 'The idea'], ['`Static NAT`', 'one inside address to one fixed public address'], ['`Dynamic NAT`', 'from a pool of public addresses, one to one, first come first served'], ['`PAT` (`overload`)', 'one public address for the whole network, using port numbers']]) +
          P('`PAT` is what every home router uses.')],
        pat: ['How PAT tells devices apart', P('Many devices leave with the same public address, so the router tells them apart by the **port number**:') +
          T([['Inside', 'After translation'], ['`192.168.1.10:5000`', '`203.0.113.5:5000`'], ['`192.168.1.11:5000`', '`203.0.113.5:5001`']])],
      },
      cards: [['What does NAT do?', 'translates private to public'], ['PAT?', 'one public address plus ports'], ['Inside local?', 'the real inside address'], ['Inside global?', 'its address on the Internet']],
      quiz: [['PAT tells devices apart by?', ['the port number', 'the MAC', 'the TTL'], 'The same public IP with different ports.'], ['192.168.1.10 is?', ['inside local', 'inside global', 'outside global'], 'The device address inside.'], ['The most common type at home?', ['PAT', 'Static', 'Dynamic'], 'One public IP for everyone.']],
    },
    'k-02': {
      title: 'Lesson 83: Static NAT',
      secs: {
        when: ['When', P('When an internal server (a web server, say) must be **reachable from the Internet** on a fixed public address.')],
        cfg: ['Configuration', CODE('R1(config)# ip nat inside source static 192.168.1.10 203.0.113.10\nR1(config)# interface g0/0\nR1(config-if)# ip nat inside\nR1(config)# interface g0/1\nR1(config-if)# ip nat outside') +
          OL(['Write the translation: `ip nat inside source static <inside> <public>`.', 'Mark the inside interface `ip nat inside`.', 'Mark the outside interface `ip nat outside`.']) +
          TIP('If you forget `inside` or `outside` on the interfaces, nothing is translated.')],
        verify: ['Verifying', CODE('R1# show ip nat translations\nPro Inside global     Inside local\n--- 203.0.113.10    192.168.1.10\n\nR1# show ip nat statistics') +
          DRILL('You want the server `10.0.0.5` to appear as `198.51.100.5`. Write the command.', '`ip nat inside source static 10.0.0.5 198.51.100.5`')],
      },
      cards: [['Static NAT command?', 'ip nat inside source static'], ['Mark the interfaces with?', 'ip nat inside / outside'], ['Show the translations?', 'show ip nat translations']],
      quiz: [['Static NAT links?', ['one to one', 'many to one', 'port to port'], 'It is fixed.'], ['Without ip nat inside?', ['no translation', 'it works', 'partial translation'], 'You must mark both sides.'], ['The show command?', ['show ip nat translations', 'show nat', 'show ip nat route'], 'It shows the table.']],
    },
    'k-03': {
      title: 'Lesson 84: Dynamic NAT',
      secs: {
        idea: ['The idea', P('Instead of writing a translation for each device, you give a **pool** of public addresses, and the router hands one to each inside device when it asks.') +
          P('Still **one to one**: when the pool runs out, the next device cannot get out.')],
        cfg: ['Configuration', CODE('R1(config)# access-list 1 permit 192.168.1.0 0.0.0.255\nR1(config)# ip nat pool PUB 203.0.113.10 203.0.113.20 netmask 255.255.255.0\nR1(config)# ip nat inside source list 1 pool PUB\nR1(config)# interface g0/0\nR1(config-if)# ip nat inside\nR1(config)# interface g0/1\nR1(config-if)# ip nat outside') +
          T([['Step', 'Command'], ['who gets translated', '`access-list 1 permit ...`'], ['the public addresses', '`ip nat pool`'], ['the link between them', '`ip nat inside source list 1 pool PUB`']])],
        limit: ['The limits', TIP('A pool of 10 addresses serves only 10 devices at the same time. The 11th is ignored. That is why PAT is more popular.') +
          DRILL('A pool has 5 addresses and 8 devices ask for the Internet. What happens?', '5 devices are translated, and the other 3 cannot get out until a translation expires.')],
      },
      cards: [['Dynamic NAT uses?', 'a pool + an ACL'], ['The pool command?', 'ip nat pool'], ['The weakness?', 'the pool runs out']],
      quiz: [['The ACL in NAT decides?', ['who gets translated', 'the gateway', 'the pool'], 'The devices allowed.'], ['The pool is used up?', ['the new device cannot get out', 'it works normally', 'PAT starts'], 'It is one to one.'], ['To use a single IP for everyone?', ['PAT', 'Static', 'Dynamic'], 'overload.']],
    },
    'k-04': {
      title: 'Lesson 85: PAT on the Router',
      secs: {
        cfg: ['Configuration: the interface own IP', CODE('R1(config)# access-list 1 permit 192.168.1.0 0.0.0.255\nR1(config)# ip nat inside source list 1 interface g0/1 overload\nR1(config)# interface g0/0\nR1(config-if)# ip nat inside\nR1(config)# interface g0/1\nR1(config-if)# ip nat outside') +
          P('The key word is `overload`: it makes all devices share one address.')],
        pool: ['PAT with a small pool', CODE('R1(config)# ip nat pool PUB 203.0.113.10 203.0.113.10 netmask 255.255.255.0\nR1(config)# ip nat inside source list 1 pool PUB overload')],
        verify: ['Verifying', CODE('R1# show ip nat translations\nPro Inside global      Inside local\ntcp 203.0.113.5:1024  192.168.1.10:1024\ntcp 203.0.113.5:1025  192.168.1.11:1024') +
          DRILL('What is the difference in the command between Dynamic NAT and PAT?', 'PAT has the word `overload` at the end of the command.')],
      },
      cards: [['The word that makes PAT?', 'overload'], ['PAT uses?', 'one IP + ports'], ['The show command?', 'show ip nat translations']],
      quiz: [['PAT = Dynamic NAT plus?', ['overload', 'static', 'helper'], 'A word at the end of the command.'], ['PAT on the interface IP?', ['interface g0/1 overload', 'pool overload', 'static'], 'It uses its current address.'], ['The table shows?', ['IP + port', 'IP only', 'MAC'], 'The port is the difference.']],
    },
    'k-05': {
      title: 'Lesson 86: Troubleshooting NAT and PAT',
      secs: {
        check: ['The checklist', T([['Check', 'Common cause'], ['`inside` / `outside`', 'forgotten or swapped'], ['the ACL', 'does not match the LAN'], ['the pool', 'used up, or the wrong mask'], ['routing', 'no route out or back'], ['the translation', 'cleared or expired']])],
        cmd: ['The commands', CODE('show ip nat translations\nshow ip nat statistics\nclear ip nat translation *\ndebug ip nat') +
          P('`statistics` shows `hits` and `misses`. If the misses keep growing, the router is not finding a translation.') +
          TIP('If you change the setup, clear the old table with `clear ip nat translation *`.')],
        lab: ['Exercise', DRILL('PAT is set up but there is no Internet. What do you look at first?', 'The interfaces: `inside` on the LAN and `outside` on the ISP side, then the ACL.')],
      },
      cards: [['Clear the translations?', 'clear ip nat translation *'], ['Misses keep growing?', 'no translation found'], ['The first check?', 'inside/outside']],
      quiz: [['The first NAT check?', ['inside/outside', 'DNS', 'MTU'], 'The one forgotten most.'], ['The ACL does not match the network?', ['no translation', 'partial translation', 'PAT'], 'It will not translate.'], ['NAT debug?', ['debug ip nat', 'debug nat', 'show debug'], 'Turn it off afterwards.']],
    },
    'k-06': {
      title: 'Lesson 87: Introduction to QoS',
      secs: {
        why: ['Why QoS', P('A network does not treat all traffic the same. A voice call that arrives late breaks up, while a file download that arrives late goes unnoticed. `QoS` (`Quality of Service`) gives **priority** to the important traffic.')],
        metrics: ['The measures', T([['Measure', 'Meaning', 'The trouble'], ['`Bandwidth`', 'the speed available', 'congestion'], ['`Delay`', 'time to arrive', 'voice lags'], ['`Jitter`', 'variation in the delay', 'voice breaks up'], ['`Loss`', 'lost packets', 'resend or break up']])],
        voice: ['What voice needs', L(['One-way `delay`: under 150 ms.', '`Jitter`: under 30 ms.', '`Loss`: under 1%.']) +
          TIP('Voice is sensitive to delay and jitter, data is sensitive to loss.')],
        tools: ['The tools', FIG(flow(['Classification: know the traffic type', 'Marking: put a label on it', 'Queueing: set the order', 'Policing/Shaping: limit the speed', 'Congestion avoidance: avoid the jam']), '')],
      },
      cards: [['QoS?', 'priority for important traffic'], ['jitter?', 'variation in the delay'], ['The delay limit for voice?', '150 ms'], ['The loss limit?', '1%']],
      quiz: [['Voice is hurt most by?', ['delay and jitter', 'the size', 'the MAC'], 'It must be steady and fast.'], ['Jitter?', ['variation in the delay', 'loss', 'speed'], 'The gap between packets.'], ['QoS does?', ['gives priority', 'adds speed', 'encrypts'], 'It does not add bandwidth.']],
    },
    'k-07': {
      title: 'Lesson 88: Classification in QoS',
      secs: {
        what: ['The idea', P('Before giving priority we must **know** what the traffic is. `Classification` identifies the type of the packet.')],
        how: ['What we classify with', L(['**ACL**: the IP and the port.', '**The protocol**: `NBAR` recognizes the application (such as RTP or HTTP).', '**The marking** already in the packet (`DSCP` / `CoS`).'])],
        mqc: ['Configuration: class-map', CODE('R1(config)# access-list 100 permit udp any any range 16384 32767\nR1(config)# class-map match-all VOICE\nR1(config-cmap)# match access-group 100') +
          TIP('The class-map only classifies. The action itself (marking or queueing) goes in the `policy-map`.')],
        lab: ['Exercise', DRILL('What is the difference between classification and marking?', 'Classification finds out the traffic type, and marking writes a label on it.')],
      },
      cards: [['Classification?', 'identifying the traffic type'], ['What do we classify with?', 'ACL, NBAR or the marking'], ['class-map?', 'it classifies']],
      quiz: [['class-map does?', ['classifies', 'marks', 'limits'], 'The policy-map takes the action.'], ['NBAR recognizes?', ['the application', 'the MAC', 'the cable'], 'By deep inspection.'], ['Classification comes?', ['first', 'last', 'in the middle'], 'Before any action.']],
    },
    'k-08': {
      title: 'Lesson 89: Marking in QoS',
      secs: {
        what: ['The idea', P('After classifying, we write a **label** in the packet, and the next devices treat it accordingly without classifying again.')],
        where: ['Where', T([['Label', 'Layer', 'Size'], ['`CoS`', 'Layer 2 (802.1Q)', '3 bits (0-7)'], ['`IP Precedence`', 'Layer 3', '3 bits'], ['`DSCP`', 'Layer 3', '6 bits (0-63)']])],
        cfg: ['Configuration', CODE('R1(config)# policy-map MARK\nR1(config-pmap)# class VOICE\nR1(config-pmap-c)# set dscp ef\nR1(config)# interface g0/0\nR1(config-if)# service-policy input MARK') +
          OL(['`class-map` classifies.', '`policy-map` sets the label.', '`service-policy` applies it to the interface, `input` or `output`.'])],
        lab: ['Exercise', DRILL('Which label crosses the router and which stays on the Ethernet only?', '`CoS` is in the frame and is removed at the router. `DSCP` is in the IP header, so it stays.')],
      },
      cards: [['A Layer 2 label?', 'CoS'], ['A Layer 3 label?', 'DSCP / IP Precedence'], ['The command?', 'set dscp'], ['Apply it?', 'service-policy']],
      quiz: [['The size of DSCP?', ['6 bits', '3 bits', '8 bits'], '0-63.'], ['CoS is found in?', ['the 802.1Q tag', 'the IP header', 'TCP'], 'Layer 2.'], ['The last command?', ['service-policy', 'class-map', 'access-list'], 'It ties it to the interface.']],
    },
    'k-09': {
      title: 'Lesson 90: IP Precedence and DSCP Values',
      secs: {
        ipp: ['IP Precedence', P('Only 3 bits, 8 values (0-7). Higher is more important. `5` is for voice, `6` and `7` for control.')],
        dscp: ['DSCP', T([['Name', 'Value', 'Use'], ['`Default`', '0', 'best effort'], ['`EF`', '46', 'voice'], ['`AF41`', '34', 'video'], ['`AF31`', '26', 'important data'], ['`CS3`', '24', 'signaling']]) +
          TIP('`AF` is written AFxy: x is the class (1-4, higher is better), and y is the drop level (1-3, higher is dropped first).')],
        phb: ['PHB', P('`PHB` (`Per-Hop Behavior`) is how each router treats each label. `EF` means: high priority, low delay.')],
        lab: ['Exercise', DRILL('Which label goes on voice?', '`EF` (46).')],
      },
      cards: [['DSCP for voice?', 'EF = 46'], ['AF41?', 'video'], ['DSCP is written in?', '6 bits'], ['The default value?', '0']],
      quiz: [['The value of EF?', ['46', '26', '0'], 'For voice.'], ['AF means?', ['Assured Forwarding', 'Audio Forward', 'All Frames'], 'Reasonably guaranteed delivery.'], ['AF43 versus AF41?', ['AF43 is dropped first', 'AF41 is dropped first', 'the same'], 'The higher drop level goes first.']],
    },
    'k-10': {
      title: 'Lesson 91: The Trust Boundary',
      secs: {
        what: ['The idea', P('The `trust boundary` is the point where we start trusting the marking that comes from devices. If a device is not trusted, the switch **clears** or re-marks the label.')],
        why: ['Why', P('If every user could mark their traffic `EF`, everything would get voice priority. So the marking must be set (or trusted) **close to the source**.') +
          FIG(flow(['PC: not trusted', 'IP Phone: trusted', 'Access switch: the boundary', 'Distribution/Core']), 'Trust begins at the switch')],
        cfg: ['Configuration', CODE('SW1(config)# mls qos\nSW1(config)# interface fa0/1\nSW1(config-if)# mls qos trust device cisco-phone\nSW1(config-if)# mls qos trust cos') +
          TIP('`trust device cisco-phone` trusts only if CDP finds a Cisco phone. Otherwise it clears the label.')],
      },
      cards: [['Trust boundary?', 'where we trust the marking from'], ['A normal PC?', 'not trusted'], ['An IP phone?', 'trusted']],
      quiz: [['The danger of trusting every device?', ['any user gets voice priority', 'the network goes down', 'DNS'], 'It ruins the QoS.'], ['Trust starts at?', ['the closest switch to the source', 'the ISP', 'the server'], 'The nearest point.'], ['The trust command?', ['mls qos trust', 'qos trust', 'trust dscp'], 'On the interface.']],
    },
    'k-11': {
      title: 'Lesson 92: Traffic Policing',
      secs: {
        what: ['The idea', P('`Policing` limits traffic to a set rate (the `CIR`). The excess is dropped, or its marking is changed.') +
          P('There is no buffering: the excess is dropped **at once**. So no delay, but there is loss.')],
        tb: ['Token bucket', P('The router has a bucket that fills with tokens at the `CIR` rate. Each packet takes tokens equal to its size. If the bucket is empty: the packet is **out of profile** (exceed).') +
          T([['State', 'Action'], ['`conform`', 'pass'], ['`exceed`', 'drop or re-mark'], ['`violate`', 'drop']])],
        cfg: ['Configuration', CODE('R1(config)# policy-map LIMIT\nR1(config-pmap)# class class-default\nR1(config-pmap-c)# police 1000000 conform-action transmit exceed-action drop\nR1(config)# interface g0/0\nR1(config-if)# service-policy input LIMIT') +
          TIP('Policing is mostly used by the ISP on the ingress side.')],
      },
      cards: [['policing?', 'limits the rate and drops the excess'], ['Does it buffer?', 'no'], ['CIR?', 'the agreed rate']],
      quiz: [['The excess in policing?', ['is dropped', 'is delayed', 'is encrypted'], 'There is no buffer.'], ['It causes?', ['loss', 'delay', 'jitter'], 'The dropping.'], ['conform means?', ['within the limit', 'over the limit', 'dropped'], 'It passes.']],
    },
    'k-12': {
      title: 'Lesson 93: Traffic Shaping',
      secs: {
        what: ['The idea', P('`Shaping` also limits traffic, but the excess is **stored** in a buffer and sent later. So you get delay instead of dropping.')],
        diff: ['The difference from policing', T([['', 'Policing', 'Shaping'], ['The excess', 'dropped', 'stored and delayed'], ['`delay`', 'none', 'yes'], ['Direction', 'input and output', 'output only'], ['The result', 'sharp', 'smooth']]) +
          TIP('You do the shaping **yourself** so the ISP does not drop your traffic.')],
        cfg: ['Configuration', CODE('R1(config)# policy-map SHAPE\nR1(config-pmap)# class class-default\nR1(config-pmap-c)# shape average 1000000\nR1(config)# interface g0/1\nR1(config-if)# service-policy output SHAPE') +
          DRILL('You have a 1 Gbps link and the ISP gives you 100 Mbps and drops the excess. What is the fix?', '`shape average 100000000` on the output, so you send only what the contract allows.')],
      },
      cards: [['shaping?', 'limits the rate and buffers the excess'], ['Difference from policing?', 'delay, not dropping'], ['Direction?', 'output only']],
      quiz: [['The excess in shaping?', ['is stored', 'is dropped at once', 'is encrypted'], 'In the buffer.'], ['Shaping causes?', ['delay', 'instant loss', 'encryption'], 'It stores packets.'], ['It is applied on?', ['output', 'input', 'both'], 'Output only.']],
    },
    'k-13': {
      title: 'Lesson 94: WRED and Avoiding Congestion',
      secs: {
        prob: ['The problem: tail drop', P('When the queue fills up, all new packets are dropped (`tail drop`). All the TCP sessions are hit at the same moment, slow down, then speed up together. The cycle repeats and is called `TCP global synchronization`.')],
        red: ['RED', P('`RED` (`Random Early Detection`) drops packets **randomly and early**, before the queue is full. So the sessions slow down one by one.')],
        wred: ['WRED', P('`WRED` is `RED` **with priorities**: packets with lower priority (say `AF43`) are dropped before higher ones (`AF41`).') +
          T([['The queue', 'Behavior'], ['almost empty', 'no drops'], ['filling up (above `min`)', 'random drops, lowest priority first'], ['full (above `max`)', 'drop everything (tail drop)']]) +
          TIP('WRED works with TCP only, because TCP slows down when it sees drops.')],
        lab: ['Exercise', DRILL('What prevents TCP global synchronization?', '`RED` / `WRED`: early random dropping.')],
      },
      cards: [['tail drop?', 'drop all new packets when the queue is full'], ['RED?', 'early random dropping'], ['WRED?', 'RED with priorities']],
      quiz: [['WRED drops first?', ['the lower priority', 'the higher', 'voice'], 'It protects the important traffic.'], ['Global synchronization is caused by?', ['tail drop', 'WRED', 'shaping'], 'All TCP slows at once.'], ['WRED helps?', ['TCP', 'UDP', 'ICMP'], 'Because TCP reacts to drops.']],
    },
  };
};
