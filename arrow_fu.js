/*let greet = (user) =>
{
    console.log("hello" + user);
    return 1;
}
console.log(greet('mona'));*/


/*let emp = {
     id: 102,
     name :'mona',
     age : 25,
    'work exp': 5
}
console.log(emp['age']);*/



// js object creation by instance of object 

/*const user = new Object();
let input = 'name'
 user.id = 123
 user.name = 'mona'
 user.mark = 1000
 console.log(user[input])*/

 /*const user = {
     email: "mishra.monalisa 19982gmail.com",
     fullname: {
           userfullname:{
             fname:'mona',
             lname:'lisa'
           }
        }
    }
    //console.log(user.fullname.userfullname.lname)
    console.log(object.keys[user])
*/
 // this is for github check@@@@@@@@@@@
    //using js object constructor
 
function Person(eid,ename,salary){   
    this.eid=eid;   
    this.ename=ename;   
    this.salary=salary;   
}   
 e=new Person(21,"Sagar dip",70000);   
console.log(e.ename); 
