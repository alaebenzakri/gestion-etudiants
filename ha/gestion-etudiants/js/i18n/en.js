// ========================================
// EN.JS - English translations
// ========================================

const TRANSLATIONS_EN = {
    app: {
        title: 'Student Management'
    },
    
    login: {
        title: 'Student Management',
        subtitle: 'Login to continue',
        email: 'Email',
        password: 'Password',
        loginBtn: 'Login',
        defaultAccounts: 'Default accounts:',
        emailRequired: 'Email is required',
        emailInvalid: 'Invalid email',
        passwordRequired: 'Password is required',
        passwordTooShort: 'Password must be at least 6 characters',
        invalidCredentials: 'Invalid email or password',
        successMessage: 'Welcome'
    },
    
    navbar: {
        logout: 'Logout',
        confirmLogout: 'Are you sure you want to logout?'
    },
    
    menu: {
        dashboard: 'Dashboard',
        students: 'Students',
        classes: 'Classes',
        majors: 'Majors',
        teachers: 'Teachers',
        enrollments: 'Enrollments',
        resetData: 'Reset Data'
    },
    
    dashboard: {
        title: 'Dashboard',
        subtitle: 'Statistics Overview',
        period: 'Period',
        day: 'Today',
        week: 'This week',
        month: 'This month',
        year: 'This year',
        filterBy: 'Filter by',
        all: 'All',
        byMajor: 'By Major',
        byClass: 'By Class',
        studentsByMajor: 'Students by Major',
        enrollmentsTrend: 'Enrollments Trend',
        teachersByDepartment: 'Teachers by Department',
        classesByLevel: 'Classes by Level',
        monthlyComparison: 'Monthly Comparison'
    },
    
    students: {
        title: 'Student Management',
        addNew: 'Add Student',
        search: 'Search student...',
        allMajors: 'All majors',
        allClasses: 'All classes',
        exportCSV: 'Export CSV',
        lastName: 'Last Name',
        firstName: 'First Name',
        phone: 'Phone',
        birthDate: 'Birth Date',
        gender: 'Gender',
        major: 'Major',
        class: 'Class',
        address: 'Address',
        male: 'Male',
        female: 'Female',
        actions: 'Actions',
        details: 'Student Details'
    },
    
    classes: {
        title: 'Class Management',
        addNew: 'Add Class',
        search: 'Search...',
        allMajors: 'All majors',
        exportCSV: 'Export CSV',
        name: 'Class Name',
        level: 'Level',
        major: 'Major',
        capacity: 'Capacity',
        students: 'Students',
        room: 'Room',
        actions: 'Actions'
    },
    
    majors: {
        title: 'Major Management',
        addNew: 'Add Major',
        search: 'Search...',
        exportCSV: 'Export CSV',
        name: 'Major Name',
        code: 'Code',
        department: 'Department',
        duration: 'Duration (years)',
        description: 'Description',
        actions: 'Actions'
    },
    
    teachers: {
        title: 'Teacher Management',
        addNew: 'Add Teacher',
        search: 'Search...',
        allDepartments: 'All departments',
        exportCSV: 'Export CSV',
        lastName: 'Last Name',
        firstName: 'First Name',
        phone: 'Phone',
        department: 'Department',
        specialty: 'Specialty',
        grade: 'Grade',
        hireDate: 'Hire Date',
        actions: 'Actions'
    },
    
    enrollments: {
        title: 'Enrollment Management',
        addNew: 'New Enrollment',
        search: 'Search...',
        allYears: 'All years',
        allStatus: 'All statuses',
        active: 'Active',
        completed: 'Completed',
        suspended: 'Suspended',
        exportCSV: 'Export CSV',
        student: 'Student',
        major: 'Major',
        class: 'Class',
        academicYear: 'Academic Year',
        enrollmentDate: 'Enrollment Date',
        status: 'Status',
        actions: 'Actions'
    },
    
    common: {
        save: 'Save',
        cancel: 'Cancel',
        edit: 'Edit',
        delete: 'Delete',
        view: 'View',
        exportPDF: 'Export PDF',
        search: 'Search',
        filter: 'Filter',
        showing: 'Showing',
        to: 'to',
        of: 'of',
        entries: 'entries',
        noData: 'No data available',
        confirmDelete: 'Are you sure you want to delete this item?',
        deleteSuccess: 'Item deleted successfully',
        saveSuccess: 'Saved successfully',
        updateSuccess: 'Updated successfully',
        error: 'An error occurred'
    },
    
    reset: {
        confirmMessage: 'Are you sure you want to reset all data? This action is irreversible.',
        successMessage: 'Data reset successfully!',
        errorMessage: 'Error resetting data.'
    },
    
    roles: {
        noPermission: 'You do not have permission to perform this action'
    }
};

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TRANSLATIONS_EN;
}
