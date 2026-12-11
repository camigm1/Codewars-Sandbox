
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
// function divisibleByThree(str){
// const num = str.split('').map(x=> Number(x)).reduce((acc,num)=> acc+num)
// console.log(num%3 === 0? true:false)
// }

// divisibleByThree('88')
//////////////////////////////////////

// function duplicateEncode(word){
//   const counts= {}
//   const arr = word.toLowerCase().split('')
//   for(const letter of word.toLowerCase()){
//     counts[letter] = (counts[letter] || 0) + 1
//   }
//    const replace = arr.map(x=> { return counts[x]>1? ')':'('
//    }).join('')
//    console.log(replace)
// }

// duplicateEncode("CodeWarrior")
////////////////////////////////
function DNAtoRNA(dna) {
  const rna = dna.replaceAll('T','U');
  console.log(rna)
}

DNAtoRNA("GACCGCCGCC")