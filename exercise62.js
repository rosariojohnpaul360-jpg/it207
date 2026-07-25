// Practice exercise 6.2



const descriptiveWords = ["idol", "master", "ben10", "mapagmahal", "mismo", "i love you"];


function describeName() {
    const name = prompt("What is your name?");

   
    const randomIndex = Math.floor(Math.random() * descriptiveWords.length);
    const randomDescriptor = descriptiveWords[randomIndex];

   
    console.log(name + " is " + randomDescriptor);
}


describeName();