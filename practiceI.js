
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
// function DNAtoRNA(dna) {
//   const rna = dna.replaceAll('T','U');
//   console.log(rna)
// }

// DNAtoRNA("GACCGCCGCC")

// function high(x){
//   const alphabet = {
//     a:1,b:2,c:3,b:4,d:5,e:6,f:7,g:8,h:9,i:10,j:11,k:12,l:13,m:14,n:15,o:16,p:17,q:18,r:19,s:20,t:21,u:22,v:23,w:24,x:25,y:26,z:27
//   }
//   const words = x.toLowerCase().split(' ')
//   for(const char of words){
    
    
//   }
// }

// high('man i need a taxi up to ubud')

//map it then- reduce - pick the indexOf the highest one- use that index to find the word in original array
// function high(s){
//   let as = s.split(' ').map(s=>[...s].reduce((a,b)=>a+b.charCodeAt(0)-96,0));
//   return s.split(' ')[as.indexOf(Math.max(...as))];
// }
//////////////////////////////////
// function validatePIN (pin) {
//   const nums = '1234567890'.split('')
//   const arr = pin.toLowerCase().split('')
//   const filteredNum = arr.filter(x=> nums.includes(x)).length
//   const arrLength = arr.length
//   if(arrLength === 6 || arrLength === 4){
//     console.log(arrLength === filteredNum)
//   }else{
//     console.log(false)
//   }
//   console.log(arrLength,filteredNum)
// }

// validatePIN("-1123")
////////////////////////////////
// function hello(name) {
//     if(name === undefined || name ===''){
//      console.log('Hello, World!')
//     }else{
//     const lower = name.toLowerCase()
//     const myName = `${lower[0].toUpperCase()}${lower.slice(1)}`;
//     console.log(`Hello, ${myName}!`)
//     }
// }

// hello()
////////////////////////
function diamond(n){
  if(n<=0 || n%2===0){
    console.log("not good")
  }else{
    console.log('good')
  }
}

diamond(3)