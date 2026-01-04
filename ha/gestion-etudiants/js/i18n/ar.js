// ========================================
// AR.JS - Arabic translations (العربية)
// ========================================

const TRANSLATIONS_AR = {
    app: {
        title: 'إدارة الطلاب'
    },
    
    login: {
        title: 'إدارة الطلاب',
        subtitle: 'تسجيل الدخول للمتابعة',
        email: 'البريد الإلكتروني',
        password: 'كلمة المرور',
        loginBtn: 'تسجيل الدخول',
        defaultAccounts: 'الحسابات الافتراضية:',
        emailRequired: 'البريد الإلكتروني مطلوب',
        emailInvalid: 'بريد إلكتروني غير صالح',
        passwordRequired: 'كلمة المرور مطلوبة',
        passwordTooShort: 'يجب أن تحتوي كلمة المرور على 6 أحرف على الأقل',
        invalidCredentials: 'بريد إلكتروني أو كلمة مرور غير صحيحة',
        successMessage: 'مرحبا'
    },
    
    navbar: {
        logout: 'تسجيل الخروج',
        confirmLogout: 'هل أنت متأكد من أنك تريد تسجيل الخروج؟'
    },
    
    menu: {
        dashboard: 'لوحة القيادة',
        students: 'الطلاب',
        classes: 'الفصول',
        majors: 'التخصصات',
        teachers: 'المعلمون',
        enrollments: 'التسجيلات',
        resetData: 'إعادة التعيين'
    },
    
    dashboard: {
        title: 'لوحة القيادة',
        subtitle: 'نظرة عامة على الإحصائيات',
        period: 'الفترة',
        day: 'اليوم',
        week: 'هذا الأسبوع',
        month: 'هذا الشهر',
        year: 'هذا العام',
        filterBy: 'تصفية حسب',
        all: 'الكل',
        byMajor: 'حسب التخصص',
        byClass: 'حسب الفصل',
        studentsByMajor: 'الطلاب حسب التخصص',
        enrollmentsTrend: 'تطور التسجيلات',
        teachersByDepartment: 'المعلمون حسب القسم',
        classesByLevel: 'الفصول حسب المستوى',
        monthlyComparison: 'المقارنة الشهرية'
    },
    
    students: {
        title: 'إدارة الطلاب',
        addNew: 'إضافة طالب',
        search: 'البحث عن طالب...',
        allMajors: 'جميع التخصصات',
        allClasses: 'جميع الفصول',
        exportCSV: 'تصدير CSV',
        lastName: 'اللقب',
        firstName: 'الاسم الأول',
        phone: 'الهاتف',
        birthDate: 'تاريخ الميلاد',
        gender: 'الجنس',
        major: 'التخصص',
        class: 'الفصل',
        address: 'العنوان',
        male: 'ذكر',
        female: 'أنثى',
        actions: 'الإجراءات',
        details: 'تفاصيل الطالب'
    },
    
    classes: {
        title: 'إدارة الفصول',
        addNew: 'إضافة فصل',
        search: 'البحث...',
        allMajors: 'جميع التخصصات',
        exportCSV: 'تصدير CSV',
        name: 'اسم الفصل',
        level: 'المستوى',
        major: 'التخصص',
        capacity: 'السعة',
        students: 'العدد',
        room: 'القاعة',
        actions: 'الإجراءات'
    },
    
    majors: {
        title: 'إدارة التخصصات',
        addNew: 'إضافة تخصص',
        search: 'البحث...',
        exportCSV: 'تصدير CSV',
        name: 'اسم التخصص',
        code: 'الرمز',
        department: 'القسم',
        duration: 'المدة (سنوات)',
        description: 'الوصف',
        actions: 'الإجراءات'
    },
    
    teachers: {
        title: 'إدارة المعلمين',
        addNew: 'إضافة معلم',
        search: 'البحث...',
        allDepartments: 'جميع الأقسام',
        exportCSV: 'تصدير CSV',
        lastName: 'اللقب',
        firstName: 'الاسم الأول',
        phone: 'الهاتف',
        department: 'القسم',
        specialty: 'التخصص',
        grade: 'الرتبة',
        hireDate: 'تاريخ التوظيف',
        actions: 'الإجراءات'
    },
    
    enrollments: {
        title: 'إدارة التسجيلات',
        addNew: 'تسجيل جديد',
        search: 'البحث...',
        allYears: 'جميع السنوات',
        allStatus: 'جميع الحالات',
        active: 'نشط',
        completed: 'مكتمل',
        suspended: 'معلق',
        exportCSV: 'تصدير CSV',
        student: 'الطالب',
        major: 'التخصص',
        class: 'الفصل',
        academicYear: 'السنة الدراسية',
        enrollmentDate: 'تاريخ التسجيل',
        status: 'الحالة',
        actions: 'الإجراءات'
    },
    
    common: {
        save: 'حفظ',
        cancel: 'إلغاء',
        edit: 'تعديل',
        delete: 'حذف',
        view: 'عرض',
        exportPDF: 'تصدير PDF',
        search: 'بحث',
        filter: 'تصفية',
        showing: 'عرض',
        to: 'إلى',
        of: 'من',
        entries: 'إدخالات',
        noData: 'لا توجد بيانات',
        confirmDelete: 'هل أنت متأكد من أنك تريد حذف هذا العنصر؟',
        deleteSuccess: 'تم الحذف بنجاح',
        saveSuccess: 'تم الحفظ بنجاح',
        updateSuccess: 'تم التحديث بنجاح',
        error: 'حدث خطأ'
    },
    
    reset: {
        confirmMessage: 'هل أنت متأكد من أنك تريد إعادة تعيين جميع البيانات؟ هذا الإجراء لا رجوع فيه.',
        successMessage: 'تم إعادة تعيين البيانات بنجاح!',
        errorMessage: 'خطأ في إعادة تعيين البيانات.'
    },
    
    roles: {
        noPermission: 'ليس لديك إذن لتنفيذ هذا الإجراء'
    }
};

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TRANSLATIONS_AR;
}
