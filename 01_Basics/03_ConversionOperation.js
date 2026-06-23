let score = '33'

console.log(typeof score);

let valueInNumber =  Number(score)
console.log(typeof valueInNumber);
console.log(score);
let age = '33abc'

let valueInNumber1 =  Number(age)
console.log(valueInNumber1);
/*if it is '33abc' output will be NAN 
if it will be null output will be 0 and 
if it will be undefined then output will be NAN and 
if it will be true or false then output will be 1 or 0
if it will be string like 'abc' then output will be NAN*/
let isLoggedIn = 1
let booleanisLoggedIn = Boolean(isLoggedIn)
console.log(booleanisLoggedIn);//output will be true
/* isLoggedIn = "" => false
isLoggedIn = "Dhruti" => true*/