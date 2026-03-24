console.log("Hello World");

// Variables
const name="Volts-code";

let hasDownloadedResume=false;

let downloadCounter=0;

// Greeting
function showGreeting(name){

return "Hello my name is "
+name+
" welcome to my portfolio";

}

// Navigation
let menu=[

{title:"Summary",link:"index.html"},

{title:"Education",link:"education.html"},

{title:"Skills",link:"skills.html"},

{title:"Projects",link:"projects.html"}

];

$(document).ready(function(){

$("#dynamicMenu").html("");

// Build menu
for(let i=0;i<menu.length;i++){

let item=menu[i];

let link=

`<li class="nav-item">

<a class="nav-link"
href="${item.link}">

${item.title}

</a>

</li>`;

$("#dynamicMenu").append(link);

}

// Greeting show
let greeting=
document.getElementById(
"greetingMessage"
);

if(greeting)
greeting.textContent=
showGreeting(name);

// Skills show
showSkills();

// Projects show
displayProjects();

// Education table
buildEducationTable();

});

// Skills array
let skills=[

"Flexbox",
"CSS Grid",
"Digital Art"

];

// Show skills
function showSkills(){

$("#skillsList").html("");

for(let i=0;i<skills.length;i++){

let card=`

<div class="col-md-4">

<div class="card">

<div class="card-body">

<h5>${skills[i]}</h5>

<button class="editBtn btn btn-warning">

Edit

</button>

<button class="deleteBtn btn btn-danger">

Delete

</button>

</div>

</div>

</div>
`;

let newCard=$(card);

newCard.hide();

newCard.fadeIn();

// Delete
newCard.find(".deleteBtn")
.click(function(){

skills.splice(i,1);

newCard.slideUp();

setTimeout(function(){

showSkills();

},300);

});

// Edit
newCard.find(".editBtn")
.click(function(){

let newSkill=
prompt(
"Edit skill",
skills[i]
);

if(newSkill)
skills[i]=newSkill;

showSkills();

});

$("#skillsList")
.append(newCard);

}

}

// Add skill
$("#addSkillBtn").click(function(){

let newSkill=
$("#skillInput")
.val()
.trim();

if(newSkill==""){

alert("Enter skill");

return;

}

// duplicate check
let exists=false;

skills.forEach(function(skill){

if(skill.toLowerCase()
==
newSkill.toLowerCase())
exists=true;

});

if(exists){

alert("Skill exists");

return;

}

skills.push(newSkill);

showSkills();

$("#skillInput").val("");

});

// Keyboard
$("#skillInput").keydown(
function(e){

if(e.key=="Enter")
$("#addSkillBtn").click();

if(e.key=="Escape")
$("#skillInput").val("");

});

// Projects array
let projects=[

{

title:"Portfolio",

description:"Personal site",

deadline:
new Date("2026-12-31"),

imageURL:""

},

{

title:"Game Page",

description:"HTML showcase",

deadline:
new Date("2025-05-01"),

imageURL:""

},

{

title:"Resume",

description:"Interactive resume",

deadline:
new Date("2024-12-01"),

imageURL:""

}

];

// Display projects
function displayProjects(){

let container=$("#projectList");

if(!container.length)
return;

container.html("");

for(let i=0;i<projects.length;i++){

let today=new Date();

let status="";

if(projects[i].deadline > today){
status="Ongoing";
}

else{
status="Completed";
}

container.append(

`<div class="col-md-4">

<div class="card shadow">

<div class="card-body">

<h5>
${projects[i].title}
</h5>

<p>
${projects[i].description}
</p>

<p>

Deadline:
${projects[i].deadline.toDateString()}

<br>

Status:
<b>${status}</b>

</p>

</div>

</div>

</div>`

);

}

}

// Sort projects
$("#sortProjects").click(
function(){

projects.sort(function(a,b){

return a.deadline-b.deadline;

});

displayProjects();

});

// Download counter
function trackDownload(){

downloadCounter++;

let counter=
document.getElementById(
"downloadCount"
);

if(counter)
counter.textContent=
downloadCounter;

}

// Education arrays
let schools=["College"];

let degrees=[
"Associate Web Dev"
];

let years=[
"2023-2026"
];

// Build table
function buildEducationTable(){

let container=
document.getElementById(
"educationTable"
);

if(!container)
return;

let table=
document.createElement("table");

table.className=
"table";

table.innerHTML=`

<tr>
<th>School</th>
<th>Degree</th>
<th>Years</th>
</tr>

`;

for(let i=0;i<schools.length;i++){

table.innerHTML+=`

<tr>
<td>${schools[i]}</td>
<td>${degrees[i]}</td>
<td>${years[i]}</td>
</tr>
`;
}

container.appendChild(
table);

}