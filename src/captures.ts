const whitePieces = "PNBRQ";
const blackPieces = "pnbrq";

// FENs in a line are consecutive. Only the opponent can lose material on a
// move, so promotion never counts as the mover losing a pawn.
export function capturesThrough(history: string[], step: number, prefix = "") {
  let captured = prefix;
  for (let index = 1; index <= step && index < history.length; index++) {
    const [before, turn] = history[index - 1].split(" ");
    const after = history[index].split(" ", 1)[0];
    const targets = turn === "w" ? blackPieces : whitePieces;
    for (const piece of targets) {
      const lost = before.split(piece).length - after.split(piece).length;
      if (lost > 0) captured += piece.repeat(lost);
    }
  }
  return captured;
}
