export const mazeLevels = [
  {
    id: "garten",
    title: "Das Garten-Labyrinth",
    theme: "garden",
    reward: "Lotte mit goldenem Halstuch",
    grid: [
      "###########",
      "#S..#....*#",
      "#.#.#.###.#",
      "#.#...#...#",
      "#.###.#.#.#",
      "#*....#.#G#",
      "###.###.#.#",
      "#...#...#.#",
      "#.###.#.#*#",
      "#.....#...#",
      "###########"
    ],
    challenges: [
      { question: "Welche Spur gehört zu einem Hund?", answers: ["Pfotenabdruck", "Reifenspur", "Feder"], correct: 0 },
      { question: "Wie viele Punkte gehören zum Zeichen der drei Punkte?", answers: ["Drei", "Vier", "Sieben"], correct: 0 },
      { question: "Was hilft beim Suchen im Dunkeln?", answers: ["Eine Taschenlampe", "Ein Kissen", "Ein Löffel"], correct: 0 }
    ]
  },
  {
    id: "grusel",
    title: "Das Grusel-Labyrinth",
    theme: "ghost",
    reward: "Amy mit Sternenumhang",
    grid: [
      "###########",
      "#S#...#...#",
      "#.#.#.#.#*#",
      "#...#...#.#",
      "###.###.#.#",
      "#*..#G#...#",
      "#.#.#.#.###",
      "#.#...#...#",
      "#.#####.#*#",
      "#.......#.#",
      "###########"
    ],
    challenges: [
      { question: "Was ist in einem Labyrinth besonders wichtig?", answers: ["Den Weg merken", "Die Augen schließen", "Alle Spuren vergessen"], correct: 0 },
      { question: "Welches Geräusch war im Buchclub das Sitzungszeichen?", answers: ["Dreimal Wuff", "Einmal Miau", "Eine Fahrradklingel"], correct: 0 },
      { question: "Womit öffnet man eine verschlossene Geheimtür?", answers: ["Mit dem passenden Schlüssel", "Mit einem Keks", "Mit einer Socke"], correct: 0 }
    ]
  }
];

const directions = {
  up: [-1, 0],
  down: [1, 0],
  left: [0, -1],
  right: [0, 1]
};

export function mazePositionOf(level, marker) {
  for (let row = 0; row < level.grid.length; row += 1) {
    const column = level.grid[row].indexOf(marker);
    if (column >= 0) return { row, column };
  }
  return null;
}

export function mazeTile(level, position) {
  return level.grid[position?.row]?.[position?.column] || "#";
}

export function mazeMove(level, position, direction) {
  const delta = directions[direction];
  if (!delta) return { position, moved: false, hitWall: false, tile: mazeTile(level, position) };
  const next = { row: position.row + delta[0], column: position.column + delta[1] };
  const tile = mazeTile(level, next);
  if (tile === "#") return { position, moved: false, hitWall: true, tile: mazeTile(level, position) };
  return { position: next, moved: true, hitWall: false, tile };
}

export function mazeDirectionBetween(from, to) {
  const row = to.row - from.row;
  const column = to.column - from.column;
  return Object.entries(directions).find(([, delta]) => delta[0] === row && delta[1] === column)?.[0] || null;
}

export function mazeStarKey(position) {
  return `${position.row}:${position.column}`;
}

export function mazeStarKeys(level) {
  const keys = [];
  level.grid.forEach((row, rowIndex) => [...row].forEach((tile, column) => {
    if (tile === "*") keys.push(mazeStarKey({ row: rowIndex, column }));
  }));
  return keys;
}

export function mazeChallenge(level, starKey) {
  const index = mazeStarKeys(level).indexOf(starKey);
  return index < 0 ? null : level.challenges[index];
}

