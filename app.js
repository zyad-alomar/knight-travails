let moves = [
  [+2, +1],
  [+2, -1],
  [+1, +2],
  [-1, +2],
  [-2, +1],
  [-2, -1],
  [-1, -2],
  [+1, -2],
];

function bfs(start, target) {
  let queue = [start];
  let visited = [];
  let parent = { [start]: null };
  while (queue.length != 0) {
    let now = queue.shift();

    for (let i = 0; i < moves.length; i++) {
      let next = [now[0] + moves[i][0], now[1] + moves[i][1]];
      if (
        visited.includes(next.toString()) &&
        next.toString() != target.toString()
      ) {
        continue;
      }
      if (next[0] > 7 || next[1] > 7 || next[0] < 0 || next[1] < 0) {
        continue;
      }

      queue.push(next);
      visited.push(next.toString());
      if (next.toString() == start.toString()) {
        continue;
      }
      parent[next] = now.toString();
      if (next.toString() == target.toString()) {
        queue = [];
        break;
      }
    }
  }
  visited.unshift(start.toString());

  let starting = target.toString();
  let path = [];
  while (starting != start.toString()) {
    path.push(starting);
    starting = parent[starting];

    if (starting.toString() == start.toString()) {
      path.push(starting.toString());
      break;
    }
  }
  return path.reverse();
}

console.log(bfs([0, 0], [7, 7]));
