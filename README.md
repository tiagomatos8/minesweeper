# Minesweeper

Build the game with `npm install` and `npm run build`. To play it in the Node.js
REPL, run:

```sh
cd lib
node
```

In the REPL, load the game and make moves:

```js
.load game.js
let game = new Game(3, 3, 3);
game.playMove(0, 1);
game.playMove(1, 2);
```

Exit the REPL with `.exit`.
