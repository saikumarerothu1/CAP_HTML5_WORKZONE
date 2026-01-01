namespace my.company;

entity Department {
    key ID          : UUID;
    name            : String(100);
    code            : String(20);
    location        : String(100);
    managerName     : String(100);
    isActive        : Boolean;
    employees       : Association to many Employee
                        on employees.department = $self;
}

entity Employee {
    key ID          : UUID;
    firstName       : String(50);
    lastName        : String(50);
    email           : String(100);
    joinDate        : Date;
    salary          : Decimal(10,2);
    department      : Association to Department;
}
