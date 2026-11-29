// cas n°2
let statut=200;
let texteAttendu = "Paiement accepté";
let texteObtenu  = "        ";
let dureeMs =2000;
if ( statut !== 200 ) {
    console.log("FAILED motif : « statut 500 »");

} else if  ( texteObtenu.trim() !== texteAttendu.trim() ) {
    console.log(`FAILED motif : le résultat attendu : ${texteAttendu}/ le résultat obtenu : ${texteObtenu}`);

} else if  (dureeMs >2000   ){
    console.log("FAILED motif : « SLOW »");

} else {
console.log("« PASSED»" );
}

