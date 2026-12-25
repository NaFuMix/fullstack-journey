const applications = [
  { company: "ABC Tech", position: "Frontend Intern", status: "applied" },
  { company: "Mango Soft", position: "Backend Intern", status: "interview" },
  { company: "Blue Whale", position: "Full Stack Intern", status: "rejected" },
  { company: "Siam Code", position: "Frontend Intern", status: "offer" },
  { company: "Cloud Nine", position: "DevOps Intern", status: "applied" },
  { company: "Pixel Lab", position: "UI Developer Intern", status: "applied" },
  { company: "Data Hub", position: "Backend Intern", status: "rejected" },
  { company: "Green Byte", position: "QA Intern", status: "interview" },
  { company: "Open AI", position: "AI engineer", status: "offer"},
  { company: "Agoda", position: "Full Stack Intern", status: "rejected"}
];

function describe(app){
    return `${app.company} - ${app.position} (${app.status})`;
}
for(a of applications){
    console.log(describe(a));
}