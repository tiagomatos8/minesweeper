import { Board } from "./board";

class Game {
    constructor(numberOfRows, numberOfColumns, numberOfBombs) {
      this._board = new Board(numberOfRows, numberOfColumns, numberOfBombs);
    }
  
    playMove(rowIndex, columnIndex) {
      this._board.flipTile(rowIndex, columnIndex);
  
      if (this._board.playerboard[rowIndex][columnIndex] === 'B') {
        console.log('GAME OVER');
        console.log(this._board.print());
      } else if (!this._board.hasSafeTiles) {
        console.log('YOU WIN! CONGRATS!');
      } else {
        console.log('Current Board:');
        console.log(this._board.print());
      }
    }
  }
