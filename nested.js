/***

if you get more then 80 then inside your friend score. 
    If your friend get more than 80. then go for a lunch. 
    if your friend get below 80 but greater than or equal 60 then tell your friend, good luck next time. 
    if your friend get less than 60 but more than or equal to 40 then, keep your friend's message unseen.
    if your friend get less than 40, block your friend
if you get less than 80 go to home and sleep and act sad

Note: 
use nested if-else-if-else
*/

let myScore = 85;
let freindScore = 33;

if(myScore>80){
    if(freindScore>80){
        console.log('Colo lunch kori');
    }
    else if(freindScore<=80 && freindScore>=60){
        console.log('Good luck next time');
    } else if(freindScore<=60 && freindScore>=40){
        console.log('Message dekhmu na');
    } else{
        console.log('Blocked!')
    }
} else{
    console.log('sleep and act');
}