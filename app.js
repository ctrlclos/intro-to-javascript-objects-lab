const pokemon = require('./data.js');

const game = {
  party: [],//Pokémon that you have caught!
  gyms: [
    { location: "Pewter City", completed: false, difficulty: 1 },
    { location: "Cerulean City", completed: false, difficulty: 2 },
    { location: "Vermilion City", completed: false, difficulty: 3 },
    { location: "Celadon City", completed: false, difficulty: 4 },
    { location: "Fuchsia City", completed: false, difficulty: 5 },
    { location: "Saffron City", completed: false, difficulty: 6 },
    { location: "Cinnabar Island", completed: false, difficulty: 7 },
    { location: "Viridian City", completed: false, difficulty: 8 },
  ],
  items: [//item in a player’s inventory
    { name: "potion", quantity: 4 },
    { name: "pokeball", quantity: 8 },
    { name: "rare candy", quantity: 99 },
  ],
}

/*
Exercise 1
1. Spend some time inspecting the **`pokemon` array** by running the console.dir() command.
2. Take note of the shape of the data. Each Pokémon object has:
   - Number: A number between 1 and 151
   - Name: A string representing the Pokémon's name
   - Type: A string indicating the Pokémon's type
   - HP (Hit Points): A numerical value representing the Pokémon's health
   - Starter: A boolean indicating whether the Pokémon is a starter

Pokémon Terminology:
- Number: Each Pokémon has a unique number as its identifier
- Type: Refers to a Pokémon's primary abilities
- Hit Points (HP): A measure of a Pokémon's health
- Starter Pokémon: Marked with a `starter` property set to `true`

The starter Pokémon options are:
- Pokémon 1: Bulbasaur
- Pokémon 4: Charmander
- Pokémon 7: Squirtle
- Pokémon 25: Pikachu

When you've completed your inspection, use console.log() to log JUST the name
of the Pokemon with the number 59 using the index of the Pokemon in the array.
*/
//console.dir(pokemon, { maxArrayLength: null })
console.log(pokemon[0]);
//id start from 1 but array items count from 0
console.log(pokemon[58].name);

/*
Exercise 2
1. Next, add a console.log to inspect the `game` object.
2. Take a moment to familiarize yourself with the **`game` object**. It has three
   properties: `party`, `gyms`, and `items`. All of these hold or will hold an
   array of objects.

As you move through the exercises:
- **`game.party`** will hold an array of **Pokemon objects** that you have caught
- **`game.gyms`** holds an array of objects, each representing a **gym**. Note
  the `completed` boolean property on each
- **`game.items`** holds an array of objects, each representing an **item** in
  a player's inventory

When you've completed your inspection, you can comment out the console.log
and move on to Exercise 3.
*/
console.log(game);

/*
Exercise 3
1. Add a new property to the `game` object. Let's call it "difficulty".
2. Choose a value for "difficulty" that you think fits the game. Ex: "Easy",
   "Med" or "Hard". How would you assign it?
*/
game.difficulty = ['Easy', 'Med', 'Hard'];
// select a random pokemon

/*
Exercise 4
1. Select a starter Pokémon from the `pokemon` array. Remember, a starter
   Pokémon's `starter` property is true.
2. Add this Pokémon to the `game.party` array. Which array method will you
   use to add them?
*/
let starterPokemon = pokemon[0];
game.party.push(starterPokemon);

/*
Exercise 5
1. Choose three more Pokémon from the `pokemon` array and add them to your party.
2. Consider different attributes like 'type' or 'HP' for your selection.
   Which array method will you use to add them?
*/
let nonStarterPokemon = game.party.push(pokemon[0], pokemon[3], pokemon[6]);

/*
Exercise 6
1. Set the `completed` property to true for gyms with a difficulty below 3.
2. Think about how you'd loop through the `gyms` array to check and update
   the `completed` property.
*/
for(let i = 0; i < game.gyms.length; i++) {
  if(game.gyms[i].difficulty < 3) {
    game.gyms[i].completed = true
  }
}

/*
Exercise 7
1. Evolve the starter Pokémon you added to your party earlier. Each starter
   Pokémon evolves into a specific one.
2. How would you replace the current starter Pokémon in your party with its
   evolved form?

Hint: The existing starter Pokemon will be *replaced* in your party with the
Pokemon it evolved into. The splice() array method is ideal for replacing one
element with another.

Evolution map:
- Pokemon 1: Bulbasaur evolves into Pokemon 2: Ivysaur
- Pokemon 4: Charmander evolves into Pokemon 5: Charmeleon
- Pokemon 7: Squirtle evolves into Pokemon 8: Wartortle
- Pokemon 25: Pikachu evolves into Pokemon 26: Raichu
*/
console.log(game.party[0])
game.party.splice(0, 1, pokemon[1]);
console.log(game.party[0])

/*
Exercise 8
1. Print the name of each Pokémon in your party.
2. Consider using a loop or an array method to access each Pokémon's name.
*/
game.party.forEach((item) => {
    console.log(item.name);
  }
);
console.log('------------')
/*
Exercise 9
1. Can you print out all the starter Pokémon from the `pokemon` array?
2. Think about how you can identify a starter Pokémon and then log their names.
*/
pokemon.forEach((pokemon, index) => {
  if(pokemon.starter) {
    //console.log(pokemon);
    console.log(index + '-' + pokemon.name);
  }
});

/*
Exercise 10
Create a method called `catchPokemon` and add it to the `game` object. You
should not need to edit the original game object directly. This method should:
  - Accept an object as a parameter called `pokemonObj`
  - Add the `pokemonObj` to the `game.party` array
  - Not return anything

After writing this method, call it and pass in a Pokemon object of your choice
from the `pokemon` data to catch it.
*/
game.catchPokemon = (pokemonObj) => {
  game.party.push(pokemonObj);
}
console.log(game.party);
console.log('---------');
game.catchPokemon(pokemon[11]);
console.log(game.party);

/*
Exercise 11
1. Copy the `catchPokemon` method that you just wrote above, and paste it below.
   Modify it so that it also decreases the number of pokeballs in your inventory
   each time you catch a Pokémon.
2. How will you find and update the quantity of pokeballs in the `game.items`
   array?

Tips:
- For this exercise, it's okay to have a negative number of pokeballs.
- After updating the method, call it and pass in a Pokemon object of your choice
  from the `pokemon` data to catch it.
- Also, log the `game.items` array to confirm that the pokeball quantity is
  being decremented.
*/
game.catchPokemon = (pokemonObj) => {
  game.party.push(pokemonObj);

  game.items.forEach((item) => {
    if (item.name == 'pokeball') {
      item.quantity -= 1;
    }
  })
}
game.catchPokemon(pokemon[13]);
console.log(game.items);
console.log(game.party);

/*
Exercise 12
1. Similar to Exercise 6, now complete gyms with a difficulty below 6.
   How will you approach this?
   (change the value of `completed` in the qualifying objects from false to true).
*/
game.gyms.forEach((gym) => {
  // because less than 3 has already been done earlier
  if(gym.difficulty >= 3 && gym.difficulty < 6) {
    gym.completed = true;
  }
});

console.log(game.gyms);

/*
Exercise 13
1. Create a `gymStatus` method in `game` to tally completed and incomplete gyms.
2. How will you iterate through the `gyms` array and update the tally?
   Remember to log the final tally.

This method should:
  - Not accept any arguments.
  - Initially create a constant `gymTally`, which is an object that has two
    properties: `completed` and `incomplete`, both of which are initially set to 0.
  - Iterate through the objects in the `game.gyms` array and update the
    properties on `gymTally` as follows:
    - `completed` should count how many gyms in the array have a value of `true`
      for their `completed` property.
    - `incomplete` should count how many gyms in the array have a value of
      `false` for their `completed` property.
  - Log the value of `gymTally`.
  - The method should not return anything.

For example, if five gym objects have a value of `true` on their `completed`
property and three gym objects have a value of `false` on their `completed`
property, the logged value would be: `{ completed: 5, incomplete: 3 }`.
*/
game.gymStatus = () => {
  game.gymTally = {
    completed: 0,
    incomplete: 0
  }
  game.gyms.forEach((gym)=>{
    gym.completed == true ? game.gymTally.completed += 1 : game.gymTally.incomplete += 1;
  })
  console.log(game.gymTally);
}
game.gymStatus();

/*
Exercise 14
1. Add a `partyCount` method to `game` that counts the number of Pokémon in
   your party.

This method should:
  - Not accept any arguments.
  - Count the number of Pokemon in the party.
  - Return the found number of Pokemon in the party.
*/
game.partyCount = () => {
  let counter = 0;
  if(game.party != []) {
    game.party.forEach((party) => {
      counter += 1;
    })
  }
  return counter;
  // or simpler
  //return game.party.length
}
console.log("Your party count is " + game.partyCount());

/*
Exercise 15
1. Now, complete gyms with a difficulty below 8. Reflect on how this is similar
   to or different from the previous gym exercises.
   (change the value of `completed` in the qualifying objects from false to true).
*/
game.gyms.forEach((gym) => {
  if(!gym.complete) {
    // already have the other difficulty scores covered earlier in the code;
    if(gym.difficulty >= 6 && gym.difficulty < 8) {
      gym.completed = true;
    }
  }
})
console.log(game.gyms);
console.log('---------')

/*
Exercise 16
1. Log the entire `game` object to the console. Take a moment to review the
   changes you've made throughout the exercises.
*/
console.log(game);


console.log("--------LEVEL UP----------");

/*
Exercise 17
1. Arrange the Pokémon in `game.party` by their **HP**. The one with the
   highest HP should come first.
2. You'll need to use the `.sort()` method. How does the compare function
   work in sorting numbers?

For this exercise, you'll need to make use of a **compare function** to
define the sort order of `.sort()`.
*/
//{ number: 14, name: 'Kakuna', type: 'bug', hp: 45, starter: false }
function compareHP(pokemon1, pokemon2) {
  // if the first pokemon in the comparison
  // has a bigger hp than the second pokemon in the comparison
  // then i want the first pokemon to come first (return -1) (sort the first pokemon before the second one)
  if(pokemon1.hp > pokemon2.hp) {
    return -1;
  }
}
const sortedPokemonsByHP = game.party.sort(compareHP)
console.log(sortedPokemonsByHP);
/*
Exercise 18
Add a new property to the `game` object called `collection` and initialize
its value to an **empty array**.

Copy the `catchPokemon` method you wrote in Exercise Eleven and paste it below.
Modify it so that:
  - Ensure that **no more than six Pokemon** can be in the party at any time.
    Excess Pokemon should be placed in the `game.collection` array.
  - It's up to you how to distribute Pokemon in a situation where more than six
    would be placed into the `game.party` array.

Again, for this exercise, it's okay to have a negative number of pokeballs.

After updating the method, use it by calling it and passing in a pokemon object
of your choice from the `pokemon` data to catch it.

Also, log the `game.items` array to confirm that the pokeball quantity is
being decremented.
*/
game.collection = [];
game.catchPokemon = (pokemonObj) => {
    if(game.party.length < 6) {
      game.party.push(pokemonObj);
    }
    else {
      game.collection.push(pokemonObj)
    }

  game.items.forEach((item) => {
    if (item.name == 'pokeball') {
      item.quantity -= 1;
    }
  })
}
// game.catchPokemon(pokemon[13]);
// console.log(game.items);
// console.log(game.party);
/*
Exercise 19
Copy the `catchPokemon` method that you just wrote above, and paste it below.
The time has come to make it so that we **cannot catch a Pokemon when we do
not have any pokeballs** to catch it with.

Modify the method so that if there are **no pokeballs** a message will be
displayed that there are not enough pokeballs to catch the desired Pokemon.

Also, ensure that the Pokemon isn't added to the `game.party` or the
`game.collection`.
*/
game.collection = [];
game.catchPokemon = (pokemonObj) => {
    game.items.forEach((item) => {
      if (item.name == 'pokeball' && item.quantity > 0) {
        item.quantity -= 1;
      }
      else {
        /**
         * return statement breaks out of function
         * making sure pokemon isnt added to party
         * or collection
         */
        return "cannot catch Pokemon - no pokeballs left :(.";
      }
    })

    if(game.party.length < 6) {
      game.party.push(pokemonObj);
    }
    else {
      game.collection.push(pokemonObj)
    }
}

/*
Exercise 20
Copy the `catchPokemon` method that you just wrote above, and paste it below.
Modify it so that you can just pass in the **name of a Pokemon** instead of
an entire object, and the method will look up the Pokemon from the data set
for you.

The string passed in should be allowed to be **any case** (for example, if the
string 'PiKacHU' is passed to the function, it should match to 'Pikachu' in
the data set).

If there is **not a match**, then return a string noting that the selected
Pokemon does not exist. Ensure you do not decrement the pokeball count if an
invalid Pokemon name is passed in, and also ensure that the Pokemon isn't
added to the `game.party` or the `game.collection`.
*/
game.collection = [];
game.catchPokemon = (myPokemon) => {
      game.items.forEach((item) => {
      if (item.name == 'pokeball' && item.quantity > 0) {
        item.quantity -= 1;
      }
      else {
        /**
         * return statement breaks out of function
         * making sure pokemon isnt added to party
         * or collection
         */
        return "cannot catch Pokemon - no pokeballs left :(.";
      }
    })

    if(game.party.length < 6) {
      if (typeof myPokemon == 'string') {
        pokemon.forEach((p) => {
          if(p.name.toLowerCase() == myPokemon.name.toLowerCase()) {
            game.party.push(p);
          }
        })
      }
      else {
        game.party.push(myPokemon);
      }
    }
    else {
        if (typeof myPokemon == 'string') {
        pokemon.forEach((p) => {
          if(p.name.toLowerCase() == myPokemon.name.toLowerCase()) {
             game.collection.push(p);
          }
        })
      }
      else {
        game.collection.push(myPokemon)
      }
    }
}


/*
Exercise 21
Dynamically construct an object with the existing `pokemon` data **sorted by
the different pokemon types**. The object will have this structure:

{
  grass: [
    { number: 1, name: 'Bulbasaur', type: 'grass', hp: 45, starter: true },
    { number: 2, name: 'Ivysaur', type: 'grass', hp: 60, starter: false },
    { number: 3, name: 'Venusaur', type: 'grass', hp: 80, starter: false },
    // more grass type Pokemon objects...
  ],
  fire: [
    { number: 4, name: 'Charmander', type: 'fire', hp: 39, starter: true },
    // more fire type Pokemon objects...
  ],
  water: [
    // water type Pokemon objects...
  ],
  // etc... until there is an array for every Pokemon type!
}

Log the object when it's constructed.
*/
function groupPokemonByType(arrayOfPokemonObjects) {
  const groupedResults = {};
  for(currentPokemon of arrayOfPokemonObjects) {
    const pokemonType = currentPokemon.type;
    if(!groupedResults[pokemonType]) {
      groupedResults[pokemonType] = [];
    }
    groupedResults[pokemonType].push(currentPokemon);
  }
  return groupedResults;
}
console.log(groupPokemonByType(pokemon));
