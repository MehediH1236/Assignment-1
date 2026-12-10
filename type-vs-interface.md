Title:core difference between type alias and interface.


introduction: Interface is used for define the structure of a object where as type alias is used to create union ,primitive,complex  type.
type status="success"|"failed"; //valid
interface status= "success"|"failed" //invalid

body:The major difference of type alias and interface are - we can give same name in two different interface but we cannot do this in type alias.The same named interfaces merged after giving the same name.
 interface me{
    name:string;
 }
 interface me{
    age:number;
 }

Interface uses extends keyword  on the other hand type alias use '&' symbol.
interface boy{
    name:string;
    age:number;

}
interface student extends boy{
    school:string;
}


conclusion: we will choose  interface when we need to create an object or a class because it support extends property and we will use type alias when we need multiple type like union,complex,primitive type.

