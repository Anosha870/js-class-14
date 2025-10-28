// var document = document;
// console.log(document);
// var tagh1 = document.querySelector("h1")
// var para = document.querySelector("p")
// var tagh1 = document.getElementById("tagh1")
// var para = document.getElementsByTagName("p")
// console.log(tagh1, para);


// function clickme(){
//     var inp = document.getElementById("username").value

//     if(inp.type === "password"){
//         inp.type = "text"
//     }else{
//         inp.type = "password"
//     }
// }
// console.log(inp);


function Clickme (){
    var Name = document.getElementById("username").value

      var Email = document.getElementById("useremail").value
        var para = document.getElementById("userpassword").value
        var output = `[userName : ${Name}] [userEmail : ${Email}] [userpassword : ${userpassword}]`
      
     
        // var output = `userName : ${Name} userEmail : ${Email} userpassword : ${userpassword}`
        var tagName = document.getElementById("heading")
        tagName.innerHTML = output
}
        console.log(output)