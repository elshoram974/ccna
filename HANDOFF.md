# Handoff: continue the CCNA study site and the ICDL course

Give this file to a new chat and say: "Read this and continue".

## The user
- Writes Egyptian Arabic. Reply in Egyptian Arabic, technical terms in English.
- Studies CCNA (finds it hard) and teaches a beginner ICDL-style course.
- Wants: simple explanations, pictures/diagrams, no missing content, review cards, questions, an exam every few lessons, study tools (highlight, notes), works on phone and laptop.
- For students: guided homework with ready values, not open creativity.
- Asked to have work committed and pushed.

## Links
| What | URL |
|---|---|
| Home page | https://elshoram974.github.io/Network_Fundamentals/ |
| CCNA lessons | https://elshoram974.github.io/Network_Fundamentals/study/index.html |
| ICDL lessons | https://elshoram974.github.io/icdl/ |
| ICDL exams | https://elshoram974.github.io/icdl/exam.html |

## CCNA
- Local repo: `E:\courses\Network\learn\new Network lessons\01-CCNA 200-301\02-Network Fundamentals\lessons` (GitHub `elshoram974/Network_Fundamentals`, branch `main`, GitHub Pages).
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

### Left (85 lessons, listed in `study/toc.json`)
Next: IP Connectivity (OSPF, Gateway Redundancy), IP Services, IPv6, Security, Network Management, Network Design, Automation, Cloud, Introduction.

### Adding a unit
1. Create `study/content-i.js` with the same shape as `content-d.js`: page = `{id, title, secs: [[secId, heading, html]], cards: [[front, back]], quiz: [[question, [right, wrong, wrong], why]]}`. The first option is the right one. Helpers: `P, TIP, L, OL, T, FIG, flow, IMG, CODE`. Backticks become code, `**x**` becomes bold.
2. In `build.js`: add it to `pages.push(...)` and add the unit heading to `units`.
3. In `content-exams.js`: push an exam `{id, title, after: <last page id>, q, task, answer}`. One question per line: `text | right | wrong | wrong`.
4. Remove that unit from `toc.json`.
5. Run `node build.js` in `study/`, check links, check at 375px width, commit, push.

### Rules
- Page ids are file names and keys for saved progress: do not rename existing ones.
- Write explanations in your own words and draw diagrams with the helpers. The source is a paid course (NetworkLessons.com) and this repo is public: do not add more copies of its images or text. The user was told this.
- Fix source mistakes rather than copying them.

## ICDL
- Local repo: `E:\icdl\icdl` (GitHub `elshoram974/icdl`). 33 sessions, lock list in `course-access.json` and `access-control.js` (sessions 1-18 open).
- `teacher/` is gitignored and exists only on the user's computer. Never commit it to a public repo.
  - `exams.txt` questions, `build-exams.js` (`MINUTES` sets exam time; `--new N` renews code of exam N), `codes.json` codes, `teacher-guide.html` how to run exams.
  - `src/build.js` + `src/content/` generate the lesson pages into the repo root. Check `git diff` after running.
- After changing exams: `node teacher/build-exams.js`, commit `exam.html`, push.
- To resume teaching: old lesson 9 point 5 = session 18 step 1.

## Open items
- Back up `teacher/`: the user creates a private repo `elshoram974/icdl-teacher` (no README) at https://github.com/new, then push the folder's content there.
- A claude.ai GitHub connector did not give the desktop session any GitHub tools. `git push` works with the computer's saved login.
