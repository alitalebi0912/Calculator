let qstion = +prompt("plese enter your numbrt :")
let qstiontwo = prompt("plese enter your numbrt :")
let qstionthree = +prompt("plese enter your numbrt :")

switch (qstiontwo) {
    case "+":
        alert(qstion + qstionthree);

        break;

    case "-":
       alert(qstion - qstionthree);

        break;

    case "/":
       alert(qstion / qstionthree);

        break;

    case "*":
        alert(qstion * qstionthree);

        break;
    default:
        console.log("undifind number");
        
        break;
}

