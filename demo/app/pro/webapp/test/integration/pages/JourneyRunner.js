sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"pro/test/integration/pages/DepartmentsList",
	"pro/test/integration/pages/DepartmentsObjectPage",
	"pro/test/integration/pages/EmployeesObjectPage"
], function (JourneyRunner, DepartmentsList, DepartmentsObjectPage, EmployeesObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('pro') + '/test/flp.html#app-preview',
        pages: {
			onTheDepartmentsList: DepartmentsList,
			onTheDepartmentsObjectPage: DepartmentsObjectPage,
			onTheEmployeesObjectPage: EmployeesObjectPage
        },
        async: true
    });

    return runner;
});

