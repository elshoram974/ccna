// English text for content-0.js (Introduction). Keyed by page id and section id.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => {
  const DRILL = (question, answer) => P(`✏️ **Try it:** ${question}`) + `<details><summary>Answer</summary>${P(answer)}</details>`;

  return {
    '00-1': {
      title: 'Introduction 1: What is Networking',
      secs: {
        what: ['The idea', P('A `network` is devices connected to each other to exchange data: computers, phones, printers, servers. Whenever you open a website or send a message, you are using a network.')],
        kinds: ['Types of networks', T([['Type', 'Range', 'Example'], ['`PAN`', 'around you', 'a phone and a Bluetooth headset'], ['`LAN`', 'a building or an office', 'the company or home network'], ['`MAN`', 'a city', 'a university network with its branches'], ['`WAN`', 'cities and countries', 'the Internet']])],
        parts: ['Who is in it', T([['Device', 'Its role'], ['`Host` / `End device`', 'the device a user uses'], ['`Switch`', 'connects devices inside one network'], ['`Router`', 'connects networks to each other'], ['`Firewall`', 'protects the network'], ['`Access Point`', 'connects devices wirelessly']]) +
          TIP('The `ISP` is the company that connects you to the Internet.') +
          DRILL('Is your home network a LAN or a WAN?', 'A `LAN`: its range is small. The Internet is the WAN.')],
      },
      cards: [['LAN?', 'a building network'], ['WAN?', 'a wide network'], ['Switch?', 'connects inside the network'], ['Router?', 'connects between networks']],
      quiz: [['A router connects?', ['networks to each other', 'only device to device', 'cable to cable'], 'It also gets you to the Internet.'], ['The Internet is a?', ['WAN', 'LAN', 'PAN'], 'A wide network.'], ['A host is?', ['a user device', 'a cable', 'a protocol'], 'Like a laptop.']],
    },
    '00-2': {
      title: 'Introduction 2: How to Study Cisco and Networking',
      secs: {
        truth: ['The first truth', P('Networking is **practical**. If you only read, you will forget. If you try it with your own hands, you will understand and remember.')],
        plan: ['The method', OL(['Understand the idea with a drawing before the commands.', 'Type the command yourself in a **lab**.', 'Break something and fix it: that is where you learn most.', 'Come back to the lesson after a day and after a week (spaced review).', 'Solve questions every day, even a few.'])],
        path: ['The path', T([['Certification', 'Level'], ['`CCNA`', 'the foundation: complete networking'], ['`CCNP`', 'a specialty: enterprise or security...'], ['`CCIE`', 'expert']]) +
          TIP('One hour every day beats 7 hours in one day.')],
      },
      cards: [['The best way?', 'theory + lab'], ['Review?', 'after a day and a week'], ['After CCNA?', 'CCNP']],
      quiz: [['Better?', ['an hour a day', '7 hours once', 'only before the exam'], 'Consistency.'], ['A lab helps?', ['it fixes the understanding', 'it slows you down', 'not important'], 'Try it by hand.'], ['Before the commands?', ['understand the idea', 'memorize', 'ignore'], 'With a drawing.']],
    },
    '00-3': {
      title: 'Introduction 3: How to Study for the CCNA Exam',
      secs: {
        exam: ['The exam', P('The exam is called `200-301`. It lasts about **120 minutes** with 100 to 120 questions: multiple choice, drag and drop, and `simlet` questions on a virtual device.') +
          TIP('Cisco does not officially publish the passing score. The commonly quoted figure is about 825 out of 1000.')],
        topics: ['The topic weights', T([['Topic', 'Weight'], ['`Network Fundamentals`', '20%'], ['`Network Access`', '20%'], ['`IP Connectivity`', '25%'], ['`IP Services`', '10%'], ['`Security Fundamentals`', '15%'], ['`Automation and Programmability`', '10%']]) +
          P('`IP Connectivity` is the biggest: routing, OSPF and subnetting.')],
        plan: ['Your plan', OL(['Finish the lessons in order.', 'After each unit, take its exam.', 'Review the cards.', 'Two weeks before the exam: timed practice exams.', 'Practice subnetting until it is fast.'])],
      },
      cards: [['The exam code?', '200-301'], ['Its length?', 'about 120 minutes'], ['The biggest topic?', 'IP Connectivity 25%']],
      quiz: [['The biggest weight?', ['IP Connectivity', 'IP Services', 'Automation'], '25%.'], ['The exam code?', ['200-301', '100-105', '300-410'], 'CCNA.'], ['Before the exam?', ['practice exams', 'nothing', 'only sleep'], 'Timed.']],
    },
    '00-4': {
      title: 'Introduction 4: How to Take Networking Notes',
      secs: {
        why: ['Why write', P('Writing by hand makes you **understand**, not copy. If you wrote it in your own words, you understood it.')],
        how: ['How', L(['Write in your words, do not copy.', 'Always draw the topology.', 'Make a table of commands: the command and what it does.', 'Write down what confused you or what you got wrong.', 'One page per big topic (a cheat sheet).']) +
          TIP('This site has highlighting and notes under every part, use them.')],
        lab: ['Lab notes', P('After every lab write: what the topology was, which commands you ran, what worked and what did not. That is your reference before the exam.') +
          DRILL('What do you write after a failed lab?', 'What the mistake was, how you found it, and how you fixed it.')],
      },
      cards: [['The best notes?', 'in your words with drawings'], ['Lab notes?', 'the topology and the commands'], ['Mistakes?', 'write them down']],
      quiz: [['Copying is?', ['weaker than writing in your words', 'better', 'the same'], 'You do not understand.'], ['Drawings?', ['always important', 'not needed', 'for beginners only'], 'The topology.'], ['A failed lab?', ['write up the lesson', 'delete it', 'ignore it'], 'The best source of learning.']],
    },
    '00-5': {
      title: 'Introduction 5: Lab Equipment',
      secs: {
        sim: ['Simulators (free or cheap)', T([['Tool', 'Notes'], ['`Packet Tracer`', 'free from Cisco, easy, suited to the CCNA'], ['`GNS3`', 'runs a real IOS, harder to set up'], ['`Cisco CML`', 'from Cisco, paid, powerful'], ['`EVE-NG`', 'a widely used emulator']]) +
          TIP('Start with Packet Tracer: it is enough for most of the CCNA.')],
        real: ['Real devices', P('Used devices are cheap: a `2960` switch and an old `ISR` router. They give you a real feel for cables and the console. You need a `console` cable and a `USB-to-serial` adapter.')],
        choose: ['What to choose', L(['A beginner on a budget: `Packet Tracer`.', 'Want closer to real: `GNS3` or `CML`.', 'Want to hold the devices: buy used.']) +
          DRILL('Which free Cisco tool is for the CCNA?', '`Packet Tracer`.')],
      },
      cards: [['A free Cisco tool?', 'Packet Tracer'], ['The management cable?', 'console'], ['Cheap devices?', 'used 2960']],
      quiz: [['The simplest start?', ['Packet Tracer', 'CML', 'a new device'], 'Free.'], ['Logging in the first time?', ['console', 'SSH', 'HTTP'], 'Before it has an IP.'], ['GNS3?', ['a real IOS', 'nothing', 'a device'], 'An emulator.']],
    },
  };
};
