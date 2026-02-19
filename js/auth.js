document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();

    const id = document.getElementById("studentId").value;
    const pass = document.getElementById("password").value;

    if(id && pass){
        localStorage.setItem("user", JSON.stringify({id:id}));
        window.location.href = "dashboard.html";
    }
});
