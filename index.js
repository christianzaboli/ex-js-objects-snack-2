// 🏆 Code Question 1
const hamburger1 = { name: "Cheese Burger", weight: 250 };
const secondBurger = hamburger1;
secondBurger.name = 'Double Cheese Burger';
secondBurger.weight = 500;
​
console.log(hamburger1.name); // Verrá stampato "Double Cheese Burger"
console.log(secondBurger.name ); // Verrá stampato sempre "Double Cheese Burger"
// Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?
// In entrambi i casi verrano stampati "Double Cheese Burger" perché sono entrambi riferimenti ad un solo oggetto
// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?
// Solo uno


// ###################################################


// 🏆 Code Question 2
const hamburger2 = { 
    name: "Cheese Burger", 
    weight: 250,
    ingredients: ["Cheese", "Meat", "Bread", "Tomato"]
};
const secondBurger = {...hamburger2};
secondBurger.ingredients[0] = "Salad";
​
console.log(hamburger2.ingredients[0]); // ?
console.log(secondBurger.ingredients[0]); // ?
// P.S.: Ricordati che gli Array, come gli oggetti, sono dei Reference Type (Tipi di Riferimento)!
// Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?
// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?


// ###################################################


// 🏆 Code Question 3
const hamburger3 = { 
    name: "Cheese Burger", 
    weight: 250,
    maker: {
        name: "Anonymous Chef",
        restaurant: {
            name: "Hyur's Burgers",
            address: "Main Street, 123",
            isOpen: true,
        },
        age: 29
    }
};
​
const secondBurger = structuredClone(hamburger3);
const thirdBurger = structuredClone(hamburger3);
// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?
// ​


// ###################################################


// 🏆 Code Question 4
const chef = {
    name: "Chef Hyur",
    age: 29,
    makeBurger: (num = 1) => {
        console.log(`Ecco ${num} hamburger per te!`);
    },
}
​
const restaurant = {
    name: "Hyur's Burgers",
    address: {
        street: 'Main Street',
        number: 123,
    },
    openingDate: new Date(2025, 3, 11),
    isOpen: false,
};
// Qual è il metodo migliore per clonare l’oggetto chef, e perché?
// Qual è il metodo migliore per clonare l’oggetto restaurant, e perché?


// ###################################################


// 🎯 Code Question 5 (Bonus)
const hamburger = { 
    name: "Cheese Burger", 
    weight: 250,
    maker: {
        name: "Anonymous Chef",
        restaurant: {
            name: "Hyur's Burgers",
            address: "Main Street, 123",
            isOpen: true,
        },
        age: 29
    }
};
​
const newRestaurant = {...hamburger.maker.restaurant};
newRestaurant.name = "Hyur's II";
newRestaurant.address = "Second Street, 12";
const secondBurger = {...hamburger};
secondBurger.maker.restaurant = newRestaurant;
secondBurger.maker.name = "Chef Hyur";
​
console.log(hamburger.maker.name); // ?
console.log(secondBurger.maker.name); // ?
console.log(hamburger.maker.restaurant.name); // ?
console.log(secondBurger.maker.restaurant.name); // ?
// Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?
// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?