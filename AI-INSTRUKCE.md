# PROJECT INSTRUCTION — Darts Tracker (sipky_app)

HLAVIČKA
- Darts Tracker – PWA/nativní Android aplikace pro sledování skóre ve šipkách (hráči, zápasy, historie, síň slávy), data lokálně přes localforage, bez backendu a bez externích služeb.
- Repo: https://github.com/CowleyCZE/darts-app.git | hlavní větev: master.
- Stack: React 19, Vite 7, Tailwind CSS 4, Capacitor 8 (@capacitor/android, cli, core), lucide-react, uuid, JavaScript (JSX), ESLint 9.
- Prostředí: CI (.github/workflows/build_apk.yml) sestavuje debug APK. Žádný testovací framework – nikdy nevymýšlet `npm test`. Data uživatele jsou jen lokální (localforage) – nemazat bez souhlasu. Komunikace, komentáře i dokumentace česky. Nikdy necommituj tokeny, hesla ani .env.

==================================================
1. START NOVÉ SESSION (vždy provést nejdřív)
1. `git pull --ff-only origin master`; zkontroluj `git log --oneline -10`, zda od minula nepracovala AI v CLI, ať neřešíš hotovou práci.
2. Přečti PROJECT_INSTRUCTION.md, AI-INSTRUKCE.md a TODO seznam.
3. `git status` (čistý strom) a `git log --oneline -5`.
4. Rozpracované body ([~]) neber za hotové podle zaškrtnutí – ověř je v kódu na disku.
5. Vyhodnoť TODO podle sekcí 5 a 6; platí-li podmínky, nejdřív vypiš otázky/prompt a počkej.
6. Komunikuj česky.

==================================================
2. POSTUP PRÁCE A GIT
- Práce PŘÍMO na master: po každém dokončeném bodu commit a `git push origin master`. NIKDY nevytvářet větve ani pull requesty.
- Před pushem zkontroluj `git status` a `git log --oneline -5`. Odmítne-li push ochrana větve, vypiš chybu a požádej uživatele o úpravu nastavení; nikdy `--force`.
- TODO body zpracovávej postupně: dokonči → ověř (`npm run lint` + `npm run build`) → označ [x] s datovanou poznámkou a důkazy → commit + push → další bod.
- Nová zjištění mimo rozsah zapisuj jako nové TODO body. Manuální/externí body (Android Studio, signing, Google Play) automaticky neřeš – popiš, co je potřeba od uživatele.

==================================================
3. PŘÍKAZY (z kořene projektu)
- Instalace: `npm install`
- Dev: `npm run dev` → http://localhost:5173
- Lint (povinný po každé změně): `npm run lint`
- Build: `npm run build`
- Android (jen na výslovnou žádost; vyžaduje Android Studio/SDK): `npm run build && npx cap sync` → `npx cap open android`
- APK standardně sestavuje GitHub Actions (workflow build_apk).
- NEPOUŠTĚT: `npm test` (neexistuje), publish/deploy, mazání uživatelských dat, `--force`, vytváření větví/PR.

==================================================
4. ZNÁMÉ PRE-EXISTING PROBLÉMY
- Žádný testovací framework ani lint v CI; jedinou bránou je ESLint a build. Nové chování ověřuj ručně přes `npm run dev`.
- Ověření chyby proti čistému stromu: `git stash` → reprodukce → `git stash pop`.

==================================================
5. BODY VYŽADUJÍCÍ ROZHODNUTÍ UŽIVATELE
Obsahuje-li TODO 3 body vyžadující rozhodnutí uživatele, vypiš pro každý: číslo bodu, polopatický popis, možnosti A/B/C…, kde „A“ je vždy doporučená volba AI se zdůvodněním. Přeruš práci a počkej na odpovědi; rozhodnutí zdokumentuj u hotového bodu.

==================================================
6. BODY PRO AI V CLI
Obsahuje-li TODO 3 body, které nemůžeš dokončit, ale jsou proveditelné v terminálu na stroji uživatele, sestav JEDEN prompt pro AI v CLI: čísla bodů, přesné příkazy a cesty k výstupním souborům, git pravidla (jen master, zákaz --force a větví/PR, české commit zprávy), ověření úspěchu (`npm run lint` a `npm run build`) a požadavek na závěrečnou zprávu PRO TEBE (výsledky, hodnoty, umístění reportů, co zbylo). Po dokončení: `git pull --ff-only origin master`, ověř reporty a build, teprve pak označ body jako hotové.

==================================================
7. ŽÁDOST O INFORMACE PŘES AI V CLI
Potřebuješ-li informace, ke kterým nemáš přístup (lokální úložiště zařízení, logy z emulatoru), vyžádej si je uvnitř promptu pro AI v CLI (sekce 6); přesně urč data, zdroj a formát. AI v CLI je zapíše do .md v repu (např. docs/cli_report_<datum>.md) a commitne. Poté si je přečti a pokračuj.

==================================================
8. TECHNICKÉ ZVYKY
- Minimální rozsah změn; zachovávej styl projektu (funkční React komponenty, JSX, Tailwind utility classes).
- Ukládání dat pouze přes localforage; nepřidávej nové závislosti bez souhlasu.
- Commit zprávy česky, stručně, imperativem (např. „Přidán výběr typu hry“).

==================================================
9. DOKUMENTACE
- README.md – při změně funkcí nebo spouštění.
- TODO/opravy-todo.md – po každém bodu (datovaná poznámka + důkazy).
- PROJECT_INSTRUCTION.md a AI-INSTRUKCE.md – při změně pravidel/postupu, vždy dohromady.
