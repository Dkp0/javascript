const myId =45678
let myName = "John Doe"
var myAge = 30
attitude = "positive"
let myCity

console.table([myId,myName,myAge,attitude,myCity])

// always use const for variables which are not going to change
// use let for variables which are going to change
// avoid using var  since it does not support block scope and function scope.
// var is a global scope variable whereas let and const are block scope variables.