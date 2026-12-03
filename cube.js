// Coordinates: x right, y up, z front. Each sticker keeps its outward normal.
const Cube = (() => {
  const faces = {
    U: { axis: 1, side: 1, point: (row, col) => [col, 1, row] },
    R: { axis: 0, side: 1, point: (row, col) => [1, -row, -col] },
    F: { axis: 2, side: 1, point: (row, col) => [col, -row, 1] },
    D: { axis: 1, side: -1, point: (row, col) => [col, -1, -row] },
    L: { axis: 0, side: -1, point: (row, col) => [-1, -row, col] },
    B: { axis: 2, side: -1, point: (row, col) => [-col, -row, -1] },
  };
  const colors = { U: "#f7de83", R: "#f59382", F: "#a6dcc1", D: "#fffcf2", L: "#fbb47b", B: "#a5b7f1" };
  const names = { U: "верхняя", R: "правая", F: "передняя", D: "нижняя", L: "левая", B: "задняя" };
  const positions = Object.entries(faces).flatMap(([face, { axis, side, point }]) => {
    const normal = [0, 0, 0];
    normal[axis] = side;
    return Array.from({ length: 9 }, (_, index) => ({
      face,
      normal,
      point: point(Math.floor(index / 3) - 1, index % 3 - 1),
    }));
  });
  const positionMap = new Map(positions.map((entry, index) => [key(entry.point, entry.normal), index]));
  const solved = positions.map(({ face }) => face);

  function key(point, normal) {
    return point.join(",") + "|" + normal.join(",");
  }

  function rotate(vector, axis, direction) {
    const result = [...vector];
    const first = (axis + 1) % 3;
    const second = (axis + 2) % 3;
    result[first] = -direction * vector[second];
    result[second] = direction * vector[first];
    return result;
  }

  function turn(state, move) {
    const { axis, side } = faces[move[0]];
    const direction = move.endsWith("'") ? side : -side;
    const double = move.endsWith("2");
    const next = [...state];
    positions.forEach(({ point, normal }, index) => {
      if (point[axis] !== side) return;
      const newPoint = double ? rotate(rotate(point, axis, direction), axis, direction) : rotate(point, axis, direction);
      const newNormal = double ? rotate(rotate(normal, axis, direction), axis, direction) : rotate(normal, axis, direction);
      next[positionMap.get(key(newPoint, newNormal))] = state[index];
    });
    return next;
  }

  function inverse(moves) {
    return [...moves].reverse().map(move => {
      if (move.endsWith("2")) return move;
      return move.endsWith("'") ? move[0] : move + "'";
    });
  }

  function inverseSample(formula) {
    return inverse(formula.split(" ")).reduce(turn, solved);
  }

  function describe(move) {
    const direction = move.endsWith("2") ? "поворот на 180°" : move.endsWith("'") ? "90° против часовой" : "90° по часовой";
    return names[move[0]] + " грань, " + direction;
  }

  return { colors, names, positions, solved, turn, inverseSample, describe };
})();
