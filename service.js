//apicalling with async/await
const getDetails = async() => {
//request data gathering logic
   let userid = document.getElementById("userid").value;
   let para = document.getElementById("simple");
   let res = document.getElementById("sample");
   //validation logic
   if(userid==""){
    alert("please enter userid");
    return;
   }
   para.style.display="block";
//business logic
try{
   const [userresult,postresult] = await Promise.all([fetch(`https://jsonplaceholder.typicode.com/users/${userid}`),
        fetch(`https://jsonplaceholder.typicode.com/posts/${userid}`) ]);
        const userdata = await userresult.json();
        const postdata = await postresult.json();
        res.innerHTML = `<h2>${userdata.name}</h2>
        <p>${userdata.email}</p>
        <h2>Posts:</h2>
        <ul>
        ${postdata.map((item) => `<li>${item.title}</li>`)}
        </ul>`;
        
}
catch(err){
    res.innerHTML = "<h3>Something went wrong..</h3>";
}
   }
