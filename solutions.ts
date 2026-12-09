

const multiplyValue = (value:number,multiplier?:number)=>{
  if(multiplier!= null){
    return value*multiplier;
  }
  else return value*2;
};
console.log(multiplyValue(10));
console.log(multiplyValue(10,5));
console.log(multiplyValue(7,0));


 const ProcessInput=(value:string|number|boolean)=>
 {
    if(typeof value=== "string")
        return value.trim().toLowerCase();
    else if(typeof value==="number") return value*10;
    else 
    {
        if(value=== true) return "Active";
        else return "Inactive"
    }

 };
  console.log(ProcessInput(" TypeScript "));
 console.log(ProcessInput(7));
 console.log(ProcessInput(true));
 console.log(ProcessInput(false));


 const formatCoordinate=(coordinate: readonly [number,number,string])=>{
   const [latitude,longitude,locationName]=coordinate;
   return`Location:${locationName}(${latitude},${longitude})`;
 };
 console.log(formatCoordinate([23.81, 90.41, "Dhaka"]));
 console.log(formatCoordinate([22.35, 91.78, "Chittagong"]));

 const concatenateArrays=<T>(...arrays:T[][]):T[]=> {
    return arrays.flat();
 };
 console.log(concatenateArrays(["a", "b"], ["c", "d"]));
 console.log(concatenateArrays([1, 2], [3, 4], [5]));


 interface Course{
    title:string,
    students:number,
    isPublished:boolean
 
}
   const getPopularCourses=(courses:Course[],minStudents:number)=>{

 }


 
