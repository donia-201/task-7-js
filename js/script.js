/*---------1-----------------*/

let arr=[2,10,5,20,9, 30, 3];
function bigNum(array){
 let big= 0
for(i=0 ; i< arr.length ; i++){
    if(arr[i] > big){
        big= arr[i]
    }
}
return big;
}
console.log("bigger num in array equal --> " + bigNum(arr));

/*---------2-----------------*/
let arr1= ["Ahmed", "Ismail" ,"Donia", "shahd" ,"tarek" ];
function firstLast(array){
    return ` First Element --> ${arr1[0]} & Last Element --> ${arr1[arr1.length-1]}`;

}
console.log(firstLast(arr1));
/*---------3-----------------*/
 let arr2=[2, 3, 67, 23, 5 ,10];
  function sum(array){
    let sum=0;
    for(i =0 ; i < arr2.length ; i++){
        sum+= arr2[i];
    }
    return sum;
 }
 console.log(" Sum of Elements equal --> " + sum(arr2));
 /*---------4-----------------*/
let arr4=[3,"", 5,"Donia" ,"Somaia" ,"",10 , "a"];
function removeEmpty(array){
let newArr= array.filter( item => item!== "");
 return newArr
    }
 console.log(removeEmpty(arr4));
 /*---------5-----------------*/
let person = {
    Name: "Donia",
    age: 20,
    city:"alexandria",
};
  console.log(` My name is ${person.Name} , My Age is ${person.age} , I live at ${person.city}`);
   /*---------6-----------------*/
   let arr5= [3, 4, 7, 7,9, 10, 7];
   function count(array , item){
    count=0
    for(i=0; i< array.length ; i++ ){
        if(array[i] === item )
            count++ ;
            }
            return count;
   }
 console.log("this item has reabeted "+ count(arr5 , 7) +" times");
    /*---------7-----------------*/
    let arr6=["Ahmd", "Donia","ali", "Afify","Salma" ,"ibrahim","Menna"];
    function length(array){
        for(i=0; i< array.length ; i++){
            console.log(array[i].length);
        }
    }
    length(arr6);
/*---------8-----------------*/
let arr7=[1, 2, 3, 4, 5];
let reverse= arr7.map((_,i, array)=>array[array.length-1 -i]);
console.log(reverse);
/*---------9----------------*/
let arr8=[1, 2, 4, 5 , 10 ,6, 9];
let even= arr8.filter(e => e%2 ===0 );
    console.log(even);
/*---------10----------------*/
let arr9=["madam", "donia", "level"];
function isPalindrome(array){
    return array.filter( word=> {
        let cleaned= word.toLowerCase();
        return cleaned===cleaned.split('').reverse().join('');
    }); 
 return word ;
}
console.log(isPalindrome(arr9))
/*---------11----------------*/

let Person={
    name:"donia",
    age:20,
faculty: "science",
};
 function Print(Person){
    return Person;
 };
 console.log(Print(Person));
 /*---------12----------------*/
 let students=[{name:"donia", grade: 95},
 {name:"tarek", grade:93}, {name: "ahmed", grade:81} ,{name:"menna", grade:70}
 ];
  let successfull= students.filter(student =>{
    return student.grade >80;
  });
console.log(successfull);
/*---------13----------------*/
 let arrF=[1,[2,[3,[4]]]];
 function flatten(arr){
 return arr.reduce((acc, curr) =>{
    if(Array.isArray(curr)){
        return acc.concat(flatten(curr));
    }
    else return acc.concat(curr);
 }, []);
 }
console.log(flatten(arrF));
/*---------14----------------*/
let Num=[20, 33, 54, 21 ,52];
function Max2(array){
   let max1=0; 
  let  max2=0;
    for(i=0; i< array.length ; i++){
        if( max1< array[i]){
            max2 = max1,
            max1=array[i];
        } else if( max1 > array[i] && max2 <[array[i]])
             max2=array[i];
    }
    return max2;
}
console.log(Max2(Num));
/*---------15----------------*/
let Names=["Ahmed" ,"Donia","Salma","Doaa","ayman" ,"salem"];
let group= Names.reduce((acc , name)=>{
    let firstChar= name[0].toLocaleLowerCase();
    if(!acc[firstChar]){
        acc[firstChar]=[]
    } acc[firstChar].push(name);
    return acc;
},{});
console.log(group);
/*---------16----------------*/
let num1=[2,4,6,3,9];
let num2= [3,5,7,2,9];
 function commonElements(array1 ,array2){
    let set= new Set(array2)
    let common=[];
    for (let item of array1){
        if(set.has(item) && !common.includes(item)){
            common.push(item);
        }
    } return common;
 }
 console.log(commonElements(num1, num2));
 /*---------17----------------*/
 let Fnum=[2, 3, 4, 2, 5, 3, 3, 2];
 function Freq(arr){
    let freq={};
    for(let item of arr){
        freq[item]= (freq[item] || 0)+1 ;
    } return freq;
 }
 console.log(Freq(Fnum));
 /*---------18----------------*/
 let boy={
        name:"Ali",
        gender:"male",
        age:20,
        city:"alex",
 }; 
 let girl={
        name:"Sara",
        gender:"female",
        age:20,
        city:"alex",
 };
function merge( obj1, obj2){
    return { ...obj1, ...obj2};
} console.log(merge(boy, girl));
 /*---------19----------------*/
 let Rarr=[1,2,3,4,5];
 function rotateArr(arr, k){
    return arr.slice(-k).concat(arr.slice(0, arr.length-k));
 }
console.log(rotateArr(Rarr, 2));
 /*---------20----------------*/
const Girl={
    name:"Donia",
    age:20,
    univirsity:{
        address: "alex",
        faculty:"scince",
        friends:["Sama", "Malak","Menna","Aliaa"]
    },

};
function DeepCopy(object){
    return JSON.parse(JSON.stringify(object));
}
let cloned= DeepCopy(Girl);
console.log(Girl);
console.log(cloned);
 /*---------21-->Bonus----------------*/
 let Nums1={
    a:1,     b:2,        c:{
        d:4,      e:{
            f:6
        }, 
    },
 };
  let Nums2={
    a:10,     b:2,        c:{
        g:4,      e:{
            v:60
        }, 
    },
 };
  let Nums3={
    a:1,     b:2,        c:{
        d:4,      e:{
            f:6
        }, 
    },
 };
 function deepEqual(object1, object2){
    if( object1 === object2)
         return true;
        if( typeof object1 !== "object" || object1 === null || typeof object2 !== "object" || object2 === null){
            return false;
        }
        const keys1= Object.keys(object1);
        const keys2= Object.keys(object2);
        if(keys1.length !== keys2.length)
            return false;
        for(key of keys1){
            if(!keys2.includes(key))
                return false;
            if(!deepEqual(object1[key], object2[key]))
                return false;
            }
            return true;
 }
console.log(deepEqual(Nums1 , Nums2));
console.log(deepEqual(Nums1 , Nums3));
console.log(deepEqual(Nums3 , Nums2));
