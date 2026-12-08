const employee  ={
    name : "krushna",
    email :"krushna@gmail.com",
    rollno : "34",
    designation :"ASE"

}
console.log(employee);
employee.email = "jkrushna@gmail.com"//changing the object or modiffying the content of objects
Object.freeze(employee)//by using this we can freeze the object attributes we cant able to change 
//the attributes of object

console.log(employee["email"])


const teacher = {}
teacher.email = "teacher@gamil.com"
teacher.emp_id = 1234
teacher.isloggedin = false
teacher.male = false

console.log(teacher)
// we can define and insert the attrributes in th objects by using the above method also

const regularuser = {
    email:"user@gmail.com",
    fullname:{
        nickname:{
            previousname : "miku",
            latestname : "oogy"
        },
        
    },
    isloggedin : true

}
console.log(regularuser.fullname)

const obj1 =  {a:1,b:2}
const obj2 = {c:3,d:4}
const obj3 = {e:5,f:6}
const obj4 = {g:7,h:8}

const obj5 = {...obj1,...obj2,...obj3,...obj4}
//this is  one method is used to merge the different object this similar method is used in aray also
console.log(obj5)

const obj6 = Object.assign({},obj1,obj2,obj3,obj4)
//this is another method which is used to merge the object using the assig method 
console.log(obj6)

// destructing of the atributes i sdone for easy acess

const user = {
    name : "krushna",
    id : 123
}

const {name:nav}= user
console.log(nav)
//this is called as destructing of attributes 
