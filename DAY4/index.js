const http=require('http');
const url=require('url');

  const Database=[{name:"Piyush",age:10,enail:"pd3429978@gmail.com"},
    {name:"Mohit",age:20,email:"santudubey45@gmail.com"}
  ]
  
  function createUser(user){
    Database.push(user);
  }
  //user = {email:"Pd3429978@gamil.com"}
  function DeleteUser(user){
    let index=0;
    for(let i=0;i<Database.length;i++){
        if(Database[i].email == user.email){
            Database.splice(i,1);
            break;
        }
    }
   
 }

 // user={email:"pd3429978@gmail.com",age:10}
//  function patchupdate(user){
    // for(let i=0;i<Database.length;i++){
    //     if(Database[i].email== user.email){

    //     }
    // }
//  }

const server = http.createServer((req,res)=>{
//    if(req.url=="/userInfo"){
//     res.end(JSON.stringify(Database));
//    }

//    else if(req.url=="/createuser"){
//     Database.push({name:"PP",age:11,email:"piyush.dubeycse2024@gmail.com"});
//     res.end("User is created");
//    }

//    else if(req.url=="/deleteuser"){
//     Database.pop();
//     res.end("User is Deleted");
//    }
// instead of this we can do this things 
const parsed=url.parse(req.url,true);
const operation =parsed.pathname.slice(1);

 if(operation=="deleteUser"){
  DeleteUser(parsed.query);
  res.end("I have delete the user");
  return;
 }

 else if(operation=="createuser"){
    createUser(parsed.query);
    res.end("User is creted");
    return;
 }

 else if(operation=="getuser"){
  res.end(JSON.stringify(Database));
  return;
 }
})

server.listen(3000,()=>{
    console.log("Server is listening at port 3000");
})