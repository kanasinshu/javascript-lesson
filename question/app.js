// Q.1
let nickname = 'sho';
let age = 30;
let text = '私のニックネームは' + nickname + 'です。年齢は' + age + '何歳です。';
console.log(text);

// Q.2
let languages = ['JavaScript', 'PHP', 'Ruby', 'Python', 'Go'];
let languagesText = `私の好きな言語は${languages[0]}です。
次は${languages[3]} を勉強してみたいです。`;
console.log(languagesText);

//Q.3
let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};
console.log(user.age);

//Q.4
let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];

console.log(playerList[1].favorites[1]);

//Q.5
let johnAge = playerList[0].age;
let bobAge = playerList[1].age;
let michaelAge = playerList[2].age;
let totalAge = johnAge + bobAge + michaelAge;
let averageAge = totalAge / 3;
console.log(averageAge);

//Q.6
function sayHello() {
  console.log('Hello');
};
sayHello();

const sayWorld = function() {
  console.log('World');
};
sayWorld();

//Q.7
user.birthday = '2000-09-27';

user.sayHello = function() {
  console.log('Hello!');
}
user.sayHello();

//Q.8
let calc = {};
calc.add = function (x, y) {
  console.log(x + y);
}
calc.add(3, 4);

calc.subtract = function (x, y) {
  console.log(x - y);
}
calc.subtract(11, 1);

calc.multiply = function (x, y) {
  console.log(x * y);
}
calc.multiply(7, 7);

calc.divide = function (x, y) {
  console.log(x / y);
}
calc.divide(35, 7);

//Q.9
calc.remainder = function (x, y) {
  return x % y;
}
let result = calc.remainder(5, 3);
console.log('5を3で割った余りは' + result + 'です。');

//Q.10
// function foo() {
//   let x = 1;
// }
// console.log(x);
//今回定義したのはローカル変数と呼ばれるもので、ローカル変数はその関数内でしか参照ができません。
//その参照ができる範囲のことをスコープと呼び、今回は、スコープ外からの参照となりエラーになります。

//応用
//Q.1
console.log(Math.floor(Math.random() * 10));

//Q.2 コールバック関数
let greeting = function() {
    console.log('Hello World!');
  }

setTimeout(greeting, 3000);

//Q.3 if
let num = 0;

if (num > 0) {
  console.log('num is greater than 0');
} else if (num < 0) {
  console.log('num is less than 0');
} else if (num === 0) {
  console.log('num is 0');
}

//Q.4 for
let numbers = [];
for (let i = 0; i < 100; i++) {
  numbers[i] = i;
}
  console.log(numbers);

//Q.5 for x if
let mixed = [4, '2', 5, '8', '9', 0, 1];

for (let i = 0; i < mixed.length; i++) {

  if (typeof mixed[i] === 'number' && mixed[i] % 2 === 0) {
    console.log('even')
  } else if (typeof mixed[i] === 'number' && mixed[i] % 2 !== 0) {
    console.log('odd')
  } else {
    console.log('not number');
  }
}