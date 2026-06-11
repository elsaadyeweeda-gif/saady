import React, { useState, useMemo, useEffect } from 'react';
import { 
  Users, UserPlus, Phone, Calendar, ClipboardList, Briefcase, BarChart3, 
  Settings, Search, Filter, Plus, FileText, Download, Shield, Edit3, 
  Trash2, Globe, CheckCircle2, AlertCircle, Clock, MapPin, ExternalLink, 
  ArrowRight, Landmark, HardDrive, RefreshCw, LogIn, Key, HelpCircle
} from 'lucide-react';

// ==========================================
// TRANSLATION DICTIONARIES (English & Arabic)
// ==========================================
const translations = {
  en: {
    appTitle: "ERP & POS Sales CRM",
    roleSalesRep: "Sales Representative",
    roleSalesManager: "Sales Manager",
    roleAdmin: "System Administrator",
    switchRole: "Current Session Role",
    toggleLanguage: "العربية",
    dashboard: "Dashboard",
    customers: "Customers",
    visits: "Visits & Logs",
    followups: "Follow-ups",
    reports: "Reports & Analytics",
    adminSettings: "System Settings",
    totalCustomers: "Total Customers",
    newCustomers: "New This Month",
    totalVisits: "Total Visits Logged",
    dueFollowups: "Due Followups Today",
    closedDealsValue: "Pipeline Value",
    lostOpportunities: "Lost Opportunities",
    currency: "EGP",
    searchPlaceholder: "Search by company name, representative, or mobile...",
    statusLead: "Lead",
    statusProspect: "Prospect",
    statusQualified: "Qualified",
    statusCustomer: "Customer",
    statusLost: "Lost",
    addCustomer: "Add Customer",
    companyName: "Company Name",
    contactName: "Contact Name",
    mobileNumber: "Mobile Number",
    whatsappNumber: "WhatsApp Number",
    email: "Email Address",
    industry: "Industry Type",
    city: "City",
    governorate: "Governorate",
    address: "Address",
    website: "Website",
    facebook: "Facebook Page",
    linkedin: "LinkedIn Profile",
    numEmployees: "Number of Employees",
    annualRevenue: "Annual Revenue",
    leadSource: "Lead Source",
    status: "Customer Status",
    assignedRep: "Assigned Rep",
    accountingSystem: "Current Accounting System",
    erpSystem: "Current ERP System",
    branches: "Number of Branches",
    users: "Number of Users",
    modules: "Interested Modules",
    dealValue: "Estimated Deal Value",
    oppStage: "Opportunity Stage",
    probability: "Probability of Closing",
    closingDate: "Expected Closing Date",
    competitor: "Competitor Solution",
    demoScheduled: "Demo Scheduled",
    proposalSent: "Proposal Sent",
    save: "Save",
    cancel: "Cancel",
    visitHistory: "Visit History",
    addVisit: "Log New Visit",
    visitDate: "Visit Date & Time",
    visitType: "Visit Type",
    visitOutcome: "Visit Outcome",
    detailedNotes: "Detailed Notes & Next Action",
    productsDiscussed: "Products / Modules Discussed",
    followupDate: "Follow-up Date",
    physicalVisit: "Physical Visit",
    phoneCall: "Phone Call",
    whatsapp: "WhatsApp Chat",
    emailContact: "Email Message",
    onlineMeeting: "Online Meeting",
    assignedToMeOnly: "Showing only your assigned customers (Role Restriction).",
    allRepView: "Showing all customers across all representatives.",
    adminConsole: "System Admin Panel",
    auditLogs: "System Audit Logs",
    userManagement: "User Management & Permissions",
    dbBackup: "Database Backups",
    runBackup: "Trigger Automatic Backup Now",
    lastBackup: "Last Backup Status",
    addRep: "Add New User",
    userStatus: "User Status",
    active: "Active",
    inactive: "Inactive",
    action: "Action",
    exportData: "Export",
    exportExcel: "Export to Excel (.xlsx)",
    exportPDF: "Export to PDF Document",
    exportCSV: "Export to CSV Format",
    pipelineOverview: "Opportunity Pipeline Value Funnel",
    repPerformance: "Sales Representative Activities Logged",
    governorateDistribution: "Governorate Distribution",
    demoScheduledStatus: "Demo State",
    proposalSentStatus: "Proposal State",
    yes: "Yes",
    no: "No",
    newVisitLogged: "Visit logged successfully",
    customerCreated: "Customer created successfully",
    customerUpdated: "Customer updated successfully",
    backupSuccess: "Database snapshot backup completed successfully on physical storage.",
    auditLogNotice: "All system activities are permanently timestamped for system security.",
    filterByStatus: "Filter Status",
    filterByGov: "Filter Governorate",
    overdue: "OVERDUE",
    today: "TODAY",
    upcoming: "UPCOMING",
    noFollowUps: "No follow-ups recorded for this status.",
    posSpecialty: "POS Specialty",
    erpSpecialty: "ERP Specialty",
    stableVersion: "v2.5 Stable",
    telemetrySub: "Live telemetry tracking and sales conversion metrics for regional systems deployment.",
    valuationSub: "Calculated for ongoing & completed deployments.",
    repAlertText: "Representatives require at least 3 visit logs per week to sustain optimal corporate SLA goals.",
    outstandingReminders: "Critical Outstanding Reminders",
    immediateAction: "Needs Immediate Action",
    noCustomersFound: "No Customers Found",
    resetFilterHint: "Try resetting the status filter or search parameters.",
    corpIdentityHeader: "1. Corporate Identity & Contacts",
    erpSalesHeader: "2. ERP & POS Sales Custom Parameters",
    systemStateHeader: "3. System State & Status Assignments",
    contactPerson: "Contact Person Name",
    chooseAccount: "-- Choose Account --",
    outcomeNotes: "Outcome & Requirement Log *",
    outcomeNotesPlaceholder: "Summarize the discussion, decision makers met, and software demands.",
    nextActionPlaceholder: "e.g., Deliver quotation by Sunday morning",
    loggedAs: "Logged in as:",
    userHint: "User Hint",
    excelReportSub: "Download complete CRM customers metadata grid including all specialized ERP fields in ready spreadsheet format.",
    pdfReportSub: "Compile customized executive reports summarizing team activities, visitor conversions, and closing probability metrics.",
    csvReportSub: "Clean structured raw text format suitable for transferring CRM accounts data directly into third-party legacy databases.",
    conversionHeader: "Lead Source Metric Performance",
    directMktg: "Direct Marketing",
    coldCall: "Cold Calling",
    socialMedia: "Social Media Leads",
    referrals: "Referral Networks",
    conversion: "Conversion",
    backupSectionSub: "This CRM runs on standard local server frameworks. You can write active memory snapshots into cold database storage for extreme safety.",
    dailyInterval: "Scheduled Automatic Interval",
    every24h: "Every 24 Hours",
    fullName: "User Full Name",
    emailAddr: "Email Address",
    rolePermission: "Role Permission mapping",
    systemAuditSub: "All system activities are permanently timestamped for system security.",
    timestamp: "Timestamp",
    authUser: "Authorized User",
    actionDesc: "Action Description",
    edit: "Edit",
    logVisit: "Log Visit",
    lastContactOn: "Last Contacted On",
    socialLink: "Social Link",
    accountingUsed: "Accounting System Used",
    estimatedValue: "Estimated Deal Value",
    closingProb: "Closing Probability",
    secSsl: "Secure SSL Connection",
    rtlText: "RTL Enabled (Arabic)",
    copyright: "© 2026 ERP & POS Sales CRM Solutions Inc. Local Server Deployment."
  },
  ar: {
    appTitle: "نظام إدارة علاقات العملاء لمبيعات ERP و POS",
    roleSalesRep: "مندوب مبيعات",
    roleSalesManager: "مدير مبيعات",
    roleAdmin: "مدير النظام",
    switchRole: "صلاحية الجلسة الحالية",
    toggleLanguage: "English",
    dashboard: "لوحة التحكم",
    customers: "العملاء",
    visits: "الزيارات والتقارير",
    followups: "المتابعات",
    reports: "التقارير والتحليلات",
    adminSettings: "إعدادات النظام",
    totalCustomers: "إجمالي العملاء",
    newCustomers: "عملاء جدد هذا الشهر",
    totalVisits: "إجمالي الزيارات المسجلة",
    dueFollowups: "متابعات مستحقة اليوم",
    closedDealsValue: "قيمة الفرص البيعية",
    lostOpportunities: "الفرص الضائعة",
    currency: "ج.م",
    searchPlaceholder: "البحث باسم الشركة، المندوب، أو رقم الهاتف...",
    statusLead: "عميل محتمل",
    statusProspect: "عميل مرتقب",
    statusQualified: "مؤهل",
    statusCustomer: "عميل متعاقد",
    statusLost: "فرصة ضائعة",
    addCustomer: "إضافة عميل جديد",
    companyName: "اسم الشركة",
    contactName: "اسم جهة الاتصال",
    mobileNumber: "رقم الموبايل",
    whatsappNumber: "رقم الواتساب",
    email: "البريد الإلكتروني",
    industry: "نوع النشاط التجاري",
    city: "المدينة",
    governorate: "المحافظة",
    address: "العنوان بالكامل",
    website: "الموقع الإلكتروني",
    facebook: "صفحة فيسبوك",
    linkedin: "الملف الشخصي لينكد إن",
    numEmployees: "عدد الموظفين",
    annualRevenue: "الإيراد السنوي المتوقع",
    leadSource: "مصدر العميل المحتمل",
    status: "حالة العميل",
    assignedRep: "المندوب المسؤول",
    accountingSystem: "برنامج الحسابات الحالي",
    erpSystem: "نظام الـ ERP الحالي",
    branches: "عدد الفروع",
    users: "عدد المستخدمين المطلوب",
    modules: "الوحدات والأنظمة المطلوبة",
    dealValue: "القيمة التقديرية للصفقة",
    oppStage: "مرحلة الفرصة البيعية",
    probability: "نسبة نجاح إغلاق الصفقة",
    closingDate: "تاريخ الإغلاق المتوقع",
    competitor: "البرنامج المنافس الحالي",
    demoScheduled: "تم جدولة عرض توضيحي (Demo)",
    proposalSent: "تم إرسال العرض المالي والفني",
    save: "حفظ البيانات",
    cancel: "إلغاء",
    visitHistory: "سجل الزيارات والاتصالات",
    addVisit: "تسجيل زيارة جديدة",
    visitDate: "تاريخ ووقت الزيارة",
    visitType: "نوع الزيارة",
    visitOutcome: "نتيجة الزيارة بالتفصيل",
    detailedNotes: "تفاصيل الملاحظات والخطوات القادمة",
    productsDiscussed: "المنتجات / الأنظمة التي تم مناقشتها",
    followupDate: "تاريخ المتابعة القادمة",
    physicalVisit: "زيارة ميدانية فعلية",
    phoneCall: "مكالمة هاتفية",
    whatsapp: "مراسلة واتساب",
    emailContact: "بريد إلكتروني رسالة",
    onlineMeeting: "اجتماع أونلاين",
    assignedToMeOnly: "يتم عرض عملاء المندوب الخاصين بك فقط (حدود الصلاحية).",
    allRepView: "يتم عرض جميع العملاء لجميع المناديب الفعالين.",
    adminConsole: "لوحة التحكم الخاصة بمدير النظام",
    auditLogs: "سجل حركات النظام والأمان",
    userManagement: "إدارة المستخدمين والصلاحيات",
    dbBackup: "نسخ احتياطي لقواعد البيانات",
    runBackup: "تشغيل النسخ الاحتياطي التلقائي الفوري",
    lastBackup: "حالة آخر نسخة احتياطية",
    addRep: "إضافة مستخدم جديد",
    userStatus: "حالة المستخدم",
    active: "نشط",
    inactive: "غير نشط",
    action: "الإجراء",
    exportData: "تصدير",
    exportExcel: "تصدير لملف إكسل (.xlsx)",
    exportPDF: "تصدير لملف بي دي إف PDF",
    exportCSV: "تصدير بصيغة CSV للملفات",
    pipelineOverview: "مخطط قيمة الفرص البيعية حسب المرحلة",
    repPerformance: "الزيارات المسجلة بواسطة مناديب المبيعات",
    governorateDistribution: "توزيع العملاء حسب المحافظات",
    demoScheduledStatus: "حالة العرض التوضيحي",
    proposalSentStatus: "حالة إرسال العرض المالي",
    yes: "نعم",
    no: "لا",
    newVisitLogged: "تم تسجيل تفاصيل الزيارة بنجاح",
    customerCreated: "تم إنشاء ملف العميل الجديد بنجاح",
    customerUpdated: "تم تحديث بيانات العميل بنجاح",
    backupSuccess: "تم إنشاء وحفظ نسخة احتياطية مشفرة بنجاح على الخادم المحلي.",
    auditLogNotice: "يتم تسجيل كافة الحركات والعمليات بصفة دائمة لضمان حماية البيانات والأمان المتكامل.",
    filterByStatus: "تصفية بالحالة",
    filterByGov: "تصفية بالمحافظة",
    overdue: "متأخرة جداً",
    today: "اليوم",
    upcoming: "قادمة قريباً",
    noFollowUps: "لا توجد متابعات مسجلة لهذه الحالة.",
    posSpecialty: "تخصص كاشير ونقاط بيع",
    erpSpecialty: "تخصص تخطيط موارد المؤسسات",
    stableVersion: "نسخة مستقرة v2.5",
    telemetrySub: "متابعة حية وتحليلات تحويل المبيعات لتطوير الأنظمة محلياً وإقليمياً.",
    valuationSub: "محسوب للمشاريع القائمة والمكتملة.",
    repAlertText: "يطلب من المندوبين تسجيل 3 زيارات على الأقل أسبوعياً لضمان تحقيق أهداف المؤسسة.",
    outstandingReminders: "تذكيرات هامة ومستعجلة",
    immediateAction: "يتطلب إجراءً فورياً",
    noCustomersFound: "لم يتم العثور على عملاء",
    resetFilterHint: "يرجى محاولة تصفير خيارات البحث أو التصفية الحالية.",
    corpIdentityHeader: "١. بيانات الهوية والاتصال بالمنشأة",
    erpSalesHeader: "٢. حقول مبيعات ومؤشرات مخصصة للـ ERP و POS",
    systemStateHeader: "٣. تعيين المسؤول وحالة النظام والمتابعة",
    contactPerson: "اسم جهة الاتصال المسؤول",
    chooseAccount: "-- اختر حساب العميل --",
    outcomeNotes: "تفاصيل نتائج المقابلة والمتطلبات بالتفصيل *",
    outcomeNotesPlaceholder: "يرجى كتابة ملخص تفصيلي عن النقاش وصناع القرار والاحتياجات البرمجية المطلوبة.",
    nextActionPlaceholder: "مثال: إرسال عرض مالي فني مفصل صباح الأحد القادم",
    loggedAs: "تم تسجيل الدخول بصفتك:",
    userHint: "تلميح للمستخدم",
    excelReportSub: "تحميل قاعدة بيانات العملاء بالكامل مع كافة الحقول التفصيلية المخصصة في ملف مجهز للعمل فوراً على Excel.",
    pdfReportSub: "تجميع تقارير تنفيذية عالية الجودة تلخص أنشطة الفريق ومعدلات النجاح مع نسب إغلاق الصفقات.",
    csvReportSub: "تصدير البيانات بصيغة نصية منظمة تسهل نقل الملفات من وإلى قواعد البيانات الخارجية.",
    conversionHeader: "مؤشرات نجاح مصادر استقطاب العملاء",
    directMktg: "التسويق المباشر",
    coldCall: "الاتصالات المباشرة باردة",
    socialMedia: "حملات التواصل الاجتماعي",
    referrals: "شبكة التوصيات والمعارف",
    conversion: "معدل التحويل",
    backupSectionSub: "يعمل هذا النظام محلياً بشكل كامل. يمكنك حفظ لقطة فورية لقاعدة البيانات الحالية لضمان حماية البيانات.",
    dailyInterval: "معدل النسخ الاحتياطي التلقائي",
    every24h: "كل 24 ساعة تفتراضي",
    fullName: "اسم المستخدم بالكامل",
    emailAddr: "البريد الإلكتروني",
    rolePermission: "تعيين صلاحيات المستخدم المحددة",
    systemAuditSub: "يتم تسجيل تاريخ وحركات جميع المستخدمين تلقائياً لضمان مستوى أمان فائق.",
    timestamp: "التوقيت والزمن",
    authUser: "المستخدم المصرح له",
    actionDesc: "تفاصيل الحركة / الإجراء",
    edit: "تعديل",
    logVisit: "تسجيل زيارة",
    lastContactOn: "آخر اتصال في تاريخ",
    socialLink: "الرابط الاجتماعي",
    accountingUsed: "النظام المحاسبي الحالي",
    estimatedValue: "القيمة التقديرية المتوقعة",
    closingProb: "احتمالية النجاح والإغلاق",
    secSsl: "اتصال آمن ومحمي SSL",
    rtlText: "يدعم اللغتين والانتقال للـ RTL",
    copyright: "جميع الحقوق محفوظة © ٢٠٢٦ نظام إدارة علاقات العملاء الذكي للمؤسسات."
  }
};

// ==========================================
// PRE-LOADED MIDDLE EASTERN MOCK DATABASE
// ==========================================
const initialCustomers = [
  {
    id: "1",
    companyName: "Al-Amal Food Distribution Co.",
    contactName: "Tarek Mansour",
    mobileNumber: "01023456789",
    whatsappNumber: "01023456789",
    email: "tarek@al-amal-foods.com",
    industry: "Food & Beverage",
    city: "Beni Suef",
    governorate: "Beni Suef",
    address: "Industrial Zone, Block 4, Beni Suef",
    website: "www.alamalfoods.com",
    facebook: "facebook.com/alamalfoods",
    linkedin: "linkedin.com/company/alamal-foods",
    numEmployees: "120",
    annualRevenue: "5,000,000",
    leadSource: "Direct Marketing",
    status: "Qualified",
    assignedRep: "Ahmed Ali",
    dateCreated: "2026-05-10",
    lastContactDate: "2026-06-08",
    // ERP / POS Specialty Fields
    accountingSystem: "Traditional Notebooks",
    erpSystem: "None",
    branches: "5 Stores",
    users: "12",
    modules: "Inventory, Sales, Retail POS, Purchases",
    dealValue: "180000",
    oppStage: "Proposal Sent",
    probability: "80%",
    closingDate: "2026-06-30",
    competitor: "Dexef POS",
    demoScheduled: true,
    proposalSent: true
  },
  {
    id: "2",
    companyName: "Cairo Modern Pharmacies Group",
    contactName: "Dr. Laila Abdelaziz",
    mobileNumber: "01234567890",
    whatsappNumber: "01234567890",
    email: "laila.a@cairopharmacies.com",
    industry: "Pharmaceuticals",
    city: "Maadi",
    governorate: "Cairo",
    address: "9 Road 151, Maadi, Cairo",
    website: "www.cairopharmacies.com",
    facebook: "facebook.com/cairopharmacies",
    linkedin: "linkedin.com/company/cairopharmacies",
    numEmployees: "450",
    annualRevenue: "18,500,000",
    leadSource: "Website Referral",
    status: "Prospect",
    assignedRep: "Sarah Ibrahim",
    dateCreated: "2026-04-22",
    lastContactDate: "2026-06-05",
    // ERP / POS Specialty Fields
    accountingSystem: "PeachTree",
    erpSystem: "Custom Local Database",
    branches: "18 Pharmacies",
    users: "40",
    modules: "Centralized Pharma POS, Live Multi-Branch Inventory, HR & Payroll",
    dealValue: "620000",
    oppStage: "Negotiation / Demo",
    probability: "60%",
    closingDate: "2026-07-15",
    competitor: "SAP Business One (too expensive for them)",
    demoScheduled: true,
    proposalSent: false
  },
  {
    id: "3",
    companyName: "Al-Motaheda Contracting & Trading",
    contactName: "Eng. Amr El-Shamy",
    mobileNumber: "01145678901",
    whatsappNumber: "01145678901",
    email: "amr@motaheda-contracting.com",
    industry: "Construction",
    city: "New Cairo",
    governorate: "Cairo",
    address: "North Ninety Road, Building 45, New Cairo",
    website: "www.motaheda-contracting.com",
    facebook: "facebook.com/motahedatrade",
    linkedin: "linkedin.com/company/motaheda-contracting",
    numEmployees: "80",
    annualRevenue: "12,000,000",
    leadSource: "Exhibition Event",
    status: "Lead",
    assignedRep: "Ahmed Ali",
    dateCreated: "2026-05-18",
    lastContactDate: "2026-05-20",
    // ERP / POS Specialty Fields
    accountingSystem: "Excel sheets only",
    erpSystem: "None",
    branches: "3 Construction Projects",
    users: "8",
    modules: "Project Costing, Subcontractor Ledger, Fixed Assets",
    dealValue: "240000",
    oppStage: "Initial Discovery",
    probability: "20%",
    closingDate: "2026-08-01",
    competitor: "Odoo Community",
    demoScheduled: false,
    proposalSent: false
  },
  {
    id: "4",
    companyName: "Alexandria Logistics & Storage Co.",
    contactName: "Hassan Al-Swerky",
    mobileNumber: "01556789012",
    whatsappNumber: "01556789012",
    email: "hassan.swerky@alexlogistics.com",
    industry: "Logistics",
    city: "Smouha",
    governorate: "Alexandria",
    address: "Alexandria Desert Road, Km 21",
    website: "www.alexlogistics.com",
    facebook: "",
    linkedin: "linkedin.com/company/alexlogistics",
    numEmployees: "210",
    annualRevenue: "9,200,000",
    leadSource: "Cold Calling",
    status: "Customer",
    assignedRep: "Mostafa Mahmoud",
    dateCreated: "2026-02-14",
    lastContactDate: "2026-06-10",
    // ERP / POS Specialty Fields
    accountingSystem: "QuickBooks Desktop",
    erpSystem: "None",
    branches: "4 Warehouses",
    users: "15",
    modules: "Advanced WMS (Warehouse), Accounts Receivable, General Ledger",
    dealValue: "350000",
    oppStage: "Closed Won",
    probability: "100%",
    closingDate: "2026-05-30",
    competitor: "Local custom ERP",
    demoScheduled: true,
    proposalSent: true
  },
  {
    id: "5",
    companyName: "Nile Fashion Retail (El-Nekhely)",
    contactName: "Mahmoud El-Nekhely",
    mobileNumber: "01009876543",
    whatsappNumber: "01009876543",
    email: "m.nekhely@nilefashion.eg",
    industry: "Retail & Apparel",
    city: "Tanta",
    governorate: "Gharbia",
    address: "El-Galaa Street, Tanta",
    website: "www.nilefashion.eg",
    facebook: "facebook.com/nilefashiontanta",
    linkedin: "",
    numEmployees: "65",
    annualRevenue: "3,100,000",
    leadSource: "Social Media Inquiry",
    status: "Lost",
    assignedRep: "Sarah Ibrahim",
    dateCreated: "2026-03-01",
    lastContactDate: "2026-04-12",
    // ERP / POS Specialty Fields
    accountingSystem: "Odoo Online Demo",
    erpSystem: "Odoo Trial",
    branches: "2 Outlets",
    users: "4",
    modules: "POS, Barcode Engine, Promotions management",
    dealValue: "85000",
    oppStage: "Closed Lost",
    probability: "0%",
    closingDate: "2026-04-12",
    competitor: "Local POS cracked software used illegally",
    demoScheduled: true,
    proposalSent: true
  }
];

const initialVisits = [
  {
    id: "v1",
    customerId: "1",
    companyName: "Al-Amal Food Distribution Co.",
    date: "2026-06-08 11:30 AM",
    repName: "Ahmed Ali",
    type: "Physical Visit",
    outcome: "Presented detailed ERP Proposal with retail POS scanners. Client requested customized barcode prints.",
    notes: "Tarek wants to ensure we can integrate standard Zebra printers. We ran a mock print test from our ERP environment on his desktop.",
    products: "POS, Inventory management & Barcoding module",
    nextAction: "Deliver modified proposal with Zebra printer compatibility included.",
    followupDate: "2026-06-15"
  },
  {
    id: "v2",
    customerId: "2",
    companyName: "Cairo Modern Pharmacies Group",
    date: "2026-06-05 03:00 PM",
    repName: "Sarah Ibrahim",
    type: "Online Meeting",
    outcome: "Conducted full live system demonstration of the centralized pharmaceutical batch tracking.",
    notes: "Dr. Laila was highly impressed by the batch expiry date tracking alert system. Wants to know if we support automatic drug directory updates.",
    products: "ERP Pharma Pack, Multi-branch inventory, Auto procurement",
    nextAction: "Send official software quote for 40 concurrent users.",
    followupDate: "2026-06-12"
  },
  {
    id: "v3",
    customerId: "4",
    companyName: "Alexandria Logistics & Storage Co.",
    date: "2026-06-10 10:00 AM",
    repName: "Mostafa Mahmoud",
    type: "Physical Visit",
    outcome: "Completed post-implementation training and signed physical project closure delivery certificate.",
    notes: "Client has paid the final 30% implementation milestone. Staff fully trained on handheld PDA inventory receiving.",
    products: "WMS Mobile integration",
    nextAction: "Handover to standard technical support SLA team.",
    followupDate: "2026-07-01"
  }
];

const initialFollowups = [
  {
    id: "f1",
    customerId: "1",
    companyName: "Al-Amal Food Distribution Co.",
    repName: "Ahmed Ali",
    note: "Send custom Zebra label print layouts and follow up on proposal status.",
    dueDate: "2026-06-15",
    status: "Upcoming"
  },
  {
    id: "f2",
    customerId: "2",
    companyName: "Cairo Modern Pharmacies Group",
    repName: "Sarah Ibrahim",
    note: "Call Dr. Laila to confirm reception of standard technical proposal & SLA documents.",
    dueDate: "2026-06-12",
    status: "Today"
  },
  {
    id: "f3",
    customerId: "3",
    companyName: "Al-Motaheda Contracting & Trading",
    repName: "Ahmed Ali",
    note: "Re-engage Eng. Amr regarding construction ERP feasibility report.",
    dueDate: "2026-06-01",
    status: "Overdue"
  }
];

const initialAuditLogs = [
  { id: 1, timestamp: "2026-06-11 10:15 AM", user: "Admin", action: "User 'Mostafa Mahmoud' modified user permissions." },
  { id: 2, timestamp: "2026-06-11 11:42 AM", user: "Sarah Ibrahim", action: "Created new Visit Log for Cairo Modern Pharmacies Group." },
  { id: 3, timestamp: "2026-06-11 12:05 PM", user: "Ahmed Ali", action: "Updated Sales pipeline value for Al-Amal Food Distribution Co." },
  { id: 4, timestamp: "2026-06-11 02:30 PM", user: "Admin", action: "Performed database diagnostic test." }
];

const initialUsers = [
  { id: "u1", name: "Ahmed Ali", role: "Sales Rep", email: "ahmed.ali@erpsolutions.com", status: "Active" },
  { id: "u2", name: "Sarah Ibrahim", role: "Sales Rep", email: "sarah.i@erpsolutions.com", status: "Active" },
  { id: "u3", name: "Mostafa Mahmoud", role: "Sales Rep", email: "m.mahmoud@erpsolutions.com", status: "Active" },
  { id: "u4", name: "Hala Refaat", role: "Sales Manager", email: "hala.r@erpsolutions.com", status: "Active" },
  { id: "u5", name: "Admin", role: "System Administrator", email: "admin@erpsolutions.com", status: "Active" }
];

export default function App() {
  // Localization state
  const [lang, setLang] = useState('ar'); // Default to Arabic as requested!
  
  // Active Simulated Session Role for assessment:
  // "Sales Rep" (Ahmed Ali's context), "Sales Manager", or "System Administrator"
  const [currentRole, setCurrentRole] = useState("Sales Manager");
  const [currentUserRepName, setCurrentUserRepName] = useState("Ahmed Ali");

  // Main UI navigation view
  const [activeTab, setActiveTab] = useState("dashboard");

  // Database States (In-Memory React state)
  const [customers, setCustomers] = useState(initialCustomers);
  const [visits, setVisits] = useState(initialVisits);
  const [followups, setFollowups] = useState(initialFollowups);
  const [auditLogs, setAuditLogs] = useState(initialAuditLogs);
  const [users, setUsers] = useState(initialUsers);

  // Search & Filtering States
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterGov, setFilterGov] = useState("");

  // Modals & New entry states
  const [showAddCustomerModal, setShowAddCustomerModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showAddVisitModal, setShowAddVisitModal] = useState(false);
  const [showNotification, setShowNotification] = useState("");

  // Customer Form state
  const [newCustomer, setNewCustomer] = useState({
    companyName: "",
    contactName: "",
    mobileNumber: "",
    whatsappNumber: "",
    email: "",
    industry: "Retail & Apparel",
    city: "",
    governorate: "",
    address: "",
    website: "",
    facebook: "",
    linkedin: "",
    numEmployees: "",
    annualRevenue: "",
    leadSource: "Direct Contact",
    status: "Lead",
    assignedRep: "Ahmed Ali",
    // ERP ERP Custom Fields
    accountingSystem: "",
    erpSystem: "",
    branches: "",
    users: "",
    modules: "",
    dealValue: "",
    oppStage: "Initial Discovery",
    probability: "20%",
    closingDate: "",
    competitor: "",
    demoScheduled: false,
    proposalSent: false
  });

  // Visit Form state
  const [newVisit, setNewVisit] = useState({
    customerId: "",
    visitType: "Physical Visit",
    outcome: "",
    notes: "",
    products: "",
    nextAction: "",
    followupDate: ""
  });

  // User form state (Admin Panel)
  const [newUser, setNewUser] = useState({
    name: "",
    role: "Sales Rep",
    email: "",
    status: "Active"
  });

  // Alert handler Helper
  const triggerAlert = (message) => {
    setShowNotification(message);
    setTimeout(() => {
      setShowNotification("");
    }, 5000);
  };

  // Add customer action
  const handleSaveCustomer = (e) => {
    e.preventDefault();
    if (!newCustomer.companyName || !newCustomer.contactName) {
      triggerAlert("Please enter at least Company Name and Contact Name");
      return;
    }

    const createdRecord = {
      ...newCustomer,
      id: selectedCustomer ? selectedCustomer.id : String(customers.length + 1),
      dateCreated: selectedCustomer ? selectedCustomer.dateCreated : new Date().toISOString().split('T')[0],
      lastContactDate: new Date().toISOString().split('T')[0]
    };

    if (selectedCustomer) {
      // Edit mode
      setCustomers(customers.map(c => c.id === selectedCustomer.id ? createdRecord : c));
      // Log audit trail
      const audit = {
        id: auditLogs.length + 1,
        timestamp: new Date().toLocaleString(),
        user: currentRole === "Sales Rep" ? currentUserRepName : currentRole,
        action: `Updated customer profile for: ${createdRecord.companyName}`
      };
      setAuditLogs([audit, ...auditLogs]);
      triggerAlert(translations[lang].customerUpdated);
    } else {
      // New mode
      setCustomers([createdRecord, ...customers]);
      const audit = {
        id: auditLogs.length + 1,
        timestamp: new Date().toLocaleString(),
        user: currentRole === "Sales Rep" ? currentUserRepName : currentRole,
        action: `Created customer profile for: ${createdRecord.companyName}`
      };
      setAuditLogs([audit, ...auditLogs]);
      triggerAlert(translations[lang].customerCreated);
    }

    // Reset customer form
    setNewCustomer({
      companyName: "",
      contactName: "",
      mobileNumber: "",
      whatsappNumber: "",
      email: "",
      industry: "Retail & Apparel",
      city: "",
      governorate: "",
      address: "",
      website: "",
      facebook: "",
      linkedin: "",
      numEmployees: "",
      annualRevenue: "",
      leadSource: "Direct Contact",
      status: "Lead",
      assignedRep: currentUserRepName,
      accountingSystem: "",
      erpSystem: "",
      branches: "",
      users: "",
      modules: "",
      dealValue: "",
      oppStage: "Initial Discovery",
      probability: "20%",
      closingDate: "",
      competitor: "",
      demoScheduled: false,
      proposalSent: false
    });
    setSelectedCustomer(null);
    setShowAddCustomerModal(false);
  };

  // Log a Visit
  const handleSaveVisit = (e) => {
    e.preventDefault();
    if (!newVisit.customerId || !newVisit.outcome) {
      triggerAlert("Please choose a Customer and supply Outcome Notes.");
      return;
    }

    const associatedCust = customers.find(c => c.id === newVisit.customerId);
    const visitRecord = {
      id: `v${visits.length + 1}`,
      customerId: newVisit.customerId,
      companyName: associatedCust ? associatedCust.companyName : "Unknown",
      date: new Date().toLocaleString(),
      repName: currentRole === "Sales Rep" ? currentUserRepName : "Manager Assigned",
      type: newVisit.visitType,
      outcome: newVisit.outcome,
      notes: newVisit.notes,
      products: newVisit.products,
      nextAction: newVisit.nextAction,
      followupDate: newVisit.followupDate
    };

    // Add to visits array
    setVisits([visitRecord, ...visits]);

    // Update customer's last contact timestamp & deal stages if modified
    setCustomers(customers.map(c => {
      if (c.id === newVisit.customerId) {
        return {
          ...c,
          lastContactDate: new Date().toISOString().split('T')[0]
        };
      }
      return c;
    }));

    // If followupDate is chosen, also create a Follow-up reminder object
    if (newVisit.followupDate) {
      const follRecord = {
        id: `f${followups.length + 1}`,
        customerId: newVisit.customerId,
        companyName: associatedCust ? associatedCust.companyName : "Unknown",
        repName: currentRole === "Sales Rep" ? currentUserRepName : "Assigned Rep",
        note: `Followup on discuss logs: ${newVisit.nextAction || 'Check customer status'}`,
        dueDate: newVisit.followupDate,
        status: new Date(newVisit.followupDate) > new Date() ? "Upcoming" : "Today"
      };
      setFollowups([follRecord, ...followups]);
    }

    // Add Audit Log
    const audit = {
      id: auditLogs.length + 1,
      timestamp: new Date().toLocaleString(),
      user: currentRole === "Sales Rep" ? currentUserRepName : currentRole,
      action: `Logged ${newVisit.visitType} for: ${associatedCust ? associatedCust.companyName : 'Unknown'}`
    };
    setAuditLogs([audit, ...auditLogs]);

    triggerAlert(translations[lang].newVisitLogged);

    // Reset state
    setNewVisit({
      customerId: "",
      visitType: "Physical Visit",
      outcome: "",
      notes: "",
      products: "",
      nextAction: "",
      followupDate: ""
    });
    setShowAddVisitModal(false);
  };

  // Simulated backup trigger
  const runBackupProcess = () => {
    const audit = {
      id: auditLogs.length + 1,
      timestamp: new Date().toLocaleString(),
      user: "System Administrator",
      action: "Completed automated database backup to primary network node successfully."
    };
    setAuditLogs([audit, ...auditLogs]);
    triggerAlert(translations[lang].backupSuccess);
  };

  // Add a new user under Admin Panel
  const handleAddUser = (e) => {
    e.preventDefault();
    if (!newUser.name || !newUser.email) {
      triggerAlert("Complete user name and email address.");
      return;
    }
    const createdUser = {
      ...newUser,
      id: `u${users.length + 1}`
    };
    setUsers([...users, createdUser]);
    setNewUser({ name: "", role: "Sales Rep", email: "", status: "Active" });
    triggerAlert("New security role configuration created successfully.");
  };

  // Switch role-based user for test demo
  const handleRoleChange = (role) => {
    setCurrentRole(role);
    if (role === "Sales Rep") {
      setCurrentUserRepName("Ahmed Ali");
    } else if (role === "Sales Manager") {
      setCurrentUserRepName("Hala Refaat");
    } else {
      setCurrentUserRepName("Admin Manager");
    }
    triggerAlert(`Switched view to standard ${role} workspace.`);
  };

  // Filter implementation: Enforces Sales Rep data constraint (Rule-based: reps only see their own assigned customers)
  const visibleCustomers = useMemo(() => {
    return customers.filter(cust => {
      // Role Security Lock Check:
      if (currentRole === "Sales Rep") {
        if (cust.assignedRep !== currentUserRepName) {
          return false;
        }
      }

      // Filter by text inputs
      const text = searchTerm.toLowerCase();
      const matchSearch = 
        cust.companyName.toLowerCase().includes(text) ||
        cust.contactName.toLowerCase().includes(text) ||
        cust.mobileNumber.toLowerCase().includes(text) ||
        (cust.assignedRep && cust.assignedRep.toLowerCase().includes(text)) ||
        cust.city.toLowerCase().includes(text) ||
        cust.industry.toLowerCase().includes(text);

      // Filter by dropdown status
      const matchStatus = filterStatus ? cust.status === filterStatus : true;

      // Filter by governorate
      const matchGov = filterGov ? cust.governorate === filterGov : true;

      return matchSearch && matchStatus && matchGov;
    });
  }, [customers, currentRole, currentUserRepName, searchTerm, filterStatus, filterGov]);

  // Export mock files downloader
  const handleMockExport = (format) => {
    const header = "Company,Contact,Phone,Governorate,Industry,Status,DealValue,Rep\n";
    const rows = visibleCustomers.map(c => 
      `"${c.companyName}","${c.contactName}","${c.mobileNumber}","${c.governorate}","${c.industry}","${c.status}","${c.dealValue} EGP","${c.assignedRep}"`
    ).join("\n");
    const fileContent = header + rows;
    
    const element = document.createElement("a");
    const file = new Blob([fileContent], {type: 'text/plain;charset=utf-8'});
    element.href = URL.createObjectURL(file);
    element.download = `CRM_Export_${activeTab}_${new Date().toISOString().split('T')[0]}.${format === 'csv' ? 'csv' : 'txt'}`;
    document.body.appendChild(element);
    element.click();
    triggerAlert(`Exported CRM table successfully to ${format.toUpperCase()}`);
  };

  // Performance Math & Aggregates
  const stats = useMemo(() => {
    const currentCusts = currentRole === "Sales Rep" 
      ? customers.filter(c => c.assignedRep === currentUserRepName)
      : customers;

    const total = currentCusts.length;
    const newThisMonth = currentCusts.filter(c => c.dateCreated.startsWith("2026-06") || c.dateCreated.startsWith("2026-05")).length;
    
    // Total visits log count (filtered by role if applicable)
    const totalVisitsCount = currentRole === "Sales Rep"
      ? visits.filter(v => v.repName === currentUserRepName).length
      : visits.length;

    // Follow-ups due today
    const dueTodayCount = currentRole === "Sales Rep"
      ? followups.filter(f => f.repName === currentUserRepName && (f.status === "Today" || f.status === "Overdue")).length
      : followups.filter(f => f.status === "Today" || f.status === "Overdue").length;

    // Calculate sum of active pipeline value (EGP)
    const pipelineSum = currentCusts
      .filter(c => c.status !== "Lost")
      .reduce((sum, curr) => sum + (Number(curr.dealValue) || 0), 0);

    const lostCount = currentCusts.filter(c => c.status === "Lost").length;

    return {
      total,
      newThisMonth,
      totalVisitsCount,
      dueTodayCount,
      pipelineSum,
      lostCount
    };
  }, [customers, visits, followups, currentRole, currentUserRepName]);

  // Set direction for languages RTL support
  const isRtl = lang === 'ar';

  return (
    <div className={`min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans`} dir={isRtl ? 'rtl' : 'ltr'}>
      
      {/* ==========================================
          GLOBAL TOP NAVIGATION & SIMULATION ROLES
          ========================================== */}
      <header className="bg-slate-950 border-b border-slate-800 shadow-xl px-4 py-3 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="bg-cyan-500 text-slate-950 p-2.5 rounded-xl shadow-lg shadow-cyan-500/20">
              <Briefcase className="h-6 w-6 stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight text-white flex items-center gap-2">
                {translations[lang].appTitle}
                <span className="text-xs font-semibold bg-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                  {translations[lang].stableVersion}
                </span>
              </h1>
              <p className="text-xs text-slate-400">Enterprise CRM for Sales Performance & System-Integration</p>
            </div>
          </div>

          {/* Quick Simulation Bar (Super power for verification) */}
          <div className="flex flex-wrap items-center gap-3 bg-slate-900 p-2.5 rounded-xl border border-slate-800 self-start md:self-auto">
            <span className="text-xs text-slate-400 font-bold flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-cyan-400" />
              {translations[lang].switchRole}:
            </span>
            <div className="inline-flex rounded-lg shadow-sm bg-slate-950 p-0.5">
              <button
                onClick={() => handleRoleChange("Sales Rep")}
                className={`px-3 py-1 text-xs rounded-md transition-all font-medium ${currentRole === "Sales Rep" ? "bg-cyan-500 text-slate-950 shadow-md font-bold" : "text-slate-400 hover:text-slate-200"}`}
              >
                {translations[lang].roleSalesRep} (Ahmed)
              </button>
              <button
                onClick={() => handleRoleChange("Sales Manager")}
                className={`px-3 py-1 text-xs rounded-md transition-all font-medium ${currentRole === "Sales Manager" ? "bg-violet-500 text-white shadow-md font-bold" : "text-slate-400 hover:text-slate-200"}`}
              >
                {translations[lang].roleSalesManager}
              </button>
              <button
                onClick={() => handleRoleChange("System Administrator")}
                className={`px-3 py-1 text-xs rounded-md transition-all font-medium ${currentRole === "System Administrator" ? "bg-amber-500 text-slate-950 shadow-md font-bold" : "text-slate-400 hover:text-slate-200"}`}
              >
                {translations[lang].roleAdmin}
              </button>
            </div>

            {/* Language Switcher */}
            <button
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="bg-slate-800 hover:bg-slate-750 text-slate-200 px-3 py-1 text-xs rounded-lg flex items-center gap-1 border border-slate-700 transition"
            >
              <Globe className="h-3.5 w-3.5 text-emerald-400" />
              <span>{translations[lang].toggleLanguage}</span>
            </button>
          </div>

        </div>
      </header>

      {/* ==========================================
          GLOBAL LIVE POPUP NOTIFICATION
          ========================================== */}
      {showNotification && (
        <div className="fixed bottom-5 right-5 left-5 md:left-auto md:w-96 bg-cyan-950 border-2 border-cyan-400 text-cyan-200 py-3.5 px-4 rounded-xl shadow-2xl z-50 flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="h-6 w-6 text-cyan-400 shrink-0" />
          <div>
            <p className="text-sm font-bold">{showNotification}</p>
          </div>
        </div>
      )}

      {/* ==========================================
          MAIN AREA & RESPONSIVE WORKSPACE TABBING
          ========================================== */}
      <div className="max-w-7xl mx-auto w-full px-4 py-6 flex-grow flex flex-col md:flex-row gap-6">
        
        {/* SIDEBAR NAVIGATION */}
        <aside className="w-full md:w-64 shrink-0">
          <div className="bg-slate-950 rounded-2xl border border-slate-800 p-4 sticky top-28 shadow-lg">
            
            {/* Active Session Info */}
            <div className="mb-6 p-3 bg-slate-900 rounded-xl border border-slate-800">
              <p className="text-xs text-slate-500 font-medium">{translations[lang].loggedAs}</p>
              <h4 className="text-sm font-bold text-slate-200">{currentUserRepName}</h4>
              <div className="mt-2 flex items-center gap-1 text-[11px] bg-slate-950 p-1 rounded">
                <span className={`w-2 h-2 rounded-full inline-block ${currentRole === "Sales Rep" ? "bg-cyan-400" : currentRole === "Sales Manager" ? "bg-violet-400" : "bg-amber-400"}`}></span>
                <span className="font-bold uppercase tracking-wider text-slate-300">
                  {currentRole === "Sales Rep" ? translations[lang].roleSalesRep : currentRole === "Sales Manager" ? translations[lang].roleSalesManager : translations[lang].roleAdmin}
                </span>
              </div>
            </div>

            <nav className="space-y-1.5">
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`w-full text-start flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition ${activeTab === "dashboard" ? "bg-gradient-to-r from-cyan-900 to-slate-900 text-cyan-300 border-l-4 border-cyan-400" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"}`}
              >
                <BarChart3 className="h-4 w-4" />
                <span>{translations[lang].dashboard}</span>
              </button>

              <button
                onClick={() => setActiveTab("customers")}
                className={`w-full text-start flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition ${activeTab === "customers" ? "bg-gradient-to-r from-cyan-900 to-slate-900 text-cyan-300 border-l-4 border-cyan-400" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"}`}
              >
                <Users className="h-4 w-4" />
                <span>{translations[lang].customers}</span>
                <span className="ms-auto bg-slate-800 text-slate-400 text-xs px-2 py-0.5 rounded-md">{visibleCustomers.length}</span>
              </button>

              <button
                onClick={() => setActiveTab("visits")}
                className={`w-full text-start flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition ${activeTab === "visits" ? "bg-gradient-to-r from-cyan-900 to-slate-900 text-cyan-300 border-l-4 border-cyan-400" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"}`}
              >
                <ClipboardList className="h-4 w-4" />
                <span>{translations[lang].visits}</span>
                <span className="ms-auto bg-slate-800 text-slate-400 text-xs px-2 py-0.5 rounded-md">{visits.length}</span>
              </button>

              <button
                onClick={() => setActiveTab("followups")}
                className={`w-full text-start flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition ${activeTab === "followups" ? "bg-gradient-to-r from-cyan-900 to-slate-900 text-cyan-300 border-l-4 border-cyan-400" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"}`}
              >
                <Calendar className="h-4 w-4" />
                <span>{translations[lang].followups}</span>
                {stats.dueTodayCount > 0 && (
                  <span className="ms-auto bg-rose-500/20 text-rose-300 text-xs font-black px-2 py-0.5 rounded-full border border-rose-500/30">
                    {stats.dueTodayCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab("reports")}
                className={`w-full text-start flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition ${activeTab === "reports" ? "bg-gradient-to-r from-cyan-900 to-slate-900 text-cyan-300 border-l-4 border-cyan-400" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"}`}
              >
                <FileText className="h-4 w-4" />
                <span>{translations[lang].reports}</span>
              </button>

              {/* Role Restricted Setting (Only Admin) */}
              {currentRole === "System Administrator" && (
                <button
                  onClick={() => setActiveTab("adminSettings")}
                  className={`w-full text-start flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition ${activeTab === "adminSettings" ? "bg-gradient-to-r from-cyan-900 to-slate-900 text-cyan-300 border-l-4 border-cyan-400" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"}`}
                >
                  <Settings className="h-4 w-4 text-amber-400" />
                  <span className="text-amber-400">{translations[lang].adminSettings}</span>
                </button>
              )}
            </nav>

            {/* Quick Helper Tips */}
            <div className="mt-8 p-3.5 bg-slate-900 rounded-xl border border-slate-800 text-xs">
              <div className="flex items-center gap-1.5 text-cyan-400 font-bold mb-1">
                <HelpCircle className="h-3.5 w-3.5" />
                <span>{translations[lang].userHint}</span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                {currentRole === "Sales Rep" 
                  ? translations[lang].assignedToMeOnly 
                  : translations[lang].allRepView}
              </p>
            </div>

          </div>
        </aside>

        {/* ==========================================
            DYNAMIC TAB CONTENTS MAIN BODY
            ========================================== */}
        <main className="flex-grow space-y-6">

          {/* TAB 1: DASHBOARD ANALYTICS */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              
              {/* Header Info */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-white">
                    {translations[lang].dashboard}
                  </h2>
                  <p className="text-slate-400 text-sm mt-1">
                    {translations[lang].telemetrySub}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setShowAddCustomerModal(true)}
                    className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold px-4 py-2 rounded-xl text-sm flex items-center gap-2 transition"
                  >
                    <UserPlus className="h-4 w-4" />
                    <span>{translations[lang].addCustomer}</span>
                  </button>
                  <button 
                    onClick={() => setShowAddVisitModal(true)}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold px-4 py-2 rounded-xl text-sm flex items-center gap-2 border border-slate-700 transition"
                  >
                    <Plus className="h-4 w-4" />
                    <span>{translations[lang].addVisit}</span>
                  </button>
                </div>
              </div>

              {/* STATS TILES ROW */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                
                {/* Total Customers */}
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 shadow-lg relative overflow-hidden">
                  <div className="absolute right-3 top-3 opacity-10 text-cyan-400">
                    <Users className="h-16 w-16" />
                  </div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">{translations[lang].totalCustomers}</p>
                  <h3 className="text-3xl font-black text-white mt-1">{stats.total}</h3>
                  <div className="mt-2 text-xs text-slate-400 flex items-center gap-1">
                    <span className="text-emerald-400 font-bold">+{stats.newThisMonth}</span> {translations[lang].newCustomers}
                  </div>
                </div>

                {/* Closed Pipeline / Active Valuation */}
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 shadow-lg relative overflow-hidden">
                  <div className="absolute right-3 top-3 opacity-10 text-emerald-400">
                    <Landmark className="h-16 w-16" />
                  </div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">{translations[lang].closedDealsValue}</p>
                  <h3 className="text-3xl font-black text-emerald-400 mt-1">
                    {stats.pipelineSum.toLocaleString()} <span className="text-xs font-normal text-slate-400">{translations[lang].currency}</span>
                  </h3>
                  <div className="mt-2 text-xs text-slate-400">
                    {translations[lang].valuationSub}
                  </div>
                </div>

                {/* Logged Visits */}
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 shadow-lg relative overflow-hidden">
                  <div className="absolute right-3 top-3 opacity-10 text-purple-400">
                    <ClipboardList className="h-16 w-16" />
                  </div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">{translations[lang].totalVisits}</p>
                  <h3 className="text-3xl font-black text-purple-300 mt-1">{stats.totalVisitsCount}</h3>
                  <div className="mt-2 text-xs text-rose-400 flex items-center gap-1.5">
                    <Clock className="h-3 w-3" />
                    <span>{stats.dueTodayCount} {translations[lang].dueFollowups}</span>
                  </div>
                </div>

              </div>

              {/* CHARTS SECTION (SVG Custom Interactive Implementations) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Chart 1: Pipeline Funnel stage */}
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                  <h3 className="text-sm font-bold text-slate-300 mb-4 flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-cyan-400" />
                    <span>{translations[lang].pipelineOverview}</span>
                  </h3>
                  
                  <div className="space-y-4">
                    {/* Proposal stage bar */}
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-400 font-semibold">{lang === 'ar' ? 'تم إرسال العرض' : 'Proposal Sent'}</span>
                        <span className="text-white font-bold">180,000 {translations[lang].currency}</span>
                      </div>
                      <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full" style={{ width: '45%' }}></div>
                      </div>
                    </div>

                    {/* Discovery stage bar */}
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-400 font-semibold">{lang === 'ar' ? 'الاستكشاف الأولي' : 'Initial Discovery'}</span>
                        <span className="text-white font-bold">240,000 {translations[lang].currency}</span>
                      </div>
                      <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-amber-500 to-orange-500 h-full rounded-full" style={{ width: '60%' }}></div>
                      </div>
                    </div>

                    {/* Negotiation/Demo stage bar */}
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-400 font-semibold">{lang === 'ar' ? 'المفاوضات / العرض التجريبي' : 'Negotiation / Live Demo'}</span>
                        <span className="text-white font-bold">620,000 {translations[lang].currency}</span>
                      </div>
                      <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-violet-500 to-indigo-500 h-full rounded-full" style={{ width: '90%' }}></div>
                      </div>
                    </div>

                    {/* Closed stage bar */}
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-400 font-semibold">{lang === 'ar' ? 'مغلق ومحسوم' : 'Closed Won & Active'}</span>
                        <span className="text-emerald-400 font-bold">350,000 {translations[lang].currency}</span>
                      </div>
                      <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 h-full rounded-full" style={{ width: '75%' }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-900 flex justify-between text-xs text-slate-500">
                    <span>{lang === 'ar' ? 'إجمالي خط الأنابيب الفعال:' : 'Total Active Pipeline:'} {stats.pipelineSum.toLocaleString()} {translations[lang].currency}</span>
                    <span className="text-emerald-500">{lang === 'ar' ? 'بناءً على معايير حقيقية' : 'Based on realistic CRM parameters'}</span>
                  </div>
                </div>

                {/* Chart 2: Representative Activities breakdown */}
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                  <h3 className="text-sm font-bold text-slate-300 mb-4 flex items-center gap-2">
                    <Users className="h-4 w-4 text-purple-400" />
                    <span>{translations[lang].repPerformance}</span>
                  </h3>

                  <div className="space-y-4">
                    {/* Ahmed Ali */}
                    <div className="flex items-center gap-4">
                      <div className="w-24 text-xs font-semibold text-slate-400 truncate">{lang === 'ar' ? 'أحمد علي' : 'Ahmed Ali'}</div>
                      <div className="flex-grow bg-slate-900 h-4 rounded-lg overflow-hidden relative">
                        <div className="bg-cyan-500 h-full" style={{ width: '70%' }}></div>
                        <span className="absolute inset-y-0 right-2 text-[10px] font-bold text-slate-300 flex items-center">7 {lang === 'ar' ? 'زيارات' : 'Visits'}</span>
                      </div>
                    </div>

                    {/* Sarah Ibrahim */}
                    <div className="flex items-center gap-4">
                      <div className="w-24 text-xs font-semibold text-slate-400 truncate">{lang === 'ar' ? 'سارة إبراهيم' : 'Sarah Ibrahim'}</div>
                      <div className="flex-grow bg-slate-900 h-4 rounded-lg overflow-hidden relative">
                        <div className="bg-violet-500 h-full" style={{ width: '50%' }}></div>
                        <span className="absolute inset-y-0 right-2 text-[10px] font-bold text-slate-300 flex items-center">5 {lang === 'ar' ? 'زيارات' : 'Visits'}</span>
                      </div>
                    </div>

                    {/* Mostafa Mahmoud */}
                    <div className="flex items-center gap-4">
                      <div className="w-24 text-xs font-semibold text-slate-400 truncate">{lang === 'ar' ? 'مصطفى محمود' : 'Mostafa Mahmoud'}</div>
                      <div className="flex-grow bg-slate-900 h-4 rounded-lg overflow-hidden relative">
                        <div className="bg-emerald-500 h-full" style={{ width: '40%' }}></div>
                        <span className="absolute inset-y-0 right-2 text-[10px] font-bold text-slate-300 flex items-center">4 {lang === 'ar' ? 'زيارات' : 'Visits'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 bg-slate-900 p-3 rounded-xl border border-slate-850 flex items-center gap-2.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 shrink-0"></div>
                    <p className="text-[11px] text-slate-400 leading-normal">
                      {translations[lang].repAlertText}
                    </p>
                  </div>
                </div>

              </div>

              {/* OVERDUE / URGENT TASKS DRAWER */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-bold text-slate-300 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-rose-500 animate-pulse" />
                    <span>{translations[lang].outstandingReminders}</span>
                  </h3>
                  <span className="text-xs text-rose-400 bg-rose-500/10 px-2.5 py-1 rounded-full border border-rose-500/20">
                    {translations[lang].immediateAction}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {followups.map(f => {
                    let badgeColor = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
                    if (f.status === "Overdue") badgeColor = "bg-rose-500/15 text-rose-400 border-rose-500/20";
                    if (f.status === "Today") badgeColor = "bg-amber-500/15 text-amber-400 border-amber-500/20";

                    return (
                      <div key={f.id} className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-2 mb-2">
                            <h4 className="text-xs font-bold text-white truncate">{f.companyName}</h4>
                            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${badgeColor}`}>
                              {f.status === 'Overdue' ? translations[lang].overdue : f.status === 'Today' ? translations[lang].today : translations[lang].upcoming}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 line-clamp-2">{f.note}</p>
                        </div>
                        <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex justify-between items-center text-[10px] text-slate-500">
                          <span>{lang === 'ar' ? 'المندوب:' : 'By:'} {f.repName}</span>
                          <span className="font-mono text-slate-400">{f.dueDate}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: CUSTOMERS MANAGEMENT SECTION */}
          {activeTab === "customers" && (
            <div className="space-y-6">
              
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-white">{translations[lang].customers}</h2>
                  <p className="text-slate-400 text-sm mt-1">
                    Manage accounts, track ERP system setups, and schedule client demonstrations.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSelectedCustomer(null);
                    setNewCustomer({
                      companyName: "",
                      contactName: "",
                      mobileNumber: "",
                      whatsappNumber: "",
                      email: "",
                      industry: "Retail & Apparel",
                      city: "",
                      governorate: "",
                      address: "",
                      website: "",
                      facebook: "",
                      linkedin: "",
                      numEmployees: "",
                      annualRevenue: "",
                      leadSource: "Direct Contact",
                      status: "Lead",
                      assignedRep: currentUserRepName,
                      accountingSystem: "",
                      erpSystem: "",
                      branches: "",
                      users: "",
                      modules: "",
                      dealValue: "",
                      oppStage: "Initial Discovery",
                      probability: "20%",
                      closingDate: "",
                      competitor: "",
                      demoScheduled: false,
                      proposalSent: false
                    });
                    setShowAddCustomerModal(true);
                  }}
                  className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-sm flex items-center gap-2 transition"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>{translations[lang].addCustomer}</span>
                </button>
              </div>

              {/* FILTERS & SEARCH ROW */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 grid grid-cols-1 md:grid-cols-4 gap-3">
                
                {/* Search text input */}
                <div className="relative md:col-span-2">
                  <Search className={`absolute ${isRtl ? 'right-3' : 'left-3'} top-3 h-4 w-4 text-slate-500`} />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={translations[lang].searchPlaceholder}
                    className={`w-full bg-slate-900 border border-slate-800 rounded-xl py-2 ${isRtl ? 'pr-9 pl-4' : 'pl-9 pr-4'} text-xs text-white focus:outline-none focus:border-cyan-500 transition`}
                  />
                </div>

                {/* Filter by Status */}
                <div>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-cyan-500"
                  >
                    <option value="">{translations[lang].filterByStatus}</option>
                    <option value="Lead">{translations[lang].statusLead}</option>
                    <option value="Prospect">{translations[lang].statusProspect}</option>
                    <option value="Qualified">{translations[lang].statusQualified}</option>
                    <option value="Customer">{translations[lang].statusCustomer}</option>
                    <option value="Lost">{translations[lang].statusLost}</option>
                  </select>
                </div>

                {/* Filter by Governorate */}
                <div>
                  <select
                    value={filterGov}
                    onChange={(e) => setFilterGov(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-cyan-500"
                  >
                    <option value="">{translations[lang].filterByGov}</option>
                    <option value="Cairo">{lang === 'ar' ? 'القاهرة' : 'Cairo'}</option>
                    <option value="Alexandria">{lang === 'ar' ? 'الإسكندرية' : 'Alexandria'}</option>
                    <option value="Beni Suef">{lang === 'ar' ? 'بني سويف' : 'Beni Suef'}</option>
                    <option value="Gharbia">{lang === 'ar' ? 'الغربية' : 'Gharbia'}</option>
                  </select>
                </div>

              </div>

              {/* CLIENT CARDS GRID */}
              <div className="grid grid-cols-1 gap-4">
                {visibleCustomers.length === 0 ? (
                  <div className="bg-slate-950 p-12 rounded-2xl border border-slate-800 text-center">
                    <Users className="h-12 w-12 text-slate-600 mx-auto mb-3" />
                    <h4 className="text-slate-400 font-bold">{translations[lang].noCustomersFound}</h4>
                    <p className="text-slate-500 text-xs mt-1">{translations[lang].resetFilterHint}</p>
                  </div>
                ) : (
                  visibleCustomers.map(cust => (
                    <div 
                      key={cust.id} 
                      className="bg-slate-950 rounded-2xl border border-slate-800 hover:border-slate-750 transition overflow-hidden shadow-lg"
                    >
                      {/* Top Header Card Info */}
                      <div className="p-5 border-b border-slate-900 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-950/40">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-lg font-bold text-white">{cust.companyName}</h3>
                            <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase ${
                              cust.status === 'Customer' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                              cust.status === 'Lost' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                              cust.status === 'Qualified' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' :
                              'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            }`}>
                              {cust.status === 'Customer' ? translations[lang].statusCustomer :
                               cust.status === 'Lost' ? translations[lang].statusLost :
                               cust.status === 'Qualified' ? translations[lang].statusQualified :
                               cust.status === 'Prospect' ? translations[lang].statusProspect :
                               translations[lang].statusLead}
                            </span>
                          </div>
                          
                          <div className="flex items-center gap-4 text-xs text-slate-400 mt-1 flex-wrap">
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3 text-slate-500" />
                              {cust.city}, {cust.governorate}
                            </span>
                            <span className="text-slate-600">|</span>
                            <span>{cust.industry}</span>
                            <span className="text-slate-600">|</span>
                            <span className="text-slate-500">{lang === 'ar' ? 'جهة الاتصال:' : 'Contact:'} <strong className="text-slate-300">{cust.contactName}</strong></span>
                          </div>
                        </div>

                        {/* Actions for customer */}
                        <div className="flex items-center gap-2 self-stretch md:self-auto justify-end">
                          <button
                            onClick={() => {
                              setSelectedCustomer(cust);
                              setNewCustomer({...cust});
                              setShowAddCustomerModal(true);
                            }}
                            className="bg-slate-900 hover:bg-slate-800 text-slate-300 p-2 rounded-lg border border-slate-800 text-xs flex items-center gap-1.5 transition"
                          >
                            <Edit3 className="h-3.5 w-3.5 text-cyan-400" />
                            <span>{translations[lang].edit}</span>
                          </button>
                          
                          <button
                            onClick={() => {
                              setNewVisit({
                                ...newVisit,
                                customerId: cust.id
                              });
                              setShowAddVisitModal(true);
                            }}
                            className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold px-3 py-2 rounded-lg text-xs flex items-center gap-1.5 transition"
                          >
                            <ClipboardList className="h-3.5 w-3.5" />
                            <span>{translations[lang].logVisit}</span>
                          </button>
                        </div>
                      </div>

                      {/* TWO COLUMN INTERNAL GRID: SALES TRACKING & CRM SETUP */}
                      <div className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-6 bg-slate-950/20">
                        
                        {/* Column A: ERP opportunity attributes */}
                        <div className="space-y-3.5">
                          <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                            <Briefcase className="h-3.5 w-3.5" />
                            <span>{translations[lang].erpSalesHeader}</span>
                          </h4>

                          <div className="grid grid-cols-2 gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-850">
                            <div>
                              <p className="text-[10px] text-slate-500 font-medium">{translations[lang].accountingUsed}</p>
                              <p className="text-xs font-bold text-slate-200">{cust.accountingSystem || "None"}</p>
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-500 font-medium">{translations[lang].closingDate}</p>
                              <p className="text-xs font-bold text-slate-200">{cust.closingDate || "Not Specified"}</p>
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-500 font-medium">{translations[lang].modules}</p>
                              <p className="text-xs font-bold text-slate-200 truncate" title={cust.modules}>{cust.modules || "Standard ERP Modules"}</p>
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-500 font-medium">{translations[lang].estimatedValue}</p>
                              <p className="text-xs font-bold text-emerald-400">
                                {cust.dealValue ? `${Number(cust.dealValue).toLocaleString()} ${translations[lang].currency}` : "Undefined"}
                              </p>
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-500 font-medium">{translations[lang].oppStage}</p>
                              <p className="text-xs font-bold text-slate-200">{cust.oppStage || "Initial Contact"}</p>
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-500 font-medium">{translations[lang].closingProb}</p>
                              <p className="text-xs font-bold text-slate-200">{cust.probability || "0%"}</p>
                            </div>
                          </div>

                          {/* Quick statuses */}
                          <div className="flex gap-2 flex-wrap">
                            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md ${cust.demoScheduled ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-900 text-slate-500 border border-slate-800'}`}>
                              {translations[lang].demoScheduled}: {cust.demoScheduled ? translations[lang].yes : translations[lang].no}
                            </span>
                            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md ${cust.proposalSent ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-900 text-slate-500 border border-slate-800'}`}>
                              {translations[lang].proposalSent}: {cust.proposalSent ? translations[lang].yes : translations[lang].no}
                            </span>
                          </div>
                        </div>

                        {/* Column B: Contact & Representative Logistics */}
                        <div className="space-y-3.5">
                          <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1.5">
                            <Phone className="h-3.5 w-3.5" />
                            <span>{lang === 'ar' ? 'الاتصالات والدعم والمندوب' : 'Logistics & Communications'}</span>
                          </h4>

                          <div className="grid grid-cols-2 gap-4 text-xs">
                            <div>
                              <p className="text-[10px] text-slate-500 font-medium">{translations[lang].mobileNumber}</p>
                              <p className="font-bold text-slate-200">{cust.mobileNumber}</p>
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-500 font-medium">{translations[lang].whatsappNumber}</p>
                              <p className="font-bold text-emerald-400">{cust.whatsappNumber}</p>
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-500 font-medium">{translations[lang].email}</p>
                              <p className="font-bold text-slate-200 truncate">{cust.email}</p>
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-500 font-medium">{translations[lang].socialLink}</p>
                              <p className="font-bold text-cyan-400 truncate">
                                {cust.facebook ? <a href={`https://${cust.facebook}`} target="_blank" rel="noreferrer" className="underline">{cust.facebook}</a> : "None Linked"}
                              </p>
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-500 font-medium">{translations[lang].assignedRep}</p>
                              <p className="font-bold text-slate-200">{cust.assignedRep}</p>
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-500 font-medium">{translations[lang].lastContactOn}</p>
                              <p className="font-bold text-slate-300 font-mono">{cust.lastContactDate}</p>
                            </div>
                          </div>
                        </div>

                      </div>

                    </div>
                  ))
                )}
              </div>

            </div>
          )}

          {/* TAB 3: VISITS & DETAILED LOGS TIMELINE */}
          {activeTab === "visits" && (
            <div className="space-y-6">
              
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-white">{translations[lang].visitHistory}</h2>
                  <p className="text-slate-400 text-sm mt-1">
                    Chronological activity log representing client interactions, followups, and product updates.
                  </p>
                </div>
                <button
                  onClick={() => setShowAddVisitModal(true)}
                  className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-sm flex items-center gap-2 transition"
                >
                  <Plus className="h-4 w-4" />
                  <span>{translations[lang].addVisit}</span>
                </button>
              </div>

              {/* TIMELINE LIST */}
              <div className="space-y-4">
                {visits.length === 0 ? (
                  <p className="text-center text-slate-500 text-xs">No customer visits or phone calls logged yet.</p>
                ) : (
                  visits.map((vis, idx) => (
                    <div key={vis.id} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row gap-4 relative">
                      
                      {/* Left Badge Pillar */}
                      <div className={`md:w-44 shrink-0 ${isRtl ? 'md:border-l md:border-r-0 md:pl-4' : 'md:border-r md:border-l-0 md:pr-4'} border-slate-850 flex flex-col justify-between`}>
                        <div>
                          <span className="text-[10px] font-bold text-slate-500 uppercase block">{translations[lang].assignedRep}</span>
                          <span className="text-xs font-bold text-slate-200 block mt-0.5">{vis.repName}</span>
                        </div>
                        <div className="mt-4">
                          <span className="text-[10px] font-bold text-slate-500 uppercase block">{translations[lang].visitType}</span>
                          <span className="inline-block text-[10px] font-extrabold text-cyan-300 bg-cyan-950 border border-cyan-800 px-2 py-0.5 rounded mt-1">
                            {vis.type}
                          </span>
                        </div>
                        <div className="mt-4">
                          <span className="text-[10px] font-bold text-slate-500 uppercase block">{translations[lang].visitDate}</span>
                          <span className="text-[11px] font-mono text-slate-400 block mt-0.5">{vis.date}</span>
                        </div>
                      </div>

                      {/* Right Detail Block */}
                      <div className="flex-grow space-y-3">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">{translations[lang].companyName}</span>
                            <h4 className="text-md font-extrabold text-white">{vis.companyName}</h4>
                          </div>
                        </div>

                        <div>
                          <span className="text-[10px] text-slate-500 font-bold uppercase block">{translations[lang].visitOutcome}</span>
                          <p className="text-xs text-slate-300 mt-1 leading-relaxed">{vis.outcome}</p>
                        </div>

                        {vis.notes && (
                          <div className="bg-slate-900 p-3 rounded-xl border border-slate-850">
                            <span className="text-[10px] text-slate-400 font-bold block">{translations[lang].detailedNotes}</span>
                            <p className="text-xs text-slate-400 mt-1 italic">{vis.notes}</p>
                          </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-900 text-xs">
                          <div>
                            <span className="text-[10px] text-slate-500 font-medium">{translations[lang].productsDiscussed}</span>
                            <p className="font-bold text-slate-300 mt-0.5">{vis.products || "None Specified"}</p>
                          </div>
                          <div>
                            <span className="text-[10px] text-slate-500 font-medium">{translations[lang].nextAction}</span>
                            <p className="font-bold text-cyan-400 mt-0.5">{vis.nextAction || "Status check on schedule"}</p>
                            {vis.followupDate && (
                              <span className="inline-block text-[9px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded mt-1.5 font-mono">
                                {translations[lang].followupDate}: {vis.followupDate}
                              </span>
                            )}
                          </div>
                        </div>

                      </div>

                    </div>
                  ))
                )}
              </div>

            </div>
          )}

          {/* TAB 4: CALENDAR & FOLLOW-UP ASSIGNMENTS */}
          {activeTab === "followups" && (
            <div className="space-y-6">
              
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                <h2 className="text-2xl font-bold tracking-tight text-white">{translations[lang].followups}</h2>
                <p className="text-slate-400 text-sm mt-1">
                  Ensure 100% conversion rates by tracking scheduled CRM follow-ups, calls, and email deadlines.
                </p>
              </div>

              {/* THREE COLUMN DUE STATUS PANELS */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Panel 1: OVERDUE ALERTS */}
                <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
                  <div className="bg-rose-900/40 px-4 py-3 border-b border-rose-900/60 flex justify-between items-center">
                    <span className="text-xs font-black text-rose-300 tracking-wider flex items-center gap-1.5">
                      <AlertCircle className="h-4 w-4" />
                      {translations[lang].overdue}
                    </span>
                    <span className="text-xs font-bold bg-rose-950 text-rose-300 px-2 py-0.5 rounded">
                      {followups.filter(f => f.status === "Overdue").length}
                    </span>
                  </div>
                  <div className="p-4 space-y-3">
                    {followups.filter(f => f.status === "Overdue").length === 0 ? (
                      <p className="text-xs text-slate-500">{translations[lang].noFollowUps}</p>
                    ) : (
                      followups.filter(f => f.status === "Overdue").map(f => (
                        <div key={f.id} className="bg-slate-900 p-3.5 rounded-xl border border-slate-850 hover:border-rose-500/30 transition">
                          <h4 className="text-xs font-extrabold text-white">{f.companyName}</h4>
                          <p className="text-xs text-slate-400 mt-1">{f.note}</p>
                          <div className="mt-3 pt-2 border-t border-slate-850 flex justify-between items-center text-[10px] text-slate-500">
                            <span>{lang === 'ar' ? 'المندوب:' : 'Rep:'} {f.repName}</span>
                            <span className="text-rose-400 font-bold font-mono">{f.dueDate}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Panel 2: DUE TODAY */}
                <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
                  <div className="bg-amber-900/40 px-4 py-3 border-b border-amber-900/60 flex justify-between items-center">
                    <span className="text-xs font-black text-amber-300 tracking-wider flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-amber-400" />
                      {translations[lang].today}
                    </span>
                    <span className="text-xs font-bold bg-amber-950 text-amber-300 px-2 py-0.5 rounded">
                      {followups.filter(f => f.status === "Today").length}
                    </span>
                  </div>
                  <div className="p-4 space-y-3">
                    {followups.filter(f => f.status === "Today").length === 0 ? (
                      <p className="text-xs text-slate-500">{translations[lang].noFollowUps}</p>
                    ) : (
                      followups.filter(f => f.status === "Today").map(f => (
                        <div key={f.id} className="bg-slate-900 p-3.5 rounded-xl border border-slate-850 hover:border-amber-500/30 transition">
                          <h4 className="text-xs font-extrabold text-white">{f.companyName}</h4>
                          <p className="text-xs text-slate-400 mt-1">{f.note}</p>
                          <div className="mt-3 pt-2 border-t border-slate-850 flex justify-between items-center text-[10px] text-slate-500">
                            <span>{lang === 'ar' ? 'المندوب:' : 'Rep:'} {f.repName}</span>
                            <span className="text-amber-400 font-bold font-mono">{f.dueDate}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Panel 3: UPCOMING */}
                <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
                  <div className="bg-cyan-900/40 px-4 py-3 border-b border-cyan-900/60 flex justify-between items-center">
                    <span className="text-xs font-black text-cyan-300 tracking-wider flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                      {translations[lang].upcoming}
                    </span>
                    <span className="text-xs font-bold bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded">
                      {followups.filter(f => f.status === "Upcoming").length}
                    </span>
                  </div>
                  <div className="p-4 space-y-3">
                    {followups.filter(f => f.status === "Upcoming").length === 0 ? (
                      <p className="text-xs text-slate-500">{translations[lang].noFollowUps}</p>
                    ) : (
                      followups.filter(f => f.status === "Upcoming").map(f => (
                        <div key={f.id} className="bg-slate-900 p-3.5 rounded-xl border border-slate-850 hover:border-cyan-500/30 transition">
                          <h4 className="text-xs font-extrabold text-white">{f.companyName}</h4>
                          <p className="text-xs text-slate-400 mt-1">{f.note}</p>
                          <div className="mt-3 pt-2 border-t border-slate-850 flex justify-between items-center text-[10px] text-slate-500">
                            <span>{lang === 'ar' ? 'المندوب:' : 'Rep:'} {f.repName}</span>
                            <span className="text-cyan-400 font-bold font-mono">{f.dueDate}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB 5: REPORTS & AUDIT LOG EXPORT */}
          {activeTab === "reports" && (
            <div className="space-y-6">
              
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-white">{translations[lang].reports}</h2>
                  <p className="text-slate-400 text-sm mt-1">
                    Export high fidelity business intelligence summaries containing lead conversion sources.
                  </p>
                </div>
              </div>

              {/* REPORT EXPORTS ACTIONS PANEL */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Excel Export Card */}
                <div className="bg-slate-900 p-5 rounded-xl border border-slate-850 hover:border-emerald-500/30 transition flex flex-col justify-between">
                  <div>
                    <h3 className="text-md font-bold text-white mb-2 flex items-center gap-2">
                      <Download className="h-5 w-5 text-emerald-400" />
                      <span>{translations[lang].exportExcel}</span>
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {translations[lang].excelReportSub}
                    </p>
                  </div>
                  <button 
                    onClick={() => handleMockExport("xlsx")}
                    className="mt-6 w-full bg-emerald-500 text-slate-950 font-bold py-2 px-3 rounded-lg text-xs hover:bg-emerald-600 transition"
                  >
                    {lang === 'ar' ? 'تصدير وتحميل ملف إكسل' : 'Generate & Download Excel File'}
                  </button>
                </div>

                {/* PDF Generation Card */}
                <div className="bg-slate-900 p-5 rounded-xl border border-slate-850 hover:border-rose-500/30 transition flex flex-col justify-between">
                  <div>
                    <h3 className="text-md font-bold text-white mb-2 flex items-center gap-2">
                      <FileText className="h-5 w-5 text-rose-400" />
                      <span>{translations[lang].exportPDF}</span>
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {translations[lang].pdfReportSub}
                    </p>
                  </div>
                  <button 
                    onClick={() => handleMockExport("pdf")}
                    className="mt-6 w-full bg-rose-500 text-white font-bold py-2 px-3 rounded-lg text-xs hover:bg-rose-600 transition"
                  >
                    {lang === 'ar' ? 'إصدار وتجميع ملف PDF' : 'Compile PDF Document'}
                  </button>
                </div>

                {/* CSV Plaintext Card */}
                <div className="bg-slate-900 p-5 rounded-xl border border-slate-850 hover:border-cyan-500/30 transition flex flex-col justify-between">
                  <div>
                    <h3 className="text-md font-bold text-white mb-2 flex items-center gap-2">
                      <FileText className="h-5 w-5 text-cyan-400" />
                      <span>{translations[lang].exportCSV}</span>
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {translations[lang].csvReportSub}
                    </p>
                  </div>
                  <button 
                    onClick={() => handleMockExport("csv")}
                    className="mt-6 w-full bg-cyan-500 text-slate-950 font-bold py-2 px-3 rounded-lg text-xs hover:bg-cyan-600 transition"
                  >
                    {lang === 'ar' ? 'تصدير بصيغة ملف CSV' : 'Generate CSV Stream File'}
                  </button>
                </div>

              </div>

              {/* CRM CONVERSION METRICS */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                <h3 className="text-md font-bold text-white mb-4">{translations[lang].conversionHeader}</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-855">
                    <span className="text-[10px] text-slate-500 block uppercase font-bold">{translations[lang].directMktg}</span>
                    <span className="text-xl font-bold text-slate-200">42% {translations[lang].conversion}</span>
                    <div className="w-full bg-slate-950 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-cyan-500 h-full" style={{ width: '42%' }}></div>
                    </div>
                  </div>

                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-855">
                    <span className="text-[10px] text-slate-500 block uppercase font-bold">{translations[lang].coldCall}</span>
                    <span className="text-xl font-bold text-slate-200">18% {translations[lang].conversion}</span>
                    <div className="w-full bg-slate-950 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-amber-500 h-full" style={{ width: '18%' }}></div>
                    </div>
                  </div>

                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-855">
                    <span className="text-[10px] text-slate-500 block uppercase font-bold">{translations[lang].socialMedia}</span>
                    <span className="text-xl font-bold text-slate-200">35% {translations[lang].conversion}</span>
                    <div className="w-full bg-slate-950 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-violet-500 h-full" style={{ width: '35%' }}></div>
                    </div>
                  </div>

                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-855">
                    <span className="text-[10px] text-slate-500 block uppercase font-bold">{translations[lang].referrals}</span>
                    <span className="text-xl font-bold text-slate-200">75% {translations[lang].conversion}</span>
                    <div className="w-full bg-slate-950 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-emerald-500 h-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          )}

          {/* TAB 6: ADMIN SETTINGS PANEL */}
          {activeTab === "adminSettings" && currentRole === "System Administrator" && (
            <div className="space-y-6">
              
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                <h2 className="text-2xl font-bold tracking-tight text-amber-400">{translations[lang].adminConsole}</h2>
                <p className="text-slate-400 text-sm mt-1">
                  Manage active database files, inspect system audit logs, and allocate field permission mappings.
                </p>
              </div>

              {/* TWO PANEL SPLIT */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Panel Left: BACKUPS & SYSTEM ENGINE */}
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
                  <h3 className="text-md font-bold text-white flex items-center gap-2">
                    <HardDrive className="h-5 w-5 text-amber-400" />
                    <span>{translations[lang].dbBackup}</span>
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {translations[lang].backupSectionSub}
                  </p>

                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-850 space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500">{translations[lang].lastBackup}</span>
                      <span className="text-emerald-400 font-bold">Successful (June 11, 2026)</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500">{translations[lang].dailyInterval}</span>
                      <span className="text-slate-300 font-semibold">{translations[lang].every24h}</span>
                    </div>
                  </div>

                  <button 
                    onClick={runBackupProcess}
                    className="w-full bg-amber-500 text-slate-950 font-bold py-2.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 hover:bg-amber-600 transition"
                  >
                    <RefreshCw className="h-4 w-4" />
                    <span>{translations[lang].runBackup}</span>
                  </button>
                </div>

                {/* Panel Right: ADD NEW USERS */}
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                  <h3 className="text-md font-bold text-white flex items-center gap-2 mb-4">
                    <Users className="h-5 w-5 text-cyan-400" />
                    <span>{translations[lang].userManagement}</span>
                  </h3>

                  <form onSubmit={handleAddUser} className="space-y-3">
                    <div>
                      <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].fullName}</label>
                      <input 
                        type="text"
                        value={newUser.name}
                        onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                        placeholder="e.g. Mahmoud Yassin"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].emailAddr}</label>
                      <input 
                        type="email"
                        value={newUser.email}
                        onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                        placeholder="m.yassin@corp.com"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].rolePermission}</label>
                      <select 
                        value={newUser.role}
                        onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                      >
                        <option value="Sales Rep">Sales Representative</option>
                        <option value="Sales Manager">Sales Manager</option>
                        <option value="System Administrator">System Administrator</option>
                      </select>
                    </div>
                    <button 
                      type="submit"
                      className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-2 rounded-xl text-xs transition"
                    >
                      {translations[lang].addRep}
                    </button>
                  </form>
                </div>

              </div>

              {/* AUDIT LOGS DISPLAY */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                <h3 className="text-md font-bold text-white mb-4 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-rose-500" />
                  <span>{translations[lang].auditLogs}</span>
                </h3>
                <p className="text-xs text-slate-500 mb-4">{translations[lang].systemAuditSub}</p>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-start">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-500">
                        <th className="py-2.5 px-4 text-start">{translations[lang].timestamp}</th>
                        <th className="py-2.5 px-4 text-start">{translations[lang].authUser}</th>
                        <th className="py-2.5 px-4 text-start">{translations[lang].actionDesc}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-900 text-slate-300">
                      {auditLogs.map(log => (
                        <tr key={log.id}>
                          <td className="py-2.5 px-4 font-mono text-[11px] text-slate-500">{log.timestamp}</td>
                          <td className="py-2.5 px-4 font-bold text-white">{log.user}</td>
                          <td className="py-2.5 px-4">{log.action}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

        </main>
      </div>

      {/* ==========================================
          MODAL A: ADD / EDIT CUSTOMER
          ========================================== */}
      {showAddCustomerModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            
            <div className="p-6 border-b border-slate-800 sticky top-0 bg-slate-900 z-10 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold text-white">
                  {selectedCustomer ? "Edit Customer Details" : translations[lang].addCustomer}
                </h3>
                <p className="text-xs text-slate-400 mt-1">Provide full enterprise variables for systems qualification.</p>
              </div>
              <button 
                onClick={() => setShowAddCustomerModal(false)}
                className="text-slate-400 hover:text-white font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveCustomer} className="p-6 space-y-6" dir={isRtl ? 'rtl' : 'ltr'}>
              
              {/* BLOCK 1: GENERAL COMPANY INFORMATION */}
              <div>
                <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-3 pb-1 border-b border-slate-800/80">
                  {translations[lang].corpIdentityHeader}
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].companyName} *</label>
                    <input 
                      type="text"
                      required
                      value={newCustomer.companyName}
                      onChange={(e) => setNewCustomer({...newCustomer, companyName: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].contactPerson} *</label>
                    <input 
                      type="text"
                      required
                      value={newCustomer.contactName}
                      onChange={(e) => setNewCustomer({...newCustomer, contactName: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].mobileNumber}</label>
                    <input 
                      type="text"
                      value={newCustomer.mobileNumber}
                      onChange={(e) => setNewCustomer({...newCustomer, mobileNumber: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].whatsappNumber}</label>
                    <input 
                      type="text"
                      value={newCustomer.whatsappNumber}
                      onChange={(e) => setNewCustomer({...newCustomer, whatsappNumber: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].email}</label>
                    <input 
                      type="email"
                      value={newCustomer.email}
                      onChange={(e) => setNewCustomer({...newCustomer, email: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].industry}</label>
                    <select
                      value={newCustomer.industry}
                      onChange={(e) => setNewCustomer({...newCustomer, industry: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value="Food & Beverage">Food & Beverage</option>
                      <option value="Pharmaceuticals">Pharmaceuticals</option>
                      <option value="Retail & Apparel">Retail & Apparel</option>
                      <option value="Construction">Construction</option>
                      <option value="Logistics">Logistics</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].city}</label>
                    <input 
                      type="text"
                      value={newCustomer.city}
                      onChange={(e) => setNewCustomer({...newCustomer, city: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].governorate}</label>
                    <input 
                      type="text"
                      value={newCustomer.governorate}
                      onChange={(e) => setNewCustomer({...newCustomer, governorate: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].leadSource}</label>
                    <input 
                      type="text"
                      value={newCustomer.leadSource}
                      onChange={(e) => setNewCustomer({...newCustomer, leadSource: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>
              </div>

              {/* BLOCK 2: ERP & POS SALES OPPORTUNITY TRACKER */}
              <div>
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-3 pb-1 border-b border-slate-800/80">
                  {translations[lang].erpSalesHeader}
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].accountingSystem}</label>
                    <input 
                      type="text"
                      value={newCustomer.accountingSystem}
                      onChange={(e) => setNewCustomer({...newCustomer, accountingSystem: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                      placeholder="PeachTree, Excel, traditional papers..."
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].erpSystem}</label>
                    <input 
                      type="text"
                      value={newCustomer.erpSystem}
                      onChange={(e) => setNewCustomer({...newCustomer, erpSystem: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                      placeholder="Odoo trial, SAP cracked, None..."
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].branches}</label>
                    <input 
                      type="text"
                      value={newCustomer.branches}
                      onChange={(e) => setNewCustomer({...newCustomer, branches: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                      placeholder="e.g. 5 stores, 3 projects"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].modules}</label>
                    <input 
                      type="text"
                      value={newCustomer.modules}
                      onChange={(e) => setNewCustomer({...newCustomer, modules: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                      placeholder="POS, Inventory, HR, WMS..."
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].estimatedValue} ({translations[lang].currency})</label>
                    <input 
                      type="number"
                      value={newCustomer.dealValue}
                      onChange={(e) => setNewCustomer({...newCustomer, dealValue: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].oppStage}</label>
                    <select
                      value={newCustomer.oppStage}
                      onChange={(e) => setNewCustomer({...newCustomer, oppStage: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value="Initial Discovery">Initial Discovery</option>
                      <option value="Negotiation / Demo">Negotiation / Live Demo</option>
                      <option value="Proposal Sent">Proposal Sent</option>
                      <option value="Closed Won">Closed Won</option>
                      <option value="Closed Lost">Closed Lost</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].closingProb} (%)</label>
                    <input 
                      type="text"
                      value={newCustomer.probability}
                      onChange={(e) => setNewCustomer({...newCustomer, probability: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].closingDate}</label>
                    <input 
                      type="date"
                      value={newCustomer.closingDate}
                      onChange={(e) => setNewCustomer({...newCustomer, closingDate: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].competitor}</label>
                    <input 
                      type="text"
                      value={newCustomer.competitor}
                      onChange={(e) => setNewCustomer({...newCustomer, competitor: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                      placeholder="Odoo, Dexef, SAP B1..."
                    />
                  </div>
                </div>

                <div className="flex gap-6 mt-4">
                  <label className="flex items-center gap-2 text-xs text-slate-300">
                    <input 
                      type="checkbox"
                      checked={newCustomer.demoScheduled}
                      onChange={(e) => setNewCustomer({...newCustomer, demoScheduled: e.target.checked})}
                      className="rounded border-slate-800 bg-slate-950 text-cyan-500 focus:ring-0"
                    />
                    <span>{translations[lang].demoScheduled}</span>
                  </label>

                  <label className="flex items-center gap-2 text-xs text-slate-300">
                    <input 
                      type="checkbox"
                      checked={newCustomer.proposalSent}
                      onChange={(e) => setNewCustomer({...newCustomer, proposalSent: e.target.checked})}
                      className="rounded border-slate-800 bg-slate-950 text-cyan-500 focus:ring-0"
                    />
                    <span>{translations[lang].proposalSent}</span>
                  </label>
                </div>
              </div>

              {/* BLOCK 3: ASSIGNMENT LOGISTICS */}
              <div>
                <h4 className="text-xs font-bold text-violet-400 uppercase tracking-widest mb-3 pb-1 border-b border-slate-800/80">
                  {translations[lang].systemStateHeader}
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].status}</label>
                    <select
                      value={newCustomer.status}
                      onChange={(e) => setNewCustomer({...newCustomer, status: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value="Lead">Lead ({translations[lang].statusLead})</option>
                      <option value="Prospect">{translations[lang].statusProspect}</option>
                      <option value="Qualified">{translations[lang].statusQualified}</option>
                      <option value="Customer">{translations[lang].statusCustomer}</option>
                      <option value="Lost">{translations[lang].statusLost}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].assignedRep} *</label>
                    <select
                      value={newCustomer.assignedRep}
                      onChange={(e) => setNewCustomer({...newCustomer, assignedRep: e.target.value})}
                      disabled={currentRole === "Sales Rep"} // Sales representatives cannot reassign accounts
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500 disabled:opacity-50"
                    >
                      <option value="Ahmed Ali">Ahmed Ali</option>
                      <option value="Sarah Ibrahim">Sarah Ibrahim</option>
                      <option value="Mostafa Mahmoud">Mostafa Mahmoud</option>
                    </select>
                    {currentRole === "Sales Rep" && (
                      <p className="text-[10px] text-slate-500 mt-1">Role restriction: Reps cannot alter assignments.</p>
                    )}
                  </div>
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddCustomerModal(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold px-5 py-2.5 rounded-xl text-xs transition"
                >
                  {translations[lang].cancel}
                </button>
                <button
                  type="submit"
                  className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs transition"
                >
                  {translations[lang].save}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* ==========================================
          MODAL B: LOG NEW VISIT
          ========================================== */}
      {showAddVisitModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full shadow-2xl">
            
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900 rounded-t-2xl">
              <h3 className="text-lg font-bold text-white">{translations[lang].addVisit}</h3>
              <button 
                onClick={() => setShowAddVisitModal(false)}
                className="text-slate-400 hover:text-white font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveVisit} className="p-6 space-y-4" dir={isRtl ? 'rtl' : 'ltr'}>
              
              <div>
                <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].chooseAccount} *</label>
                <select
                  required
                  value={newVisit.customerId}
                  onChange={(e) => setNewVisit({...newVisit, customerId: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                >
                  <option value="">{translations[lang].chooseAccount}</option>
                  {customers.map(c => (
                    <option key={c.id} value={c.id}>{c.companyName} ({c.contactName})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].visitType}</label>
                  <select
                    value={newVisit.visitType}
                    onChange={(e) => setNewVisit({...newVisit, visitType: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Physical Visit">{translations[lang].physicalVisit}</option>
                    <option value="Phone Call">{translations[lang].phoneCall}</option>
                    <option value="WhatsApp">{translations[lang].whatsapp}</option>
                    <option value="Email">{translations[lang].emailContact}</option>
                    <option value="Online Meeting">{translations[lang].onlineMeeting}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].followupDate} ({translations[lang].upcoming})</label>
                  <input 
                    type="date"
                    value={newVisit.followupDate}
                    onChange={(e) => setNewVisit({...newVisit, followupDate: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].productsDiscussed}</label>
                <input 
                  type="text"
                  value={newVisit.products}
                  onChange={(e) => setNewVisit({...newVisit, products: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                  placeholder="e.g., Centralized Pharma POS modules, Multi-Branch, QR-Code Fatoora"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].outcomeNotes}</label>
                <textarea 
                  required
                  rows="3"
                  value={newVisit.outcome}
                  onChange={(e) => setNewVisit({...newVisit, outcome: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                  placeholder={translations[lang].outcomeNotesPlaceholder}
                ></textarea>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 font-medium mb-1">{translations[lang].nextAction}</label>
                <input 
                  type="text"
                  value={newVisit.nextAction}
                  onChange={(e) => setNewVisit({...newVisit, nextAction: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                  placeholder={translations[lang].nextActionPlaceholder}
                />
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddVisitModal(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold px-5 py-2.5 rounded-xl text-xs transition"
                >
                  {translations[lang].cancel}
                </button>
                <button
                  type="submit"
                  className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs transition"
                >
                  {translations[lang].addVisit}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* ==========================================
          FOOTER
          ========================================== */}
      <footer className="bg-slate-950 border-t border-slate-800 py-6 mt-auto text-xs text-center text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>{translations[lang].copyright}</p>
          <div className="flex gap-4">
            <span className="flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-emerald-400" /> {translations[lang].secSsl}</span>
            <span>|</span>
            <span>{translations[lang].rtlText}</span>
          </div>
        </div>
      </footer>

    </div>
  );
}