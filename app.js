/* =========================================================================
       SECURITY UTILITY: XSS-Safe HTML Escaping
       ========================================================================= */
    function escapeHTML(str) {
      if (str === null || str === undefined) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function formatDateAr(isoStr) {
      try {
        const d = new Date(isoStr);
        return d.toLocaleDateString('ar-SA', { year: 'numeric', month: 'short', day: 'numeric' });
      } catch {
        return isoStr;
      }
    }

    function formatTimeAr(isoStr) {
      try {
        const d = new Date(isoStr);
        return d.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
      } catch {
        return '';
      }
    }

    function genId(prefix = 'ID') {
      return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    }

    /* Static manifest is linked from index.html for reliable offline installation. */

    /* =========================================================================
       LAYER 1: DemoData - Realistic Arabic Seed Data & Stress Test Generator
       ========================================================================= */
    const DemoData = {
      themes: [
        { id: 'official', name: 'الثيم الرسمي لفرقان', desc: 'العنابي والذهبي المؤسسي', swatch: ['#6b1d2f', '#d4af37', '#f7f3f0'] },
        { id: 'dark', name: 'الثيم الليلي الفاخر', desc: 'أسود ليلي مع لمسات ذهبية', swatch: ['#0d1117', '#d4af37', '#2dd4bf'] },
        { id: 'light', name: 'الثيم الفاتح', desc: 'تصميم عصري نظيف ومشرق', swatch: ['#0f172a', '#2563eb', '#f4f6f9'] },
        { id: 'blue', name: 'الثيم الأزرق المؤسسي', desc: 'كحلي رسمي وأزرق ملكي', swatch: ['#0f294d', '#0ea5e9', '#eff4fa'] },
        { id: 'green', name: 'الثيم الأخضر الهادئ', desc: 'زمردي مريح وهادئ للعين', swatch: ['#133b2e', '#10b981', '#f0f6f3'] }
      ],

      createSeedState() {
        const now = Date.now();
        const iso = (minsAgo) => new Date(now - minsAgo * 60000).toISOString();
        const todayStr = new Date().toISOString().split('T')[0];

        return {
          users: [
            {
              id: 'USR-ADMIN',
              name: 'أ. عبدالله السبيعي',
              email: 'admin@furqan.demo',
              role: 'admin',
              roleLabel: 'مدير النظام',
              title: 'المدير التنفيذي للمنظومة',
              phone: '0501112233',
              status: 'نشط',
              points: 1450
            },
            {
              id: 'USR-STAFF',
              name: 'أ. فهد القحطاني',
              email: 'staff@furqan.demo',
              role: 'staff',
              roleLabel: 'موظف',
              title: 'مشرف حلقات تحفيظ',
              phone: '0552223344',
              status: 'نشط',
              points: 980
            },
            {
              id: 'USR-STUDENT',
              name: 'عمر الزهراني',
              email: 'student@furqan.demo',
              role: 'student',
              roleLabel: 'دارس',
              title: 'دارس في حلقة النور',
              phone: '0543334455',
              status: 'نشط',
              points: 720
            }
          ],

          students: [
            { id: 'ST-101', name: 'عمر الزهراني', circle: 'حلقة النور', level: 'حفظ 12 جزءاً', phone: '0543334455', attendanceRate: 96, points: 720, status: 'منتظم' },
            { id: 'ST-102', name: 'سعد الحربي', circle: 'حلقة الفجر', level: 'حفظ 20 جزءاً', phone: '0504445566', attendanceRate: 98, points: 890, status: 'منتظم' },
            { id: 'ST-103', name: 'يوسف الغامدي', circle: 'حلقة النور', level: 'حفظ 8 أجزاء', phone: '0565556677', attendanceRate: 88, points: 540, status: 'منتظم' },
            { id: 'ST-104', name: 'خالد العتيبي', circle: 'حلقة البيان', level: 'حفظ 15 جزءاً', phone: '0536667788', attendanceRate: 92, points: 680, status: 'منتظم' },
            { id: 'ST-105', name: 'إبراهيم الشهري', circle: 'حلقة الإتقان', level: 'خاتم (مراجعة)', phone: '0597778899', attendanceRate: 100, points: 1120, status: 'متميز' },
            { id: 'ST-106', name: 'معاذ الدوسري', circle: 'حلقة الفجر', level: 'حفظ 5 أجزاء', phone: '0588889900', attendanceRate: 79, points: 390, status: 'تحت المتابعة' },
            { id: 'ST-107', name: 'أنس المالكي', circle: 'حلقة البيان', level: 'حفظ 10 أجزاء', phone: '0559990011', attendanceRate: 94, points: 610, status: 'منتظم' },
            { id: 'ST-108', name: 'عبدالرحمن السالم', circle: 'حلقة الإتقان', level: 'حفظ 27 جزءاً', phone: '0501239876', attendanceRate: 97, points: 950, status: 'متميز' }
          ],

          staff: [
            { id: 'SF-201', name: 'أ. عبدالله السبيعي', role: 'مدير النظام', department: 'الإدارة العامة', phone: '0501112233', status: 'على رأس العمل' },
            { id: 'SF-202', name: 'أ. فهد القحطاني', role: 'مشرف حلقات', department: 'الشؤون التعليمية', phone: '0552223344', status: 'على رأس العمل' },
            { id: 'SF-203', name: 'الشيخ محمد العيسى', role: 'معلم تحفيظ', department: 'حلقة النور', phone: '0563331122', status: 'على رأس العمل' },
            { id: 'SF-204', name: 'أ. ناصر الشمري', role: 'منسق أنشطة', department: 'الإعلام والعلاقات', phone: '0548882211', status: 'على رأس العمل' },
            { id: 'SF-205', name: 'أ. طارق البقمي', role: 'أخصائي تقنية', department: 'التحول الرقمي', phone: '0534447711', status: 'في إجازة' }
          ],

          circles: [
            { id: 'CR-1', name: 'حلقة النور', teacher: 'الشيخ محمد العيسى', period: 'العصر', count: 18, capacity: 25, progress: 84, focus: 'الحفظ والتثبيت' },
            { id: 'CR-2', name: 'حلقة الفجر', teacher: 'أ. فهد القحطاني', period: 'الفجر', count: 22, capacity: 25, progress: 91, focus: 'المراجعة اليومية' },
            { id: 'CR-3', name: 'حلقة البيان', teacher: 'الشيخ سالم الرفاعي', period: 'المغرب', count: 15, capacity: 20, progress: 76, focus: 'التجويد وتصحيح التلاوة' },
            { id: 'CR-4', name: 'حلقة الإتقان', teacher: 'الشيخ أحمد الحميدي', period: 'العشاء', count: 12, capacity: 15, progress: 95, focus: 'الإجازة والسند' }
          ],

          courses: [
            { id: 'CS-1', title: 'أساسيات التجويد الميسر', instructor: 'الشيخ سالم الرفاعي', lessons: 12, completed: 9, level: 'مبتدئ', category: 'التجويد' },
            { id: 'CS-2', title: 'مهارات المراجعة المتقنة', instructor: 'أ. فهد القحطاني', lessons: 8, completed: 8, level: 'متوسط', category: 'الحفظ' },
            { id: 'CS-3', title: 'تدبر جزء عم', instructor: 'الشيخ محمد العيسى', lessons: 15, completed: 6, level: 'عام', category: 'التدبر' },
            { id: 'CS-4', title: 'أخلاقيات حامل القرآن', instructor: 'أ. عبدالله السبيعي', lessons: 6, completed: 4, level: 'عام', category: 'التربية' }
          ],

          quizzes: [
            {
              id: 'QZ-1',
              title: 'اختبار أحكام النون الساكنة والتنوين',
              duration: '10 دقائق',
              questions: [
                {
                  q: 'كم عدد حروف الإظهار الحلقي؟',
                  options: ['4 حروف', '6 حروف', '5 حروف', '8 حروف'],
                  answer: 1
                },
                {
                  q: 'أي من الحروف التالية من حروف الإخفاء الحقيقي؟',
                  options: ['الهمزة', 'الهاء', 'التاء', 'الباء'],
                  answer: 2
                },
                {
                  q: 'ما حكم النون الساكنة إذا جاء بعدها حرف الباء؟',
                  options: ['إظهار', 'إدغام بغنة', 'إقلاب', 'إخفاء'],
                  answer: 2
                },
                {
                  q: 'حروف الإدغام مجموعة في كلمة:',
                  options: ['يرملون', 'ينمو', 'قطب جد', 'خص ضغط قظ'],
                  answer: 0
                }
              ]
            }
          ],

          attendance: [
            { id: 'AT-1', userId: 'USR-ADMIN', userName: 'أ. عبدالله السبيعي', role: 'مدير النظام', date: todayStr, time: '07:55', type: 'حضور', period: 'الفترة الصباحية', status: 'في الموعد', gpsMock: 'محاكاة: الطائف - المقر الرئيسي' },
            { id: 'AT-2', userId: 'USR-STAFF', userName: 'أ. فهد القحطاني', role: 'موظف', date: todayStr, time: '08:12', type: 'حضور', period: 'الفترة الصباحية', status: 'متأخر', gpsMock: 'محاكاة: الطائف - فرع الحلقات' },
            { id: 'AT-3', userId: 'USR-STUDENT', userName: 'عمر الزهراني', role: 'دارس', date: todayStr, time: '16:00', type: 'حضور', period: 'فترة العصر', status: 'في الموعد', gpsMock: 'محاكاة: الطائف - حلقة النور' },
            { id: 'AT-4', userId: 'ST-102', userName: 'سعد الحربي', role: 'دارس', date: todayStr, time: '05:15', type: 'حضور', period: 'فترة الفجر', status: 'في الموعد', gpsMock: 'محاكاة: الطائف - حلقة الفجر' },
            { id: 'AT-5', userId: 'ST-105', userName: 'إبراهيم الشهري', role: 'دارس', date: todayStr, time: '19:45', type: 'انصراف', period: 'فترة العشاء', status: 'مكتمل', gpsMock: 'محاكاة: الطائف - حلقة الإتقان' }
          ],

          announcements: [
            {
              id: 'AN-1',
              title: 'انطلاق الفصل الدراسي الجديد لحلقات التحفيظ',
              body: 'يسر إدارة منظومة فرقان الذكية الترحيب بجميع الدارسين والمعلمين، ونفيدكم ببداية الجدول المعتمد للحلقات اعتباراً من يوم الأحد القادم.',
              category: 'تعميم إداري',
              author: 'أ. عبدالله السبيعي',
              createdAt: iso(180),
              pinned: true
            },
            {
              id: 'AN-2',
              title: 'تحديث معايير مسابقة التميز القرآني',
              body: 'تمت إضافة شارات إنجاز جديدة ونقاط تحفيزية للحضور المبكر والمواظبة على المراجعة اليومية.',
              category: 'أكاديمي',
              author: 'أ. فهد القحطاني',
              createdAt: iso(420),
              pinned: false
            }
          ],

          news: [
            { id: 'NW-1', source: 'الجمعية', title: 'فرقان تطلق الإصدار التجريبي V2 من منصتها الرقمية الذكية', summary: 'خطوة نوعية نحو التحول الرقمي الشامل في إدارة الحلقات ومتابعة الحضور والتعلم التفاعلي.', date: iso(300) },
            { id: 'NW-2', source: 'وزارة التعليم', title: 'إطلاق مبادرات نوعية لتعزيز مهارات القراءة والتعلم الرقمي', summary: 'أعلنت الوزارة عن حزمة من البرامج الداعمة للمنصات التعليمية والشراكات المجتمعية.', date: iso(900) },
            { id: 'NW-3', source: 'الجمعية', title: 'تكريم 45 حافظاً وحافظة في الحفل السنوي', summary: 'شهد الحفل حضوراً واسعاً من أولياء الأمور والداعمين وسط إشادة بالجهود التعليمية.', date: iso(1800) },
            { id: 'NW-4', source: 'وزارة التعليم', title: 'دليل التحول الرقمي للمؤسسات التعليمية غير الربحية', summary: 'إتاحة أدلة استرشادية جديدة لتحسين تجربة المستخدم والأمان الرقمي في التطبيقات التعليمية.', date: iso(2600) }
          ],

          library: [
            { id: 'LB-1', title: 'مختصر أحكام التجويد المصور', type: 'PDF', size: '4.2 MB', category: 'التجويد', downloads: 312, desc: 'دليل مبسط بالرسوم التوضيحية لأهم أحكام التلاوة والتجويد للمبتدئين والمتوسطين.' },
            { id: 'LB-2', title: 'خطة مراجعة القرآن الكريم في 30 يوماً', type: 'PDF', size: '1.8 MB', category: 'المراجعة', downloads: 540, desc: 'جدول عملي منظم لتقسيم الأجزاء والورد اليومي لضمان التثبيت والإتقان.' },
            { id: 'LB-3', title: 'دليل المستخدم لمنظومة فرقان V2', type: 'PDF', size: '2.5 MB', category: 'أدلة النظام', downloads: 189, desc: 'شرح شامل لمزايا المنصة التجريبية، الحضور، الإشعارات، والثيمات المتاحة.' },
            { id: 'LB-4', title: 'بطاقات تحفيظ جزء تبارك', type: 'PDF', size: '6.1 MB', category: 'الحفظ', downloads: 274, desc: 'بطاقات تعليمية ملونة تساعد على ربط الآيات ومراجعتها بسهولة.' }
          ],

          events: [
            { id: 'EV-1', title: 'لقاء المراجعة الكبرى الشهري', date: todayStr, time: '16:30', location: 'القاعة الكبرى - المقر الرئيسي', type: 'فعالية تعليمية' },
            { id: 'EV-2', title: 'ورشة عمل: إدارة الوقت للدارس', date: new Date(now + 86400000 * 2).toISOString().split('T')[0], time: '19:00', location: 'عن بُعد (بث مباشر)', type: 'ورشة تدريبية' },
            { id: 'EV-3', title: 'اجتماع مشرفي الحلقات', date: new Date(now + 86400000 * 5).toISOString().split('T')[0], time: '10:00', location: 'قاعة الاجتماعات الذكية', type: 'إداري' }
          ],

          requests: [
            { id: 'RQ-1', userId: 'USR-STUDENT', userName: 'عمر الزهراني', type: 'استئذان غياب', reason: 'موعد طبي طارئ', date: todayStr, status: 'معلق', createdAt: iso(90) },
            { id: 'RQ-2', userId: 'USR-STAFF', userName: 'أ. فهد القحطاني', type: 'تصحيح حضور', reason: 'نسيان تسجيل الانصراف يوم أمس', date: todayStr, status: 'مقبول', createdAt: iso(600) }
          ],

          notifications: [
            { id: 'NT-1', title: 'مرحباً بك في فرقان V2', message: 'تم تشغيل النسخة التجريبية بنجاح. جميع البيانات محفوظة محلياً في متصفحك.', type: 'نظام', read: false, createdAt: iso(15) },
            { id: 'NT-2', title: 'تعميم إداري جديد', message: 'انطلاق الفصل الدراسي الجديد لحلقات التحفيظ.', type: 'إعلان', read: false, createdAt: iso(180) },
            { id: 'NT-3', title: 'تذكير بحلقة العصر', message: 'تبدأ حلقة النور اليوم الساعة 4:00 عصراً.', type: 'موعد', read: true, createdAt: iso(360) },
            { id: 'NT-4', title: 'تحديث طلب تصحيح حضور', message: 'تمت الموافقة على طلب تصحيح الحضور الخاص بالمشرف فهد القحطاني.', type: 'طلبات', read: true, createdAt: iso(550) }
          ],

          liveActivities: [
            { id: 'LV-1', icon: 'fa-user-check', text: 'سجل أ. عبدالله السبيعي الدخول إلى مركز القيادة', time: iso(2), tag: 'دخول' },
            { id: 'LV-2', icon: 'fa-fingerprint', text: 'تم تسجيل حضور عمر الزهراني في حلقة النور', time: iso(12), tag: 'حضور' },
            { id: 'LV-3', icon: 'fa-bullhorn', text: 'تم نشر إعلان: انطلاق الفصل الدراسي الجديد', time: iso(180), tag: 'إعلان' },
            { id: 'LV-4', icon: 'fa-award', text: 'حصل إبراهيم الشهري على شارة الإتقان الذهبية', time: iso(240), tag: 'إنجاز' }
          ],

          tickets: [
            { id: 'FRQ-2026-1042', subject: 'استفسار عن شهادة الحضور', message: 'كيف يمكنني طباعة تقرير الحضور الشهري؟', status: 'مفتوحة', createdAt: iso(320) }
          ],

          chatHistory: [
            { sender: 'bot', text: 'أهلاً بك في الدعم الفني الذكي لمنظومة فرقان V2! كيف يمكنني مساعدتك اليوم؟', time: iso(5) }
          ],

          notifSettings: {
            'إعلان': true,
            'حضور': true,
            'موعد': true,
            'طلبات': true,
            'نظام': true
          }
        };
      },

      generateStressData(state) {
        const names = ['محمد', 'أحمد', 'عبدالله', 'سعود', 'فهد', 'سلمان', 'ياسر', 'ماجد', 'سلطان', 'بدر', 'زياد', 'راشد'];
        const families = ['العتيبي', 'القحطاني', 'الزهراني', 'الغامدي', 'الحربي', 'الدوسري', 'الشهري', 'المالكي', 'السبيعي', 'الشمري'];
        const circles = ['حلقة النور', 'حلقة الفجر', 'حلقة البيان', 'حلقة الإتقان'];
        const todayStr = new Date().toISOString().split('T')[0];

        const next = JSON.parse(JSON.stringify(state));
        for (let i = 1; i <= 500; i++) {
          const n = `${names[i % names.length]} ${families[(i * 3) % families.length]} #${i}`;
          next.students.push({
            id: `ST-STR-${i}`,
            name: n,
            circle: circles[i % circles.length],
            level: `حفظ ${(i % 28) + 1} جزءاً`,
            phone: `05${String(10000000 + i).slice(0, 8)}`,
            attendanceRate: 75 + (i % 26),
            points: 100 + (i * 7) % 1000,
            status: i % 10 === 0 ? 'تحت المتابعة' : i % 4 === 0 ? 'متميز' : 'منتظم'
          });
        }
        for (let i = 1; i <= 50; i++) {
          next.staff.push({
            id: `SF-STR-${i}`,
            name: `أ. ${names[i % names.length]} ${families[(i * 5) % families.length]}`,
            role: i % 3 === 0 ? 'معلم تحفيظ' : 'موظف إداري',
            department: i % 2 === 0 ? 'الشؤون التعليمية' : 'الإدارة العامة',
            phone: `055${String(1000000 + i).slice(0, 7)}`,
            status: 'على رأس العمل'
          });
        }
        for (let i = 1; i <= 1000; i++) {
          next.attendance.push({
            id: `AT-STR-${i}`,
            userId: `ST-STR-${(i % 500) + 1}`,
            userName: `دارس تجريبي #${(i % 500) + 1}`,
            role: 'دارس',
            date: todayStr,
            time: `${String(6 + (i % 14)).padStart(2, '0')}:${String(i % 60).padStart(2, '0')}`,
            type: i % 2 === 0 ? 'حضور' : 'انصراف',
            period: i % 2 === 0 ? 'فترة العصر' : 'فترة الفجر',
            status: i % 7 === 0 ? 'متأخر' : 'في الموعد',
            gpsMock: 'محاكاة: اختبار ضغط'
          });
        }
        for (let i = 1; i <= 200; i++) {
          next.notifications.push({
            id: `NT-STR-${i}`,
            title: `إشعار اختبار ضغط #${i}`,
            message: 'هذا إشعار مولد آلياً لقياس سرعة الفلترة والعرض والتخزين المحلي.',
            type: ['إعلان', 'حضور', 'موعد', 'نظام'][i % 4],
            read: i % 3 !== 0,
            createdAt: new Date(Date.now() - i * 60000).toISOString()
          });
        }
        return next;
      }
    };

    /* =========================================================================
       LAYER 2: DemoStore - IndexedDB (+ LocalStorage Fallback) + BroadcastChannel
       ========================================================================= */
    const DemoStore = {
      DB_NAME: 'FurqanSmartPlatformV2DB',
      DB_VERSION: 1,
      STORE_NAME: 'app_state',
      LS_FALLBACK_KEY: 'furqan_v2_state_fallback',
      LS_THEME_KEY: 'furqan_v2_theme',
      storageMode: 'IndexedDB',
      db: null,
      channel: null,
      state: null,

      async init(onRemoteUpdate) {
        // Cross-tab synchronization via BroadcastChannel
        try {
          if ('BroadcastChannel' in window) {
            this.channel = new BroadcastChannel('furqan_v2_sync');
            this.channel.onmessage = async (event) => {
              if (event.data && event.data.type === 'STATE_UPDATED') {
                await this.load();
                if (typeof onRemoteUpdate === 'function') onRemoteUpdate(event.data.reason || 'sync');
              }
            };
          }
        } catch (e) {
          console.warn('BroadcastChannel unavailable:', e);
        }

        // Open IndexedDB with graceful fallback
        await this.openDB();
        await this.load();
      },

      openDB() {
        return new Promise((resolve) => {
          if (!('indexedDB' in window)) {
            this.storageMode = 'LocalStorage (Fallback)';
            return resolve(null);
          }
          try {
            const req = indexedDB.open(this.DB_NAME, this.DB_VERSION);
            req.onupgradeneeded = (e) => {
              const db = e.target.result;
              if (!db.objectStoreNames.contains(this.STORE_NAME)) {
                db.createObjectStore(this.STORE_NAME);
              }
            };
            req.onsuccess = (e) => {
              this.db = e.target.result;
              this.storageMode = 'IndexedDB';
              resolve(this.db);
            };
            req.onerror = () => {
              this.storageMode = 'LocalStorage (Fallback)';
              resolve(null);
            };
          } catch {
            this.storageMode = 'LocalStorage (Fallback)';
            resolve(null);
          }
        });
      },

      async load() {
        if (this.db) {
          try {
            const data = await new Promise((resolve, reject) => {
              const tx = this.db.transaction(this.STORE_NAME, 'readonly');
              const store = tx.objectStore(this.STORE_NAME);
              const req = store.get('root');
              req.onsuccess = () => resolve(req.result);
              req.onerror = () => reject(req.error);
            });
            if (data) {
              this.state = data;
              if (this.stripDemoPasswords()) await this.save('remove_demo_passwords', false);
              return this.state;
            }
          } catch (e) {
            console.warn('IDB read failed, falling back:', e);
          }
        }

        // Fallback to LocalStorage
        try {
          const raw = localStorage.getItem(this.LS_FALLBACK_KEY);
          if (raw) {
            this.state = JSON.parse(raw);
            if (this.stripDemoPasswords()) await this.save('remove_demo_passwords', false);
            return this.state;
          }
        } catch {}

        // Seed fresh demo state
        this.state = DemoData.createSeedState();
        await this.save('seed', false);
        return this.state;
      },

      stripDemoPasswords() {
        let changed = false;
        for (const user of this.state?.users || []) {
          if (Object.prototype.hasOwnProperty.call(user, 'password')) {
            delete user.password;
            changed = true;
          }
        }
        return changed;
      },

      async save(reason = 'update', broadcast = true) {
        if (this.db) {
          try {
            await new Promise((resolve, reject) => {
              const tx = this.db.transaction(this.STORE_NAME, 'readwrite');
              const store = tx.objectStore(this.STORE_NAME);
              const req = store.put(this.state, 'root');
              req.onsuccess = () => resolve(true);
              req.onerror = () => reject(req.error);
            });
          } catch (e) {
            this.storageMode = 'LocalStorage (Fallback)';
            try { localStorage.setItem(this.LS_FALLBACK_KEY, JSON.stringify(this.state)); } catch {}
          }
        } else {
          try { localStorage.setItem(this.LS_FALLBACK_KEY, JSON.stringify(this.state)); } catch {}
        }

        if (broadcast && this.channel) {
          try {
            this.channel.postMessage({ type: 'STATE_UPDATED', reason, ts: Date.now() });
          } catch {}
        }
      },

      async factoryReset() {
        this.state = DemoData.createSeedState();
        await this.save('reset', true);
      },

      getTheme() {
        return localStorage.getItem(this.LS_THEME_KEY) || 'official';
      },

      setTheme(themeId) {
        const allowed = ['official', 'dark', 'light', 'blue', 'green'];
        const safeTheme = allowed.includes(themeId) ? themeId : 'official';
        localStorage.setItem(this.LS_THEME_KEY, safeTheme);
        document.documentElement.setAttribute('data-theme', safeTheme);
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) metaTheme.setAttribute('content', ({official:'#4b1427',dark:'#050505',light:'#ffffff',blue:'#12365b',green:'#164b3a'})[safeTheme]);
      },

      exportCSV(filename, headers, rows) {
        const bom = '\uFEFF';
        const csvLines = [
          headers.map(h => `"${String(h).replace(/"/g, '""')}"`).join(','),
          ...rows.map(r => r.map(c => `"${String(c ?? '').replace(/"/g, '""')}"`).join(','))
        ];
        const blob = new Blob([bom + csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }
    };

    /* =========================================================================
       LAYER 3: UIController - SPA Routing, RBAC, Charts, Modals & Widgets
       ========================================================================= */
    const UIController = {
      currentRoute: 'dashboard',
      currentUser: null,
      cloudProfiles: [],
      startupError: '',
      notifDropdownOpen: false,
      mobileMenuOpen: false,
      supportOpen: false,
      charts: {},
      filters: {
        studentSearch: '',
        newsSource: 'الكل',
        notifType: 'الكل'
      },
      quizState: {
        index: 0,
        answers: {},
        submitted: false
      },

      navGroups: [
        {
          title: 'القيادة والنشاط',
          items: [
            { id: 'dashboard', label: 'مركز القيادة', icon: 'fa-chart-pie', roles: ['admin', 'staff', 'student'] },
            { id: 'live', label: 'فرقان Live', icon: 'fa-signal', roles: ['admin', 'staff', 'student'], badge: 'حي' }
          ]
        },
        {
          title: 'الحضور والإدارة',
          items: [
            { id: 'attendance', label: 'الحضور والانصراف', icon: 'fa-fingerprint', roles: ['admin', 'staff', 'student'] },
            { id: 'attendance_log', label: 'سجل الحضور والتقويم', icon: 'fa-calendar-check', roles: ['admin', 'staff', 'student'] },
            { id: 'students', label: 'الدارسون', icon: 'fa-user-graduate', roles: ['admin', 'staff'] },
            { id: 'staff', label: 'الموظفون', icon: 'fa-user-tie', roles: ['admin', 'staff'] },
            { id: 'accounts', label: 'إدارة الحسابات', icon: 'fa-user-shield', roles: ['admin'] }
          ]
        },
        {
          title: 'الأكاديمية التعليمية',
          items: [
            { id: 'circles', label: 'حلقات تحفيظ القرآن', icon: 'fa-book-quran', roles: ['admin', 'staff', 'student'] },
            { id: 'courses', label: 'البرامج والمقررات', icon: 'fa-graduation-cap', roles: ['admin', 'staff', 'student'] },
            { id: 'quizzes', label: 'الاختبارات الإلكترونية', icon: 'fa-pen-to-square', roles: ['admin', 'staff', 'student'] },
            { id: 'achievements', label: 'الإنجازات والشارات', icon: 'fa-trophy', roles: ['admin', 'staff', 'student'] }
          ]
        },
        {
          title: 'المجتمع والخدمات',
          items: [
            { id: 'announcements', label: 'الإعلانات والتعميمات', icon: 'fa-bullhorn', roles: ['admin', 'staff', 'student'] },
            { id: 'news', label: 'أخبار الجمعية والوزارة', icon: 'fa-newspaper', roles: ['admin', 'staff', 'student'] },
            { id: 'library', label: 'مكتبة فرقان الرقمية', icon: 'fa-book-open', roles: ['admin', 'staff', 'student'] },
            { id: 'events', label: 'الفعاليات والأجندة', icon: 'fa-calendar-days', roles: ['admin', 'staff', 'student'] },
            { id: 'requests', label: 'الطلبات والاستئذانات', icon: 'fa-file-signature', roles: ['admin', 'staff', 'student'] },
            { id: 'reports', label: 'التقارير والإحصائيات', icon: 'fa-chart-column', roles: ['admin', 'staff'] }
          ]
        },
        {
          title: 'النظام والتخصيص',
          items: [
            { id: 'notifications', label: 'مركز الإشعارات', icon: 'fa-bell', roles: ['admin', 'staff', 'student'] },
            { id: 'settings', label: 'الثيمات والإعدادات', icon: 'fa-sliders', roles: ['admin', 'staff', 'student'] }
          ]
        }
      ],

      async boot() {
        DemoStore.setTheme(DemoStore.getTheme());
        await DemoStore.init((reason) => {
          this.render();
          this.toast('تمت مزامنة التغييرات من تبويب آخر', 'info');
        });
        try {
          if (!window.supabase?.createClient || !window.FURQAN_SUPABASE_URL || !window.FURQAN_SUPABASE_ANON_KEY) {
            throw new Error('مكتبة أو إعداد Supabase غير متوفر');
          }
          this.supabase = window.supabase.createClient(
            window.FURQAN_SUPABASE_URL,
            window.FURQAN_SUPABASE_ANON_KEY
          );
          this.supabase.auth.onAuthStateChange((event) => {
            if (event === 'PASSWORD_RECOVERY') this.openPasswordRecoveryModal();
            if (event === 'SIGNED_OUT' && this.currentUser) {
              this.currentUser = null;
              this.cloudProfiles = [];
              this.render();
            }
          });
          const { data, error } = await this.supabase.auth.getSession();
          if (error) throw error;
          if (data.session) {
            await this.loadCloudUser(data.session.user);
          }
        } catch (error) {
          console.error('تعذر تهيئة Supabase:', error);
          this.startupError = 'تعذر الاتصال بـSupabase. تحقق من الإعدادات وتشغيل ملف supabase-setup.sql.';
          if (this.supabase) await this.supabase.auth.signOut();
        }

        window.addEventListener('online', () => {
          this.toast('تم استعادة الاتصال بالإنترنت', 'success');
          this.render();
        });
        window.addEventListener('offline', () => {
          this.toast('أنت تعمل الآن دون اتصال (البيانات محلية)', 'warning');
          this.render();
        });

        this.render();
      },

      /* ----------------- Toast Notifications ----------------- */
      toast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const colors = {
          success: 'border-emerald-500 text-emerald-700 dark:text-emerald-300',
          error: 'border-red-500 text-red-700 dark:text-red-300',
          warning: 'border-amber-500 text-amber-700 dark:text-amber-300',
          info: 'border-blue-500 text-blue-700 dark:text-blue-300'
        };
        const icons = {
          success: 'fa-circle-check',
          error: 'fa-circle-xmark',
          warning: 'fa-triangle-exclamation',
          info: 'fa-circle-info'
        };
        const el = document.createElement('div');
        el.className = `card pointer-events-auto p-3.5 border-r-4 ${colors[type] || colors.info} flex items-center gap-3 text-sm font-bold view-enter`;
        el.innerHTML = `<i class="fa-solid ${icons[type] || icons.info} text-lg"></i><span>${escapeHTML(message)}</span>`;
        container.appendChild(el);
        setTimeout(() => {
          el.style.opacity = '0';
          el.style.transform = 'translateX(-20px)';
          setTimeout(() => el.remove(), 220);
        }, 3200);
      },

      /* ----------------- Modal Dialogs ----------------- */
      openModal(title, bodyHTML) {
        const root = document.getElementById('modal-root');
        root.innerHTML = `
          <div class="fixed inset-0 z-[999] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onclick="if(event.target===this) UIController.closeModal()">
            <div class="card w-full max-w-lg max-h-[90vh] overflow-y-auto p-5 view-enter">
              <div class="flex items-center justify-between border-b pb-3 mb-4" style="border-color: var(--border)">
                <h3 class="text-lg font-extrabold">${escapeHTML(title)}</h3>
                <button onclick="UIController.closeModal()" class="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/10"><i class="fa-solid fa-xmark"></i></button>
              </div>
              <div>${bodyHTML}</div>
            </div>
          </div>
        `;
      },

      closeModal() {
        document.getElementById('modal-root').innerHTML = '';
      },

      /* ----------------- Push Notification Helper (Local) ----------------- */
      async pushNotification(title, message, type = 'إعلان') {
        const item = {
          id: genId('NT'),
          title,
          message,
          type,
          read: false,
          createdAt: new Date().toISOString()
        };
        DemoStore.state.notifications.unshift(item);
        DemoStore.state.liveActivities.unshift({
          id: genId('LV'),
          icon: type === 'إعلان' ? 'fa-bullhorn' : type === 'حضور' ? 'fa-fingerprint' : 'fa-bell',
          text: `${title}: ${message}`,
          time: new Date().toISOString(),
          tag: type
        });
        await DemoStore.save('notification');

        // Web Notifications API (Local browser notification)
        try {
          if (DemoStore.state.notifSettings[type] !== false && 'Notification' in window && Notification.permission === 'granted') {
            new Notification(title, { body: message, dir: 'rtl', lang: 'ar' });
          }
        } catch {}
      },

      async requestBrowserNotifPermission() {
        if (!('Notification' in window)) {
          this.toast('المتصفح لا يدعم Web Notifications', 'warning');
          return;
        }
        const perm = await Notification.requestPermission();
        if (perm === 'granted') {
          this.toast('تم تفعيل إشعارات المتصفح المحلية بنجاح', 'success');
          new Notification('منظومة فرقان الذكية V2', { body: 'ستصلك تنبيهات المنصة المحلية أثناء فتح المتصفح.' });
        } else {
          this.toast('لم يتم منح إذن الإشعارات', 'warning');
        }
      },

      /* ----------------- Auth Actions ----------------- */
      async loadCloudUser(authUser) {
        const { data: profile, error } = await this.supabase
          .from('profiles')
          .select('id, email, full_name, phone, role')
          .eq('id', authUser.id)
          .single();
        if (error) throw error;
        if (!profile) throw new Error('لم يتم العثور على ملف الحساب');

        const roleLabels = { admin: 'مدير النظام', staff: 'موظف', student: 'دارس' };
        this.currentUser = {
          id: profile.id,
          email: profile.email || authUser.email,
          name: profile.full_name || authUser.email,
          phone: profile.phone,
          role: profile.role,
          roleLabel: roleLabels[profile.role] || 'دارس',
          status: 'نشط',
          points: 0
        };
        const { data: profiles, error: profilesError } = await this.supabase
          .from('profiles')
          .select('id, email, full_name, phone, role')
          .order('created_at', { ascending: false });
        if (profilesError) throw profilesError;
        this.cloudProfiles = (profiles || []).map(item => ({
          ...item,
          name: item.full_name || item.email,
          roleLabel: roleLabels[item.role] || 'دارس',
          status: 'نشط'
        }));
        return this.currentUser;
      },

      async finishLogin(user) {
        this.currentUser = user;
        this.currentRoute = 'dashboard';
        DemoStore.state.liveActivities.unshift({
          id: genId('LV'),
          icon: 'fa-right-to-bracket',
          text: `سجل ${user.name} (${user.roleLabel}) الدخول إلى المنظومة`,
          time: new Date().toISOString(),
          tag: 'دخول'
        });
        DemoStore.save('login');
        this.toast(`مرحباً بك، ${user.name}`, 'success');
        this.render();
      },

      async handleLoginSubmit(e) {
        e.preventDefault();
        const email = document.getElementById('login-email').value.trim();
        const pass = document.getElementById('login-pass').value;
        let data;
        let error;
        try {
          ({ data, error } = await this.supabase.auth.signInWithPassword({ email, password: pass }));
        } catch (requestError) {
          this.toast(`تعذر الاتصال بخدمة تسجيل الدخول: ${requestError.message}`, 'error');
          return;
        }
        if (error) {
          this.toast(error.message, 'error');
          return;
        }
        try {
          await this.loadCloudUser(data.user);
          await this.finishLogin(this.currentUser);
        } catch (profileError) {
          console.error('تعذر تحميل ملف الحساب:', profileError);
          await this.supabase.auth.signOut();
          this.currentUser = null;
          this.toast('تم تسجيل الدخول لكن تعذر تحميل ملف الحساب. تحقق من إعداد قاعدة البيانات.', 'error');
        }
      },

      openRegisterModal() {
        this.openModal('إنشاء حساب جديد', `
          <form onsubmit="UIController.handleRegister(event)" class="space-y-3">
            <div>
              <label class="block text-sm font-bold mb-1">الاسم الكامل</label>
              <input id="reg-name" required class="input-field" placeholder="مثال: سليمان العتيبي" />
            </div>
            <div>
              <label class="block text-sm font-bold mb-1">البريد الإلكتروني</label>
              <input id="reg-email" type="email" autocomplete="email" required class="input-field" placeholder="name@example.com" />
            </div>
            <div>
              <label class="block text-sm font-bold mb-1">كلمة المرور</label>
              <input id="reg-pass" type="password" required minlength="8" class="input-field" placeholder="8 أحرف على الأقل" />
            </div>
            <button type="submit" class="btn-primary w-full mt-2"><i class="fa-solid fa-user-plus"></i> إنشاء الحساب</button>
          </form>
        `);
      },

      async handleRegister(e) {
        e.preventDefault();
        const name = document.getElementById('reg-name').value.trim();
        const email = document.getElementById('reg-email').value.trim();
        const password = document.getElementById('reg-pass').value;
        let data;
        let error;
        try {
          ({ data, error } = await this.supabase.auth.signUp({
            email,
            password,
            options: { data: { full_name: name } }
          }));
        } catch (requestError) {
          this.toast(`تعذر الاتصال بخدمة التسجيل: ${requestError.message}`, 'error');
          return;
        }
        if (error) {
          this.toast(error.message, 'error');
          return;
        }
        this.closeModal();
        if (!data.session) {
          this.toast('تم إنشاء الحساب. افتح رسالة البريد لتأكيده، ثم سجّل الدخول.', 'success');
          return;
        }
        try {
          await this.loadCloudUser(data.user);
          await this.finishLogin(this.currentUser);
        } catch (profileError) {
          console.error('تعذر تحميل ملف الحساب الجديد:', profileError);
          await this.supabase.auth.signOut();
          this.currentUser = null;
          this.toast('أُنشئ الحساب، لكن تعذر تحميل ملفه. تأكد من تنفيذ إعداد Supabase.', 'error');
        }
      },

      async sendPasswordReset() {
        const email = document.getElementById('login-email').value.trim();
        if (!email) {
          this.toast('أدخل بريدك الإلكتروني أولاً', 'warning');
          return;
        }
        let error;
        try {
          ({ error } = await this.supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}${window.location.pathname}`
          }));
        } catch (requestError) {
          this.toast(`تعذر الاتصال بخدمة الحسابات: ${requestError.message}`, 'error');
          return;
        }
        this.toast(error ? error.message : 'إذا كان البريد مسجلاً، ستصلك رسالة لاستعادة كلمة المرور.', error ? 'error' : 'success');
      },

      openPasswordRecoveryModal() {
        this.openModal('تعيين كلمة مرور جديدة', `
          <form onsubmit="UIController.handlePasswordUpdate(event)" class="space-y-4">
            <label class="block text-sm font-bold">
              كلمة المرور الجديدة
              <input id="recovery-password" type="password" minlength="8" required class="input-field mt-1" autocomplete="new-password" />
            </label>
            <button type="submit" class="btn-primary w-full">حفظ كلمة المرور</button>
          </form>
        `);
      },

      async handlePasswordUpdate(e) {
        e.preventDefault();
        const password = document.getElementById('recovery-password').value;
        let error;
        try {
          ({ error } = await this.supabase.auth.updateUser({ password }));
        } catch (requestError) {
          this.toast(`تعذر تحديث كلمة المرور: ${requestError.message}`, 'error');
          return;
        }
        if (error) {
          this.toast(error.message, 'error');
          return;
        }
        this.closeModal();
        this.toast('تم تحديث كلمة المرور بنجاح', 'success');
      },

      async logout() {
        let error;
        try {
          ({ error } = await this.supabase.auth.signOut());
        } catch (requestError) {
          this.toast(`تعذر تسجيل الخروج: ${requestError.message}`, 'error');
          return;
        }
        if (error) {
          this.toast(error.message, 'error');
          return;
        }
        this.currentUser = null;
        this.cloudProfiles = [];
        this.notifDropdownOpen = false;
        this.mobileMenuOpen = false;
        this.toast('تم تسجيل الخروج بنجاح', 'info');
        this.render();
      },

      navigate(route) {
        const allItems = this.navGroups.flatMap(g => g.items);
        const target = allItems.find(i => i.id === route);
        if (target && !target.roles.includes(this.currentUser.role)) {
          this.toast('عذراً، هذا القسم مخصص لصلاحيات أعلى.', 'error');
          return;
        }
        this.currentRoute = route;
        this.mobileMenuOpen = false;
        this.notifDropdownOpen = false;
        this.render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },

      /* ----------------- Main Render Switch ----------------- */
      render() {
        const app = document.getElementById('app');
        if (!this.currentUser) {
          app.innerHTML = this.renderLoginScreen();
          this.renderSupportWidget();
          return;
        }

        const unreadCount = DemoStore.state.notifications.filter(n => !n.read).length;
        const isOnline = navigator.onLine;

        app.innerHTML = `
          <div class="min-h-screen flex">
            <!-- Desktop Sidebar -->
            <aside class="sidebar-panel hidden lg:flex lg:flex-col w-72 shrink-0 sticky top-0 h-screen overflow-y-auto p-4 no-print">
              ${this.renderBrandLogo()}
              <div class="mt-5 flex-1 space-y-5">
                ${this.renderSidebarNav()}
              </div>
              <div class="mt-4 pt-4 border-t border-white/10 text-xs opacity-80 space-y-1">
                <div class="flex items-center justify-between">
                  <span>التخزين المحلي:</span>
                  <span class="font-bold">${escapeHTML(DemoStore.storageMode)}</span>
                </div>
                <div class="text-[11px] opacity-75">الحسابات على Supabase والبيانات التجريبية محلية</div>
              </div>
            </aside>

            <!-- Mobile Drawer Overlay -->
            ${this.mobileMenuOpen ? `
              <div class="fixed inset-0 z-50 bg-black/50 lg:hidden no-print" onclick="UIController.mobileMenuOpen=false; UIController.render()">
                <aside class="sidebar-panel w-72 h-full overflow-y-auto p-4" onclick="event.stopPropagation()">
                  <div class="flex items-center justify-between mb-4">
                    ${this.renderBrandLogo()}
                    <button onclick="UIController.mobileMenuOpen=false; UIController.render()" class="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"><i class="fa-solid fa-xmark"></i></button>
                  </div>
                  ${this.renderSidebarNav()}
                </aside>
              </div>
            ` : ''}

            <!-- Main Area -->
            <div class="flex-1 flex flex-col min-w-0 pb-20 lg:pb-6">
              <!-- Top Header -->
              <header class="sticky top-0 z-30 backdrop-blur-md border-b px-4 py-3 flex items-center justify-between gap-3 no-print" style="background: color-mix(in srgb, var(--bg-surface) 90%, transparent); border-color: var(--border)">
                <div class="flex items-center gap-3 min-w-0">
                  <button onclick="UIController.mobileMenuOpen=true; UIController.render()" class="lg:hidden btn-outline !p-2.5">
                    <i class="fa-solid fa-bars"></i>
                  </button>
                  <div class="min-w-0">
                    <h1 class="text-base sm:text-lg font-extrabold truncate">${escapeHTML(this.getRouteTitle())}</h1>
                    <div class="flex items-center gap-2 text-[11px]" style="color: var(--text-muted)">
                      <span class="inline-flex items-center gap-1 font-bold ${isOnline ? 'text-emerald-600' : 'text-amber-600'}">
                        <span class="w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-500' : 'bg-amber-500'}"></span>
                        ${isOnline ? 'متصل' : 'دون اتصال'}
                      </span>
                      <span>•</span>
                      <span>حساب Supabase • ${escapeHTML(this.currentUser.roleLabel)}</span>
                    </div>
                  </div>
                </div>

                <div class="flex items-center gap-2 shrink-0">
                  <!-- Quick light/dark mode toggle -->
                  <button onclick="UIController.toggleAppearance()" title="تبديل الوضع الفاتح والداكن" class="btn-outline !p-2.5" aria-label="تبديل الوضع الفاتح والداكن">
                    <i class="fa-solid ${DemoStore.getTheme() === 'dark' ? 'fa-sun' : 'fa-moon'}"></i>
                  </button>
                  <button onclick="UIController.navigate('settings')" title="استوديو الثيمات" class="btn-outline !p-2.5 hidden sm:inline-flex">
                    <i class="fa-solid fa-palette"></i>
                  </button>

                  <!-- Notification Bell -->
                  <div class="relative">
                    <button onclick="UIController.notifDropdownOpen=!UIController.notifDropdownOpen; UIController.render()" class="btn-outline !p-2.5 relative" title="الإشعارات">
                      <i class="fa-solid fa-bell"></i>
                      ${unreadCount > 0 ? `<span class="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-red-600 text-white text-[11px] font-bold flex items-center justify-center">${unreadCount > 99 ? '99+' : unreadCount}</span>` : ''}
                    </button>
                    ${this.notifDropdownOpen ? this.renderNotifDropdown() : ''}
                  </div>

                  <!-- User Menu -->
                  <button onclick="UIController.openProfileModal()" class="flex items-center gap-2 p-1.5 pr-2.5 rounded-full border" style="border-color: var(--border); background: var(--bg-surface-2)">
                    <div class="hidden sm:block text-right leading-tight">
                      <div class="text-xs font-extrabold">${escapeHTML(this.currentUser.name)}</div>
                      <div class="text-[10px]" style="color: var(--text-muted)">${escapeHTML(this.currentUser.roleLabel)}</div>
                    </div>
                    <div class="w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-sm" style="background: var(--primary); color: var(--accent)">
                      ${escapeHTML(this.currentUser.name.charAt(0))}
                    </div>
                  </button>
                </div>
              </header>

              <!-- Active View Content -->
              <main class="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto view-enter">
                ${this.renderCurrentView()}
              </main>
            </div>
          </div>

          <!-- Mobile Bottom Navigation -->
          <nav class="mobile-bottom-nav fixed bottom-0 left-0 right-0 z-40 flex lg:hidden items-center justify-around py-2 px-1 no-print">
            ${[
              { id: 'dashboard', label: 'الرئيسية', icon: 'fa-house' },
              { id: 'attendance', label: 'الحضور', icon: 'fa-fingerprint' },
              { id: 'library', label: 'المكتبة', icon: 'fa-book-open' },
              { id: 'attendance_log', label: 'السجلات', icon: 'fa-clipboard-list' },
              { id: 'settings', label: 'المزيد', icon: 'fa-ellipsis' }
            ].map(item => `
              <button onclick="UIController.navigate('${item.id}')" class="mobile-nav-link flex flex-col items-center gap-1 px-2 py-1 rounded-xl text-[11px] font-bold ${this.currentRoute === item.id ? 'active' : ''}" aria-label="${item.label}">
                <i class="fa-solid ${item.icon} text-lg"></i>
                <span>${item.label}</span>
              </button>
            `).join('')}
          </nav>
        `;

        this.renderSupportWidget();
        this.afterRenderHooks();
      },

      renderBrandLogo() {
        return `
          <div class="furqan-brand-lockup">
            <img src="logo.png" alt="شعار جمعية فرقان لتحفيظ القرآن الكريم" class="furqan-brand-logo" />
            <div class="furqan-brand-copy">
              <div class="font-extrabold text-base leading-tight">جمعية فرقان</div>
              <div class="text-[11px] opacity-80">لتعليم القرآن الكريم</div>
            </div>
          </div>
        `;
      },

      renderSidebarNav() {
        return this.navGroups.map(group => {
          const visibleItems = group.items.filter(i => i.roles.includes(this.currentUser.role));
          if (!visibleItems.length) return '';
          return `
            <div>
              <div class="text-[11px] font-bold uppercase tracking-wider px-3 mb-2 opacity-60">${escapeHTML(group.title)}</div>
              <div class="space-y-1">
                ${visibleItems.map(item => `
                  <button onclick="UIController.navigate('${item.id}')" class="nav-item ${this.currentRoute === item.id ? 'active' : ''}">
                    <i class="fa-solid ${item.icon} w-5 text-center"></i>
                    <span class="flex-1 truncate">${escapeHTML(item.label)}</span>
                    ${item.badge ? `<span class="badge bg-emerald-500/20 text-emerald-300 text-[10px]"><span class="live-dot !w-1.5 !h-1.5"></span>${item.badge}</span>` : ''}
                  </button>
                `).join('')}
              </div>
            </div>
          `;
        }).join('');
      },

      getRouteTitle() {
        const all = this.navGroups.flatMap(g => g.items);
        return all.find(i => i.id === this.currentRoute)?.label || 'منظومة فرقان الذكية V2';
      },

      renderNotifDropdown() {
        const recent = DemoStore.state.notifications.slice(0, 5);
        return `
          <div class="card absolute left-0 mt-2 w-80 sm:w-96 p-3 z-50 view-enter">
            <div class="flex items-center justify-between pb-2 mb-2 border-b" style="border-color: var(--border)">
              <span class="font-extrabold text-sm">أحدث الإشعارات</span>
              <button onclick="UIController.markAllNotifsRead()" class="text-xs font-bold hover:underline" style="color: var(--primary)">تحديد الكل كمقروء</button>
            </div>
            <div class="space-y-2 max-h-72 overflow-y-auto">
              ${recent.length ? recent.map(n => `
                <div class="p-2.5 rounded-xl border ${n.read ? 'opacity-70' : ''}" style="background: var(--bg-surface-2); border-color: ${n.read ? 'var(--border)' : 'var(--accent)'}">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-extrabold">${escapeHTML(n.title)}</span>
                    <span class="text-[10px]" style="color: var(--text-muted)">${formatTimeAr(n.createdAt)}</span>
                  </div>
                  <p class="text-xs mt-1" style="color: var(--text-muted)">${escapeHTML(n.message)}</p>
                </div>
              `).join('') : `<div class="text-center py-4 text-xs" style="color: var(--text-muted)">لا توجد إشعارات</div>`}
            </div>
            <button onclick="UIController.navigate('notifications')" class="btn-outline w-full mt-3 text-xs">فتح مركز الإشعارات الكامل</button>
          </div>
        `;
      },

      /* ----------------- Login Screen ----------------- */
      renderLoginScreen() {
        return `
          <div class="min-h-screen flex items-center justify-center p-4" style="background: radial-gradient(circle at top right, var(--primary-soft), transparent 45%), var(--bg-app)">
            <div class="w-full max-w-5xl grid lg:grid-cols-2 gap-6 items-center">
              <!-- Brand -->
              <div class="space-y-5">
                <div class="flex items-center gap-3">
                  <div class="w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl" style="background: linear-gradient(135deg, var(--primary), #3f101b); color: var(--accent)">
                    <i class="fa-solid fa-book-quran text-2xl"></i>
                  </div>
                  <div>
                    <h1 class="text-2xl sm:text-3xl font-extrabold">منظومة فرقان الذكية <span style="color: var(--accent)">V2</span></h1>
                    <p class="text-sm font-medium" style="color: var(--text-muted)">منصة تعليمية وإدارية لجمعية فرقان</p>
                  </div>
                </div>

                <div class="text-xs leading-relaxed p-3 rounded-xl border" style="background: var(--bg-surface); border-color: var(--border); color: var(--text-muted)">
                  <i class="fa-solid fa-shield-halved ml-1" style="color: var(--primary)"></i>
                  سجّل بحسابك للتحقق من هويتك. حسابات المستخدمين محفوظة بأمان في Supabase، بينما بيانات الأقسام ما زالت تجريبية ومحلية في هذه المرحلة.
                </div>
              </div>

              <!-- Login Form -->
              <div class="card p-6 sm:p-8">
                <h2 class="text-xl font-extrabold mb-1">تسجيل الدخول</h2>
                <p class="text-sm mb-5" style="color: var(--text-muted)">أدخل البريد الإلكتروني وكلمة المرور لحسابك.</p>
                ${this.startupError ? `<div class="p-3 mb-4 rounded-xl border border-red-300 bg-red-50 text-red-700 text-sm">${escapeHTML(this.startupError)}</div>` : ''}
                <form onsubmit="UIController.handleLoginSubmit(event)" class="space-y-4">
                  <div>
                    <label class="block text-sm font-bold mb-1.5">البريد الإلكتروني</label>
                    <input id="login-email" type="email" autocomplete="email" required class="input-field" />
                  </div>
                  <div>
                    <label class="block text-sm font-bold mb-1.5">كلمة المرور</label>
                    <input id="login-pass" type="password" autocomplete="current-password" required class="input-field" />
                  </div>
                  <button type="submit" ${this.startupError ? 'disabled' : ''} class="btn-primary w-full py-3"><i class="fa-solid fa-right-to-bracket"></i> دخول إلى المنظومة</button>
                </form>
                <div class="flex items-center justify-between mt-4 pt-4 border-t text-sm" style="border-color: var(--border)">
                  <button ${this.startupError ? 'disabled' : ''} onclick="UIController.openRegisterModal()" class="font-bold hover:underline" style="color: var(--primary)">إنشاء حساب جديد</button>
                  <button type="button" onclick="UIController.sendPasswordReset()" class="font-medium hover:underline" style="color: var(--text-muted)">نسيت كلمة المرور؟</button>
                </div>
              </div>
            </div>
          </div>
        `;
      },

      /* ----------------- Route View Switcher ----------------- */
      renderCurrentView() {
        switch (this.currentRoute) {
          case 'dashboard': return this.viewDashboard();
          case 'live': return this.viewLive();
          case 'attendance': return this.viewAttendance();
          case 'attendance_log': return this.viewAttendanceLog();
          case 'students': return this.viewStudents();
          case 'staff': return this.viewStaff();
          case 'accounts': return this.viewAccounts();
          case 'circles': return this.viewCircles();
          case 'courses': return this.viewCourses();
          case 'quizzes': return this.viewQuizzes();
          case 'achievements': return this.viewAchievements();
          case 'announcements': return this.viewAnnouncements();
          case 'news': return this.viewNews();
          case 'library': return this.viewLibrary();
          case 'events': return this.viewEvents();
          case 'requests': return this.viewRequests();
          case 'reports': return this.viewReports();
          case 'notifications': return this.viewNotifications();
          case 'settings': return this.viewSettings();
          default: return this.viewDashboard();
        }
      },

      /* ----------------- 1. Dashboard ----------------- */
      viewDashboard() {
        const s = DemoStore.state;
        const todayStr = new Date().toISOString().split('T')[0];
        const todayAtt = s.attendance.filter(a => a.date === todayStr).length;
        const pendingReq = s.requests.filter(r => r.status === 'معلق').length;
        const avgCommitment = s.students.length
          ? Math.round(s.students.reduce((acc, st) => acc + (st.attendanceRate || 90), 0) / s.students.length)
          : 0;

        return `
          <div class="space-y-6">
            <!-- Hero Banner -->
            <div class="card p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4" style="background: linear-gradient(135deg, var(--primary), var(--bg-sidebar)); color: #fff; border: none;">
              <div class="dashboard-welcome-brand">
                <div class="badge bg-white/15 text-white mb-2"><span class="live-dot"></span> أهلاً وسهلاً بكم</div>
                <h2 class="text-xl sm:text-2xl font-extrabold">جمعية فرقان لتعليم القرآن الكريم</h2>
                <p class="text-sm opacity-90 mt-1">مرحباً ${escapeHTML(this.currentUser.name)}، نسعد بانضمامكم إلى منصتنا التعليمية.</p>
              </div>
              <div class="flex flex-wrap gap-2">
                <button onclick="UIController.navigate('attendance')" class="btn-accent"><i class="fa-solid fa-fingerprint"></i> تسجيل حضور</button>
                <button onclick="UIController.navigate('live')" class="btn-outline !text-white !border-white/30 hover:!bg-white/10"><i class="fa-solid fa-signal"></i> فرقان Live</button>
              </div>
            </div>

            <!-- Unified live weather and compact digital clock -->
            <section class="dashboard-widgets live-info-card card p-4 sm:p-5" aria-label="الطقس والساعة المباشرة">
              <div class="weather-panel" id="furqan-weather">
                <div class="flex items-center justify-between mb-3">
                  <div><div class="text-xs font-bold" style="color:var(--text-muted)">الطقس الآن</div><div class="font-extrabold text-lg">حالة الطقس</div></div>
                  <div class="weather-icon"><i class="fa-solid fa-cloud-sun"></i></div>
                </div>
                <div class="flex items-end gap-3"><div class="text-4xl font-extrabold" id="weather-temp">--°</div><div class="pb-1 text-sm" id="weather-desc" style="color:var(--text-muted)">جارٍ تحميل حالة الطقس...</div></div>
                <div class="weather-meta grid grid-cols-2 gap-3 mt-4">
                  <div><i class="fa-solid fa-location-dot"></i><span id="weather-location">تحديد الموقع</span></div>
                  <div><i class="fa-solid fa-droplet"></i><span id="weather-humidity">الرطوبة --%</span></div>
                  <div><i class="fa-solid fa-wind"></i><span id="weather-wind">الرياح -- كم/س</span></div>
                  <div><i class="fa-solid fa-temperature-half"></i><span id="weather-feels">المحسوسة --°</span></div>
                </div>
                <div class="text-[10px] mt-3" style="color:var(--text-muted)">بيانات مباشرة من Open-Meteo • <span id="weather-updated">بانتظار التحديث</span></div>
              </div>
              <div class="clock-panel compact-clock relative" id="furqan-clock-panel" aria-label="الساعة">
                <div class="clock-glow"></div>
                <div class="clock-content relative z-10">
                  <div class="clock-label"><i class="fa-regular fa-clock"></i><span>الوقت المحلي الآن</span></div>
                  <div class="clock-face-wrap" id="clock-digital-view">
                    <div id="furqan-clock" class="digital-clock" aria-live="off">--:-- --</div>
                    <div class="clock-period" id="furqan-period">صباحاً</div>
                  </div>
                  <div class="analog-clock" id="clock-analog-view" aria-label="ساعة دائرية" hidden>
                    <div class="analog-hand hour-hand" id="clock-hour-hand"></div>
                    <div class="analog-hand minute-hand" id="clock-minute-hand"></div>
                    <div class="analog-hand second-hand" id="clock-second-hand"></div>
                    <div class="analog-center"></div>
                    <span class="analog-number n12">12</span><span class="analog-number n3">3</span><span class="analog-number n6">6</span><span class="analog-number n9">9</span>
                  </div>
                  <div id="furqan-date" class="clock-date"></div>
                  <div class="clock-swipe-hint"><i class="fa-solid fa-arrows-left-right"></i><span>اسحب يميناً للساعة الدائرية ويساراً للرقمية</span></div>
                </div>
                <div class="clock-bottom-line"></div>
              </div>
            </section>

            <!-- Interactive live map -->
            <section class="card p-4 sm:p-5 live-map-section">
              <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div><h3 class="font-extrabold text-lg">الخريطة التفاعلية المباشرة</h3><p class="text-xs mt-1" style="color:var(--text-muted)">موقع تقريبي افتراضي: مكة المكرمة — يمكنك السماح بتحديد موقع جهازك.</p></div>
                <span class="map-live-status"><span class="live-dot"></span> الوقت الفعلي</span>
              </div>
              <div class="map-toolbar">
                <button class="btn-primary" type="button" onclick="UIController.setMapLayer('street')"><i class="fa-solid fa-map"></i> الخريطة</button>
                <button class="btn-primary" type="button" onclick="UIController.setMapLayer('satellite')"><i class="fa-solid fa-satellite"></i> القمر الصناعي</button>
                <button class="btn-primary" type="button" onclick="UIController.locateMapUser()"><i class="fa-solid fa-location-crosshairs"></i> موقعي</button>
                <span id="map-live-time" class="map-live-time">--:--:--</span>
              </div>
              <div id="furqan-live-map" role="application" aria-label="خريطة تفاعلية" ></div>
              <p class="text-[11px] mt-2" style="color:var(--text-muted)">طبقة القمر الصناعي مقدمة من Esri، وبيانات الخريطة من OpenStreetMap. قد يتطلب عرض الطبقات اتصالاً بالإنترنت.</p>
            </section>

            <!-- Quick access sections -->
            <section class="quick-sections">
              <div class="flex items-center justify-between mb-3"><div><h3 class="font-extrabold text-lg">الوصول السريع</h3><p class="text-xs mt-1" style="color:var(--text-muted)">الأقسام الأساسية في منظومة فرقان</p></div><span class="badge" style="background:var(--primary-soft);color:var(--primary)">الأقسام</span></div>
              <div class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3">
                ${[
                  {id:'students',label:'الدارسون',icon:'fa-user-graduate',hint:'إدارة ملفات الدارسين'},
                  {id:'circles',label:'الحلقات',icon:'fa-book-open-reader',hint:'متابعة الحلقات'},
                  {id:'attendance',label:'الحضور',icon:'fa-fingerprint',hint:'تسجيل ومراجعة الحضور'},
                  {id:'courses',label:'المقررات',icon:'fa-book-open',hint:'المحتوى التعليمي'},
                  {id:'reports',label:'التقارير',icon:'fa-chart-column',hint:'المؤشرات والإحصاءات'},
                  {id:'library',label:'المكتبة',icon:'fa-folder-open',hint:'المصادر والملفات'}
                ].map(x => `<button onclick="UIController.navigate('${x.id}')" class="quick-section card card-hover p-4 text-right"><span class="quick-icon"><i class="fa-solid ${x.icon}"></i></span><span class="block font-extrabold text-sm mt-3">${x.label}</span><span class="block text-[10px] mt-1" style="color:var(--text-muted)">${x.hint}</span></button>`).join('')}
              </div>
            </section>

            <!-- KPI Cards -->
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
              ${[
                { label: 'إجمالي الدارسين', value: s.students.length, icon: 'fa-user-graduate', sub: `${s.circles.length} حلقات نشطة` },
                { label: 'إجمالي الموظفين', value: s.staff.length, icon: 'fa-user-tie', sub: 'كادر تعليمي وإداري' },
                { label: 'حركات الحضور اليوم', value: todayAtt, icon: 'fa-calendar-check', sub: `نسبة الالتزام ${avgCommitment}%` },
                { label: 'الطلبات المعلقة', value: pendingReq, icon: 'fa-file-signature', sub: `${s.announcements.length} إعلانات منشورة` }
              ].map(k => `
                <div class="card card-hover p-4 sm:p-5">
                  <div class="flex items-center justify-between mb-3">
                    <span class="text-xs font-bold" style="color: var(--text-muted)">${k.label}</span>
                    <div class="w-9 h-9 rounded-xl flex items-center justify-center" style="background: var(--primary-soft); color: var(--primary)">
                      <i class="fa-solid ${k.icon}"></i>
                    </div>
                  </div>
                  <div class="text-2xl sm:text-3xl font-extrabold">${k.value.toLocaleString('ar-SA')}</div>
                  <div class="text-[11px] mt-1 font-medium" style="color: var(--text-muted)">${k.sub}</div>
                </div>
              `).join('')}
            </div>

            <!-- Charts Row -->
            <div class="grid lg:grid-cols-3 gap-4">
              <div class="card p-5 lg:col-span-2">
                <div class="flex items-center justify-between mb-4">
                  <h3 class="font-extrabold">تحليل الحضور والالتزام الأسبوعي</h3>
                  <span class="badge" style="background: var(--primary-soft); color: var(--primary)">تفاعلي</span>
                </div>
                <div class="h-64"><canvas id="chart-attendance"></canvas></div>
              </div>
              <div class="card p-5">
                <h3 class="font-extrabold mb-4">توزيع الدارسين على الحلقات</h3>
                <div class="h-64"><canvas id="chart-circles"></canvas></div>
              </div>
            </div>

            <!-- Latest Activities & Announcements -->
            <div class="grid lg:grid-cols-2 gap-4">
              <div class="card p-5">
                <div class="flex items-center justify-between mb-3">
                  <h3 class="font-extrabold">آخر الأنشطة الحية</h3>
                  <button onclick="UIController.navigate('live')" class="text-xs font-bold hover:underline" style="color: var(--primary)">عرض الكل</button>
                </div>
                <div class="space-y-2.5">
                  ${s.liveActivities.slice(0, 5).map(lv => `
                    <div class="flex items-start gap-3 p-2.5 rounded-xl border" style="background: var(--bg-surface-2); border-color: var(--border)">
                      <div class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style="background: var(--accent-soft); color: var(--primary)">
                        <i class="fa-solid ${escapeHTML(lv.icon || 'fa-circle-info')} text-xs"></i>
                      </div>
                      <div class="min-w-0 flex-1">
                        <div class="text-xs font-bold leading-snug">${escapeHTML(lv.text)}</div>
                        <div class="text-[10px] mt-0.5" style="color: var(--text-muted)">${formatTimeAr(lv.time)} • ${escapeHTML(lv.tag)}</div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>

              <div class="card p-5">
                <div class="flex items-center justify-between mb-3">
                  <h3 class="font-extrabold">أحدث الإعلانات والتعميمات</h3>
                  <button onclick="UIController.navigate('announcements')" class="text-xs font-bold hover:underline" style="color: var(--primary)">إدارة الإعلانات</button>
                </div>
                <div class="space-y-3">
                  ${s.announcements.slice(0, 3).map(an => `
                    <div class="p-3 rounded-xl border" style="background: var(--bg-surface-2); border-color: var(--border)">
                      <div class="flex items-center justify-between gap-2 mb-1">
                        <span class="badge" style="background: var(--primary-soft); color: var(--primary)">${escapeHTML(an.category)}</span>
                        <span class="text-[10px]" style="color: var(--text-muted)">${formatDateAr(an.createdAt)}</span>
                      </div>
                      <div class="font-extrabold text-sm">${escapeHTML(an.title)}</div>
                      <p class="text-xs mt-1 line-clamp-2" style="color: var(--text-muted)">${escapeHTML(an.body)}</p>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        `;
      },

      /* ----------------- 2. فرقان Live ----------------- */
      viewLive() {
        const s = DemoStore.state;
        return `
          <div class="space-y-5">
            <div class="grid sm:grid-cols-3 gap-4">
              <div class="card p-4 flex items-center gap-3">
                <div class="w-11 h-11 rounded-2xl bg-emerald-500/15 text-emerald-600 flex items-center justify-center"><span class="live-dot"></span></div>
                <div>
                  <div class="text-xs font-bold" style="color: var(--text-muted)">حالة البث الحي (محاكاة)</div>
                  <div class="font-extrabold text-lg">نشط الآن</div>
                </div>
              </div>
              <div class="card p-4 flex items-center gap-3">
                <div class="w-11 h-11 rounded-2xl flex items-center justify-center" style="background: var(--primary-soft); color: var(--primary)"><i class="fa-solid fa-database"></i></div>
                <div>
                  <div class="text-xs font-bold" style="color: var(--text-muted)">محرك التخزين المحلي</div>
                  <div class="font-extrabold text-base">${escapeHTML(DemoStore.storageMode)}</div>
                </div>
              </div>
              <div class="card p-4 flex items-center gap-3">
                <div class="w-11 h-11 rounded-2xl flex items-center justify-center" style="background: var(--accent-soft); color: var(--primary)"><i class="fa-solid fa-users"></i></div>
                <div>
                  <div class="text-xs font-bold" style="color: var(--text-muted)">حسابات تجريبية محفوظة محلياً</div>
                  <div class="font-extrabold text-lg">${s.users.length}</div>
                </div>
              </div>
            </div>

            <div class="card p-5">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h3 class="font-extrabold text-lg"><i class="fa-solid fa-wave-square ml-2" style="color: var(--accent)"></i>الخط الزمني المباشر للأحداث</h3>
                <button onclick="UIController.simulateLiveEvent()" class="btn-primary text-xs"><i class="fa-solid fa-plus"></i> محاكاة حدث جديد</button>
              </div>
              <div class="space-y-3 border-r-2 pr-4" style="border-color: var(--accent)">
                ${s.liveActivities.slice(0, 20).map(lv => `
                  <div class="relative p-3 rounded-xl border" style="background: var(--bg-surface-2); border-color: var(--border)">
                    <span class="absolute -right-[23px] top-4 w-3 h-3 rounded-full" style="background: var(--accent)"></span>
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-bold text-sm"><i class="fa-solid ${escapeHTML(lv.icon || 'fa-bolt')} ml-1.5" style="color: var(--primary)"></i>${escapeHTML(lv.text)}</span>
                      <span class="badge" style="background: var(--primary-soft); color: var(--primary)">${escapeHTML(lv.tag)}</span>
                    </div>
                    <div class="text-[11px] mt-1" style="color: var(--text-muted)">${formatDateAr(lv.time)} — ${formatTimeAr(lv.time)}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `;
      },

      async simulateLiveEvent() {
        await this.pushNotification('نشاط حي جديد', `تم تنفيذ حركة تجريبية بواسطة ${this.currentUser.name}`, 'نظام');
        this.render();
      },

      /* ----------------- 3. Attendance Check-in/out ----------------- */
      viewAttendance() {
        const now = new Date();
        return `
          <div class="grid lg:grid-cols-2 gap-5">
            <div class="card p-6 space-y-5">
              <div class="flex items-center justify-between">
                <div>
                  <h2 class="text-xl font-extrabold">تسجيل الحضور والانصراف</h2>
                  <p class="text-xs mt-1" style="color: var(--text-muted)">${now.toLocaleDateString('ar-SA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
                <span class="badge bg-amber-500/15 text-amber-700"><i class="fa-solid fa-location-dot"></i> تحديد موقع GPS فعلي</span>
              </div>

              <div>
                <label class="block text-sm font-bold mb-1.5">تحديد الفترة</label>
                <select id="att-period" class="input-field">
                  <option>الفترة الصباحية</option>
                  <option>فترة الفجر</option>
                  <option>فترة العصر</option>
                  <option>فترة المغرب</option>
                  <option>فترة العشاء</option>
                </select>
              </div>

              <div class="grid sm:grid-cols-2 gap-3">
                <button onclick="UIController.recordAttendance('حضور')" class="btn-primary py-4 text-base"><i class="fa-solid fa-location-crosshairs"></i> تسجيل حضور وتحديد موقعي</button>
                <button onclick="UIController.recordAttendance('انصراف')" class="btn-accent py-4 text-base"><i class="fa-solid fa-right-from-bracket"></i> تسجيل انصراف</button>
              </div>
              <section class="attendance-map-card space-y-3">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <div><h3 class="font-extrabold"><i class="fa-solid fa-map-location-dot ml-1" style="color:var(--primary)"></i> خريطة التحقق من الموقع</h3><p id="attendance-map-status" class="text-xs mt-1" style="color:var(--text-muted)">اضغط على تسجيل الحضور للسماح بتحديد موقعك الدقيق وإظهار الخريطة.</p></div>
                  <span class="badge" style="background:rgba(22,163,74,.12);color:#15803d"><i class="fa-solid fa-location-dot"></i> GPS</span>
                </div>
                <div id="attendance-live-map" role="application" aria-label="خريطة موقع الحضور"></div>
                <p class="text-xs" style="color:var(--text-muted)">يمكنك تكبير الخريطة وتحريكها. النقطة الخضراء المتوهجة تمثل موقع جهازك بعد موافقتك. يلزم HTTPS أو localhost.</p>
              </section>
              <div class="p-3.5 rounded-xl border text-xs leading-relaxed" style="background: var(--bg-surface-2); border-color: var(--border); color: var(--text-muted)">
                <i class="fa-solid fa-shield-halved ml-1" style="color: var(--primary)"></i>
                لا يتم تسجيل الحضور إلا بعد الحصول على إحداثيات فعلية من جهازك. إذا رفضت إذن الموقع أو تعذر تحديده فلن يتم تسجيل الحركة.
              </div>
            </div>

            <div class="card p-6">
              <div class="flex items-center justify-between mb-4">
                <h3 class="font-extrabold">آخر حركاتي المسجلة</h3>
                <button onclick="UIController.exportAttendanceCSV()" class="btn-outline text-xs"><i class="fa-solid fa-file-csv"></i> تصدير CSV</button>
              </div>
              <div class="space-y-2.5 max-h-80 overflow-y-auto">
                ${DemoStore.state.attendance.slice(0, 8).map(a => `
                  <div class="p-3 rounded-xl border flex items-center justify-between gap-2" style="background: var(--bg-surface-2); border-color: var(--border)">
                    <div>
                      <div class="font-bold text-sm">${escapeHTML(a.userName)} — <span style="color: var(--primary)">${escapeHTML(a.type)}</span></div>
                      <div class="text-[11px]" style="color: var(--text-muted)">${escapeHTML(a.period)} • ${escapeHTML(a.date)} (${escapeHTML(a.time)})</div>
                    </div>
                    <span class="badge ${a.status === 'متأخر' ? 'bg-amber-500/15 text-amber-700' : 'bg-emerald-500/15 text-emerald-700'}">${escapeHTML(a.status)}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `;
      },

      async recordAttendance(type) {
        const statusNode = document.getElementById('attendance-map-status');
        if (!navigator.geolocation) {
          this.toast('المتصفح لا يدعم تحديد الموقع الجغرافي', 'warning');
          if (statusNode) statusNode.textContent = 'ميزة تحديد الموقع غير مدعومة في هذا المتصفح.';
          return;
        }
        if (statusNode) statusNode.textContent = 'جارٍ طلب إذن الموقع وتحديد موقعك بدقة…';
        navigator.geolocation.getCurrentPosition(async (pos) => {
          const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude, accuracy: Math.round(pos.coords.accuracy || 0) };
          const period = document.getElementById('att-period')?.value || 'الفترة الصباحية';
          const now = new Date();
          const entry = {
            id: genId('AT'), userId: this.currentUser.id, userName: this.currentUser.name,
            role: this.currentUser.roleLabel, date: now.toISOString().slice(0, 10),
            time: now.toLocaleTimeString('en-GB', {hour:'2-digit',minute:'2-digit'}), type, period,
            status: type === 'حضور' && now.getHours() > 9 && period === 'الفترة الصباحية' ? 'متأخر' : 'في الموعد',
            latitude: coords.lat, longitude: coords.lng, accuracy: coords.accuracy,
            locationSource: 'GPS الجهاز'
          };
          DemoStore.state.attendance.unshift(entry);
          await this.pushNotification(`تم تسجيل ${type}`, `${this.currentUser.name} - ${period} (${entry.time})`, 'حضور');
          this.toast(`تم تسجيل ال${type} بعد التحقق من موقعك`, 'success');
          this.render();
          setTimeout(() => this.showAttendanceMap(coords), 120);
        }, (err) => {
          const messages = {1:'لم تسمح بالوصول إلى الموقع. فعّل إذن الموقع ثم حاول مجدداً.',2:'تعذر تحديد موقع الجهاز حالياً. تحقق من GPS والاتصال.',3:'انتهت مهلة تحديد الموقع. حاول مرة أخرى.'};
          const message = messages[err.code] || 'تعذر تحديد الموقع. تأكد من تشغيل GPS واستخدام HTTPS.';
          if (statusNode) statusNode.textContent = message;
          this.toast(message, 'warning');
        }, { enableHighAccuracy:true, timeout:20000, maximumAge:0 });
      },

      showAttendanceMap(coords) {
        const el = document.getElementById('attendance-live-map');
        const status = document.getElementById('attendance-map-status');
        if (!el) return;
        el.style.display = 'block';
        if (typeof L === 'undefined') {
          if (status) status.textContent = 'تعذر تحميل الخرائط. تحقق من اتصال الإنترنت.';
          return;
        }
        if (this.attendanceMap) { try { this.attendanceMap.remove(); } catch {} this.attendanceMap = null; }
        const map = L.map(el, { zoomControl:true, scrollWheelZoom:true, doubleClickZoom:true }).setView([coords.lat, coords.lng], 17);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom:20, attribution:'&copy; OpenStreetMap' }).addTo(map);
        const markerIcon = L.divIcon({ className:'', html:'<div class="user-location-marker"></div>', iconSize:[24,24], iconAnchor:[12,12] });
        L.marker([coords.lat, coords.lng], {icon:markerIcon}).addTo(map).bindPopup('موقع جهازك الحالي').openPopup();
        if (coords.accuracy) L.circle([coords.lat, coords.lng], {radius:coords.accuracy, color:'#16a34a', weight:1, fillColor:'#22c55e', fillOpacity:.08}).addTo(map);
        this.attendanceMap = map;
        if (status) status.textContent = `تم تحديد موقعك بدقة تقريبية ${coords.accuracy} متر. استخدم أزرار + و− لتكبير الخريطة.`;
        setTimeout(() => map.invalidateSize(), 160);
      },

      exportAttendanceCSV() {
        DemoStore.exportCSV(
          'furqan-attendance.csv',
          ['المعرف', 'الاسم', 'الدور', 'التاريخ', 'الوقت', 'النوع', 'الفترة', 'الحالة'],
          DemoStore.state.attendance.map(a => [a.id, a.userName, a.role, a.date, a.time, a.type, a.period, a.status])
        );
        this.toast('تم تصدير سجل الحضور بصيغة CSV', 'success');
      },

      /* ----------------- 4. Attendance Log & Calendar ----------------- */
      viewAttendanceLog() {
        const rows = DemoStore.state.attendance.slice(0, 50);
        return `
          <div class="space-y-5">
            <div class="card p-4 flex flex-wrap items-center justify-between gap-2 no-print">
              <div class="font-extrabold">إجمالي السجلات المحفوظة: ${DemoStore.state.attendance.length.toLocaleString('ar-SA')}</div>
              <div class="flex gap-2">
                <button onclick="UIController.exportAttendanceCSV()" class="btn-outline text-xs"><i class="fa-solid fa-file-csv"></i> تصدير CSV</button>
                <button onclick="window.print()" class="btn-primary text-xs"><i class="fa-solid fa-print"></i> طباعة التقرير</button>
              </div>
            </div>

            <div class="card p-5 overflow-x-auto">
              <table class="w-full text-sm text-right border-collapse min-w-[650px]">
                <thead>
                  <tr class="border-b" style="border-color: var(--border); color: var(--text-muted)">
                    <th class="py-2.5 px-2">الاسم</th>
                    <th class="py-2.5 px-2">الدور</th>
                    <th class="py-2.5 px-2">التاريخ</th>
                    <th class="py-2.5 px-2">الوقت</th>
                    <th class="py-2.5 px-2">النوع</th>
                    <th class="py-2.5 px-2">الفترة</th>
                    <th class="py-2.5 px-2">الحالة</th>
                  </tr>
                </thead>
                <tbody>
                  ${rows.map(a => `
                    <tr class="border-b hover:bg-black/5" style="border-color: var(--border)">
                      <td class="py-2.5 px-2 font-bold">${escapeHTML(a.userName)}</td>
                      <td class="py-2.5 px-2">${escapeHTML(a.role)}</td>
                      <td class="py-2.5 px-2">${escapeHTML(a.date)}</td>
                      <td class="py-2.5 px-2">${escapeHTML(a.time)}</td>
                      <td class="py-2.5 px-2 font-bold" style="color: var(--primary)">${escapeHTML(a.type)}</td>
                      <td class="py-2.5 px-2">${escapeHTML(a.period)}</td>
                      <td class="py-2.5 px-2"><span class="badge ${a.status === 'متأخر' ? 'bg-amber-500/15 text-amber-700' : 'bg-emerald-500/15 text-emerald-700'}">${escapeHTML(a.status)}</span></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
              ${DemoStore.state.attendance.length > 50 ? `<p class="text-xs mt-3 text-center" style="color: var(--text-muted)">يتم عرض أحدث 50 سجلاً لتحسين سرعة الأداء.</p>` : ''}
            </div>
          </div>
        `;
      },

      /* ----------------- 5. Students CRUD ----------------- */
      viewStudents() {
        const q = this.filters.studentSearch.trim().toLowerCase();
        const filtered = DemoStore.state.students.filter(st =>
          st.name.toLowerCase().includes(q) || st.circle.toLowerCase().includes(q)
        );
        return `
          <div class="space-y-4">
            <div class="card p-4 flex flex-wrap items-center justify-between gap-3">
              <div class="flex-1 min-w-[200px]">
                <input type="text" value="${escapeHTML(this.filters.studentSearch)}" oninput="UIController.filters.studentSearch=this.value; UIController.render()" placeholder="ابحث عن دارس أو حلقة..." class="input-field" />
              </div>
              <button onclick="UIController.openAddStudentModal()" class="btn-primary text-sm"><i class="fa-solid fa-plus"></i> إضافة دارس جديد</button>
            </div>

            <div class="card p-5 overflow-x-auto">
              <table class="w-full text-sm text-right border-collapse min-w-[650px]">
                <thead>
                  <tr class="border-b" style="border-color: var(--border); color: var(--text-muted)">
                    <th class="py-2.5 px-2">الاسم</th>
                    <th class="py-2.5 px-2">الحلقة</th>
                    <th class="py-2.5 px-2">المستوى</th>
                    <th class="py-2.5 px-2">الالتزام</th>
                    <th class="py-2.5 px-2">النقاط</th>
                    <th class="py-2.5 px-2">الحالة</th>
                    <th class="py-2.5 px-2">إجراء</th>
                  </tr>
                </thead>
                <tbody>
                  ${filtered.slice(0, 60).map(st => `
                    <tr class="border-b" style="border-color: var(--border)">
                      <td class="py-2.5 px-2 font-bold">${escapeHTML(st.name)}</td>
                      <td class="py-2.5 px-2">${escapeHTML(st.circle)}</td>
                      <td class="py-2.5 px-2">${escapeHTML(st.level)}</td>
                      <td class="py-2.5 px-2 font-bold">${st.attendanceRate}%</td>
                      <td class="py-2.5 px-2">${st.points}</td>
                      <td class="py-2.5 px-2"><span class="badge ${st.status === 'تحت المتابعة' ? 'bg-amber-500/15 text-amber-700' : 'bg-emerald-500/15 text-emerald-700'}">${escapeHTML(st.status)}</span></td>
                      <td class="py-2.5 px-2">
                        <button onclick="UIController.deleteStudent('${escapeHTML(st.id)}')" class="text-red-600 hover:underline text-xs font-bold"><i class="fa-solid fa-trash"></i> حذف</button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
              ${filtered.length === 0 ? `<div class="text-center py-8 text-sm" style="color: var(--text-muted)">لا توجد نتائج مطابقة للبحث.</div>` : ''}
            </div>
          </div>
        `;
      },

      openAddStudentModal() {
        this.openModal('إضافة دارس جديد', `
          <form onsubmit="UIController.handleAddStudent(event)" class="space-y-3">
            <input id="st-name" required class="input-field" placeholder="الاسم الكامل للدارس" />
            <select id="st-circle" class="input-field">
              <option>حلقة النور</option>
              <option>حلقة الفجر</option>
              <option>حلقة البيان</option>
              <option>حلقة الإتقان</option>
            </select>
            <input id="st-level" required class="input-field" placeholder="المستوى (مثال: حفظ 5 أجزاء)" />
            <input id="st-phone" class="input-field" placeholder="رقم الجوال" />
            <button type="submit" class="btn-primary w-full"><i class="fa-solid fa-check"></i> حفظ الدارس</button>
          </form>
        `);
      },

      async handleAddStudent(e) {
        e.preventDefault();
        DemoStore.state.students.unshift({
          id: genId('ST'),
          name: document.getElementById('st-name').value.trim(),
          circle: document.getElementById('st-circle').value,
          level: document.getElementById('st-level').value.trim(),
          phone: document.getElementById('st-phone').value.trim() || '0500000000',
          attendanceRate: 100,
          points: 50,
          status: 'منتظم'
        });
        await DemoStore.save('add_student');
        this.closeModal();
        this.toast('تمت إضافة الدارس وحفظه محلياً', 'success');
        this.render();
      },

      async deleteStudent(id) {
        DemoStore.state.students = DemoStore.state.students.filter(s => s.id !== id);
        await DemoStore.save('delete_student');
        this.toast('تم حذف سجل الدارس', 'info');
        this.render();
      },

      /* ----------------- 6. Staff ----------------- */
      viewStaff() {
        return `
          <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            ${DemoStore.state.staff.slice(0, 60).map(sf => `
              <div class="card card-hover p-5 flex items-center gap-3.5">
                <div class="w-12 h-12 rounded-2xl flex items-center justify-center font-extrabold text-lg shrink-0" style="background: var(--primary-soft); color: var(--primary)">
                  ${escapeHTML(sf.name.charAt(3) || sf.name.charAt(0))}
                </div>
                <div class="min-w-0">
                  <div class="font-extrabold truncate">${escapeHTML(sf.name)}</div>
                  <div class="text-xs" style="color: var(--text-muted)">${escapeHTML(sf.role)} • ${escapeHTML(sf.department)}</div>
                  <span class="badge bg-emerald-500/15 text-emerald-700 mt-1.5">${escapeHTML(sf.status)}</span>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      },

      /* ----------------- 7. Accounts (Admin Only) ----------------- */
      viewAccounts() {
        return `
          <div class="card p-5 overflow-x-auto">
            <h3 class="font-extrabold mb-4">الحسابات المسجلة — تغيير الأدوار يتم من لوحة Supabase</h3>
            <table class="w-full text-sm text-right border-collapse min-w-[600px]">
              <thead>
                <tr class="border-b" style="border-color: var(--border); color: var(--text-muted)">
                  <th class="py-2.5">الاسم</th>
                  <th class="py-2.5">البريد</th>
                  <th class="py-2.5">الصلاحية</th>
                  <th class="py-2.5">الحالة</th>
                </tr>
              </thead>
              <tbody>
                ${this.cloudProfiles.map(u => `
                  <tr class="border-b" style="border-color: var(--border)">
                    <td class="py-2.5 font-bold">${escapeHTML(u.name)}</td>
                    <td class="py-2.5">${escapeHTML(u.email)}</td>
                    <td class="py-2.5"><span class="badge" style="background: var(--primary-soft); color: var(--primary)">${escapeHTML(u.roleLabel)}</span></td>
                    <td class="py-2.5"><span class="badge bg-emerald-500/15 text-emerald-700">نشط</span></td>
                  </tr>
                `).join('') || `<tr><td colspan="4" class="py-4 text-center" style="color: var(--text-muted)">لا توجد حسابات ظاهرة لهذا المستخدم.</td></tr>`}
              </tbody>
            </table>
          </div>
        `;
      },

      /* ----------------- 8. Quran Circles ----------------- */
      viewCircles() {
        return `
          <div class="grid sm:grid-cols-2 gap-4">
            ${DemoStore.state.circles.map(c => `
              <div class="card card-hover p-5 space-y-3">
                <div class="flex items-center justify-between">
                  <h3 class="font-extrabold text-lg">${escapeHTML(c.name)}</h3>
                  <span class="badge" style="background: var(--accent-soft); color: var(--text-main)">فترة ${escapeHTML(c.period)}</span>
                </div>
                <div class="text-sm" style="color: var(--text-muted)">
                  <div><i class="fa-solid fa-chalkboard-user ml-1.5"></i>المعلم: <strong>${escapeHTML(c.teacher)}</strong></div>
                  <div class="mt-1"><i class="fa-solid fa-bullseye ml-1.5"></i>التركيز: ${escapeHTML(c.focus)}</div>
                </div>
                <div>
                  <div class="flex justify-between text-xs font-bold mb-1">
                    <span>نسبة الإنجاز</span>
                    <span>${c.progress}%</span>
                  </div>
                  <div class="h-2.5 rounded-full overflow-hidden" style="background: var(--bg-surface-2)">
                    <div class="h-full rounded-full" style="width:${c.progress}%; background: var(--accent)"></div>
                  </div>
                </div>
                <div class="text-xs font-bold" style="color: var(--text-muted)">عدد الدارسين: ${c.count} / ${c.capacity}</div>
              </div>
            `).join('')}
          </div>
        `;
      },

      /* ----------------- 9. Courses ----------------- */
      viewCourses() {
        return `
          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            ${DemoStore.state.courses.map(cs => {
              const pct = Math.round((cs.completed / cs.lessons) * 100);
              return `
                <div class="card card-hover p-5 flex flex-col gap-3">
                  <span class="badge self-start" style="background: var(--primary-soft); color: var(--primary)">${escapeHTML(cs.category)}</span>
                  <h3 class="font-extrabold">${escapeHTML(cs.title)}</h3>
                  <div class="text-xs" style="color: var(--text-muted)">${escapeHTML(cs.instructor)} • ${escapeHTML(cs.level)}</div>
                  <div class="mt-auto">
                    <div class="flex justify-between text-xs font-bold mb-1"><span>${cs.completed}/${cs.lessons} دروس</span><span>${pct}%</span></div>
                    <div class="h-2 rounded-full overflow-hidden" style="background: var(--bg-surface-2)">
                      <div class="h-full" style="width:${pct}%; background: var(--primary)"></div>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      },

      /* ----------------- 10. Interactive Quizzes ----------------- */
      viewQuizzes() {
        const quiz = DemoStore.state.quizzes[0];
        if (this.quizState.submitted) {
          let score = 0;
          quiz.questions.forEach((q, idx) => {
            if (this.quizState.answers[idx] === q.answer) score++;
          });
          return `
            <div class="card p-6 max-w-2xl mx-auto text-center space-y-4">
              <div class="w-16 h-16 rounded-full mx-auto flex items-center justify-center text-3xl" style="background: var(--accent-soft); color: var(--primary)">
                <i class="fa-solid fa-award"></i>
              </div>
              <h2 class="text-2xl font-extrabold">نتيجة الاختبار: ${score} من ${quiz.questions.length}</h2>
              <p class="text-sm" style="color: var(--text-muted)">أحسنت! تم احتساب النتيجة فورياً في النسخة التجريبية.</p>
              <button onclick="UIController.quizState={index:0,answers:{},submitted:false}; UIController.render()" class="btn-primary">إعادة المحاولة</button>
            </div>
          `;
        }

        return `
          <div class="card p-6 max-w-3xl mx-auto space-y-5">
            <div class="flex items-center justify-between border-b pb-3" style="border-color: var(--border)">
              <div>
                <h2 class="text-xl font-extrabold">${escapeHTML(quiz.title)}</h2>
                <div class="text-xs mt-1" style="color: var(--text-muted)">المدة المقترحة: ${escapeHTML(quiz.duration)}</div>
              </div>
              <span class="badge" style="background: var(--primary-soft); color: var(--primary)">${quiz.questions.length} أسئلة</span>
            </div>
            <div class="space-y-4">
              ${quiz.questions.map((q, qIdx) => `
                <div class="p-4 rounded-xl border" style="background: var(--bg-surface-2); border-color: var(--border)">
                  <div class="font-extrabold mb-3">${qIdx + 1}. ${escapeHTML(q.q)}</div>
                  <div class="grid sm:grid-cols-2 gap-2">
                    ${q.options.map((opt, oIdx) => {
                      const selected = this.quizState.answers[qIdx] === oIdx;
                      return `
                        <button onclick="UIController.quizState.answers[${qIdx}]=${oIdx}; UIController.render()" class="p-2.5 rounded-xl border text-right text-sm font-semibold transition-all" style="background: ${selected ? 'var(--primary)' : 'var(--bg-surface)'}; color: ${selected ? '#fff' : 'var(--text-main)'}; border-color: ${selected ? 'var(--primary)' : 'var(--border)'}">
                          ${escapeHTML(opt)}
                        </button>
                      `;
                    }).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
            <button onclick="UIController.quizState.submitted=true; UIController.render()" class="btn-primary w-full py-3"><i class="fa-solid fa-check-double"></i> اعتماد الإجابات وعرض النتيجة</button>
          </div>
        `;
      },

      /* ----------------- 11. Achievements ----------------- */
      viewAchievements() {
        const leaders = [...DemoStore.state.students].sort((a, b) => b.points - a.points).slice(0, 6);
        return `
          <div class="grid lg:grid-cols-3 gap-5">
            <div class="card p-5 lg:col-span-2">
              <h3 class="font-extrabold text-lg mb-4"><i class="fa-solid fa-ranking-star ml-2" style="color: var(--accent)"></i>لوحة المتصدرين</h3>
              <div class="space-y-2.5">
                ${leaders.map((st, idx) => `
                  <div class="p-3 rounded-xl border flex items-center justify-between" style="background: var(--bg-surface-2); border-color: var(--border)">
                    <div class="flex items-center gap-3">
                      <span class="w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-sm" style="background: ${idx < 3 ? 'var(--accent)' : 'var(--primary-soft)'}; color: ${idx < 3 ? '#1f1705' : 'var(--primary)'}">${idx + 1}</span>
                      <div>
                        <div class="font-extrabold text-sm">${escapeHTML(st.name)}</div>
                        <div class="text-[11px]" style="color: var(--text-muted)">${escapeHTML(st.circle)}</div>
                      </div>
                    </div>
                    <div class="font-extrabold" style="color: var(--primary)">${st.points} نقطة</div>
                  </div>
                `).join('')}
              </div>
            </div>
            <div class="card p-5 space-y-3">
              <h3 class="font-extrabold text-lg">الشارات المكتسبة</h3>
              ${[
                { title: 'شارة الانضباط الذهبي', icon: 'fa-medal', desc: 'حضور 95% فأكثر' },
                { title: 'وسام المراجعة المتقنة', icon: 'fa-star', desc: 'إتمام 3 اختبارات' },
                { title: 'فارس الحلقة', icon: 'fa-crown', desc: 'ضمن أعلى 5 متصدرين' }
              ].map(b => `
                <div class="p-3 rounded-xl border flex items-center gap-3" style="background: var(--bg-surface-2); border-color: var(--border)">
                  <div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background: var(--accent-soft); color: var(--primary)"><i class="fa-solid ${b.icon}"></i></div>
                  <div>
                    <div class="font-bold text-sm">${b.title}</div>
                    <div class="text-[11px]" style="color: var(--text-muted)">${b.desc}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      },

      /* ----------------- 12. Announcements (Triggers Live Notif) ----------------- */
      viewAnnouncements() {
        const canPost = this.currentUser.role === 'admin' || this.currentUser.role === 'staff';
        return `
          <div class="space-y-5">
            ${canPost ? `
              <div class="card p-5">
                <h3 class="font-extrabold mb-3"><i class="fa-solid fa-bullhorn ml-1" style="color: var(--accent)"></i>نشر إعلان جديد (يرسل إشعاراً فورياً لجميع التبويبات)</h3>
                <form onsubmit="UIController.handlePublishAnnouncement(event)" class="grid sm:grid-cols-2 gap-3">
                  <input id="an-title" required class="input-field" placeholder="عنوان الإعلان" />
                  <select id="an-cat" class="input-field">
                    <option>تعميم إداري</option>
                    <option>أكاديمي</option>
                    <option>فعالية</option>
                  </select>
                  <textarea id="an-body" required rows="2" class="input-field sm:col-span-2" placeholder="نص الإعلان..."></textarea>
                  <button type="submit" class="btn-primary sm:col-span-2"><i class="fa-solid fa-paper-plane"></i> نشر الإعلان وإرسال إشعار فوري</button>
                </form>
              </div>
            ` : ''}

            <div class="space-y-3">
              ${DemoStore.state.announcements.map(an => `
                <div class="card p-5">
                  <div class="flex items-center justify-between gap-2 mb-2">
                    <span class="badge" style="background: var(--primary-soft); color: var(--primary)">${escapeHTML(an.category)}</span>
                    <span class="text-xs" style="color: var(--text-muted)">${escapeHTML(an.author)} • ${formatDateAr(an.createdAt)}</span>
                  </div>
                  <h3 class="text-lg font-extrabold">${escapeHTML(an.title)}</h3>
                  <p class="text-sm mt-1.5" style="color: var(--text-muted)">${escapeHTML(an.body)}</p>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      },

      async handlePublishAnnouncement(e) {
        e.preventDefault();
        const title = document.getElementById('an-title').value.trim();
        const category = document.getElementById('an-cat').value;
        const body = document.getElementById('an-body').value.trim();
        DemoStore.state.announcements.unshift({
          id: genId('AN'),
          title,
          body,
          category,
          author: this.currentUser.name,
          createdAt: new Date().toISOString(),
          pinned: false
        });
        await this.pushNotification(`إعلان جديد: ${title}`, body, 'إعلان');
        this.toast('تم نشر الإعلان وإرسال إشعار فوري بنجاح', 'success');
        this.render();
      },

      /* ----------------- 13. News (with Web Share API) ----------------- */
      viewNews() {
        const src = this.filters.newsSource;
        const items = src === 'الكل' ? DemoStore.state.news : DemoStore.state.news.filter(n => n.source === src);
        return `
          <div class="space-y-4">
            <div class="flex flex-wrap gap-2">
              ${['الكل', 'الجمعية', 'وزارة التعليم'].map(tab => `
                <button onclick="UIController.filters.newsSource='${tab}'; UIController.render()" class="${src === tab ? 'btn-primary' : 'btn-outline'} text-xs">${tab}</button>
              `).join('')}
            </div>
            <div class="grid md:grid-cols-2 gap-4">
              ${items.map(n => `
                <div class="card card-hover p-5 flex flex-col gap-2">
                  <div class="flex items-center justify-between">
                    <span class="badge" style="background: var(--accent-soft); color: var(--text-main)">${escapeHTML(n.source)}</span>
                    <span class="text-[11px]" style="color: var(--text-muted)">${formatDateAr(n.date)}</span>
                  </div>
                  <h3 class="font-extrabold text-base">${escapeHTML(n.title)}</h3>
                  <p class="text-sm flex-1" style="color: var(--text-muted)">${escapeHTML(n.summary)}</p>
                  <button onclick="UIController.shareNews('${escapeHTML(n.title)}', '${escapeHTML(n.summary)}')" class="btn-outline self-start text-xs mt-2"><i class="fa-solid fa-share-nodes"></i> مشاركة الخبر</button>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      },

      async shareNews(title, text) {
        if (navigator.share) {
          try { await navigator.share({ title, text }); return; } catch {}
        }
        try {
          await navigator.clipboard.writeText(`${title}\n${text}`);
          this.toast('تم نسخ نص الخبر للمشاركة', 'success');
        } catch {
          this.toast('تم تجهيز الخبر للمشاركة', 'info');
        }
      },

      /* ----------------- 14. Digital Library ----------------- */
      viewLibrary() {
        return `
          <div class="space-y-5">
            <section class="library-welcome card p-5 sm:p-7">
              <div class="library-welcome-icon"><i class="fa-solid fa-book-open-reader"></i></div>
              <div class="min-w-0">
                <span class="badge" style="background:var(--accent-soft);color:var(--primary)">مرحباً بك في المكتبة</span>
                <h2 class="text-xl sm:text-2xl font-extrabold mt-2">أهلاً وسهلاً بك في مكتبة فرقان</h2>
                <p class="text-sm mt-2 leading-7" style="color:var(--text-muted)">مساحتك المعرفية للوصول إلى الأخبار والمصادر والمحتوى الرسمي. نتمنى لك تصفحاً نافعاً وتجربة ممتعة.</p>
              </div>
            </section>
            <section class="library-mission">
              <span class="badge" style="background:var(--accent-soft);color:#805f2e">رسالة جمعية فرقان</span>
              <h3 class="text-xl font-extrabold mt-2">رسالتنا ..</h3>
              <p class="text-sm sm:text-base leading-8 mt-2" style="color:#514247">مؤسسة خيرية تسعى للتميز في تعليم كتاب الله، وإتقانه، وتعظيم أثره عبر منتجات مبتكرة، وتقنيات حديثة، وكفاءات مبدعة، وشراكات فاعلة في محافظة الطائف.</p>
              <div class="flex flex-wrap gap-2 mt-4"><a class="btn-primary" href="https://www.comqt.sa/about-us/" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-building"></i> تعرف على فرقان</a><a class="btn-outline" href="https://www.comqt.sa/last-news/" target="_blank" rel="noopener noreferrer"><i class="fa-regular fa-newspaper"></i> مقالات وأخبار الجمعية</a></div>
            </section>
            <section class="card p-4 sm:p-5 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div><h3 class="font-extrabold"><i class="fa-solid fa-globe ml-2" style="color:var(--primary)"></i>الموقع الرسمي</h3><p class="text-xs mt-1" style="color:var(--text-muted)">مقالات وأخبار وتقارير الجمعية من موقعها الرسمي</p></div>
                <a class="btn-primary" href="https://www.comqt.sa/last-news/" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-arrow-up-right-from-square"></i> فتح الموقع</a>
              </div>
              <div class="official-site-frame">
                <iframe src="https://www.comqt.sa/last-news/" title="مقالات وأخبار جمعية فرقان" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" ></iframe>
              </div>
              <p class="text-xs" style="color:var(--text-muted)">إذا منع الموقع عرض نفسه داخل إطار، استخدم زر «فتح الموقع» لعرضه في صفحة مستقلة.</p>
            </section>
            <div class="flex items-center justify-between"><h3 class="font-extrabold text-lg">المصادر التعليمية</h3><span class="badge" style="background:var(--primary-soft);color:var(--primary)">مكتبة فرقان</span></div>
            <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              ${DemoStore.state.library.map(lb => `
                <div class="card card-hover p-5 flex flex-col gap-3">
                  <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-xl bg-red-500/10 text-red-600"><i class="fa-solid fa-file-pdf"></i></div>
                  <div><span class="badge" style="background:var(--primary-soft);color:var(--primary)">${escapeHTML(lb.category)}</span><h3 class="font-extrabold mt-2">${escapeHTML(lb.title)}</h3><p class="text-xs mt-1" style="color:var(--text-muted)">${escapeHTML(lb.desc)}</p></div>
                  <div class="mt-auto pt-3 border-t flex items-center justify-between text-xs" style="border-color:var(--border)"><span>${escapeHTML(lb.size)}</span><button onclick="UIController.openModal('${escapeHTML(lb.title)}', '<p class=\\'text-sm leading-relaxed\\'>${escapeHTML(lb.desc)}</p><div class=\\'mt-4 p-3 rounded-xl border text-xs\\' style=\\'background:var(--bg-surface-2); border-color:var(--border)\\'>معاينة تجريبية لملف PDF داخل المكتبة الرقمية.</div>')" class="font-bold hover:underline" style="color:var(--primary)">معاينة</button></div>
                </div>`).join('')}
            </div>
          </div>`;
      },

      /* ----------------- 15. Events ----------------- */
      viewEvents() {
        return `
          <div class="grid md:grid-cols-3 gap-4">
            ${DemoStore.state.events.map(ev => `
              <div class="card card-hover p-5 space-y-2.5">
                <span class="badge" style="background: var(--primary-soft); color: var(--primary)">${escapeHTML(ev.type)}</span>
                <h3 class="font-extrabold text-base">${escapeHTML(ev.title)}</h3>
                <div class="text-xs space-y-1" style="color: var(--text-muted)">
                  <div><i class="fa-regular fa-calendar ml-1.5"></i>${escapeHTML(ev.date)} الساعة ${escapeHTML(ev.time)}</div>
                  <div><i class="fa-solid fa-location-dot ml-1.5"></i>${escapeHTML(ev.location)}</div>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      },

      /* ----------------- 16. Requests Workflow ----------------- */
      viewRequests() {
        const isAdmin = this.currentUser.role === 'admin' || this.currentUser.role === 'staff';
        return `
          <div class="space-y-5">
            <div class="card p-5">
              <h3 class="font-extrabold mb-3">تقديم طلب جديد</h3>
              <form onsubmit="UIController.handleNewRequest(event)" class="grid sm:grid-cols-3 gap-3">
                <select id="rq-type" class="input-field">
                  <option>استئذان غياب</option>
                  <option>تصحيح حضور</option>
                  <option>طلب شهادة تعريف</option>
                </select>
                <input id="rq-reason" required class="input-field sm:col-span-2" placeholder="سبب الطلب / التفاصيل" />
                <button type="submit" class="btn-primary sm:col-span-3"><i class="fa-solid fa-paper-plane"></i> إرسال الطلب</button>
              </form>
            </div>

            <div class="space-y-3">
              ${DemoStore.state.requests.map(rq => `
                <div class="card p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div class="font-extrabold">${escapeHTML(rq.type)} — ${escapeHTML(rq.userName)}</div>
                    <div class="text-xs mt-1" style="color: var(--text-muted)">${escapeHTML(rq.reason)} • ${escapeHTML(rq.date)}</div>
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="badge ${rq.status === 'مقبول' ? 'bg-emerald-500/15 text-emerald-700' : rq.status === 'مرفوض' ? 'bg-red-500/15 text-red-700' : 'bg-amber-500/15 text-amber-700'}">${escapeHTML(rq.status)}</span>
                    ${isAdmin && rq.status === 'معلق' ? `
                      <button onclick="UIController.updateRequestStatus('${rq.id}', 'مقبول')" class="btn-outline text-xs text-emerald-700">قبول</button>
                      <button onclick="UIController.updateRequestStatus('${rq.id}', 'مرفوض')" class="btn-outline text-xs text-red-700">رفض</button>
                    ` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      },

      async handleNewRequest(e) {
        e.preventDefault();
        const type = document.getElementById('rq-type').value;
        const reason = document.getElementById('rq-reason').value.trim();
        DemoStore.state.requests.unshift({
          id: genId('RQ'),
          userId: this.currentUser.id,
          userName: this.currentUser.name,
          type,
          reason,
          date: new Date().toISOString().split('T')[0],
          status: 'معلق',
          createdAt: new Date().toISOString()
        });
        await this.pushNotification('طلب جديد', `تقدم ${this.currentUser.name} بطلب: ${type}`, 'طلبات');
        this.toast('تم إرسال الطلب بنجاح', 'success');
        this.render();
      },

      async updateRequestStatus(id, status) {
        const rq = DemoStore.state.requests.find(r => r.id === id);
        if (!rq) return;
        rq.status = status;
        await this.pushNotification('تحديث حالة طلب', `تم ${status === 'مقبول' ? 'قبول' : 'رفض'} طلب ${rq.userName}`, 'طلبات');
        this.toast(`تم تحديث الطلب إلى: ${status}`, 'success');
        this.render();
      },

      /* ----------------- 17. Reports ----------------- */
      viewReports() {
        const s = DemoStore.state;
        return `
          <div class="space-y-5">
            <div class="card p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 class="text-xl font-extrabold">التقرير التنفيذي الشامل</h2>
                <p class="text-xs" style="color: var(--text-muted)">ملخص حي لجميع بيانات منظومة فرقان الذكية V2 المحلية</p>
              </div>
              <div class="flex gap-2 no-print">
                <button onclick="UIController.exportAttendanceCSV()" class="btn-outline text-xs"><i class="fa-solid fa-file-csv"></i> تصدير CSV</button>
                <button onclick="window.print()" class="btn-primary text-xs"><i class="fa-solid fa-print"></i> طباعة</button>
              </div>
            </div>
            <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div class="card p-5"><div class="text-xs" style="color: var(--text-muted)">الدارسون</div><div class="text-2xl font-extrabold mt-1">${s.students.length}</div></div>
              <div class="card p-5"><div class="text-xs" style="color: var(--text-muted)">الموظفون</div><div class="text-2xl font-extrabold mt-1">${s.staff.length}</div></div>
              <div class="card p-5"><div class="text-xs" style="color: var(--text-muted)">سجلات الحضور</div><div class="text-2xl font-extrabold mt-1">${s.attendance.length}</div></div>
              <div class="card p-5"><div class="text-xs" style="color: var(--text-muted)">الإشعارات المسجلة</div><div class="text-2xl font-extrabold mt-1">${s.notifications.length}</div></div>
            </div>
          </div>
        `;
      },

      /* ----------------- 18. Notifications Center ----------------- */
      viewNotifications() {
        const typeFilter = this.filters.notifType;
        const list = typeFilter === 'الكل'
          ? DemoStore.state.notifications
          : DemoStore.state.notifications.filter(n => n.type === typeFilter);

        return `
          <div class="space-y-4">
            <div class="card p-4 flex flex-wrap items-center justify-between gap-3">
              <div class="flex flex-wrap gap-2">
                ${['الكل', 'إعلان', 'حضور', 'موعد', 'طلبات', 'نظام'].map(t => `
                  <button onclick="UIController.filters.notifType='${t}'; UIController.render()" class="${typeFilter === t ? 'btn-primary' : 'btn-outline'} text-xs">${t}</button>
                `).join('')}
              </div>
              <div class="flex flex-wrap gap-2">
                <button onclick="UIController.requestBrowserNotifPermission()" class="btn-outline text-xs"><i class="fa-solid fa-bell-concierge"></i> تفعيل إشعارات المتصفح</button>
                <button onclick="UIController.markAllNotifsRead()" class="btn-primary text-xs"><i class="fa-solid fa-check-double"></i> تحديد الكل كمقروء</button>
              </div>
            </div>

            <div class="p-3 rounded-xl border text-xs" style="background: var(--bg-surface); border-color: var(--border); color: var(--text-muted)">
              <i class="fa-solid fa-circle-info ml-1" style="color: var(--primary)"></i>
              تعمل الإشعارات المحلية وإشعارات المتصفح (Web Notifications) أثناء فتح التطبيق أو المتصفح. أما إشعارات <strong>Push الحقيقية أثناء إغلاق التطبيق</strong> فتتطلب خدمة إرسال Push على خادم خارجي.
            </div>

            <div class="space-y-2.5">
              ${list.slice(0, 60).map(n => `
                <div class="card p-4 flex items-start justify-between gap-3 ${n.read ? 'opacity-75' : ''}" style="border-right: 4px solid ${n.read ? 'var(--border)' : 'var(--accent)'}">
                  <div class="min-w-0">
                    <div class="flex items-center gap-2">
                      <span class="badge" style="background: var(--primary-soft); color: var(--primary)">${escapeHTML(n.type)}</span>
                      <span class="font-extrabold text-sm">${escapeHTML(n.title)}</span>
                    </div>
                    <p class="text-xs mt-1" style="color: var(--text-muted)">${escapeHTML(n.message)}</p>
                    <div class="text-[10px] mt-1.5" style="color: var(--text-muted)">${formatDateAr(n.createdAt)} • ${formatTimeAr(n.createdAt)}</div>
                  </div>
                  <div class="flex items-center gap-2 shrink-0">
                    ${!n.read ? `<button onclick="UIController.markNotifRead('${n.id}')" class="text-xs font-bold hover:underline" style="color: var(--primary)">قراءة</button>` : ''}
                    <button onclick="UIController.deleteNotif('${n.id}')" class="text-xs font-bold text-red-600 hover:underline">حذف</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      },

      async markNotifRead(id) {
        const n = DemoStore.state.notifications.find(x => x.id === id);
        if (n) n.read = true;
        await DemoStore.save('notif_read');
        this.render();
      },

      async markAllNotifsRead() {
        DemoStore.state.notifications.forEach(n => n.read = true);
        await DemoStore.save('notif_read_all');
        this.toast('تم تحديد جميع الإشعارات كمقروءة', 'success');
        this.render();
      },

      async deleteNotif(id) {
        DemoStore.state.notifications = DemoStore.state.notifications.filter(n => n.id !== id);
        await DemoStore.save('notif_delete');
        this.render();
      },

      /* ----------------- 19. Settings, Theme Studio & Stress Test ----------------- */
      viewSettings() {
        const activeTheme = DemoStore.getTheme();
        return `
          <div class="space-y-6">
            <div class="card p-5">
              <h2 class="text-xl font-extrabold mb-1"><i class="fa-solid fa-palette ml-2" style="color: var(--accent)"></i>استوديو الثيمات المتكامل</h2>
              <p class="text-xs mb-4" style="color: var(--text-muted)">يتم تغيير كامل الهوية البصرية وحفظها تلقائياً في LocalStorage.</p>
              <div class="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
                ${DemoData.themes.map(t => `
                  <button onclick="DemoStore.setTheme('${t.id}'); UIController.toast('تم تفعيل ${t.name}', 'success'); UIController.render()" class="p-4 rounded-xl border text-right transition-all" style="background: var(--bg-surface-2); border-color: ${activeTheme === t.id ? 'var(--accent)' : 'var(--border)'}; border-width: ${activeTheme === t.id ? '2px' : '1px'}">
                    <div class="flex gap-1.5 mb-3">
                      ${t.swatch.map(c => `<span class="w-5 h-5 rounded-full border border-black/10" style="background:${c}"></span>`).join('')}
                    </div>
                    <div class="font-extrabold text-sm">${escapeHTML(t.name)}</div>
                    <div class="text-[11px] mt-0.5" style="color: var(--text-muted)">${escapeHTML(t.desc)}</div>
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="grid md:grid-cols-2 gap-4">
              <div class="card p-5 space-y-3">
                <h3 class="font-extrabold"><i class="fa-solid fa-gauge-high ml-1.5" style="color: var(--primary)"></i>اختبار الضغط (Stress Test)</h3>
                <p class="text-xs" style="color: var(--text-muted)">يولد 500 دارس، 50 موظفاً، 1000 سجل حضور، و200 إشعار محلي لقياس سرعة الاستجابة والبحث والتصفية.</p>
                <button onclick="UIController.runStressTest()" class="btn-accent w-full"><i class="fa-solid fa-bolt"></i> توليد بيانات اختبار الضغط</button>
              </div>

              <div class="card p-5 space-y-3">
                <h3 class="font-extrabold text-red-600"><i class="fa-solid fa-rotate-left ml-1.5"></i>إعادة ضبط بيانات التجربة</h3>
                <p class="text-xs" style="color: var(--text-muted)">إزالة جميع التعديلات وإرجاع المنظومة إلى البيانات التجريبية الافتراضية.</p>
                <button onclick="UIController.handleFactoryReset()" class="btn-outline w-full text-red-600 border-red-300"><i class="fa-solid fa-trash-arrow-up"></i> إعادة ضبط بيانات التجربة</button>
              </div>
            </div>
          </div>
        `;
      },

      async runStressTest() {
        DemoStore.state = DemoData.generateStressData(DemoStore.state);
        await DemoStore.save('stress_test');
        this.toast('تم توليد بيانات اختبار الضغط بنجاح (500 دارس، 50 موظفاً، 1000 حضور، 200 إشعار)', 'success');
        this.render();
      },

      async handleFactoryReset() {
        await DemoStore.factoryReset();
        this.toast('تمت إعادة ضبط بيانات التجربة إلى الوضع الافتراضي', 'info');
        this.render();
      },

      /* ----------------- Profile Modal ----------------- */
      openProfileModal() {
        this.openModal('الملف الشخصي والحساب', `
          <div class="space-y-4">
            <div class="flex items-center gap-3 p-3 rounded-xl border" style="background: var(--bg-surface-2); border-color: var(--border)">
              <div class="w-12 h-12 rounded-full flex items-center justify-center font-extrabold text-xl" style="background: var(--primary); color: var(--accent)">${escapeHTML(this.currentUser.name.charAt(0))}</div>
              <div>
                <div class="font-extrabold">${escapeHTML(this.currentUser.name)}</div>
                <div class="text-xs" style="color: var(--text-muted)">${escapeHTML(this.currentUser.email)} • ${escapeHTML(this.currentUser.roleLabel)}</div>
              </div>
            </div>
            <button onclick="UIController.closeModal(); UIController.logout()" class="btn-outline w-full text-red-600 border-red-300"><i class="fa-solid fa-right-from-bracket"></i> تسجيل الخروج</button>
          </div>
        `);
      },

      /* ----------------- Floating Smart Support Chat Widget ----------------- */
      renderSupportWidget() {
        const root = document.getElementById('support-widget-root');
        if (!root) return;
        const messages = DemoStore.state?.chatHistory || [];
        root.innerHTML = `
          <div class="fixed bottom-20 lg:bottom-6 left-4 z-50 flex flex-col items-start gap-3">
            ${this.supportOpen ? `
              <div class="card w-80 sm:w-96 overflow-hidden flex flex-col max-h-[460px] view-enter">
                <div class="p-3.5 flex items-center justify-between" style="background: var(--primary); color: #fff">
                  <div class="flex items-center gap-2">
                    <i class="fa-solid fa-headset text-lg" style="color: var(--accent)"></i>
                    <div>
                      <div class="font-extrabold text-sm">الدعم الفني الذكي</div>
                      <div class="text-[10px] opacity-90">مساعد المنصة • المطور: حسن آدم</div>
                    </div>
                  </div>
                  <button onclick="UIController.supportOpen=false; UIController.renderSupportWidget()" class="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center"><i class="fa-solid fa-xmark text-xs"></i></button>
                </div>
                <div id="support-msgs" class="p-3 space-y-2 overflow-y-auto flex-1 max-h-60" style="background: var(--bg-surface-2)">
                  ${messages.map(m => `
                    <div class="flex ${m.sender === 'user' ? 'justify-start' : 'justify-end'}">
                      <div class="max-w-[85%] p-2.5 rounded-2xl font-medium support-chat-text ${m.sender === 'user' ? 'text-white' : 'border'}" style="${m.sender === 'user' ? 'background: var(--primary)' : 'background: var(--bg-surface); border-color: var(--border)'}">
                        ${escapeHTML(m.text)}
                      </div>
                    </div>
                  `).join('')}
                </div>
                <div class="px-3 pt-2 flex flex-wrap gap-1.5 border-t" style="border-color: var(--border)">
                  <button onclick="UIController.sendSupportMsg('كيف أغير الثيم؟')" class="badge cursor-pointer" style="background: var(--primary-soft); color: var(--primary)">تغيير الثيم</button>
                  <button onclick="UIController.sendSupportMsg('كيف أفتح تذكرة دعم؟')" class="badge cursor-pointer" style="background: var(--primary-soft); color: var(--primary)">إنشاء تذكرة</button>
                </div>
                <div class="support-developer"><span><i class="fa-solid fa-code ml-1" style="color:var(--primary)"></i> تطوير: <strong>حسن آدم</strong></span><a class="support-wa" href="https://wa.me/966534010925?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%20%D8%AD%D8%B3%D9%86%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D8%A8%D8%A7%D9%84%D8%AA%D9%88%D8%A7%D8%B5%D9%84%20%D8%A8%D8%AE%D8%B5%D9%88%D8%B5%20%D9%85%D9%86%D8%B8%D9%88%D9%85%D8%A9%20%D9%81%D8%B1%D9%82%D8%A7%D9%86" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp"></i> واتساب المطور</a></div>
                <form onsubmit="event.preventDefault(); const inp=document.getElementById('sup-inp'); UIController.sendSupportMsg(inp.value); inp.value='';" class="p-2.5 flex gap-2">
                  <input id="sup-inp" class="input-field !py-2 text-xs" placeholder="اكتب رسالتك..." />
                  <button type="submit" class="btn-primary !px-3 !py-2 text-xs"><i class="fa-solid fa-paper-plane"></i></button>
                </form>
              </div>
            ` : ''}
            <button onclick="UIController.supportOpen=!UIController.supportOpen; UIController.renderSupportWidget()" class="w-13 h-13 p-4 rounded-full shadow-xl flex items-center justify-center btn-primary" title="الدعم الفني الذكي">
              <i class="fa-solid ${this.supportOpen ? 'fa-xmark' : 'fa-comments'} text-lg"></i>
            </button>
          </div>
        `;
      },

      async sendSupportMsg(rawText) {
        const text = String(rawText || '').trim();
        if (!text) return;
        DemoStore.state.chatHistory.push({ sender: 'user', text, time: new Date().toISOString() });

        let reply = 'شكراً لتواصلك مع دعم فرقان. تم استلام رسالتك، وسيتم تحويلها للفريق المختص عند تفعيل الربط بخدمة الدعم.';
        const q = text.toLowerCase();
        if (text.includes('ثيم') || text.includes('لون') || text.includes('الوضع')) {
          reply = 'يمكنك تغيير المظهر من قسم «الثيمات والإعدادات». اختر الوضع الفاتح أو الداكن، وسيتم حفظ اختيارك على هذا الجهاز.';
        } else if (text.includes('تذكرة')) {
          const tid = `FRQ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
          DemoStore.state.tickets.unshift({ id: tid, subject: text, message: text, status: 'مفتوحة', createdAt: new Date().toISOString() });
          reply = `تم إنشاء تذكرة تجريبية رقم ${tid}. تنبيه: نظام التذاكر ما زال تجريبياً ولا يرسل الطلب إلى خادم خارجي.`;
        } else if (text.includes('حضور') || text.includes('موقع') || text.includes('خريطة')) {
          reply = 'لتسجيل الحضور، افتح قسم «الحضور والانصراف» ثم اضغط «تسجيل حضور وتحديد موقعي» واسمح للمتصفح بالوصول إلى الموقع. يجب تشغيل المنصة عبر HTTPS.';
        } else if (text.includes('واتساب') || text.includes('المطور') || text.includes('حسن')) {
          reply = 'يمكنك التواصل المباشر مع مطور المنصة حسن آدم من زر «واتساب المطور» أسفل نافذة الدعم.';
        } else if (text.includes('مشكلة') || text.includes('خطأ') || text.includes('لا يعمل') || text.includes('تطوير') || text.includes('ميزة')) {
          reply = 'شكراً لملاحظتك. هذه الميزة أو الطلب قيد التطوير حالياً، وتم تسجيل ملاحظتك ضمن سجل المحادثة التجريبي. للتواصل المباشر يمكنك استخدام واتساب المطور حسن آدم.';
        } else if (text.includes('سلام') || text.includes('مرحبا') || text.includes('السلام')) {
          reply = 'وعليكم السلام ورحمة الله وبركاته. أهلاً بك في الدعم الفني لمنظومة فرقان، كيف يمكننا مساعدتك؟';
        }
        DemoStore.state.chatHistory.push({ sender: 'bot', text: reply, time: new Date().toISOString() });
        await DemoStore.save('support_chat', false);
        this.renderSupportWidget();
        const box = document.getElementById('support-msgs');
        if (box) box.scrollTop = box.scrollHeight;
      },

      /* ----------------- Appearance, live clock and weather ----------------- */
      toggleAppearance() {
        const current = document.documentElement.getAttribute('data-theme') || DemoStore.getTheme();
        const next = current === 'dark' ? 'light' : 'dark';
        DemoStore.setTheme(next);
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) metaTheme.setAttribute('content', next === 'dark' ? '#35101d' : '#f7f4f1');
        this.toast(next === 'dark' ? 'تم تفعيل الوضع الداكن العنابي والذهبي' : 'تم تفعيل الوضع الفاتح', 'success');
        this.render();
      },

      setClockView(mode) {
        const digital = document.getElementById('clock-digital-view');
        const analog = document.getElementById('clock-analog-view');
        const panel = document.getElementById('furqan-clock-panel');
        if (!digital || !analog || !panel) return;
        const useAnalog = mode === 'analog';
        digital.hidden = useAnalog;
        analog.hidden = !useAnalog;
        panel.dataset.clockView = useAnalog ? 'analog' : 'digital';
        try { localStorage.setItem('furqan_clock_view', panel.dataset.clockView); } catch (_) {}
      },

      initClockSwipe() {
        const panel = document.getElementById('furqan-clock-panel');
        if (!panel || panel.dataset.swipeReady === '1') return;
        panel.dataset.swipeReady = '1';
        let startX = null;
        panel.addEventListener('touchstart', e => { startX = e.changedTouches[0].clientX; }, {passive:true});
        panel.addEventListener('touchend', e => {
          if (startX === null) return;
          const dx = e.changedTouches[0].clientX - startX;
          if (Math.abs(dx) > 42) this.setClockView(dx > 0 ? 'analog' : 'digital');
          startX = null;
        }, {passive:true});
        panel.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') startX = e.clientX; });
        panel.addEventListener('pointerup', e => {
          if (startX === null || e.pointerType !== 'mouse') return;
          const dx = e.clientX - startX;
          if (Math.abs(dx) > 55) this.setClockView(dx > 0 ? 'analog' : 'digital');
          startX = null;
        });
        let saved = 'digital';
        try { saved = localStorage.getItem('furqan_clock_view') || 'digital'; } catch (_) {}
        this.setClockView(saved);
      },

      updateDashboardClock() {
        const clock = document.getElementById('furqan-clock');
        const date = document.getElementById('furqan-date');
        if (!date) return;
        const now = new Date();
        const timeParts = new Intl.DateTimeFormat('en-US', {hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:true, timeZone:'Asia/Riyadh'}).formatToParts(now);
        const get = type => timeParts.find(x => x.type === type)?.value || '';
        if (clock) clock.textContent = `${get('hour')}:${get('minute')}:${get('second')}`;
        const period = document.getElementById('furqan-period');
        if (period) period.textContent = get('dayPeriod') === 'PM' ? 'مساءً' : 'صباحاً';
        date.textContent = new Intl.DateTimeFormat('ar-SA', {weekday:'long', year:'numeric', month:'long', day:'numeric', timeZone:'Asia/Riyadh'}).format(now);
        const h = Number(get('hour')) % 12, m = Number(get('minute')), sec = Number(get('second'));
        const setHand = (id, deg) => { const el = document.getElementById(id); if (el) el.style.transform = `translateX(-50%) rotate(${deg}deg)`; };
        setHand('clock-hour-hand', h * 30 + m * .5);
        setHand('clock-minute-hand', m * 6 + sec * .1);
        setHand('clock-second-hand', sec * 6);
      },

      async loadDashboardWeather() {
        const root = document.getElementById('furqan-weather');
        if (!root || root.dataset.loading === '1') return;
        root.dataset.loading = '1';
        const renderWeather = async (lat, lon, place) => {
          const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&timezone=auto`;
          const response = await fetch(url, {cache:'no-store'});
          if (!response.ok) throw new Error('weather unavailable');
          const data = await response.json();
          const c = data && data.current;
          if (!c || typeof c.temperature_2m !== 'number') throw new Error('invalid weather response');
          const labels = {0:'سماء صافية',1:'غالباً صافٍ',2:'غائم جزئياً',3:'غائم',45:'ضباب',48:'ضباب متجمد',51:'رذاذ خفيف',53:'رذاذ متوسط',55:'رذاذ كثيف',61:'مطر خفيف',63:'مطر متوسط',65:'مطر غزير',71:'ثلوج خفيفة',73:'ثلوج متوسطة',75:'ثلوج كثيفة',80:'زخات مطر',81:'زخات متوسطة',82:'زخات غزيرة',95:'عواصف رعدية'};
          const icons = {0:'fa-sun',1:'fa-sun',2:'fa-cloud-sun',3:'fa-cloud',45:'fa-smog',48:'fa-smog',51:'fa-cloud-rain',53:'fa-cloud-rain',55:'fa-cloud-showers-heavy',61:'fa-cloud-rain',63:'fa-cloud-showers-heavy',65:'fa-cloud-showers-heavy',80:'fa-cloud-rain',81:'fa-cloud-showers-heavy',82:'fa-cloud-showers-heavy',95:'fa-cloud-bolt'};
          document.getElementById('weather-temp').textContent = `${Math.round(c.temperature_2m)}°`;
          document.getElementById('weather-desc').textContent = labels[c.weather_code] || 'حالة جوية متغيرة';
          document.getElementById('weather-location').textContent = place;
          document.getElementById('weather-humidity').textContent = `الرطوبة ${c.relative_humidity_2m}%`;
          document.getElementById('weather-wind').textContent = `الرياح ${Math.round(c.wind_speed_10m)} كم/س`;
          document.getElementById('weather-feels').textContent = `المحسوسة ${Math.round(c.apparent_temperature)}°`;
          document.querySelector('#furqan-weather .weather-icon i').className = `fa-solid ${icons[c.weather_code] || 'fa-cloud-sun'}`;
          document.getElementById('weather-updated').textContent = `آخر تحديث ${new Date().toLocaleTimeString('ar-SA',{hour:'2-digit',minute:'2-digit'})}`;
        };
        const fallback = () => renderWeather(21.3891, 39.8579, 'مكة المكرمة (افتراضي)');
        try {
          if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(pos => renderWeather(pos.coords.latitude, pos.coords.longitude, 'موقعك الحالي').catch(() => fallback().catch(() => this.weatherError())), () => fallback().catch(() => this.weatherError()), {timeout:4500, maximumAge:600000});
          } else await fallback();
        } catch { this.weatherError(); }
      },

      weatherError() {
        const desc = document.getElementById('weather-desc');
        if (desc) desc.textContent = 'تعذر جلب الطقس — تحقق من الاتصال';
        const loc = document.getElementById('weather-location');
        if (loc) loc.textContent = 'غير متاح';
        const root = document.getElementById('furqan-weather');
        if (root) root.dataset.loading = '0';
      },

      /* ----------------- Post-Render Hooks (Charts) ----------------- */
      afterRenderHooks() {
        if (this.currentRoute === 'dashboard') {
          this.initDashboardCharts();
          this.initClockSwipe();
          this.updateDashboardClock();
          if (this.clockInterval) clearInterval(this.clockInterval);
          this.clockInterval = setInterval(() => this.updateDashboardClock(), 1000);
          this.loadDashboardWeather();
          this.initLiveMap();
        } else if (this.clockInterval) {
          clearInterval(this.clockInterval);
          this.clockInterval = null;
          if (this.mapClockInterval) { clearInterval(this.mapClockInterval); this.mapClockInterval = null; }
          if (this.mapWatchId !== undefined && navigator.geolocation) { navigator.geolocation.clearWatch(this.mapWatchId); this.mapWatchId = undefined; }
        }
      },

      initLiveMap() {
        const el = document.getElementById('furqan-live-map');
        if (!el || typeof L === 'undefined') {
          if (el) el.innerHTML = '<div class="map-unavailable">تعذر تحميل مكتبة الخرائط. تحقق من اتصال الإنترنت ثم أعد تحميل الصفحة.</div>';
          return;
        }
        if (this.mapWatchId !== undefined && navigator.geolocation) {
          navigator.geolocation.clearWatch(this.mapWatchId);
          this.mapWatchId = undefined;
        }
        if (this.mapClockInterval) { clearInterval(this.mapClockInterval); this.mapClockInterval = null; }
        if (this.liveMap) {
          try { this.liveMap.remove(); } catch {}
          this.liveMap = null;
        }
        const fallback = [21.4225, 39.8262];
        const createMap = (coords) => {
          if (!document.getElementById('furqan-live-map')) return;
          const map = L.map(el, { zoomControl: true, scrollWheelZoom: true }).setView(coords, 11);
          const street = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19, attribution: '&copy; OpenStreetMap'
          });
          const satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            maxZoom: 19, attribution: 'Tiles &copy; Esri'
          });
          street.addTo(map);
          this.liveMap = map;
          this.mapLayers = { street, satellite };
          this.mapMarker = L.marker(coords).addTo(map).bindPopup('موقع الخريطة<br>الوقت: ' + new Date().toLocaleTimeString('ar-SA')).openPopup();
          this.mapLayerName = 'street';
          setTimeout(() => map.invalidateSize(), 150);
          if (this.mapClockInterval) clearInterval(this.mapClockInterval);
          this.mapClockInterval = setInterval(() => {
            const node = document.getElementById('map-live-time');
            if (node) node.textContent = new Date().toLocaleTimeString('ar-SA');
            if (this.mapMarker) this.mapMarker.setPopupContent('موقع الخريطة<br>آخر تحديث: ' + new Date().toLocaleTimeString('ar-SA'));
          }, 1000);
        };
        createMap(fallback);
        if (navigator.geolocation) {
          this.mapWatchId = navigator.geolocation.watchPosition(pos => {
            if (!this.liveMap) return;
            const actual = [pos.coords.latitude, pos.coords.longitude];
            this.liveMap.setView(actual, 13);
            if (this.mapMarker) this.mapMarker.setLatLng(actual).setPopupContent('موقع جهازك<br>آخر تحديث: ' + new Date().toLocaleTimeString('ar-SA'));
          }, () => {}, { enableHighAccuracy: false, timeout: 12000, maximumAge: 30000 });
        }
      },

      setMapLayer(name) {
        if (!this.liveMap || !this.mapLayers || !this.mapLayers[name]) return;
        Object.entries(this.mapLayers).forEach(([key, layer]) => {
          if (this.liveMap.hasLayer(layer)) this.liveMap.removeLayer(layer);
          if (key === name) layer.addTo(this.liveMap);
        });
        this.mapLayerName = name;
      },

      locateMapUser() {
        if (!navigator.geolocation) { this.toast('المتصفح لا يدعم تحديد الموقع', 'warning'); return; }
        navigator.geolocation.getCurrentPosition(pos => {
          if (!this.liveMap) return;
          const coords = [pos.coords.latitude, pos.coords.longitude];
          this.liveMap.setView(coords, 15);
          if (this.mapMarker) this.mapMarker.setLatLng(coords).setPopupContent('موقع جهازك<br>آخر تحديث: ' + new Date().toLocaleTimeString('ar-SA')).openPopup();
          this.toast('تم تحديث موقع الخريطة', 'success');
        }, () => this.toast('تعذر تحديد الموقع. تحقق من أذونات الموقع وHTTPS.', 'warning'), { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
      },

      initDashboardCharts() {
        if (typeof Chart === 'undefined') return;
        Object.values(this.charts).forEach(c => { try { c.destroy(); } catch {} });
        this.charts = {};

        const styles = getComputedStyle(document.documentElement);
        const primary = styles.getPropertyValue('--primary').trim() || '#6b1d2f';
        const accent = styles.getPropertyValue('--accent').trim() || '#d4af37';
        const muted = styles.getPropertyValue('--text-muted').trim() || '#6e5a5f';

        const c1 = document.getElementById('chart-attendance');
        if (c1) {
          this.charts.att = new Chart(c1, {
            type: 'line',
            data: {
              labels: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'السبت'],
              datasets: [{
                label: 'الحضور اليومي',
                data: [92, 95, 89, 97, 94, Math.max(85, DemoStore.state.attendance.length % 100)],
                borderColor: primary,
                backgroundColor: accent + '33',
                fill: true,
                tension: 0.4,
                borderWidth: 3
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { display: false } },
              scales: {
                x: { ticks: { color: muted } },
                y: { ticks: { color: muted }, beginAtZero: true }
              }
            }
          });
        }

        const c2 = document.getElementById('chart-circles');
        if (c2) {
          this.charts.cir = new Chart(c2, {
            type: 'doughnut',
            data: {
              labels: DemoStore.state.circles.map(c => c.name),
              datasets: [{
                data: DemoStore.state.circles.map(c => c.count),
                backgroundColor: [primary, accent, '#0f766e', '#1e40af'],
                borderWidth: 0
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { position: 'bottom', labels: { color: muted } } }
            }
          });
        }
      }
    };

    // Boot Application
    window.addEventListener('DOMContentLoaded', () => {
      UIController.boot();
    });

