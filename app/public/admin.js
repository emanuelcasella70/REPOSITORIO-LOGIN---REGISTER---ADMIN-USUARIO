document.getElementById("clvBtn").addEventListener("click", ()=>{
     document.cookie = "jwt=; Path=/; Expires=Thu, 1 juan 1970 00:00:01 GMT;";
     document.location.href = "/"
})