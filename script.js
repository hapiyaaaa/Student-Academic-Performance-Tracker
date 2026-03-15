let grades = JSON.parse(localStorage.getItem("grades")) || [];

function saveData(){
localStorage.setItem("grades", JSON.stringify(grades));
}

function displayGrades(){

let table = document.getElementById("gradeTable");
table.innerHTML="";

grades.forEach((g,index)=>{

let row = document.createElement("tr");

row.innerHTML = `
<td>${g.subject}</td>
<td>${g.quiz}</td>
<td>${g.assignment}</td>
<td>${g.exam}</td>
<td>${g.average}</td>
<td><button class="delete-btn" onclick="deleteGrade(${index})">Delete</button></td>
`;

table.appendChild(row);

});
}

function addGrade(){

let subject = document.getElementById("subject").value;
let quiz = document.getElementById("quiz").value;
let assignment = document.getElementById("assignment").value;
let exam = document.getElementById("exam").value;

if(subject=="" || quiz=="" || assignment=="" || exam==""){
alert("Please fill all fields");
return;
}

let avg = ((+quiz + +assignment + +exam)/3).toFixed(2);

grades.push({
subject,
quiz,
assignment,
exam,
average:avg
});

saveData();
displayGrades();

document.getElementById("subject").value="";
document.getElementById("quiz").value="";
document.getElementById("assignment").value="";
document.getElementById("exam").value="";
}

function deleteGrade(index){
grades.splice(index,1);
saveData();
displayGrades();
}

displayGrades();