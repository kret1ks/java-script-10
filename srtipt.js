const numbers = [1, 5, 8, 12, 3, 15, 7, 20];
const words = ['кіт', 'собака', 'миша', 'папуга', 'хомяк'];

// Функція countItems тут

const countItems = (array, condition) => {
    let count = 0;
    for(const element of array){
        if(condition(element)){
            count += 1;
        }
    }
    return count;
}


const isEven = num => num % 2 === 0;
const isLarge = num => num > 10;
const isShort = word => word.length <= 3;


console.log('Парних чисел:', countItems(numbers, isEven));
console.log('Чисел більше 10:', countItems(numbers, isLarge));
console.log('Коротких слів:', countItems(words, isShort));

















const calculate = (a, b, operation) => {
    return operation(a, b);
}
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => {
    if(b === 0){
        return "ПОМИЛКА ділення на нуль!!!!!!!"
    }
    return a / b;
}





// Функція calculate тут

// Стрілкові функції для операцій тут

// Тестування
console.log(calculate(10, 5, add));      // Повинно показати 15
console.log(calculate(10, 5, subtract)); // Повинно показати 5
console.log(calculate(10, 5, multiply)); // Повинно показати 50
console.log(calculate(10, 5, divide));   // Повинно показати 2
console.log(calculate(10, 0, divide));   // Повинно показати помилку
















// Створіть функцію, яка повторює певну дію задану кількість разів, використовуючи колбек-функцію для генерації повідомлень.



const repeatMessage = (times, messageCreator) => {
 for(let i = 0; i < times; i += 1){
    messageCreator(i + 1)
 }
}

const sayHello  = (i) => {
    console.log("HELLO WORLD" + i);   
}
repeatMessage(3, sayHello);




// Створіть власну функцію обробки списку фільмів, яка може застосовувати різні дії до кожного фільму у колекції.

const processMovies = (movies, callback) => {
  for(let i = 0; i < movies.length; i += 1){
    callback(movies[i], i)
  }
}

//виводить всі назви фільму
function showTitle(movie, index){
    console.log(index + 1 + ". " + movie);
}
//виводить кількість букв у слвоі
function showTitleLenght(movie, index){
    console.log(movie + "має" + movie.length + " букв");
}


//пишить все з великої букви
function showUpperCase(movie, index){
    console.log(movie.toUpperCase());
}

const movies = ["Shrek", "Avatar", "Frozen"];

console.log("назви");
processMovies(movies, showTitle);

console.log("довжина назв");
processMovies(movies, showTitleLenght);

console.log("великі літери");
processMovies(movies, showUpperCase);










