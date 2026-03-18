/*console.log("Hello World")
    //var-> can be redeclared and reassigned
    var a = 15
    var a = 20

    // let->cannot be redeclared but  can be reassigned 
    var b = 123

// let b = 23-> error
    console.log(a+b)

    //const -> cannot be redeclared and cannnot be reassigned
    const c = 100

    //const c = 200
    // c = 200-> error

    const PI =3.14

    console.log (c, PI )

    let name = "Jose Karmel"
    console.log(name[3]);

    //array of numbers
    let arr_num = [1, 2, 3, 4, 5]

    //array of strings
    let arr_str = ["a", "b", "c",]

    //array of mixed data type 
    let arr_mixed = [1, "a", true, null, undefined, {key: "value"}, [1,24]]

    console.log (arr_num, arr_str, arr_mixed)

    function sum(x,y) {
        return x+y
  …}

    console.log( sum(2,4));*/

const { color } = require("chart.js/helpers")

    const heading = document.getElementsByTagName('h1')
    console.log(heading[0]. innerText)


    //manipulating the DOM

    heading[0].innerText ="Hello World"

    //manipulating the style of the element
    heading[0].style.color ="blue"
    heading[0].style.backgroundcolor ="yellow"