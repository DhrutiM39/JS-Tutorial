const accountId = 144553
//never changed
let accountEmail = "dhruti3@gmail.com"
//changeable
/*
prefer not to use var
bcz of issue in block scope and functional scope
*/
var accountPassword = "12345"
//changeable
accountCity = "Rajkot"
//changeable
let accountState
//we can also put things as a  undefined    in table its value will be "  undefined   "


// accountId = 2
console.log(accountId);

accountEmail = "dhruti4@gmail.com"
console.log(accountEmail);

accountPassword = "678910"
console.log(accountPassword);

accountCity = "Nadiad"

console.table([accountId , accountEmail, accountPassword, accountCity,accountState]) 
//this console.table give us table of all variables