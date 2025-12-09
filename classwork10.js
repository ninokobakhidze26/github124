function findmax(m, n) {
    if (m > n) {
        return m;
    } else if (n > m) {
        return n;
    } else {
        return 0;
    }
}
let maxnumber = findmax(15, 6)
console.log(maxnumber)


function sumnumbers(a, b) {
    return a + b;
} let sum = sumnumbers (6, 8)
console.log(sum)



function printname() {
    console.log("nino kobakhidze")
}
printname()



function fullname1(firstname, lastname) {
    return firstname + " " + lastname;
} let fullname = fullname1("Nino", "Kobakhidze")
console.log(fullname)




function calculatefactorial(n) {
    let product = 1;
    for (let i = 1; i <= n; i++) {
        product *=i;
    } return product;
} let factorial = calculatefactorial(11)
console.log(factorial)



const student = {
    firstname: "Nino",
    lastname: "Kobakhidze",
    age: 27,
    scores: [4, 7, 5, 3, 2],
    fullname: function() {
        return this.firstname + " " + this.lastname;
    }
} ; console.log(student.fullname())




function sumscores(scores) {
    let sum = 0 
    for (let i = 0; i < scores.length; i++) {
         return sum;
    }
} let totalscore = sumscores([4, 7, 5, 3, 2])
console.log(totalscore)




console.log(" " + student.firstname + " " + student.age)
