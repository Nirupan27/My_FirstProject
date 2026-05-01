function createGreeting ( firstName , lastName ){
    return "Hello " + [firstName] + [lastName] +  " ! Welcome_back ";
}

console.log(createGreeting ("Saro " , " Saran") );
console.log(createGreeting ("Mayu " , " Mayuran") );



function shout(name){
    return name.toUpperCase(shout);
}
let loudGreeting = shout(createGreeting("John", "Doe") );
console.log(loudGreeting );
