let mixedMediaShelf = [
    ["Our Idiot Brother", "The Matrix", "Drive"],
    ["Three Body Problem", "Billy Summers", "Daisy Jones and the Six"],
    ["The Stand", "The Dark Forest", "Death's End"]
];
console.log(mixedMediaShelf[0][0]);
console.log(mixedMediaShelf[0][1]);
console.log(mixedMediaShelf[0][2]);
console.log(mixedMediaShelf[1][0]);
console.log(mixedMediaShelf[1][1]);
console.log(mixedMediaShelf[1][2]);
console.log(mixedMediaShelf[2][0]);
console.log(mixedMediaShelf[2][1]);
console.log(mixedMediaShelf[2][2]);

let row = 0;
let item = 0;
console.log(mixedMediaShelf[row][item]);

row = 0;
item = 1;
console.log(mixedMediaShelf[row][item]);

row = 0;
item = 2;
console.log(mixedMediaShelf[row][item]);

row = 1;
item = 0;
console.log(mixedMediaShelf[row][item]);

row = 1;
item = 1;
console.log(mixedMediaShelf[row][item]);

row = 1;
item = 2;
console.log(mixedMediaShelf[row][item]);

row = 2;
item = 0;
console.log(mixedMediaShelf[row][item]);

row = 2;
item = 1;
console.log(mixedMediaShelf[row][item]);

row = 2;
item = 2;
console.log(mixedMediaShelf[row][item]);


for (let i = 1; i < 2; i++) {
 for (let j = 0; j < mixedMediaShelf[i].length; j++) {
 console.log(mixedMediaShelf[i][j]);
 }
}