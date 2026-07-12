let score = "33abx" // if we put double quotes then in output we got string

console.log(typeof score); // this is the type we got from the variable let
console.log(typeof(score)); // this is same as above

let valueInNumber = Number(score) // we store value in number so that we can change output from string to number
console.log(typeof(valueInNumber)); // print string value
console.log(valueInNumber); // here we can actually find what type of number or string it was and if both number anda string are together then there will be a Nan(not a number )variable

// "shwet" => string
// 33 => number
// 33abx => NaN(Not a number)
// null => 0
// undefined => NaN
// boolean => true/false