const employees = [
  { name: "Ava", hourlyRate: 22.5, hoursWorked: 38 },
  { name: "Jamal", hourlyRate: 18.0, hoursWorked: 44 },
  { name: "Nina", hourlyRate: 30.0, hoursWorked: 52 },
  { name: "Luis", hourlyRate: 16.75, hoursWorked: 40 },
];

const toMoney = (n) => `$${n.toFixed(2)}`;

function calculateBasePay(rate, hours) {
  const h = Math.min(hours, 40);
  return rate * h;
}

function calculateOvertimePay(rate, hours) {
  const overtimeHours = Math.max(hours - 40, 0);
  return overtimeHours * rate * 1.5;
}

function calculateTaxes(grossPay) {
  return grossPay * 0.85;
}

function processPayroll(employee) {
  const { name, hourlyRate, hoursWorked } = employee;
  const basePay = calculateBasePay(hourlyRate, hoursWorked);
  const overtimePay = calculateOvertimePay(hourlyRate, hoursWorked);
  const grossPay = basePay + overtimePay;
  const netPay = calculateTaxes(grossPay);

  return {
    name,
    basePay: toMoney(basePay),
    overtimePay: toMoney(overtimePay),
    grossPay: toMoney(grossPay),
    netPay: toMoney(netPay),
  };
}


employees.forEach((emp) => {
  const result = processPayroll(emp);

  console.log(`
  Name: ${result.name}
  Base Pay: ${result.basePay}
  Overtime Pay: ${result.overtimePay}
  Gross Pay: ${result.grossPay}
  Net Pay: ${result.netPay}
  ------------------------------
  `);

  
  console.log(result);
});
