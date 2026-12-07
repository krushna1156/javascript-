const mydate = new Date()
console.log(mydate)
console.log(mydate.toString());
console.log(mydate.toDateString())
console.log(mydate.toISOString());
console.log(mydate.toLocaleDateString());


const newdate = new Date(2026,0,7)
console.log(newdate)
console.log(newdate.toString());
console.log(newdate.toDateString())
console.log(newdate.toISOString());
console.log(newdate.toLocaleDateString());

const timestamp = Date.now()
console.log(timestamp)
//this gives us timestamp in millisecond
//  and we can compare them the time in millisecond is used to comparison

//when we want to convert the this value into the second we use the following things 

console.log(Math.floor(Date.now()/1000))
console.log(Math.floor(timestamp/1000));

const todaydate = new Date(2026,0,1)
console.log(todaydate.getMonth())
console.log(todaydate.getDay());
console.log(todaydate.getMonth()+1);








