let saisie="         1233455        ";
if (saisie.trim()==="") {
    console.log("Champ obligatoire");
} else if (Number.isNaN(Number(saisie))){
console.log("« Nombre attendu »");
} else if (!Number.isInteger(Number(saisie))){
    console.log("« Nombre entier attendu »");
}else if ( Number(saisie)>=1 && Number(saisie) <=10){
    console.log("« OK »");
} else  {
    console.log("« Quantité entre 1 et 10 »");
}
