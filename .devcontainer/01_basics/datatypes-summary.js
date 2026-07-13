//data types
// # Primitive => 7 types ....
// String, Number, Boolean, null , undefined, Symbol,BigInt


// Reference(non primitive)
// Array, obejcts, functions
const Id = Symbol('123')
const anotherId = Symbol('123')
console.log(Id === anotherId);
// So here Id != anotherId , because Symbol change their identity..



