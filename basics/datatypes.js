let name = "Alice" // string
let age = 25 // number
let isStudent = true // boolean
let address = null // null
let phoneNumber // undefined
let hobbies = ["reading", "traveling", "gaming"] // array
let person = { firstName: "Alice", lastName: "Smith", age: 25 } // object


//all the data types in javascript are dynamic in nature. we can change the data type of a variable at any time.
console.log(typeof name) // string
console.log(typeof age) // number
console.log(typeof isStudent) // boolean    
console.log(typeof address) // object (this is a known quirk in JavaScript) 
console.log(typeof phoneNumber) // undefined
console.log(typeof null) // object
console.log(typeof Symbol) 


// null are used to represent an intentional absence of any object value. It is one of JavaScript's primitive values.
// undefined means a variable has been declared but has not yet been assigned a value.
//null type is an object whereas undefined type is undefined.
// symbol type is used to create unique identifiers for objects. Each time you create a symbol, even with the same description, it is a new and unique value.