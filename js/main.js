// let tamil=Number(prompt("tamil mark "));
// let eng=Number(prompt("eng mark"));

// let name=prompt("name");


let balance=1000
let pin=Number(prompt("pin"));
let action=prompt("widthra or deposite")
let amt= Number(prompt("enter your amt"));
if(pin===1234){
   if(action==="widthra" ){
      if(amt>balance){
         alert("insufficient balan1234ce")
         throw new Error("insuffiecent")
      }
      balance-=amt
      console.log("successfully withdraw")
   }


   if(action==="deposite"){
      balance+=amt
      console.log("successfully deposite")
   
      }
}
console.log(balance)

