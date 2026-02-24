let students = [
  ["Thuy", 5],
  ["Chi", 6],
  ["Văn", 3],
];

// dùng reduce tính tổng điểm 

let numbers=[5,6,7];
let result= students.reduce((acc,value)=>{
    return acc+ value[1]
});
console.log("result",result);
