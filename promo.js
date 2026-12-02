//Ex14:
//3. Utilisez un switch sur code pour traiter chaque cas.
let codeSaisi = " nova20"
codeSaisi = codeSaisi.toUpperCase().trim();
let montant =40;
let clientFidele =false;

switch(codeSaisi){

    case"NOVA20":
    if (clientFidele===true){
        console.log("−20 % réservé aux clients");
    }else {
        console.log("Réservé aux clients fidèles");
    }
        break;


     case"NOVA10":
    if (montant>=30){
        console.log("−10 %");
    }else {
        console.log("Minimum 30 €");
    }
        break;
    case null :
    break;

    default:
        console.log("Code invalide");
        break;
    }

