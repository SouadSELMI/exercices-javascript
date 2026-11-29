let acces;
let age =23;
let abonne= false;
let montantAchat = "400€"; 
let niveau;


if ( age >= 18  && ( abonne == true ||  Number(montantAchat.replace("€","")) >=500 )){

console.log("Accès VIP");
} 
