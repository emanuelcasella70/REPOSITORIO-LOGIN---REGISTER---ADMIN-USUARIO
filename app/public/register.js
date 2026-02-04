const error = document.querySelector(".error");

const miBoton = document.getElementById("btnRegist")

if(miBoton){
miBoton.addEventListener("submit", async (e)=>{
e.preventDefault()
// console.log(e)
        
        const response = await fetch("/api/register",{
method: "POST",
headers:{"Content-type":"application/json"},
body: JSON.stringify({
    user : e.target.children.user.value,
    nameUser: e.target.children.nameUser.value,
    password : e.target.children.password.value
})})

if(!response.ok) return error.classList.remove("error"); error.classList.add("true");
const res = await response.json()
if(res.redirect){
    window.location.href = res.redirect;
}

})  
}


