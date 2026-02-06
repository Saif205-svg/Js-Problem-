/***

Ticket fare Calculator
    - Children (age < 10): free
    - Students get a 50% discount
    - Senior citizens (age >= 60) gets a 15% Discount
    - Otherwise Regular ticket fare 800 tk
*/
let age= 22;
let student = false;

if(age<10){
    console.log('Ticket freee');
} else if(student===true){
    console.log('You can get 50% disscount');
} else if(age>=60){
    console.log('get 15%')
} else{
    console.log('you can pay 800 tk');
}