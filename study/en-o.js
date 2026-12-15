// English text for content-o.js (Network Design, Automation, Cloud). Keyed by page id and section id.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => {
  const DRILL = (question, answer) => P(`✏️ **Try it:** ${question}`) + `<details><summary>Answer</summary>${P(answer)}</details>`;

  return {
    'o-01': {
      title: 'Lesson 131: Campus Network Design',
      secs: {
        why: ['The idea', P('A big network (a building or a university) is split into layers, each with its own job. It makes growth and troubleshooting easier.')],
        three: ['Three layers', FIG(flow(['Core: fast transport between buildings', 'Distribution: routing, policies, aggregation', 'Access: users, APs and phones']), '') +
          T([['Layer', 'What it does'], ['`Access`', 'connects devices, `PoE`, `port security`, VLANs'], ['`Distribution`', 'aggregates the access layer, `Layer 3`, ACLs, QoS'], ['`Core`', 'the fastest transport possible, with no policies to slow it']])],
        two: ['Collapsed Core (two layers)', P('In small networks the core is merged with the distribution into one layer. That is `2-tier` or `collapsed core`.') +
          T([['', '3-tier', '2-tier'], ['Used for', 'many buildings', 'one or a small building'], ['Cost', 'higher', 'lower']])],
        red: ['Redundancy', L(['At least two devices per layer, and each access switch connects to the distribution with two links.', '`STP`, `EtherChannel` or routing prevent loops.', '`HSRP` for the gateway.']) +
          DRILL('A small office with 50 devices. A 2-tier or 3-tier design?', '`2-tier`: there is no need for a separate core layer.')],
      },
      cards: [['The layers?', 'Access, Distribution, Core'], ['What does the core do?', 'fast transport only'], ['Collapsed core?', 'core and distribution together'], ['Where is PoE?', 'in the access layer']],
      quiz: [['Routing and ACLs live in?', ['the distribution', 'the access', 'the core'], 'The aggregation point.'], ['A small network?', ['2-tier', '3-tier', 'no layers'], 'A collapsed core.'], ['The core must be?', ['fast with no policies', 'full of ACLs', 'connect the users'], 'Policies belong in the distribution.']],
    },
    'o-02': {
      title: 'Lesson 132: Spine and Leaf',
      secs: {
        why: ['The problem', P('Data centers carry a lot of traffic **between servers** (`east-west`), more than traffic in and out (`north-south`). The traditional 3-tier design creates a bottleneck.')],
        design: ['The design', FIG(flow(['Spine 1 and Spine 2', 'every Leaf connects to every Spine', 'Leaf 1 ... Leaf N', 'the servers']), '') +
          L(['Every `leaf` connects to **every** `spine`.', 'No leaf to leaf and no spine to spine.', 'Servers connect to the leaf only.'])],
        why2: ['The benefits', T([['Benefit', 'Why'], ['`Predictable`', 'any server to any server: leaf, spine, leaf (2 hops)'], ['`Scalable`', 'need capacity? Add a spine. Need ports? Add a leaf'], ['`No STP`', 'it uses routing and `ECMP` to spread across all paths'], ['`Low latency`', 'a fixed hop count']]) +
          DRILL('You want more ports for servers. What do you add?', 'A new `leaf`, connected to every spine.')],
      },
      cards: [['east-west?', 'traffic between servers'], ['Every leaf connects to?', 'every spine'], ['A server connects to?', 'a leaf'], ['The hop count?', 'fixed']],
      quiz: [['Servers connect to?', ['a leaf', 'a spine', 'both'], 'Spines are for leaves only.'], ['Spine to spine?', ['none', 'present', 'optional'], 'No links within the same layer.'], ['For capacity?', ['add a spine', 'add a server', 'add a VLAN'], 'Scalable.']],
    },
    'o-03': {
      title: 'Lesson 133: Introduction to SDN',
      secs: {
        planes: ['The three planes', T([['The plane', 'What it does', 'Example'], ['`Data plane`', 'actually forwards the packets', 'forwarding'], ['`Control plane`', 'decides the path', 'OSPF, STP'], ['`Management plane`', 'manages the device', 'SSH, SNMP']]) +
          P('In a traditional network every device has its own control plane.')],
        sdn: ['SDN', P('In `SDN` (`Software-Defined Networking`) the control plane moves to a **central controller**. The devices only forward.') +
          FIG(flow(['Applications', 'SDN Controller (Control plane)', 'Switches and Routers (Data plane)']), '')],
        api: ['The APIs', T([['Direction', 'Between', 'Examples'], ['`Northbound`', 'Applications and Controller', 'REST API'], ['`Southbound`', 'Controller and the devices', 'OpenFlow, NETCONF, SNMP, CLI']]) +
          TIP('Remember: the applications are **above** the controller (north), the **devices** are below (south).')],
        why: ['Why SDN', L(['Central management: change a policy once.', 'Automation instead of the CLI on every device.', 'A complete view of the network.']) +
          DRILL('A REST API between the app and the controller: northbound or southbound?', '`northbound`.')],
      },
      cards: [['SDN?', 'a central control plane'], ['Northbound?', 'applications to the controller'], ['Southbound?', 'controller to the devices'], ['Data plane?', 'forwarding']],
      quiz: [['The controller represents?', ['the control plane', 'the data plane', 'the management plane'], 'The decision is central.'], ['OpenFlow?', ['southbound', 'northbound', 'eastbound'], 'Toward the devices.'], ['A REST API is usually?', ['northbound', 'southbound', 'OSPF'], 'For applications.']],
    },
    'o-04': {
      title: 'Lesson 134: OpenDaylight and Controllers',
      secs: {
        odl: ['OpenDaylight', P('`OpenDaylight` is an **open-source** controller from the `Linux Foundation`. It is modular, supports many protocols (`OpenFlow`, `NETCONF`, `BGP`...) and has a `northbound REST API`.')],
        cisco: ['Other controllers', T([['Name', 'Use'], ['`Cisco DNA Center`', 'the campus: management and automation (SD-Access)'], ['`Cisco APIC`', 'the data center (ACI)'], ['`OpenDaylight`', 'open source, a base for other solutions']])],
        model: ['How it works', OL(['The app asks (through REST), for example: "open traffic between A and B".', 'The controller turns the request into configuration.', 'It sends it to the devices through the southbound side.']) +
          TIP('OpenDaylight is rarely what you work with in the CCNA: what matters is understanding the role of the controller.') +
          DRILL('Which Cisco controller is for the campus?', '`DNA Center`.')],
      },
      cards: [['OpenDaylight?', 'an open-source controller'], ['DNA Center?', 'the campus controller'], ['APIC?', 'the data center controller']],
      quiz: [['OpenDaylight?', ['open source', 'Cisco only', 'a protocol'], 'Linux Foundation.'], ['The campus controller?', ['DNA Center', 'APIC', 'NTP'], 'Cisco.'], ['The controller sends with?', ['a southbound API', 'a northbound API', 'HTTP only'], 'To the devices.']],
    },
    'o-05': {
      title: 'Lesson 135: Cisco SD-Access',
      secs: {
        what: ['The idea', P('`SD-Access` is a Cisco solution for the campus. You define a **policy** (who can reach what) in one place, and the network applies it automatically. The center is `DNA Center`.')],
        fabric: ['The Fabric', T([['Part', 'What it is'], ['`Underlay`', 'the physical network (routers and switches with IP)'], ['`Overlay`', 'a virtual network on top, using `VXLAN`'], ['`Fabric edge`', 'the access switch'], ['`Control plane node`', 'knows where every device is (`LISP`)'], ['`Border node`', 'the gateway to the outside']])],
        policy: ['The policy', P('Instead of complex IP-based ACLs, devices are placed in **groups** (`SGT` from `TrustSec`) and the policy says "group A may talk to B". If the device moves, the policy follows it.') +
          TIP('`Intent-based networking`: you state the goal ("guests must not reach the servers") and the system turns it into configuration.')],
      },
      cards: [['SD-Access?', 'a Cisco campus solution'], ['The controller?', 'DNA Center'], ['The overlay uses?', 'VXLAN'], ['The policy follows?', 'the group (SGT)']],
      quiz: [['The overlay uses?', ['VXLAN', 'OSPF', 'STP'], 'A tunnel on top of the underlay.'], ['The controller?', ['DNA Center', 'OpenDaylight', 'WLC'], 'Cisco.'], ['The underlay?', ['the physical network', 'the virtual network', 'the cloud'], 'With IP.']],
    },
    'o-06': {
      title: 'Lesson 136: Data Models and Data Structures',
      secs: {
        why: ['Why', P('For programs to talk to devices we must agree on the **shape of the data**. APIs exchange data in fixed formats.')],
        formats: ['The three formats', CODE('JSON:  {"name": "R1", "ports": ["g0/0", "g0/1"], "up": true}\n\nXML:   <device><name>R1</name><up>true</up></device>\n\nYAML:  name: R1\n       ports:\n         - g0/0\n         - g0/1') +
          T([['Format', 'Note'], ['`JSON`', 'the most common in REST, simple'], ['`XML`', 'tags, used by `NETCONF`'], ['`YAML`', 'readable, used by `Ansible`']])],
        json: ['The parts of JSON', T([['Type', 'Example'], ['`Key-value`', '`"name": "R1"`'], ['`Object`', '`{ ... }` a group of key-values'], ['`Array`', '`[ ... ]` a list'], ['The values', 'string, number, `true/false`, `null`']]) +
          TIP('A string goes in `"` and so does the key. An array uses `[ ]` and an object uses `{ }`.')],
        yang: ['YANG', P('`YANG` is a language that describes the **structure** of the data (what you can configure on a device and its types). The data model is like the "template", and the real data is in JSON or XML.') +
          DRILL('Is `{"vlan": 10, "name": "Sales"}` an object or an array?', 'An `object`: it is inside `{ }` and holds key-values.')],
      },
      cards: [['JSON?', 'key-value inside { }'], ['An array?', '[ ]'], ['YAML?', 'for Ansible'], ['YANG?', 'describes the data structure']],
      quiz: [['An array in JSON?', ['[ ]', '{ }', '< >'], 'A list.'], ['NETCONF uses?', ['XML', 'YAML', 'CSV'], 'With YANG.'], ['YANG?', ['a data model', 'a protocol', 'an OS'], 'It describes the structure.']],
    },
    'o-07': {
      title: 'Lesson 137: Introduction to REST APIs',
      secs: {
        what: ['The idea', P('A `REST API` lets a program talk to a system (a controller or a device) over `HTTP`, exchanging data in JSON.')],
        methods: ['The HTTP methods', T([['Method', 'CRUD', 'What it does'], ['`GET`', 'Read', 'read'], ['`POST`', 'Create', 'create something new'], ['`PUT`', 'Update', 'replace completely'], ['`PATCH`', 'Update', 'change a part'], ['`DELETE`', 'Delete', 'remove']])],
        codes: ['Response codes', T([['Code', 'Meaning'], ['`200`', 'OK'], ['`201`', 'created'], ['`204`', 'OK with no content'], ['`400`', 'bad request'], ['`401`', 'not logged in'], ['`403`', 'no permission'], ['`404`', 'not found'], ['`500`', 'a server fault']]) +
          TIP('`2xx` is success, `4xx` is your mistake, `5xx` is the server mistake.')],
        ex: ['An example', CODE('GET https://controller/api/v1/devices\nAuthorization: Bearer <token>\n\n200 OK\n{ "devices": [ {"name": "R1"}, {"name": "R2"} ] }') +
          P('It uses a `URI` to name the resource, and it is **stateless**: each request stands alone.') +
          DRILL('You want to delete a VLAN: which method?', '`DELETE`.')],
      },
      cards: [['CRUD?', 'Create, Read, Update, Delete'], ['GET?', 'read'], ['POST?', 'create'], ['404?', 'not found']],
      quiz: [['Creating something new?', ['POST', 'GET', 'DELETE'], 'Create.'], ['401?', ['not logged in', 'not found', 'a server fault'], 'Authentication.'], ['REST depends on?', ['HTTP', 'SSH', 'SNMP'], 'Usually with JSON.']],
    },
    'o-08': {
      title: 'Lesson 138: Device Programmability',
      secs: {
        why: ['The problem', P('The CLI is manual and repetitive: the same command on 100 devices. The fix: program the devices through APIs instead of typing CLI.')],
        proto: ['The management protocols', T([['Protocol', 'Runs on', 'The data'], ['`NETCONF`', 'SSH port 830', 'XML'], ['`RESTCONF`', 'HTTPS', 'JSON or XML'], ['`gNMI`', 'gRPC', 'protobuf']]) +
          P('The first two use `YANG` models, with operations like `get` and `edit-config`.')],
        py: ['Python', CODE('import requests\nr = requests.get("https://r1/restconf/data/interfaces",\n                 headers={"Accept": "application/yang-data+json"},\n                 auth=("admin", "pass"), verify=False)\nprint(r.json())') +
          P('A simple script that reads the interfaces. The same idea repeats across any number of devices.')],
        tele: ['Telemetry', P('Instead of asking the device again and again (`SNMP polling`), the device **pushes** data to the server continuously (`streaming telemetry`): faster and more accurate.') +
          DRILL('The difference between NETCONF and RESTCONF?', '`NETCONF` runs on SSH with XML. `RESTCONF` runs on HTTP with JSON or XML.')],
      },
      cards: [['NETCONF?', 'SSH 830 and XML'], ['RESTCONF?', 'HTTP and JSON/XML'], ['Both use?', 'YANG'], ['telemetry?', 'the device pushes the data']],
      quiz: [['NETCONF uses?', ['XML', 'JSON only', 'CSV'], 'Over SSH.'], ['RESTCONF runs on?', ['HTTPS', 'SSH', 'SNMP'], 'Like REST.'], ['Streaming telemetry?', ['the device sends', 'the server asks', 'manual'], 'Push.']],
    },
    'o-09': {
      title: 'Lesson 139: Configuration Management Tools and Version Control',
      secs: {
        why: ['The idea', P('Instead of configuring each device by hand, you write the wanted configuration in a file and the tool applies it to everything: a **consistent and repeatable** result.')],
        tools: ['The tools', T([['Tool', 'Style', 'Language', 'Agent?'], ['`Ansible`', 'Push', 'YAML (playbooks)', 'no (it uses SSH)'], ['`Puppet`', 'Pull', 'manifests (DSL)', 'yes'], ['`Chef`', 'Pull', 'Ruby (recipes)', 'yes']]) +
          TIP('`Ansible` is simpler and the most popular in networking, because network devices have no place to install an agent.')],
        git: ['Git', P('`Git` is a **version control** system: it keeps the history of every change to your files, so you can go back to any version and work as a team.') +
          T([['Command', 'What it does'], ['`git init`', 'start a new repo'], ['`git add`', 'stage the change'], ['`git commit`', 'save a version'], ['`git branch`', 'a separate branch'], ['`git merge`', 'merge a branch'], ['`git push / pull`', 'upload / download from the server (GitHub)']]) +
          DRILL('Why store configs in Git?', 'So we know who changed what and when, and can go back to an old version if something breaks.')],
      },
      cards: [['Ansible?', 'Push, YAML, no agent'], ['Puppet and Chef?', 'Pull, with an agent'], ['Git?', 'version control'], ['commit?', 'saves a version']],
      quiz: [['Does Ansible need an agent?', ['no', 'yes', 'sometimes'], 'It uses SSH.'], ['Pull means?', ['the device pulls the config', 'the server pushes', 'manual'], 'Puppet and Chef.'], ['git commit?', ['saves a version', 'uploads', 'deletes'], 'Locally.']],
    },
    'o-10': {
      title: 'Lesson 140: Introduction to Cloud Computing',
      secs: {
        what: ['The idea', P('The `cloud` means renting resources (servers, storage, network) from a provider over the Internet and paying for what you use, instead of buying hardware.')],
        nist: ['The five characteristics (NIST)', L(['`On-demand self-service`: you ask for it yourself, instantly.', '`Broad network access`: from anywhere and any device.', '`Resource pooling`: resources shared between customers.', '`Rapid elasticity`: scale up and down quickly.', '`Measured service`: you pay by usage.'])],
        models: ['Service models', T([['Model', 'You manage', 'The provider manages', 'Example'], ['`IaaS`', 'the OS and applications', 'the hardware and virtualization', 'a virtual server'], ['`PaaS`', 'the application', 'everything below', 'a runtime platform'], ['`SaaS`', 'nothing', 'everything', 'Gmail, Office 365']])],
        deploy: ['Deployment types', T([['Type', 'The idea'], ['`Public`', 'the provider shares it among customers'], ['`Private`', 'for one organization'], ['`Hybrid`', 'a mix of public and private'], ['`Community`', 'shared by organizations with the same needs']]) +
          DRILL('A company uses Gmail. Is that IaaS, PaaS or SaaS?', '`SaaS`: a ready-made application.')],
      },
      cards: [['IaaS?', 'infrastructure (a virtual server)'], ['PaaS?', 'a platform'], ['SaaS?', 'a ready application'], ['Hybrid?', 'public + private']],
      quiz: [['Gmail?', ['SaaS', 'IaaS', 'PaaS'], 'A ready application.'], ['Rapid elasticity?', ['scale up and down quickly', 'pay by usage', 'from anywhere'], 'Flexible resources.'], ['A public cloud?', ['shared among customers', 'for one organization', 'a mix'], 'A provider.']],
    },
    'o-11': {
      title: 'Lesson 141: Compute Virtualization: VMs and Containers',
      secs: {
        hyp: ['Virtualization', P('Instead of one physical machine per server, one machine runs many **virtual servers**. The software that does it is the `hypervisor`.') +
          T([['Type', 'Runs', 'Example'], ['`Type 1`', 'directly on the hardware (bare metal)', 'ESXi, Hyper-V'], ['`Type 2`', 'on top of an operating system', 'VirtualBox, VMware Workstation']])],
        vm: ['VM', P('Each `VM` has its own full `OS`. It is very isolated, but heavy and slow to start.')],
        cont: ['Containers', P('A `container` shares the operating system **kernel** with others, so it is light and starts in seconds. It packs the application with only what it needs. The best known is `Docker`, and `Kubernetes` manages them.') +
          T([['', 'VM', 'Container'], ['`OS`', 'full per VM', 'shares the kernel'], ['Size', 'GBs', 'MBs'], ['Startup', 'minutes', 'seconds'], ['Isolation', 'stronger', 'lighter']])],
        lab: ['Exercise', DRILL('You need to run 50 small copies of the same application quickly. A VM or a container?', 'A `container`: lighter and faster to start.')],
      },
      cards: [['hypervisor?', 'runs VMs'], ['Type 1?', 'directly on the hardware'], ['A container shares?', 'the kernel'], ['Docker?', 'containers']],
      quiz: [['The lighter one?', ['container', 'VM', 'both'], 'It shares the kernel.'], ['ESXi?', ['Type 1', 'Type 2', 'a container'], 'Bare metal.'], ['A VM has?', ['a full OS', 'a shared kernel', 'no OS'], 'It is isolated.']],
    },
    'o-12': {
      title: 'Lesson 142: Connecting to the Cloud',
      secs: {
        why: ['The problem', P('A company needs to connect its network to the cloud. There is more than one way, and the choice depends on security, speed and cost.')],
        ways: ['The ways', T([['Way', 'Pros', 'Cons'], ['`Internet` (plain)', 'cheap and easy', 'not guaranteed or secure'], ['`Internet VPN` (IPsec)', 'encrypted and cheap', 'Internet speed varies'], ['`Private WAN` (MPLS/Metro)', 'guaranteed quality', 'expensive'], ['`Direct connection`', 'a private line to the provider: steady speed and low latency', 'the most expensive']]) +
          TIP('Examples of a direct line: `AWS Direct Connect` and `Azure ExpressRoute`.')],
        sdwan: ['SD-WAN', P('It manages the branches and the cloud with a central policy, and picks the best link (Internet or MPLS) for each application automatically. It saves money and speeds up access to the cloud.')],
        sec: ['Security', L(['Encrypt the traffic (IPsec).', 'Security in the cloud is a shared responsibility between you and the provider.', 'Control who can reach what.']) +
          DRILL('You want a steady-speed, low-latency link to the cloud and you have the budget. The best choice?', '`Direct connection` (like Direct Connect or ExpressRoute).')],
      },
      cards: [['Direct connection?', 'a private line to the cloud'], ['Internet VPN?', 'IPsec over the Internet'], ['SD-WAN?', 'picks the best link'], ['Security?', 'a shared responsibility']],
      quiz: [['The cheapest?', ['Internet VPN', 'Direct connection', 'MPLS'], 'Over the Internet.'], ['ExpressRoute?', ['Direct connection', 'VPN', 'SD-WAN'], 'Azure.'], ['SD-WAN does?', ['picks the best link', 'only encrypts', 'acts as a switch'], 'With a central policy.']],
    },
  };
};
