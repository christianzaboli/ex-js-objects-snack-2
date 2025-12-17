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
console.log(hamburger2.ingredients[0]); // verrá stampato "Salad"
console.log(secondBurger.ingredients[0]); // verrá stampato ancora "Salad"
// P.S.: Ricordati che gli Array, come gli oggetti, sono dei Reference Type (Tipi di Riferimento)!
// Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?
// Verrá stampato "Salad" per lo stesso motivo dello snack precedente, riferimento allo stesso oggetto
// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?
// Sono stati creati 3 oggetti in memoria che peró hanno al loro interno lo stesso riferimento all'oggetto ingredients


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
//​ Sono stati creati 9 oggetti in memoria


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
// Il metodo migliore per clonare l'oggetto chef é usare lo spread operator, perché cosi il metodo makeBurger viene ripreso;
// mentre per l'oggetto restaurant il metodo migliore é structuredClone() perché cosí vengono copiati gli oggetti annidati e complessi 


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
console.log(hamburger.maker.name); // "Chef Hyur"
console.log(secondBurger.maker.name); // "Chef Hyur"
console.log(hamburger.maker.restaurant.name); // "Hyur's II"
console.log(secondBurger.maker.restaurant.name); // "Hyur's II"
// Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?
// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?
// Sono stati creati 5 oggetti in memoria


// ###################################################


// 🎯 Code Question 6 (Bonus)
const chef2 = {
    name: "Chef Hyur",
    age: 29,
    makeBurger: (num = 1) => {
        console.log(`Ecco ${num} hamburger per te!`);
    },
    restaurant: {
        name: "Hyur's Burgers",
        welcomeClient: () => {
            console.log("Benvenuto!");
        },
        address: {
            street: 'Main Street',
            number: 123,
            showAddress: () => {
                console.log("Main Street 123");
            }
        },
        isOpen: true,
    }
}
// Qual è il metodo migliore per clonare l’oggetto chef, e perché?
// chef3 = {...chef2, restaurant{...chef2.restaurant, address{...chef2.restaurant.address}}}


// ###################################################


// 🎯 Snack 7 (Bonus)
// Crea una funzione che permette la copia profonda (deep copy) di un oggetto, che copia anche i suoi metodi (proprietà che contengono funzioni). Usa l’oggetto di Code Question 6 come test.

// ⚠️ Serve usare una funzione ricorsiva! (fai un po’ di ricerca).
function deepCopy(obj) {
    if (typeof obj !== 'object'){
        return obj;
    }
    const copy = {};
    for(const key in obj){
        const value = obj[key];
        if (typeof value !== 'object') {
            copy[key] = value;
        } else {
            copy[key]  = deepCopy(value);
        }
    }
}
const copyChef = deepCopy(chef2)
console.log(copyChef);
