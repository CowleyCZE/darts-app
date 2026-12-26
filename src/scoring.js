// Čistá skórovací logika zápasu (DAP-03) – vytažená z App.jsx,
// aby šla testovat bez Reactu: npm test (node --test).
// Aplikace zaznamenává jen vítěze legu, ne jednotlivé hody.

export function applyLegWin(scores, playerIdx, legsPerSet, targetSets) {
  const nextScores = scores.map((s) => ({ ...s }));
  nextScores[playerIdx].legs += 1;
  if (nextScores[playerIdx].legs >= legsPerSet) {
    nextScores[playerIdx].sets += 1;
    nextScores.forEach((s) => {
      s.legs = 0;
    });
  }
  const finished = nextScores[playerIdx].sets >= targetSets;
  return { scores: nextScores, finished, winnerIdx: finished ? playerIdx : null };
}

export function snapshotScores(scores) {
  return scores.map((s) => ({ ...s }));
}
