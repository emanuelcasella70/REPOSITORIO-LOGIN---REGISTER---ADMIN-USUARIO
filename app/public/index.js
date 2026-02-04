const error = document.querySelector(".error");

document.getElementById("form").addEventListener("submit", async (e)=>{
    e.preventDefault()
     
    // console.log(e)

const resLogin = await fetch("/api/login", {
    method: "POST",
    headers:{"Content-type":"application/json"},
    body: JSON.stringify( {
        user: e.target.children.user.value,
        password: e.target.children.password.value
    })
})

if(!resLogin.ok) return error.classList.remove("error"); error.classList.add("true");
const res = await resLogin.json()
if(res.redirect){
   window.location.href = res.redirect;
}


})

