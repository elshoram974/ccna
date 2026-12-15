// English text for content-n.js (Network Management). Keyed by page id and section id.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => {
  const DRILL = (question, answer) => P(`✏️ **Try it:** ${question}`) + `<details><summary>Answer</summary>${P(answer)}</details>`;

  return {
    'n-01': {
      title: 'Lesson 121: CDP',
      secs: {
        what: ['What is CDP', P('`CDP` (`Cisco Discovery Protocol`) is a Cisco protocol at **Layer 2**: each device announces itself to its direct neighbors, so you can see who is connected to whom without tracing cables.') +
          L(['On by default on Cisco devices.', 'It sends every `60` seconds, and the hold time is `180`.', 'It runs at Layer 2, so it needs no IP.'])],
        show: ['The commands', CODE('SW1# show cdp neighbors\nDevice ID  Local Intrfce  Holdtme  Capability  Platform   Port ID\nR1         Gig 0/1        150      R S I       ISR4331    Gig 0/0\n\nSW1# show cdp neighbors detail') +
          T([['Column', 'Meaning'], ['`Device ID`', 'the neighbor name'], ['`Local Intrfce`', 'my port'], ['`Port ID`', 'the neighbor port'], ['`Capability`', 'its type: R router, S switch'], ['`Platform`', 'the model']]) +
          P('`detail` also shows the IP and the IOS version.')],
        sec: ['Security', CODE('SW1(config)# no cdp run                 ! turns CDP off on the whole device\nSW1(config-if)# no cdp enable          ! on one interface') +
          TIP('CDP reveals information about the device. Turn it off on ports facing the Internet or users.') +
          DRILL('You want to know who is connected to port `Gi0/1` and its IP.', '`show cdp neighbors detail`')],
      },
      cards: [['CDP?', 'neighbor discovery, Cisco'], ['The layer?', 'Layer 2'], ['The timers?', '60 and 180'], ['Turn it off?', 'no cdp run']],
      quiz: [['CDP runs at?', ['Layer 2', 'Layer 3', 'Layer 4'], 'So it needs no IP.'], ['The neighbor IP?', ['show cdp neighbors detail', 'show cdp neighbors', 'show ip cdp'], 'detail.'], ['To turn it off on an interface?', ['no cdp enable', 'no cdp run', 'cdp off'], 'run is for the whole device.']],
    },
    'n-02': {
      title: 'Lesson 122: LLDP',
      secs: {
        what: ['The idea', P('`LLDP` (`Link Layer Discovery Protocol`) is like CDP but **standard** (`IEEE 802.1AB`), so it works with any vendor.')],
        cmp: ['Comparison', T([['', 'CDP', 'LLDP'], ['Origin', 'Cisco', 'IEEE (standard)'], ['Default on Cisco', 'on', 'off'], ['Hello', '60 seconds', '30 seconds'], ['Hold', '180', '120']])],
        cfg: ['Configuration', CODE('SW1(config)# lldp run\nSW1(config)# interface g0/1\nSW1(config-if)# lldp transmit\nSW1(config-if)# lldp receive\n\nSW1# show lldp neighbors\nSW1# show lldp neighbors detail') +
          TIP('You must turn LLDP on at both ends or it will not show. You can also control sending and receiving per interface.') +
          DRILL('You have a Cisco switch and an HP switch. Which protocol do you use?', '`LLDP`, because CDP is Cisco only.')],
      },
      cards: [['LLDP?', 'standard neighbor discovery'], ['The timers?', '30 and 120'], ['Turn it on?', 'lldp run'], ['Show the neighbors?', 'show lldp neighbors']],
      quiz: [['LLDP versus CDP?', ['LLDP is standard', 'LLDP is Cisco', 'the same'], 'IEEE 802.1AB.'], ['The default on Cisco?', ['LLDP is off', 'LLDP is on', 'both off'], 'You turn it on with lldp run.'], ['With an HP device?', ['LLDP', 'CDP', 'VTP'], 'It is standard.']],
    },
    'n-03': {
      title: 'Lesson 123: NTP',
      secs: {
        why: ['Why time matters', P('Logs must carry the **correct and consistent** time across devices, or you cannot match events. Some security features (certificates, time-based ACLs) also depend on the clock.')],
        strat: ['The stratum', P('`NTP` works in levels:') + T([['Stratum', 'Source'], ['`0`', 'an atomic clock or GPS'], ['`1`', 'a server connected directly to stratum 0'], ['`2`', 'takes from stratum 1'], ['the higher the number', 'the less accurate']]) +
          P('NTP uses `UDP 123`.')],
        cfg: ['Configuration', CODE('R1(config)# ntp server 192.168.1.10\nR1(config)# clock timezone EET 2\n\nR1# show ntp status\nR1# show ntp associations\nR1# show clock') +
          L(['`ntp server`: pull the time from that server.', '`ntp master 3`: make the router itself the time source (if there is no server).', '`show ntp status`: `synchronized` means all is well.']) +
          TIP('If the clock is far off, NTP can take a while to synchronize.')],
      },
      cards: [['NTP port?', 'UDP 123'], ['stratum 0?', 'atomic clock/GPS'], ['The server command?', 'ntp server'], ['To verify?', 'show ntp status']],
      quiz: [['The lower stratum is?', ['more accurate', 'less accurate', 'no difference'], '0 is the source.'], ['The NTP port?', ['UDP 123', 'TCP 123', 'UDP 161'], '123.'], ['Why must the time match?', ['correlating logs', 'speed', 'security only'], 'Investigating events.']],
    },
    'n-04': {
      title: 'Lesson 124: Syslog',
      secs: {
        what: ['The idea', P('A device produces messages about what happens: an interface went down, someone logged in. `syslog` gathers them and sends them to a central server.')],
        levels: ['Severity levels (0-7)', T([['Number', 'Name', 'Example'], ['0', 'Emergency', 'the system is unusable'], ['1', 'Alert', 'act at once'], ['2', 'Critical', 'a critical condition'], ['3', 'Error', 'an error'], ['4', 'Warning', 'a warning'], ['5', 'Notification', 'a normal but important event (interface up/down)'], ['6', 'Informational', 'information'], ['7', 'Debugging', 'debug details']]) +
          TIP('Remember it with: **E**very **A**wesome **C**isco **E**ngineer **W**ill **N**eed **I**ce cream **D**aily. The lower the number, the more severe.')],
        format: ['The message format', CODE('%LINK-3-UPDOWN: Interface GigabitEthernet0/1, changed state to down\n  |    |    |\nfacility severity mnemonic') +
          P('`%FACILITY-SEVERITY-MNEMONIC` then the text.')],
        cfg: ['Configuration', CODE('R1(config)# service timestamps log datetime msec\nR1(config)# logging host 192.168.1.50\nR1(config)# logging trap warnings\nR1(config)# logging buffered 8192\n\nR1# show logging') +
          L(['`logging host`: the syslog server (`UDP 514`).', '`logging trap warnings`: send level 4 and lower (more severe).', '`logging buffered`: keep a copy in RAM.', 'The console and vty (`terminal monitor`) are also places.']) +
          DRILL('`logging trap 3`: which messages are sent?', 'Levels 0 to 3: Emergency, Alert, Critical and Error.')],
      },
      cards: [['The syslog levels?', '0 (most severe) to 7'], ['The syslog port?', 'UDP 514'], ['logging trap warnings?', 'level 4 and lower'], ['The message format?', '%FACILITY-SEVERITY-MNEMONIC']],
      quiz: [['The most severe level?', ['0', '7', '4'], 'Emergency.'], ['logging trap 4 sends?', ['0 to 4', '4 to 7', '4 only'], 'The more severe ones too.'], ['The syslog port?', ['UDP 514', 'TCP 514', 'UDP 123'], '514.']],
    },
    'n-05': {
      title: 'Lesson 125: Telnet',
      secs: {
        what: ['The idea', P('`Telnet` lets you log in to a remote device and run commands on it. It runs on `TCP 23`, and **everything is sent in plain text**, even the password.') +
          TIP('That is why in the real world we use `SSH` instead. Telnet is for labs only.')],
        server: ['Turning on the Telnet server', CODE('R1(config)# line vty 0 4\nR1(config-line)# password cisco\nR1(config-line)# login\nR1(config-line)# transport input telnet') +
          P('Without `password` and `login` the device refuses the connection.')],
        client: ['The client and session handling', CODE('R1# telnet 192.168.1.2\n(Ctrl+Shift+6 then x to go back without closing the session)\nR1# show sessions\nR1# resume 1\nR1# disconnect 1') +
          T([['Command', 'What it does'], ['`show sessions`', 'the open sessions'], ['`resume`', 'go back to a session'], ['`disconnect`', 'close a session']]) +
          DRILL('How do you leave a Telnet session without closing it?', '`Ctrl+Shift+6` then `x`.')],
      },
      cards: [['Telnet port?', 'TCP 23'], ['Its problem?', 'plain text, no encryption'], ['The alternative?', 'SSH'], ['Suspend a session?', 'Ctrl+Shift+6 then x']],
      quiz: [['Does Telnet encrypt?', ['no', 'yes', 'the password only'], 'Plain text.'], ['The Telnet port?', ['TCP 23', 'TCP 22', 'UDP 23'], '23.'], ['To close a session?', ['disconnect', 'resume', 'exit session'], 'By number.']],
    },
    'n-06': {
      title: 'Lesson 126: SSH Configuration',
      secs: {
        what: ['The idea', P('`SSH` is the **encrypted** replacement for Telnet, on `TCP 22`. The device needs a name, a domain and an RSA key.')],
        cfg: ['Configuration', CODE('R1(config)# hostname R1\nR1(config)# ip domain-name example.com\nR1(config)# crypto key generate rsa modulus 2048\nR1(config)# ip ssh version 2\nR1(config)# username admin secret MyPass1\nR1(config)# line vty 0 4\nR1(config-line)# login local\nR1(config-line)# transport input ssh') +
          OL(['Set the `hostname` and `ip domain-name` (without them the key cannot be made).', 'Make the key: `crypto key generate rsa`, `2048` bit.', 'Turn on `version 2`.', 'Create a local user.', 'On the vty: `login local` and `transport input ssh`.'])],
        verify: ['Verifying', CODE('R1# show ip ssh\nR1# show ssh') +
          TIP('`transport input ssh` shuts Telnet off on the vty, so no unencrypted connection is possible.') +
          DRILL('Why is `ip domain-name` needed before the `crypto key`?', 'The key name is made from the hostname and the domain, so without the domain it cannot be generated.')],
      },
      cards: [['SSH port?', 'TCP 22'], ['How do you make the key?', 'crypto key generate rsa'], ['Shut Telnet off?', 'transport input ssh'], ['The version?', 'ssh version 2']],
      quiz: [['Before the key?', ['hostname and domain-name', 'ip route', 'ospf'], 'For its name.'], ['login local means?', ['use the local users', 'no password', 'RADIUS'], 'username.'], ['transport input ssh?', ['SSH only', 'Telnet only', 'both'], 'It shuts Telnet.']],
    },
    'n-07': {
      title: 'Lesson 127: The Cisco IOS File System',
      secs: {
        mem: ['The memory types', T([['Memory', 'Holds', 'Erased after a restart?'], ['`RAM`', '`running-config` and the tables', 'yes'], ['`NVRAM`', '`startup-config`', 'no'], ['`Flash`', 'the IOS image', 'no'], ['`ROM`', 'the boot code (ROMMON)', 'no']])],
        cmd: ['The commands', CODE('R1# show file systems\nR1# dir flash:\nR1# show flash:\nR1# copy running-config startup-config\nR1# copy running-config tftp:\nR1# copy tftp: flash:\nR1# verify /md5 flash:image.bin\nR1# delete flash:old-image.bin') +
          TIP('The command is `copy source destination`: first **from**, second **to**.')],
        save: ['The most important thing', P('Every change you make is kept in `running-config` in the RAM. If the device reloads and you did not save, **it is all gone**.') + CODE('R1# copy running-config startup-config') +
          DRILL('You want to save a copy of the config to a TFTP server.', '`copy running-config tftp:` then type the server address.')],
      },
      cards: [['running-config is in?', 'RAM'], ['startup-config is in?', 'NVRAM'], ['The IOS is in?', 'Flash'], ['Save the config?', 'copy run start']],
      quiz: [['Where is the startup-config?', ['NVRAM', 'RAM', 'Flash'], 'It stays after a restart.'], ['copy tftp: flash: does?', ['downloads a file from the server', 'uploads to the server', 'deletes'], 'From to.'], ['verify /md5 checks?', ['file integrity', 'speed', 'the IP'], 'A checksum.']],
    },
    'n-08': {
      title: 'Lesson 128: Upgrading an IOS Image',
      secs: {
        plan: ['The plan', OL(['Save a copy of the config.', 'Make sure the flash has enough space: `show flash:`.', 'Copy the new image from TFTP to flash.', 'Check the MD5.', 'Tell the router to boot from it.', 'Reload and verify.'])],
        cmd: ['The commands', CODE('R1# copy running-config tftp:\nR1# show flash:\nR1# copy tftp: flash:\nAddress or name of remote host? 192.168.1.10\nSource filename? c2900-universalk9-new.bin\nR1# verify /md5 flash:c2900-universalk9-new.bin\nR1(config)# boot system flash:c2900-universalk9-new.bin\nR1# copy running-config startup-config\nR1# reload\nR1# show version')],
        safe: ['Precautions', L(['Do not delete the old image until you are sure the new one works.', 'If the MD5 differs, the file is corrupted: download it again.', '`show version` shows the IOS version currently running.']) +
          DRILL('What happens if you forget `copy running-config startup-config` after `boot system`?', 'After the reload the router goes back to the old image, because the new setting was not saved.')],
      },
      cards: [['The command to copy the image?', 'copy tftp: flash:'], ['Choose the image?', 'boot system flash:'], ['To check?', 'verify /md5'], ['The current version?', 'show version']],
      quiz: [['Before the upgrade?', ['back up the config', 'delete flash', 'reload'], 'A precaution.'], ['You did not save after boot system?', ['it returns to the old one', 'the new one runs', 'it freezes'], 'The setting was lost.'], ['A different verify /md5?', ['the file is corrupted', 'fine', 'the speed is slow'], 'Download it again.']],
    },
    'n-09': {
      title: 'Lesson 129: The Configuration Register',
      secs: {
        what: ['The idea', P('The `config-register` is a 16-bit number that tells the router **how to boot**: where to load the IOS from, and whether to use the `startup-config`.')],
        vals: ['The important values', T([['Value', 'Meaning'], ['`0x2102`', 'normal: load the IOS from flash and read the startup-config'], ['`0x2142`', 'load the IOS but **ignore the startup-config** (for password recovery)'], ['`0x2101`', 'boot from ROM/without the full IOS']])],
        cmd: ['The commands', CODE('R1# show version\n...\nConfiguration register is 0x2102\n\nR1(config)# config-register 0x2102') +
          TIP('The change applies after a `reload`. And the 2102 at the end means the normal mode.') +
          DRILL('The router starts with no settings after a restart. Which register do you expect?', '`0x2142`: it ignores the startup-config.')],
      },
      cards: [['The normal mode?', '0x2102'], ['Ignore the startup?', '0x2142'], ['Where do you see it?', 'show version'], ['It takes effect?', 'after a reload']],
      quiz: [['What does 0x2142 do?', ['ignores the startup-config', 'erases the IOS', 'shuts the router'], 'For recovery.'], ['The normal value?', ['0x2102', '0x2142', '0x0000'], 'The default.'], ['To change it?', ['config-register', 'boot-register', 'ip register'], 'In global config.']],
    },
    'n-10': {
      title: 'Lesson 130: Router Password Recovery',
      secs: {
        idea: ['The idea', P('If you forget the enable password you can recover it if you have **physical access** to the device (a console cable). That is why devices must be physically secured.')],
        steps: ['The steps', OL(['Connect with the console and reload.', 'During boot press **Break** to enter `ROMMON`.', 'Type `confreg 0x2142` then `reset`.', 'The router boots with no config. Answer `no` to the setup.', 'Type `enable` (no password) then `copy startup-config running-config`.', 'Change the password.', 'Set `config-register 0x2102` then `copy run start`.'])],
        cmd: ['The commands', CODE('rommon 1 > confreg 0x2142\nrommon 2 > reset\n\nRouter> enable\nRouter# copy startup-config running-config\nR1# configure terminal\nR1(config)# enable secret NewPass1\nR1(config)# config-register 0x2102\nR1(config)# end\nR1# copy running-config startup-config') +
          TIP('You must restore `0x2102`, or the router will ignore the config on every restart.')],
        sec: ['Security', P('Anyone with physical access can do this. So routers are kept in **locked rooms**.') +
          DRILL('What is the first thing to do after entering `enable` with no password?', '`copy startup-config running-config` to bring back the config before changing the password.')],
      },
      cards: [['The recovery mode?', 'ROMMON'], ['The command?', 'confreg 0x2142'], ['After the change?', 'restore 0x2102'], ['A condition?', 'physical access']],
      quiz: [['Entering ROMMON?', ['Break during boot', 'a normal reload', 'telnet'], 'From the console.'], ['Why copy startup running?', ['to bring back the config', 'to erase it', 'to update the IOS'], 'Before changing the password.'], ['If we do not restore 0x2102?', ['it ignores the config each time', 'no problem', 'it crashes'], 'It boots empty.']],
    },
  };
};
