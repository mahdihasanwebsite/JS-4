//! find
//? mane khuje ber kora r jey value a mile jabe er pore r jabe na fast er tai dekhabe

// let num = [86,9,7,4,2,3,6];
// console.log(num.find(item => item % 2 == 1));

//! sort
//? ulta palta number thakle setake soja kora jay

// const number = [5,8,7,1,22,9,3,6,]
// console.log(number.sort((a,b)=> a-b));

// const number = [5,7,8,96,22,1,]
// const soja = number.sort((a,b) => a-b)
// console.log(soja);

//!reverse
//? soja k ulta kora jay

// const ulta = soja.reverse()
// console.log(ulta);

//! indexof
//? konta koto number a ache seta seta bole dewa jay

// const num = ['mehedi', 'hasan', 'kamal', 'habib', 'sese'];
// console.log(num.indexOf('habib'), );
// console.log(num.indexOf('mehedi'), );

//! includes
//? akhane check kore je value ta ache naki / r thakle true bolbe na thakle false bolbe

// const num = ['apple', 'banana', 'ko9la', 'pepe', 'khejur']
// console.log(num.includes('sosa'));

//! r upore ja ja deklam sob array er methot  oi golo kaj kortr hole arry a hote hobe
//? ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

 
//! object

// const num = {
//     name: 'mehedi',
//     email: 'mahdihasan@gmail.com',
//     rool : 26,
// }
// console.log(num.rool);
// console.log(num.name);
// console.log(num.email);
// console.log(num.cuntry);

// num.cuntry = 'bangladesh'
// num.rool = 44
// delete num.rool

// console.log(num);

//! nested object

// let num = {
//     name: 'hasan',
//     rool: 5,
//     city: 'dhaka',
//     addres: {
//         local: 'savar',
//         alaka: 'tarapur',
//         anam: {
//       medical: 'oi dike',
//          dhaba : 'chipay',
//      cuntry:{
//     des: 'banglaes',
//                 bides: 'sowdi'
//             }
//         }
//     }
// }

// console.log(num.rool);
// console.log(num.addres.local);
// console.log(num.addres.anam.medical);
// console.log(num.addres.anam.cuntry.bides);


//! Loop  > for , while , do while , for in , for of , forech

//? for

// for(i = 0; i <= 100; i++){
//    if(i % 2 == 1){
//     console.log(i);
    
//    }
    
// }

//?while

// let i = 0
// while(i <= 100){
//     console.log(i);
//     i++
// }

//? do while

// let i = 0
// do{
//     console.log(i);
//     i++
    
// }

// while(i <=200)

//! for of / for in 
//? ekta arry theke data ber korar jonno ay 2 ta lage 

//? for of

// const num = ['mahdi', 'hasan', 'faysal', 'kuddus']

// for( names  of num ){

// console.log(names);

// }

//? for in
//! akhane log a jodi amni dhortam tahole index number show korto r jodi [] ata use kortam tahole nam asto index number asto na

// const number = ['mahdi', 'hasan', 'faysal', 'kuddus']

// for(index in number){
//     console.log(number[index]);
    
// }



//? ata for diye o kora jay but onno rokom setay  dekbo

// const number = ['mahdi', 'hasan', 'faysal', 'kuddus' ,'khela ki hobe']

// for(i = 0; i < number.length; i++){
// console.log(number[i]);

// }
