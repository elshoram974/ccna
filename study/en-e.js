// English for content-e.js (Spanning-Tree) and exam 7.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => {
  // same drawing helper as content-e.js
  const net = (h, nodes, links) => `<svg viewBox="0 0 360 ${h}" width="360" role="img">` +
    links.map(([a, b, label, off]) => {
      const [x1, y1] = nodes[a], [x2, y2] = nodes[b], mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${off ? '#d64545' : '#2954d8'}" stroke-width="3"${off ? ' stroke-dasharray="7 6"' : ''}/>` +
        (label ? `<rect x="${mx - 33}" y="${my - 11}" width="66" height="22" rx="6" fill="#fff"/><text x="${mx}" y="${my + 5}" text-anchor="middle" direction="ltr">${label}</text>` : '');
    }).join('') +
    Object.entries(nodes).map(([n, [x, y]]) => `<rect x="${x - 36}" y="${y - 18}" width="72" height="36" rx="8" fill="#dbe6ff"/><text x="${x}" y="${y + 5}" text-anchor="middle" direction="ltr">${n}</text>`).join('') + '</svg>';

  const tri = { SW1: [180, 30], SW2: [60, 190], SW3: [300, 190] };

  return {
    's-01a': {
      title: 'Lesson 20, part 1: The loop and Spanning-Tree',
      secs: {
        why: ['The problem', P('Two switches on one cable: if it is cut, the network stops (`single point of failure`). So we add a second cable for `redundancy`. But that redundancy creates a **loop**.') +
          OL(['`H1` needs the `MAC` of `H2`, so it sends an `ARP request`, which is a **broadcast**.', '`SW1` sends it out all ports except the incoming one, so on both cables.', '`SW2` receives two copies and returns each on the other cable.', 'The frames keep looping and multiplying.']) +
          P('An `Ethernet` frame has **no TTL**, so nothing stops it. The switches drown, and it only ends when you unplug a cable. It happens with `broadcast` and `unknown unicast` alike.') +
          TIP('In short: we want spare cables **without** a loop. That is the job of `STP` (`Spanning-Tree Protocol`).')],
        bpdu: ['BPDU and Bridge ID', P('Switches send each other messages called `BPDU` (`Bridge Protocol Data Unit`). The most important field is the `Bridge ID`:') +
          T([['Part', 'Value'], ['`Priority`', '`32768` by default, can be changed'], ['`MAC address`', 'the switch\'s own address']]) +
          P('**Lower is better.** Compare `priority` first; if equal, compare the `MAC`.')],
        steps: ['The three steps', P('Three switches in a triangle: `SW1` has address `AAA`, `SW2` `BBB`, `SW3` `CCC`. Same priority.') +
          OL(['**Elect the root bridge:** lowest `Bridge ID`. Here `SW1`. All its ports are `designated` (active).', '**Every other switch picks a root port:** the best path to the root. Exactly one per switch.', '**Every link needs one designated port.** On the `SW2`–`SW3` link, `SW2` is better (`BBB` is lower), so the `SW3` port becomes `alternate` and blocks.']) +
          FIG(net(230, tri, [['SW1', 'SW2', 'D … R'], ['SW1', 'SW3', 'D … R'], ['SW2', 'SW3', 'D … A', true]]), 'SW1 is the root. The dashed line is blocked on the SW3 side') +
          T([['Name', 'Meaning', 'Active?'], ['`Root port` (R)', 'my way to the root', 'yes'], ['`Designated` (D)', 'responsible for this link', 'yes'], ['`Alternate` (A) or `Non-designated`', 'the backup', 'no, `blocking`']])],
        old: ['Why change the priority', P('With default priorities the `MAC` decides. An **older** switch usually has a lower address, so it becomes root and all traffic crosses it. That is why we choose the root ourselves with priority (lesson 23).')],
      },
      cards: [['Why is a loop dangerous in Ethernet?', 'no TTL, the frame loops forever'], ['BPDU?', 'spanning-tree messages between switches'], ['Bridge ID consists of?', 'priority + MAC'], ['Who becomes root?', 'lowest Bridge ID'], ['Default priority?', '32768'], ['Alternate port?', 'backup, blocked']],
      quiz: [['Priorities equal: who becomes root?', ['lowest MAC', 'highest MAC', 'the fastest switch'], 'Lower is better.'], ['Ports on the root bridge are?', ['designated', 'root', 'alternate'], 'The root has no root port.'], ['How many root ports on a normal switch?', ['one', 'two', 'one per link'], 'Only one best path.']],
    },
    's-01b': {
      title: 'Lesson 20, part 2: show spanning-tree',
      secs: {
        cmd: ['The key command', P('`spanning-tree` runs by itself on Cisco switches. View it with this command (on `SW1`):') +
          CODE('SW1# show spanning-tree\nVLAN0001\n  Spanning tree enabled protocol ieee\n  Root ID    Priority    32769\n             Address     000f.34ca.1000\n             Cost        19\n             Port        19 (FastEthernet0/17)\n             Hello Time 2 sec  Max Age 20 sec  Forward Delay 15 sec\n  Bridge ID  Priority    32769  (priority 32768 sys-id-ext 1)\n             Address     0011.bb0b.3600\n\nInterface  Role Sts Cost  Prio.Nbr Type\nFa0/14     Desg FWD 19    128.16   P2p\nFa0/17     Root FWD 19    128.19   P2p')],
        read: ['How to read it', T([['Part', 'Tells you'], ['`Root ID`', 'who the root is, the cost to it and through which port'], ['`Bridge ID`', 'the switch you are on'], ['`sys-id-ext 1`', 'the VLAN number, added to priority: 32768 + 1 = `32769`'], ['`Desg` / `Root` / `Altn`', 'port role'], ['`FWD` / `BLK`', 'port state'], ['`Prio.Nbr`', 'port priority and port number']]) +
          TIP('If it says `This bridge is the root`, you are on the root.')],
        timers: ['Timers', T([['Timer', 'Value', 'Meaning'], ['`Hello`', '2 seconds', 'how often a BPDU is sent'], ['`Max Age`', '20 seconds', 'if BPDUs stop this long, recalculate'], ['`Forward Delay`', '15 seconds', 'duration of each of listening and learning']])],
        ex: ['Solved example', P('Three switches with the same priority:') +
          T([['Switch', 'MAC'], ['`SW1`', '`0011.bb0b.3600`'], ['`SW2`', '`0019.569d.5700`'], ['`SW3`', '`000f.34ca.1000`']]) +
          OL(['The lowest MAC is `000f...`, so **SW3 is the root**.', 'The root port of `SW1` and `SW2` is their direct link to `SW3`.', 'On the `SW1`–`SW2` link, `SW1` has the lower MAC, so it is `designated` and `SW2` blocks (`Altn BLK`).'])],
      },
      cards: [['Command that shows spanning-tree?', 'show spanning-tree'], ['Where does 32769 come from?', '32768 + VLAN number 1'], ['Hello / Max Age / Forward Delay?', '2 / 20 / 15 seconds'], ['Altn BLK?', 'alternate port, blocked']],
      quiz: [['Priority shown in VLAN 10 without changes?', ['32778', '32768', '10'], '32768 + 10.'], ['Where does "This bridge is the root" appear?', ['on the root itself', 'on all switches', 'on the blocked one only'], '']],
    },
    's-02': {
      title: 'Lesson 21: PVST (a tree per VLAN)',
      secs: {
        what: ['CST and PVST', P('A loop can exist in one VLAN and not another. If `VLAN 10` uses one link between `SW1` and `SW2`, and `VLAN 20` spans the whole triangle, the loop is only in `VLAN 20`.') +
          T([['', '`CST` (802.1D)', '`PVST` (Cisco)'], ['Number of trees', 'one for all VLANs', 'one **per VLAN**'], ['root bridge', 'one', 'can differ per VLAN']]) +
          P('`PVST` is the default on Cisco switches. From `IOS 15.2(4)E` the default is `Rapid PVST+`.')],
        load: ['Why a different root per VLAN', P('If one switch is root for everything, one link is blocked in **all** VLANs and sits idle. Split the roots and every link serves a VLAN. This is `load balancing`.') +
          FIG(net(230, tri, [['SW1', 'SW2', ''], ['SW1', 'SW3', ''], ['SW2', 'SW3', '', true]]), 'VLAN 10, root SW1: the SW2–SW3 link is blocked') +
          FIG(net(230, tri, [['SW1', 'SW2', ''], ['SW1', 'SW3', '', true], ['SW2', 'SW3', '']]), 'VLAN 20, root SW2: the SW1–SW3 link is blocked')],
      },
      cards: [['CST?', 'one tree for all VLANs'], ['PVST?', 'a tree per VLAN'], ['Benefit of a different root per VLAN?', 'load balancing']],
      quiz: [['The CST standard?', ['802.1D', '802.1Q', '802.3'], '802.1Q is for trunks.'], ['A link blocked in VLAN 10?', ['may be forwarding in VLAN 20', 'is always blocked in all VLANs', 'is deleted'], 'Each VLAN has its own tree.']],
    },
    's-03': {
      title: 'Lesson 22: Port states',
      secs: {
        states: ['The states', P('Why is the switch LED amber for a while after plugging in? `spanning-tree` makes sure there is no loop before passing data.') +
          FIG(flow(['Blocking (up to 20s)', 'Listening (15s)', 'Learning (15s)', 'Forwarding']), 'a port\'s way to working') +
          T([['State', 'Passes data?', 'Learns MACs?', 'Duration'], ['`Blocking`', 'no', 'no', '20 seconds (`Max Age`)'], ['`Listening`', 'no', 'no', '15 seconds'], ['`Learning`', 'no', '**yes**', '15 seconds'], ['`Forwarding`', '**yes**', 'yes', 'ongoing']]) +
          L(['Only a **root** or **designated** port moves to `listening`.', 'A `non-designated` port stays `blocking`.', 'In every state the switch still receives `BPDU`s.'])],
        time: ['The arithmetic', T([['Case', 'Time'], ['port just connected', '15 + 15 = **30 seconds**'], ['port was blocked and the topology changed', '20 + 15 + 15 = **50 seconds**']]) +
          TIP('30 seconds is long: a PC may boot and ask for `DHCP` before the port works. The fix is `PortFast` (lesson 25).')],
        see: ['See it yourself', CODE('SW1# debug spanning-tree events\n00:14:57: STP: VLAN0001 Fa0/1 -> listening\n00:15:12: STP: VLAN0001 Fa0/1 -> learning\n00:15:27: STP: VLAN0001 Fa0/1 -> forwarding\nSW1# undebug all') +
          P('With `show spanning-tree vlan 1` you see `LIS`, then `LRN`, then `FWD`.')],
      },
      cards: [['Order of states?', 'blocking, listening, learning, forwarding'], ['Which state learns MACs but passes no data?', 'learning'], ['listening to forwarding?', '30 seconds'], ['blocking to forwarding?', '50 seconds']],
      quiz: [['In learning the switch?', ['only learns MACs', 'passes data', 'receives no BPDUs'], ''], ['Forward delay?', ['15 seconds', '2 seconds', '20 seconds'], '']],
    },
    's-04': {
      title: 'Lesson 23: Choosing the root bridge',
      secs: {
        check: ['Who is root now', CODE('SW1# show spanning-tree bridge detail\nVLAN0010\n  Bridge ID  Priority 32778  (priority 32768 sys-id-ext 10)\n             Address  5254.001a.935a') +
          P('If nothing was changed, the lowest `MAC` wins in **all** VLANs. Example: 3 switches, `VLAN 10, 20, 30`, `trunk` links, and `SW2` (`5254.0015.bc74`) is root for all. We want `SW1` for 10, `SW2` for 20 and `SW3` for 30.')],
        root: ['Method 1: root primary', CODE('SW1(config)# spanning-tree vlan 10 root primary\nSW2(config)# spanning-tree vlan 10 root secondary') +
          T([['Command', 'Resulting priority'], ['`root primary`', '`24576` (if the current root is lower, 4096 below it)'], ['`root secondary`', '`28672`']]) +
          P('The protocol has no "secondary root". It is just a priority below normal, so it comes second.') +
          CODE('SW1# show running-config | include priority\nspanning-tree vlan 10 priority 24576') +
          TIP('`root primary` calculates **once**, when you type it. A switch added later with a lower priority takes the root.')],
        prio: ['Method 2: priority by hand', CODE('SW2(config)# spanning-tree vlan 20 priority 0\nSW3(config)# spanning-tree vlan 30 priority 0') +
          L(['From `0` to `61440`.', 'Must be a multiple of **4096**.', '`priority 0` in VLAN 20 shows as `20`, since the VLAN number is added.', 'You can give a range: `spanning-tree vlan 10-30 priority 4096`.'])],
      },
      cards: [['root primary sets?', 'usually 24576'], ['root secondary?', '28672'], ['Priority multiples of?', '4096'], ['Lowest and highest priority?', '0 and 61440']],
      quiz: [['A valid priority value?', ['8192', '5000', '65535'], 'Multiples of 4096.'], ['Priority 0 on VLAN 30 shows as?', ['30', '0', '32798'], '0 + 30.'], ['Make SW1 root for VLAN 10?', ['spanning-tree vlan 10 root primary', 'spanning-tree root vlan 10', 'vlan 10 root SW1'], '']],
    },
    's-05': {
      title: 'Lesson 24: Calculating cost',
      secs: {
        cost: ['Cost', P('The path to the root is measured by `cost`: the lower the speed, the higher the cost.') +
          T([['Speed', '`Cost`'], ['10 Mbit', '100'], ['100 Mbit', '19'], ['1 Gbit', '4'], ['10 Gbit', '2']]) +
          P('The `BPDU` has a `root path cost` field. The root sends `0`, and each switch **adds the cost of the port it received on**. A switch does not know the network shape; it decides only from the BPDUs it receives (unlike `OSPF`, which has a full map).')],
        ex: ['A large example', FIG(net(330, { SW1: [180, 30], SW2: [60, 130], SW3: [300, 130], SW4: [60, 240], SW5: [300, 290] },
          [['SW1', 'SW2', '100M'], ['SW1', 'SW3', '10M', true], ['SW2', 'SW4', '100M'], ['SW4', 'SW3', '1G'], ['SW4', 'SW5', '100M'], ['SW3', 'SW5', '10M', true]]), 'SW1 is the root. Dashed = blocked') +
          T([['`SW`', 'Paths', 'Cost'], ['`SW2`', 'direct `19`', '**19**'], ['`SW4`', 'via SW2: `19+19=38`', '**38**'], ['`SW3`', 'direct `100`<br>via SW4: `38+4=42`', '**42**'], ['`SW5`', 'via SW4: `38+19=57`<br>via SW3: `42+100=142`', '**57**']]) +
          TIP('Direct is not always best: `SW3` goes around 3 links because their cost 42 is lower than 100.')],
        tie: ['When costs are equal', P('**Memorize** this order:') +
          OL(['Lowest `root Bridge ID` (who the root is).', 'Lowest `cost` to the root.', 'Lowest `Bridge ID` of the switch that **sent** the BPDU.', 'Lowest `port ID` of the **sender** (`port priority`, then port number).']) +
          P('Example: two links between `SW1` (root) and `SW2`. Cost and sender are the same, so it comes to port priority (default `128`) then the port number **on the SW1 side**. If `SW1` uses `Fa0/1` and `Fa0/2`, the link on `Fa0/1` wins and `SW2` blocks the other.') +
          CODE('SW1(config)# interface fa0/2\nSW1(config-if)# spanning-tree vlan 1 port-priority 64') +
          P('Now `SW2` picks the link on `Fa0/2`.')],
      },
      cards: [['Cost: 10M / 100M / 1G / 10G?', '100 / 19 / 4 / 2'], ['Tie-break order?', 'root ID, cost, sender bridge ID, sender port ID'], ['Default port priority?', '128'], ['What cost does the root send?', '0']],
      quiz: [['Path: 100M then 1G. Cost?', ['23', '119', '1100'], '19 + 4.'], ['Better to the root: direct 10M or two 100M links?', ['two 100M links (38)', 'direct (100)', 'both equal'], '38 is lower than 100.'], ['Where to change port priority so SW2 changes its root port?', ['on the upstream switch\'s port', 'on SW2 itself', 'on any switch'], 'The sender\'s port ID is compared.']],
    },
    's-06': {
      title: 'Lesson 25: PortFast',
      secs: {
        what: ['What it does', P('`PortFast` is for ports with **end devices** (PC, server, printer), not switches. It does two things:') +
          OL(['The port goes to `forwarding` at once, skipping `listening` and `learning`.', 'When it comes up or down the switch sends **no** `TCN`.']) +
          P('A `TCN` (`Topology Change Notification`) means "the network changed". Switches then age out the `MAC table` fast (`aging` drops from 300 to 15 seconds), causing `flooding`. A PC turning off and on does not justify that.')],
        cfg: ['Configuration', CODE('SW1(config)# interface fa0/1\nSW1(config-if)# spanning-tree portfast\n%Warning: portfast should only be enabled on ports connected to a single host...\n%Portfast has been configured on FastEthernet0/1 but will only\n have effect when the interface is in a non-trunking mode.') +
          P('Or for all access ports at once:') + CODE('SW1(config)# spanning-tree portfast default') +
          P('On newer IOS you may see `spanning-tree portfast edge`.') +
          TIP('⚠️ Do not enable it on a port to a switch or hub: it can cause a loop.')],
        ver: ['The difference', T([['Without PortFast', 'With it'], ['`Fa0/1 -> listening -> learning -> forwarding`', '`Fa0/1 ->jump to forwarding from blocking`'], ['30 seconds', 'immediately'], ['every unplug = `TCN`', 'no `TCN`']]) +
          CODE('SW1# show spanning-tree detail | include changes\n  Number of topology changes 6 last change occurred 00:01:12 ago')],
      },
      cards: [['PortFast on which ports?', 'ports with end devices'], ['Two benefits of PortFast?', 'immediate forwarding and no TCN'], ['Enable it everywhere?', 'spanning-tree portfast default'], ['TCN?', 'notice that the topology changed']],
      quiz: [['PortFast on a link between two switches?', ['No, possible loop', 'Yes', 'Yes if Gigabit'], ''], ['portfast default affects?', ['access ports', 'trunk ports', 'all ports'], '']],
    },
    's-07a': {
      title: 'Lesson 26, part 1: Rapid Spanning-Tree',
      secs: {
        why: ['Why', P('Routing protocols react to failures fast, while classic `STP` takes 30 to 50 seconds. `RSTP` (`Rapid Spanning-Tree`) is an **upgrade**, not a new invention: same root and cost idea, only faster.')],
        states: ['Only 3 states', T([['Classic', 'Rapid', 'Passes data?', 'Learns MACs?'], ['Blocking', '`Discarding`', 'no', 'no'], ['Listening', '`Discarding`', 'no', 'no'], ['Learning', '`Learning`', 'no', 'yes'], ['Forwarding', '`Forwarding`', 'yes', 'yes']])],
        roles: ['Roles', T([['Role', 'Meaning'], ['`Root`', 'best path to the root (as before)'], ['`Designated`', 'responsible for the link (as before)'], ['`Alternate`', 'backup path to the root through **another switch**'], ['`Backup`', 'backup for a designated port **on the same switch** and segment']]) +
          P('`Backup` is rare: it needs a `hub`. The switch hears its own BPDU come back on another port and knows both are on one segment.')],
        bpdu: ['The BPDU', L(['It is `version 2`, with all flags used (including the port role).', '**All** switches send it every `Hello` (2 seconds), not just the root.', 'It acts as a `keepalive`: if **3 in a row** are missed from a neighbor (6 seconds), it is considered down and MACs are flushed.', 'An `inferior BPDU` (worse) is accepted and acted on at once, without waiting for `Max Age`.'])],
      },
      cards: [['RSTP states?', 'discarding, learning, forwarding'], ['discarding combines?', 'blocking and listening'], ['Alternate vs Backup?', 'backup for the root port / for the designated port'], ['A neighbor is down after?', '3 missed BPDUs']],
      quiz: [['Port states in RSTP?', ['3', '4', '5'], ''], ['Who sends BPDUs in RSTP?', ['all switches', 'the root only', 'edge ports only'], '']],
    },
    's-07b': {
      title: 'Lesson 26, part 2: Where the speed comes from',
      secs: {
        links: ['Link types', T([['Type', 'When', 'Fast?'], ['`Edge`', 'a port with `portfast` (end device)', 'immediate forwarding'], ['`Point-to-point` (`P2p`)', 'full duplex between two switches', 'with sync'], ['`Shared` (`Shr`)', 'half duplex (hub)', 'no, like classic']])],
        sync: ['The sync mechanism', P('Instead of waiting for timers, the two switches **negotiate**:') +
          FIG(flow(['SW1 sends a Proposal', 'SW2 blocks its non-edge ports', 'SW2 sends an Agreement', 'SW1 and SW2 link: Forwarding', 'SW2 repeats it with SW3 and SW4']), 'the handshake moves from the root downward') +
          P('The switch **temporarily** blocks what is below it to guarantee no loop, then opens the upward link at once.')],
        fail: ['When a link fails', P('If the `root port` goes down and you have an `alternate`, it becomes root port **at once**. In classic STP you had to enable `UplinkFast` yourself; here it is built in.')],
        tc: ['Topology changes', L(['It counts as a change **only** when a non-edge port enters `forwarding`. A link going down alone is not a change.', 'The switch starts a `TC While` timer (twice the hello) and flushes MACs learned on those ports.', 'It sends BPDUs with the `TC bit`; neighbors flush and pass it on.', 'The news spreads at once, without first going up to the root as in classic STP.'])],
        compat: ['With classic STP', P('`RSTP` and classic `STP` work together, but on that link it falls back to slow (listening and learning).')],
      },
      cards: [['The two sync messages?', 'Proposal and Agreement'], ['P2p means?', 'full duplex'], ['Shr means?', 'half duplex'], ['Edge port?', 'a port with portfast']],
      quiz: [['RSTP is faster because of?', ['proposal and agreement negotiation', 'shorter timers', 'no root'], ''], ['A half duplex link is?', ['Shared', 'Point-to-point', 'Edge'], '']],
    },
    's-08': {
      title: 'Lesson 27: Configuring Rapid PVST',
      secs: {
        cfg: ['Configuration', CODE('SW1(config)# spanning-tree mode rapid-pvst\nSW2(config)# spanning-tree mode rapid-pvst\nSW3(config)# spanning-tree mode rapid-pvst') +
          P('One command. `rapid-pvst` means a `rapid` tree per VLAN.')],
        debug: ['Watch the sync', P('Shut the ports on `SW1`, run `debug spanning-tree events` on all three, then enable a port:') +
          CODE('SW1# RSTP(1): Fa0/14 is now designated\nSW1# RSTP(1): transmitting a proposal on Fa0/14\nSW2# RSTP(1): updt roles, received superior bpdu on Fa0/14\nSW2# RSTP(1): Fa0/14 is now root port\nSW2# RSTP(1): transmitting an agreement on Fa0/14\nSW1# RSTP(1): received an agreement on Fa0/14\nSW2# RSTP(1): transmitting a proposal on Fa0/16\nSW3# RSTP(1): transmitting an agreement on Fa0/16') +
          TIP('`debug spanning-tree bpdu` shows the BPDUs. To read their content use `Wireshark`. When done: `undebug all`.')],
        ver: ['Verify', CODE('SW3# show spanning-tree\nVLAN0001\n  Spanning tree enabled protocol rstp\n  Root ID    Priority 4097\n             Address  0011.bb0b.3600\n             Cost     19\n\nInterface  Role Sts Cost  Prio.Nbr Type\nFa0/14     Root FWD 19    128.14   P2p\nFa0/16     Altn BLK 19    128.16   P2p') +
          P('`protocol rstp` (classic showed `ieee`). `show` still prints `BLK` for a blocked port.')],
        cases: ['Experiments', T([['Experiment', 'What you see'], ['a `hub` between SW2 and SW3 with two links', 'on SW2 one port `Desg`, the other `Back BLK`, type `Shr`, cost `100`'], ['shut SW3\'s root port', 'the alternate becomes root port at once'], ['shut the SW1–SW2 link', 'SW2 briefly thinks it is root, until a better BPDU arrives from SW3'], ['SW2 back to `mode pvst`', 'neighbors show `P2p Peer(STP)` and the link goes through listening and learning']])],
        edge: ['Edge ports', P('A PC port without `portfast` keeps sending `proposal` to the PC with no answer, and only forwards after the timers. Fix:') +
          CODE('SW2(config)# interface fa0/2\nSW2(config-if)# spanning-tree portfast\nSW2# show spanning-tree | begin Interface\nFa0/2   Desg FWD 19   128.4   P2p Edge') +
          TIP('If an `edge port` receives a `BPDU`, it loses edge status and behaves normally.')],
      },
      cards: [['Command to run RSTP?', 'spanning-tree mode rapid-pvst'], ['Peer(STP)?', 'the neighbor runs classic STP'], ['Back BLK?', 'backup port, blocked'], ['No portfast in RSTP?', 'the port waits for the timer']],
      quiz: [['In rapid-pvst, show spanning-tree prints protocol?', ['rstp', 'ieee', 'pvst'], ''], ['A sign there is a hub?', ['type Shr', 'type P2p Edge', 'Peer(STP)'], 'Half duplex.']],
    },
    's-09': {
      title: 'Lesson 28: BPDU Guard',
      secs: {
        why: ['The danger', P('A switch accepts `BPDU`s on any port. Someone on a PC port can run a tool that sends a BPDU with a better `Bridge ID` and become the **root**. Connected to two switches, traffic passes through them and they can read it (`man in the middle`).') +
          FIG(flow(['Attacker PC sends a better BPDU', 'BPDU Guard on the port', 'Port goes err-disabled']), 'the port shuts as soon as it receives a BPDU')],
        cfg: ['Configuration', P('On one port:') + CODE('SW2(config)# interface fa0/2\nSW2(config-if)# spanning-tree bpduguard enable') +
          P('Or on all `PortFast` ports (best):') + CODE('SW2(config)# spanning-tree portfast default\nSW2(config)# spanning-tree portfast bpduguard default') +
          TIP('Put it on end device ports only, **not** on links between switches.')],
        err: ['When it triggers', CODE('%SPANTREE-2-BLOCK_BPDUGUARD: Received BPDU on port Fa0/16 with BPDU Guard enabled. Disabling port.\n%PM-4-ERR_DISABLE: bpduguard error detected on Fa0/16, putting Fa0/16 in err-disable state') +
          P('To recover, **remove the cause first** (the device or switch sending BPDUs), then:') +
          CODE('SW2(config)# interface fa0/16\nSW2(config-if)# shutdown\nSW2(config-if)# no shutdown') +
          P('To have it recover by itself after a while: `errdisable recovery cause bpduguard`.')],
        ver: ['Verify', CODE('SW2# show spanning-tree summary\nSwitch is in pvst mode\nPortfast Default             is enabled\nPortFast BPDU Guard Default  is enabled')],
      },
      cards: [['What does BPDU Guard do?', 'shuts the port if it receives a BPDU'], ['State afterwards?', 'err-disabled'], ['Recover the port?', 'remove the cause, then shutdown and no shutdown'], ['Enable on all PortFast ports?', 'spanning-tree portfast bpduguard default']],
      quiz: [['A BPDU Guard port receives a BPDU?', ['err-disabled', 'just blocking', 'becomes root port'], ''], ['Where to put it?', ['end device ports', 'trunks between switches', 'root ports'], '']],
    },
    'exam-7': {
      title: 'Exam 7: Spanning-Tree',
      q: `
spanning-tree prevents | layer 2 loops | routing loops | duplicate IPs
An Ethernet frame has no | TTL | Source MAC | FCS
Bridge ID | Priority + MAC | IP + MAC | Port + VLAN
The root is | the lowest Bridge ID | the highest Bridge ID | the biggest switch
Default priority | 32768 | 4096 | 128
Default priority shown for VLAN 20 | 32788 | 32768 | 20
Priority multiples of | 4096 | 1024 | 1000
root primary usually sets | 24576 | 28672 | 0
Cost of 100 Mbit | 19 | 4 | 100
Cost of 1 Gbit | 4 | 19 | 1
Cost of a path 1G then 10M | 104 | 23 | 14
A port learns MACs but passes no data | learning | listening | blocking
Longest time from blocking to forwarding | 50 seconds | 30 seconds | 15 seconds
Hello time | 2 seconds | 15 seconds | 20 seconds
PVST means | a tree per VLAN | one tree for all | a tree per port
PortFast goes on | end device ports | links between switches | root ports
RSTP merges blocking and listening into | discarding | learning | disabled
Backup for the root port in RSTP | alternate | backup | designated
RSTP command | spanning-tree mode rapid-pvst | spanning-tree rstp enable | vtp mode rapid
BPDU Guard receiving a BPDU | err-disabled | forwarding | listening`,
      task: '3 switches in a triangle with Gigabit links. MACs: SW1 = 00aa, SW2 = 00bb, SW3 = 00cc. Write the root and port roles with no changes, then the commands that make SW3 the root for VLAN 1 and SW2 the backup, and enable RSTP and PortFast with BPDU Guard.',
      answer: 'No changes: SW1 is root (its ports designated), SW2 and SW3 have their root port toward SW1, on SW2–SW3: SW2 designated and SW3 alternate. Commands: SW3: spanning-tree vlan 1 root primary > SW2: spanning-tree vlan 1 root secondary > on all three: spanning-tree mode rapid-pvst > spanning-tree portfast default > spanning-tree portfast bpduguard default',
    },
  };
};
