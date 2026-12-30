const name="Divya"
const age=20

// console.log(name+age+ "Value") //this is not good
console.log(`My name is ${name} and my age is ${age} year old`)

//string declaration

const shop= new String("Divya's_Shop_hello_bye")

console.log(shop)
console.log(shop[0])
console.log(shop.__proto__)
//Some Function
console.log(shop.length)
console.log(shop.toLowerCase())
console.log(shop.toUpperCase())
console.log(shop.charAt(0)) //it returns D
console.log(shop.indexOf('v')) //returns 2

//const newString = shop.substring(0,2)
//console.log(newString)

const anotherString = shop.slice(-8,4)
console.log(anotherString)

//trim
const string1 ="  DivyaChacherkar"
console.log(string1)
console.log(string1.trim()) //it remove extra space

const url="https://divya20%chacherkar.com"
console.log(url.replace('20%','__'))
console.log(url.includes('divya'))  //true
console.log(url.includes('diya')) //false

console.log(shop.split('_'))