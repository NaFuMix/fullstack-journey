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
    for(const app of list){
        if(company === app.company){
            app.status = newStatus;
            return true;
        }
    }
    return false;
}

function describe(app){
    const describe = []
    for(const a of app){
        describe.push(`${a.company} - ${a.position} (${a.status})`);
    }
    return describe;
}

function filterByStatus(list, status){
    return list.filter((l) => l.status === status);
}

function countByStatus(list){
    const count = {applied: 0, interview: 0, offer: 0, rejected: 0};
    for(const app of list){
        count[app.status] += 1;
    }
    return count;
}

function getCompanies(list){
    return list.map((l) => l.company);
}

// addApplication(applications, "Red Panda", "Backend Intern");
// console.log(applications.length);                            // 11
// console.log(changeStatus(applications, "Agoda", "interview")); // true
// console.log(applications[9].status);                         // interview
// console.log(changeStatus(applications, "ไม่มีจริง", "offer"));   // false
// console.log(changeStatus([], "Agoda", "offer"));             // false

// console.log(filterByStatus(applications, "offer").length); // 2
// console.log(applications.length);                          // 11 เท่าเดิม
// console.log(filterByStatus([], "offer"));                  // []
// console.log(countByStatus(applications));
// // { applied: 4, interview: 3, offer: 2, rejected: 2 }
// console.log(countByStatus([]));
// // { applied: 0, interview: 0, offer: 0, rejected: 0 }

console.log(getCompanies(applications));
console.log(describe(filterByStatus(applications, "offer")));