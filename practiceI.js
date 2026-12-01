
// function paperwork(n, m) {
//   console.log(n<=0 || m<=0? 0: n*m)
// }

// paperwork(-5,-5)


/////////////////////////////

// function past(h, m, s){
//   const hour = h*3600000;
//   const minute = m*60000;
//   const second = s*1000;
//   return hour+minute+second
// }

// past(1,1,1)
//////////////////////////////
function divisibleByThree(str){
  const num = str.split('').map(x=> Number(x)).reduce((acc,num)=> acc+num)
console.log(num%3 === 0? true:false)
}

divisibleByThree('88')