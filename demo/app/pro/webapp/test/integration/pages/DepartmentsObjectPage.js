sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'pro',
            componentId: 'DepartmentsObjectPage',
            contextPath: '/Departments'
        },
        CustomPageDefinitions
    );
});