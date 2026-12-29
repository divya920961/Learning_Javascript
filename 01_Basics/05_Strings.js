const name="Divya"
const age=20

// console.log(name+age+ "Value") //this is not good
console.log(`My name is ${name} and my age is ${age} year old`)

//string declaration

const shop= new String("Divya's Shop")

console.log(shop)
console.log(shop[0])
console.log(shop.__proto__)
//Some Function
console.log(shop.length)
console.log(shop.toLowerCase())
console.log(shop.toUpperCase())
console.log(shop.charAt(0)) //it returns D
console.log(shop.indexOf('v')) //returns 2

const newString = shop.String(0,2)
console.log(newString)