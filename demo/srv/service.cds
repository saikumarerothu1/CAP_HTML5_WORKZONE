using my.company as db from '../db/schema';


service EmployeeService @(requires: 'authenticated-user'){
    @odata.draft.enabled
    @restrict:[
        {grant:'*',to:['demoAdmin']},
        {grant:'READ',to:['demoviewer']}
    ]
    entity Departments as projection on db.Department;
    entity Employees   as projection on db.Employee;

}
