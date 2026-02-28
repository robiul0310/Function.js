function tenTimes(number){
    const result = number*10;
    return result;
}
tenTimes(5);
const output = tenTimes(5);

// ........niom 2 ............
function add(price1, price2){
    const total = price1 + price2;
    return total;
}
const bill = add(5, 85);
// console.log( bill)

function add(price1, price2){
    return price1 + price2;
}
const bill2 = add(5, 85);

console.log(bill, bill2)
// ...........Niom 3.................
function doMath(num1, num2){
    const sum = num1 + num2;
    const diff = num1 - num2;
    const multify = sum*diff;
    const result = multify/2;
    return result;

}
const result = doMath(20, 10)
console.log(result)