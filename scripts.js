// inverse number in javascripts
let a =  parseInt(prompt ("Enter a number"))
let  b;
sum =0;

while(a>0){
 b=a%10;
 sum=sum*10+b
//  a=  Math.floor (a/10);
a= parseInt(a/10) // to covert string to interger
}
console.log("reverse number is" +sum);

//  factorial number 

let n= parseFloat(prompt("Eneter a number of term"));

let fact= 1;

for (let i=1;i<=n;i++)
    {
    fact*=i;
}
console.log("factorial 0f given number is "+ fact);
 
// greatest number

let a= parseFloat(prompt(" Enter number of A"))
let b= parseFloat(prompt(" Enetr number of B "))
let c= parseFloat(prompt(" Enternumber Of C"))

if(a>b && a>c) {
    console.log(" A is greatest number ")

}
else if(b>a && b>c){
    console.log("B is greatest number")

}
else 
{
    console.log("C ia greatest number")
}

// positive or negative

let n= parseFloat(prompt(" Enter a Number"))

if(n>0){
    console.log(" Number is positive ")
}

else{
    console.log(" number is negetive")
}