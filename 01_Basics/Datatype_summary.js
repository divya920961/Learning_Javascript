//Datatype
//primitive
// Types 7: String,number,boolean,null, undefiened, symbols, Bigint

let name = "divya" //string
let score = 100 //integer
let scores = 102.2  //decimal
let functionends = false  //boolean
let id = null //null
let accountno; //undefined
let idcard = Symbol('1234')
let variable = Symbol('1234')
console.log(idcard === variable)

//Javascript is dynamic language 



//reference(non primitive)
//Array,object, functions

let colours = ["white", "pink", "Yellow", "Red"]
let obj = {
    Name: "misha",
    marks: 133,
}

const sum = function(){
    console.log(4 + 5);
}

//==========Memory===========

//1:stack memory(primitive)  2:Heap memory(non-primitive)

let user="Divyss"
let anotherUser=user

anotherUser="Tiya"
console.log(user)
console.log(anotherUser)

const tree={
    type:"long",
    count:5,
}

tree.type="Short" //here object can be change means pass the oringinal value or reference
console.log(tree) //therefore heap memory is changeable and stack not