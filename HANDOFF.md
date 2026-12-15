# Handoff: continue the CCNA study site

Give this file to a new chat and say: "Read this and continue".

## The user
- Writes Egyptian Arabic. Reply in Egyptian Arabic, technical terms in English.
- Studies CCNA (finds it hard).
- Wants: simple explanations, pictures/diagrams, no missing content, review cards, questions, an exam every few lessons, study tools (highlight, notes), works on phone and laptop.
- Exercises: guided, with ready values and solutions.
- Asked to have work committed and pushed.

## Links
| What | URL |
|---|---|
| Home page | https://elshoram974.github.io/ccna/ |
| CCNA lessons | https://elshoram974.github.io/ccna/study/index.html |

## CCNA
- Local repo: `E:\courses\Network\learn\new Network lessons\01-CCNA 200-301\02-Network Fundamentals\lessons` (GitHub `elshoram974/ccna`, branch `main`, GitHub Pages).
- Source PDFs: the unit folders under `E:\courses\Network\learn\new Network lessons\01-CCNA 200-301\`.
- Extract text with `pdftotext -layout file.pdf -` (available in Git Bash). Drop everything after "Forum Replies".

### Done
- Unit 2 Network Fundamentals (`content-a.js`, `content-b.js`, lesson 1 inside `build.js`), exams 1-4.
- Unit 3 LAN (`content-c.js`), exam 5.
- Unit 3 VLANs and Trunks (`content-d.js`), exam 6.
- Unit 3 Spanning-Tree (`content-e.js`), exam 7.
- Unit 3 Wireless (`content-f.js`), exam 8.
- Unit 4 IP Connectivity part 1: Introduction and IPv4 Subnetting (`content-g.js`), exam 9.
- Unit 4 IP Connectivity part 2: Routing (`content-h.js`), exam 10.

- Unit 4 OSPF (`content-i.js`), Gateway Redundancy + Unit 5 DHCP and SNMP (`content-j.js`), NAT and QoS (`content-k.js`), Unit 6 IPv6 (`content-l.js`), Unit 7 Security (`content-m.js`), Unit 8 Network Management (`content-n.js`), Units 9-11 (`content-o.js`), Unit 1 Introduction (`content-0.js`, always first). Every lesson has Arabic and English (`en-<letter>.js`).

### Left
- Every lesson starts with a "بالبسيط / In simple words" box: text in `simple.js` (OSPF onward) and `simple-old.js` (first 97 pages), merged in build.js. Add one for each new page.
- Nothing is unwritten. Exams 11-17 (one per new chapter) live in `study/content-exams-2.js` (Arabic) and `study/en-p.js` (English); both were generated from one list so the questions match, edit both by hand now.
- Index and UI strings are Arabic only.

### Index structure
`study/course.json` mirrors the PDF folders: unit > chapter (one PDF folder) > PDF lessons, in teaching order. `build.js` shows each chapter as an expandable box, groups our pages by lesson number (`الدرس N`) and lists PDF lessons we have not written as "soon". The first page of each chapter must be in `units` (key = page id, value = `'الوحدة N: <chapter name from course.json>'`). Every `content-<letter>.js` and `en-<letter>.js` is loaded automatically.

### Adding a page or chapter
1. Create `study/content-<next letter>.js` (shape as `content-d.js`): page = `{id, title, secs: [[secId, heading, html]], cards: [[front, back]], quiz: [[question, [right, wrong, wrong], why]]}`. The first option is the right one. Helpers: `P, TIP, L, OL, T, FIG, flow, IMG, CODE`. Backticks become code, `**x**` becomes bold.
2. Create `study/en-<same letter>.js`: `{id: {title, secs: {secId: [heading, html]}, cards, quiz}}`, same counts as the Arabic.
3. In `build.js` add the first page of a new chapter to `units`.
4. Run `node build.js` in `study/`, check links, check at 375px width, commit, push.

### Rules
- Page ids are file names and keys for saved progress: do not rename existing ones.
- Write explanations in your own words and draw diagrams with the helpers. The source is a paid course (NetworkLessons.com) and this repo is public: do not add more copies of its images or text. The user was told this.
- Fix source mistakes rather than copying them.
- English text lives in `study/en-<letter>.js`; `build.js` loads every one that exists and fails if a section is missing its English. Term tooltips live in `study/terms.js`.

## Open items
- A claude.ai GitHub connector did not give the desktop session any GitHub tools. `git push` works with the computer's saved login.
