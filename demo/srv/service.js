const cds = require("@sap/cds");

module.exports = async function () {
  const { Departments, Employees } = this.entities;

  this.before("CREATE", Employees, (req) => {
    if (!req.data.joinDate) {
      req.data.joinDate = new Date();
    }
  });

  this.after("READ", Employees, (each) => {
    if (Array.isArray(each)) {
      each.forEach(emp => {
        emp.fullName = `${emp.firstName} ${emp.lastName}`;
      });
    } else if (each) {
      each.fullName = `${each.firstName} ${each.lastName}`;
    }
  });

  this.before("CREATE", Employees, (req) => {
    if (req.data.salary <= 0) {
      req.reject(400, "Salary must be greater than 0");
    }
  });

  this.before("UPDATE", Employees, (req) => {
    if (req.data.salary !== undefined && req.data.salary <= 0) {
      req.reject(400, "Salary must be greater than 0");
    }
  });


  this.on("raiseSalary", async (req) => {
    const { ID, percent } = req.data;

    const tx = cds.tx(req);
    const employee = await tx.read(Employees).where({ ID });

    if (!employee.length) {
      return req.reject(404, "Employee not found");
    }

    const newSalary = employee[0].salary * (1 + percent / 100);

    await tx.update(Employees).set({ salary: newSalary }).where({ ID });
    return { message: `Salary updated to ${newSalary}` };
  });

};
