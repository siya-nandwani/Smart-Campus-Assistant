function generatePlan(){
    const hours = document.getElementById("studyHours").value;
    let plan = "";

    if(hours >= 5) plan = "Excellent! Focus on revision + practice.";
    else if(hours >= 3) plan = "Good! Revise daily & solve problems.";
    else plan = "Increase study hours & focus on weak topics.";

    document.getElementById("studyPlan").innerText = plan;
}
