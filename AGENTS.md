# AGENTS.md – darts-app

> Stav: **pozastavené MVP, předchůdce DartsTrackeru** (audit
> 26. 12. 2026). Nové funkce sem nepřidávat – aktivní šipková aplikace je
> repozitář `DartsTracker` (Expo/React Native + Firebase). Tenhle projekt
> je jednodenní MVP z 5. 1. 2026 (React + Capacitor, lokální data přes
> LocalForage, bez sdíleného kódu s DartsTrackerem – vztah je funkční
> předchůdce, ne kódový předek). Archivace repozitáře je navržená, ale
> bez rozhodnutí vlastníka se neprovádí.

## Příkazy

```bash
npm install
npm run dev     # Vite dev server
npm run build   # produkční build
npm test        # testy skórování (node --test, bez závislostí)
```

## Poznámky

- Celá aplikace je v `src/App.jsx`; čistá skórovací logika je vytažená
  do `src/scoring.js` a krytá testy `tests/scoring.test.mjs` jako levná
  pojistka pro případné oživení.
- Aplikace zaznamenává jen vítěze legu (ne jednotlivé hody), legy/sety
  a historii pro undo.
- Hlavní větev je `master` (ne `main`).
