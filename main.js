// 1.
function greet(name = "სტუმარი") {
  console.log(`გამარჯობა, ${name}!`)
}
greet("nika")
greet("luka")
greet("ana")
greet()


// 2.
function add(a, b) {
  return a + b
}

function isAdult(age) {
  return age >= 18
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
}

function getFullName(first, last) {
  return `${capitalize(first)} ${capitalize(last)}`
}

console.log(add(3, 5))
console.log(isAdult(18))
console.log(getFullName("nika", "bakradze"))

// console.log შედეგს ბეჭდავს. return ფუნქციას ასრულებს და შედეგს გვიბრუნებს.


// 3.
{
  const add = (a, b) => a + b
  const isAdult = (age) => age >= 18
  const getFullName = (first, last) => `${capitalize(first)} ${capitalize(last)}`

  console.log(add(3, 5))
  console.log(isAdult(17))
  console.log(getFullName("nika", "bakradze"))
}


// 4.
let nums = [3, -7, 12, 0, -1, 25, 8, -20]
const positive = nums.filter((num) => num > 0)
const even = nums.filter((num) => num % 2 === 0)
const between = nums.filter((num) => num > 5 && num < 20)

console.log("დადებითები", positive)
console.log("ლუწები", even)
console.log("5-ზე მეტი და 20-ზე ნაკლები", between)


// 5.
let prices = [10, 25, 40, 5]
const doubled = prices.map((price) => price * 2)
const discounted = prices.map((price) => price * 0.9)

console.log("გაორმაგებული ფასები", doubled)
console.log("10% ფასდაკლებით", discounted)
console.log("საწყისი ფასები", prices)


// 6.
let students = ["nika", "luka", "mariami", "giorgi", "ana"]
const longNames = students
  .filter((name) => name.length > 4)
  .map((name) => name.toUpperCase())

console.log(longNames)


// 7.
let ages = [22, 17, 30, 19]
console.log("არის არასრულწლოვანი?", ages.some((age) => age < 18))
console.log("ყველა სრულწლოვანია?", ages.every(isAdult))
// ერთიც რომ იყოს 18 წლამდე, every false-ს აბრუნებს. აქ ერთი 17 წლისაა.


// 8.
let cart = [12, 40, 7, 100, 15]
const sum = cart.reduce((total, price) => total + price, 0)
const largest = cart.reduce((max, price) => (price > max ? price : max))

console.log("ჯამი", sum)
console.log("უდიდესი რიცხვი", largest)


// 9.
let scores = [45, 100, 7, 33, 90, 5]
console.log("sort()", scores.sort())
// 100 პირველია, რადგან sort() რიცხვებს ტექსტივით ადარებს და "1" წინ უსწრებს "3"-ს.
console.log("ზრდადობით", scores.sort((a, b) => a - b))
console.log("კლებადობით", scores.sort((a, b) => b - a))


// 10.
// ველოდები true, false, true, false, true, false
console.log(8 == "8")
console.log(8 === "8")
console.log(0 == false)
console.log(0 === false)
console.log("" == 0)
console.log(null === undefined)
// === მირჩევნია, რადგან ტიპსაც ამოწმებს. მაგალითად, 8 და "8" განსხვავდება.


// 11.
const book = {
  title: "The Hobbit",
  author: "J. R. R. Tolkien",
  year: 1937,
  pages: 310,
}

console.log(book.title)
console.log(book.author)
console.log(book.year)
console.log(book.pages)

book.isRead = false
book.pages = 320
delete book.year
console.log(book)
// book-ს სხვა ობიექტს ვერ მივანიჭებთ, მაგრამ ამ წიგნის თვისებებს შევცვლით.


// 12.
const user = { name: "luka", age: 22, city: "batumi" }
const { name, age, city } = user
console.log(`${name}, ${age} წლის, ${city}`)

const { phone } = user
console.log(phone)
// user-ში phone არ გვაქვს, ამიტომ დაიბეჭდება undefined.


// 13.
let products = [
  { name: "laptop", price: 1500 },
  { name: "mouse", price: 30 },
  { name: "phone", price: 900 },
  { name: "cable", price: 10 },
]

const isExpensive = (product) => product.price > 100

function getExpensiveProductNames(products) {
  return products.filter(isExpensive).map((product) => product.name)
}

const totalPrice = products
  .filter(isExpensive)
  .reduce((total, product) => total + product.price, 0)

console.log("100-ზე ძვირი პროდუქტები", getExpensiveProductNames(products))
console.log("სულ", totalPrice)
