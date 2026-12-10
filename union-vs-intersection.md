Title:union and intersection type in typescript.


introduction:Union means one type from many type .Intersection means the properties of more than 1 type  will be aligned. The result type satisfy all the properties of those types.

Body: we can understand union like Logical OR where if one type is satisfied than than the variable is valid.
 type  result="Passed"|"failed"|"not available".
  
  const current_result:result="Passed" //valid



In intersection  it can be understand as Logical AND where all the type should be satisfied.
type consumer = {
    name: string;
    email: string;
};

type Dokandar = {
    role: string;
    permissions: string[];
};

type Broker = consumer & Dokandar;

conclusion: intersection type allows us to add multiple types into a single types the result must satisfy all the required properties. Union allows to have one of multiple possible types so that we can flexible in choosing what value will execute.