for (let i = 2; i <= 8; i++) {
    console.log (i)
}


for (let i = 5; i <= 35; i += 4) {
    console.log (i)
}


let product = 1
for (let i = 3; i <= 8; i++) {
    product *= i
}
console.log (product)


let person = { firstname: "nino", lastname: "kobakhidze", age: 27 }
console.log (person.firstname + " " + person.lastname)
for (let key in person) {
    console.log (person[key])
}


let fruits = [ "apple", "banana", "orange"]
for (let i = 0; i < fruits.length; i++) {
    console.log (fruits[i])
}
fruits.unshift ("grapes")
fruits.push ("pineapple")
console.log (fruits)
for (let i = 0; i < fruits.length; i += 2) {
    console.log("ინდექსი: " + i + ", ელემენტი: " + fruits[i])
}




let i = 7
while (i <= 28) {
    if (i === 16 || i === 22) {
        i+= 3 // continue
    }
    console.log(i)
    i += 3
}



let sum = 0
for (let i = 1; i <= 34; i++) {
    sum += i
} 
console.log (sum)