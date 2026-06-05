// let generator = require("generate-password");

// let password = generator.generate({
//   length: 10,
//   numbers: true,
// });

// // 'uEyMTw32v9'
// console.log(password);

let generator = require("generate-password");

let passwords = generator.generateMultiple(4, {
  length: 10,
  uppercase: false,
  symbols: true,
});

// [ 'hnwulsekqn', 'qlioullgew', 'kosxwabgjv' ]
console.log(passwords);
