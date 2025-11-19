// let utterance = new SpeechSynthesisUtterance("Hello world!");
// speechSynthesis.speak(utterance);





let teamMembers = ["Maisha", "Arshe", "Sobita", "Rafi", "Farhana"];
console.log(teamMembers);

function salam(memberName) {
    console.log(`Salam ${memberName}`);
    let utterance = new SpeechSynthesisUtterance(`Welcome ${memberName}`);
speechSynthesis.speak(utterance);
}

for(let i=0; i < teamMembers.length; i++){
    salam(teamMembers[i]);
}


