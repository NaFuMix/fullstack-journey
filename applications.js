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
    return `${app.company} - ${app.position} (${app.status})`;
}

function filterByStatus(list, status){
    const count = [];
    for(const app of list){
        if(app.status === status){
            count.push(status);
        }
    }
    return count;
}

function countByStatus(list){
    const count = {applied: 0, interview: 0, offer: 0, rejected: 0};
    for(const app of list){
        if(app.status === "applied"){
            count.applied += 1;
        }else if(app.status === "interview"){
            count.interview += 1;
        }else if(app.status === "offer"){
            count.offer += 1;
        }else{
            count.rejected += 1;
        }
    }
    return count;
}

// for(const a of applications){
//     console.log(describe(a));
// }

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

const offers = filterByStatus(applications, "offer");
offers[0].status = "rejected";
console.log(applications[3].status); // ?

offers.push({ company: "Test", position: "Test", status: "offer" });
console.log(applications.length);    // ?