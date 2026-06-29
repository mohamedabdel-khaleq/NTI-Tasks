let patients = [
    {
        name: 'Mohamed',
        severity: 3,
        hasData: true,
        condition: "normal"
    },
    {
        name: 'Ahmed',
        severity: 2,
        hasData: false,
        condition: "normal"
    },
    {
        name: 'Mohsen',
        severity: 4,
        hasData: true,
        condition: "critical"
    },
    {
        name: 'Hany',
        severity: 5,
        hasData: true,
        condition: "critical"
    }
];

let treatedImmediately = [];
let normalTreated = [];
let missingDataList = [];

for (let i = 0; i < patients.length; i++) {
    if (patients[i].hasData === false) {
        missingDataList.push(patients[i]);
    }
    else if (patients[i].condition === "critical") {
        treatedImmediately.push(patients[i]);
    }
    else {
        normalTreated.push(patients[i]);
    }
}

normalTreated.sort((a, b) => b.severity - a.severity);

console.log("Treated Immediately:");
console.log(treatedImmediately);

console.log("Normal Treated:");
console.log(normalTreated);

console.log("Missing Data:");
console.log(missingDataList);




