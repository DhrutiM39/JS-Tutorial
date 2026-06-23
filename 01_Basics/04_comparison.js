// console.log(2>1);
// console.log(2>=1);

console.log("2" > 1);
console.log("02" > 1);

console.log(null > 0);//False
console.log(null == 0);//False
console.log(null >= 0);//True
/* **************note***************
==> The reason is that an equality check == and comparison >,<,>=,<= work differently.
==> comparison covert nulll to a number and treating it as 0.
==>That`s why null >= 0 is true and nul > 0 is false.
*/

//===
console.log("2" === 2);// False becz it also checks a datatype too 
console.log(2 === 2);
