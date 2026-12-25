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

function addApplication(list, company, position){
    list.push({company: company, position: position, status: "applied"});
}

function changeStatus(list, company, newStatus){
    for(find of list){
        if(company == find.company){
            find.status = newStatus;
            return true;
        }
    }
    return false;
}

function describe(app){
    return `${app.company} - ${app.position} (${app.status})`;
}

// for(const a of applications){
//     console.log(describe(a));
// }

addApplication(applications, "Red Panda", "Backend Intern");
console.log(applications.length);                            // 11
console.log(changeStatus(applications, "Agoda", "interview")); // true
console.log(applications[9].status);                         // interview
console.log(changeStatus(applications, "ไม่มีจริง", "offer"));   // false
console.log(changeStatus([], "Agoda", "offer"));             // false