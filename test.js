const a = { status: "applied" };
const b = a;
b.status = "offer";
console.log(a.status);