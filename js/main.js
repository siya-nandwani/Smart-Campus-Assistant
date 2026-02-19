const user = JSON.parse(localStorage.getItem("user"));
if(!user) window.location.href = "login.html";

document.getElementById("welcome").innerText = "Welcome " + user.id;

function showSection(id){
    document.querySelectorAll("main > div").forEach(d => d.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
}

function logout(){
    localStorage.clear();
    window.location.href = "login.html";
}
