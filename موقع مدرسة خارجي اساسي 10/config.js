// إعدادات موقع مدرسة غزة ثانوي خارجي - الصف الحادي عشر
const siteConfig = {
    // معلومات المدرسة الأساسية
    school: {
        name: "مدرسة غزة ثانوي خارجي",
        grade: "الحادي عشر",
        academicYear: "2025/2026",
        location: "غزة، فلسطين"
    },

    // الأقسام والشعب المتاحة
    divisions: {
        scientific: {
            name: "القسم العلمي",
            icon: "fas fa-flask",
            color: "#3498db",
            sections: [
                "شعبة علمي 1",
                "شعبة علمي 2", 
                "شعبة علمي 3",
                "شعبة علمي 4",
                "شعبة علمي 5",
                "شعبة علمي 6"
            ]
        },
        literary: {
            name: "القسم الأدبي",
            icon: "fas fa-book",
            color: "#27ae60",
            sections: [
                "شعبة أدبي 1",
                "شعبة أدبي 2",
                "شعبة أدبي 3",
                "شعبة أدبي 4"
            ]
        }
    },

    // أيام الأسبوع الدراسية
    weekDays: [
        "السبت",
        "الأحد", 
        "الاثنين",
        "الثلاثاء",
        "الأربعاء",
        "الخميس"
    ],

    // أوقات الحصص
    classTimes: [
        { period: "الأولى", time: "7:30 - 8:15" },
        { period: "الثانية", time: "8:20 - 9:05" },
        { period: "الثالثة", time: "9:25 - 10:10" },
        { period: "الرابعة", time: "10:15 - 11:00" },
        { period: "الخامسة", time: "11:05 - 11:50" },
        { period: "السادسة", time: "11:55 - 12:40" }
    ],

    // معلومات التواصل
    contact: {
        developer: {
            name: "سامر",
            whatsapp: "201015856155",
            email: "samer.sc.xg@gmail.com"
        },
        admin: {
            name: "محمد",
            whatsapp: "972599450971"
        },
        supportSite: "https://gaza.moe.edu.ps/helpdesk"
    },

    // إعدادات الواجهة
    ui: {
        defaultSection: "news",
        animationDuration: 300,
        notificationDuration: 5000,
        searchPlaceholder: "ابحث عن الأخبار، الحصص، المعلمين...",
        welcomeMessage: "مرحباً بك، هنا سوف تجد كل ما يخص احتياجاتك كطالب!"
    },

    // روابط وسائل التواصل الاجتماعي
    socialMedia: {
        whatsapp: "https://wa.me/",
        telegram: "#",
        email: "mailto:"
    },

    // إعدادات الذكاء الاصطناعي
    aiChat: {
        welcomeMessage: "مرحباً! 👋 أنا مساعدك الذكي لدراسة المنهاج الفلسطيني. انا الآن قيد الإنشاء.",
        responses: {
            schedule: "يمكنك الاطلاع على جدول الحصص من قسم 'الحصص' في الأعلى. هل تريد معرفة أي تفاصيل محددة عن الجدول؟",
            exams: "مواعيد الامتحانات متاحة في قسم 'الامتحانات'. هل تريد مساعدة في تنظيم وقت المذاكرة؟",
            teachers: "معلومات المعلمين متاحة في قسم 'المعلمين'. هل تريد التواصل مع معلم محدد؟",
            news: "آخر أخبار المدرسة متاحة في قسم 'الأخبار'. هل تريد معرفة التفاصيل عن خبر محدد؟",
            default: "أنا مساعدك الذكي، كيف يمكنني مساعدتك في أمور المدرسة؟"
        }
    },

    // إعدادات الألوان والتصميم
    theme: {
        primaryColors: {
            blue: "#3498db",
            darkBlue: "#2980b9",
            green: "#27ae60",
            darkGreen: "#219653",
            teal: "#1abc9c",
            darkTeal: "#16a085"
        },
        gradients: {
            primary: "linear-gradient(135deg, #1abc9c 0%, #27ae60 100%)",
            secondary: "linear-gradient(135deg, #27ae60 0%, #1abc9c 100%)",
            ai: "linear-gradient(135deg, #ff6b6b 0%, #ff8e8e 100%)"
        }
    },

    // نصوص الموقع
    texts: {
        navigation: {
            news: "الأخبار",
            schedule: "الحصص", 
            exams: "الامتحانات",
            teachers: "المعلمين",
            recordings: "التسجيلات",
            help: "مركز المساعدة"
        },
        buttons: {
            enter: "دخول إلى الموقع",
            readMore: "قراءة المزيد",
            joinNow: "انضم الآن",
            contactMe: "تواصل معي",
            contactNow: "التواصل الآن"
        },
        messages: {
            noNews: "لا توجد أخبار حالية لهذا الصف.",
            noSchedule: "لا يوجد جدول حصص متاح لهذا الصف حالياً.",
            noExams: "لا توجد مواعيد امتحانات متاحة لهذا الصف حالياً.",
            noTeachers: "لا توجد معلومات عن المعلمين متاحة لهذا الصف حالياً.",
            searchResults: "نتائج البحث",
            noSearchResults: "لم يتم العثور على نتائج"
        }
    },

    // إعدادات متقدمة
    advanced: {
        enableAnimations: true,
        enableNotifications: true,
        enableAIChat: true,
        enableSearch: true,
        enableBackToTop: true,
        autoHideNotifications: true,
        responsiveBreakpoints: {
            mobile: 576,
            tablet: 768,
            desktop: 992,
            large: 1200
        }
    }
};

// دالة للحصول على إعدادات قسم معين
function getSectionConfig(division, section) {
    if (!siteConfig.divisions[division] || !siteConfig.divisions[division].sections.includes(section)) {
        return null;
    }
    
    return {
        division: siteConfig.divisions[division],
        section: section,
        fullName: `${siteConfig.school.name} - ${section} - ${siteConfig.school.academicYear}`
    };
}

// دالة للحصول على لون القسم
function getDivisionColor(division) {
    return siteConfig.divisions[division]?.color || siteConfig.theme.primaryColors.blue;
}

// دالة للحصول على أيقونة القسم
function getDivisionIcon(division) {
    return siteConfig.divisions[division]?.icon || "fas fa-graduation-cap";
}

// تصدير الإعدادات للاستخدام في ملفات أخرى
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { siteConfig, getSectionConfig, getDivisionColor, getDivisionIcon };
}
