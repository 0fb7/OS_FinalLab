/* =====================================================================
   Operating Systems Lab — Step-by-Step Visualizer
   Corrected version:
   - Every step highlights ONE line only.
   - After fork(), tracing shows the full parent path first, then the full child path.
   - Full outputs follow the same educational order.
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. UI TRANSLATIONS
   --------------------------------------------------------------------- */
const UI = {
  ar: {
    pageTitle: "مختبر أنظمة التشغيل — شرح خطوة بخطوة",
    siteTitle: "مختبر أنظمة التشغيل",
    siteSubtitle: "شرح تفاعلي خطوة بخطوة لاستدعاءات النظام في لغة C",
    langButton: "English",
    themeLight: "الوضع الفاتح",
    themeDark: "الوضع الداكن",
    navLab2: "المختبر 2",
    navLab3: "المختبر 3",
    navLab4: "المختبر 4",
    navDefs: "تعريفات الدوال",
    selectQuestion: "اختر السؤال",
    questionLabel: "السؤال",
    codeTitle: "الكود",
    btnCopyCode: "نسخ الكود",
    btnCopied: "تم النسخ ✓",
    btnPrev: "السابق",
    btnNext: "التالي",
    btnRestart: "إعادة التشغيل",
    btnShowFull: "عرض المخرجات الكاملة",
    btnHideFull: "إخفاء المخرجات الكاملة",
    stepCounter: "الخطوة",
    stepOf: "من",
    explanationTitle: "شرح الخطوة",
    processStateTitle: "حالة العمليات",
    stepOutputTitle: "مخرجات حتى الآن",
    fullOutputTitle: "المخرجات الكاملة للكود",
    fullOutputNote: "ملاحظة: الترتيب هنا تعليمي لتسهيل الفهم. في التشغيل الحقيقي قد يختلف ترتيب مخرجات fork() لأن نظام التشغيل هو الذي يحدد أي عملية تعمل أولًا.",
    assumptionTitle: "افتراض المحاكاة",
    assumptionFork: "في هذه المحاكاة نفترض أن fork() ينجح. في العملية الأب ترجع fork() قيمة موجبة وهي PID الابن، وفي العملية الابن ترجع 0. إذا رجعت قيمة سالبة فهذا يعني فشل إنشاء العملية الابن.",
    defsTitle: "تعريفات الدوال",
    defsSubtitle: "الدوال الأساسية المستخدمة في مختبرات أنظمة التشغيل",
    defHeader: "الملف الرأسي",
    defUsage: "الاستخدام",
    defEnglish: "بالإنجليزية",
    defArabic: "بالعربية",
    btnCopyDef: "نسخ التعريف",
    btnCopiedDef: "تم النسخ ✓",
    exampleNote: "حل توضيحي بناءً على متطلبات المختبر",
    intro: "اختر مختبرًا وسؤالًا، ثم اضغط «التالي» لتتبع تنفيذ الكود سطرًا بسطر."
  },
  en: {
    pageTitle: "Operating Systems Lab — Step-by-Step Visualizer",
    siteTitle: "Operating Systems Lab",
    siteSubtitle: "Interactive step-by-step explanation of C system calls",
    langButton: "العربية",
    themeLight: "Light Mode",
    themeDark: "Dark Mode",
    navLab2: "Lab 2",
    navLab3: "Lab 3",
    navLab4: "Lab 4",
    navDefs: "Function Definitions",
    selectQuestion: "Select Question",
    questionLabel: "Question",
    codeTitle: "Code",
    btnCopyCode: "Copy Code",
    btnCopied: "Copied ✓",
    btnPrev: "Previous",
    btnNext: "Next",
    btnRestart: "Restart",
    btnShowFull: "Show Full Output",
    btnHideFull: "Hide Full Output",
    stepCounter: "Step",
    stepOf: "of",
    explanationTitle: "Step Explanation",
    processStateTitle: "Process State",
    stepOutputTitle: "Output So Far",
    fullOutputTitle: "Full Code Output",
    fullOutputNote: "Note: This order is educational to make tracing easier. In real execution, fork() output order may differ because the operating system scheduler decides which process runs first.",
    assumptionTitle: "Simulation Assumption",
    assumptionFork: "In this simulation, we assume fork() succeeds. In the parent process, fork() returns a positive value, which is the child PID. In the child process, fork() returns 0. A negative value means child creation failed.",
    defsTitle: "Function Definitions",
    defsSubtitle: "Core functions used in the Operating Systems labs",
    defHeader: "Header File",
    defUsage: "Usage",
    defEnglish: "English",
    defArabic: "Arabic",
    btnCopyDef: "Copy Definition",
    btnCopiedDef: "Copied ✓",
    exampleNote: "Example solution based on the lab requirement",
    intro: "Pick a lab and a question, then press “Next” to trace the code execution line by line."
  }
};

/* ---------------------------------------------------------------------
   2. FUNCTION DEFINITIONS
   --------------------------------------------------------------------- */
const FUNCTIONS = [
  {
    name: "fork()",
    en: "is a system call used to create a new process. The new process becomes the child process of the caller. After fork(), both parent and child continue execution from the next instruction.",
    ar: "هي استدعاء نظام يُستخدم لإنشاء عملية جديدة. تصبح العملية الجديدة هي العملية الابن للعملية التي استدعت الدالة. بعد ذلك، يكمل كل من العملية الأب والعملية الابن التنفيذ من التعليمة التالية.",
    usageEn: "Used when a program needs to create a child process.",
    usageAr: "يُستخدم عندما يحتاج البرنامج إلى إنشاء عملية ابن.",
    header: "#include <unistd.h>"
  },
  {
    name: "perror()",
    en: "is a C error-handling function. It displays a message on stderr describing the most recent error that occurred during a library function call or system call.",
    ar: "هي دالة لمعالجة الأخطاء في لغة C. تعرض رسالة خطأ توضّح آخر خطأ حدث أثناء استدعاء دالة مكتبية أو استدعاء نظام.",
    usageEn: "Used to print the reason of the last error.",
    usageAr: "تُستخدم لطباعة سبب آخر خطأ حدث.",
    header: "#include <stdio.h>"
  },
  {
    name: "getpid()",
    en: "retrieves the process ID assigned to the current process.",
    ar: "تسترجع رقم تعريف العملية المعيّن للعملية الحالية.",
    usageEn: "Used to know the PID of the current running process.",
    usageAr: "تُستخدم لمعرفة رقم تعريف العملية الحالية.",
    header: "#include <unistd.h>"
  },
  {
    name: "getppid()",
    en: "obtains the process ID of the parent process.",
    ar: "تسترجع رقم تعريف العملية الأب للعملية الحالية.",
    usageEn: "Used to know the PID of the parent process.",
    usageAr: "تُستخدم لمعرفة رقم تعريف العملية الأب.",
    header: "#include <unistd.h>"
  },
  {
    name: "sleep()",
    en: "stops the execution of the process for a specified number of seconds.",
    ar: "توقف تنفيذ العملية لعدد محدد من الثواني.",
    usageEn: "Used to pause the process for a specific time.",
    usageAr: "تُستخدم لإيقاف العملية مؤقتًا لمدة محددة.",
    header: "#include <unistd.h>"
  },
  {
    name: "wait()",
    en: "is used by the parent process to wait for the child process to terminate and coordinate the completion of the child process with the original program.",
    ar: "تُستخدم بواسطة العملية الأب للانتظار حتى تنتهي العملية الابن، ولتنسيق اكتمال العملية الابن مع البرنامج الأصلي.",
    usageEn: "Used to make the parent wait until a child process finishes.",
    usageAr: "تُستخدم لجعل العملية الأب تنتظر حتى تنتهي العملية الابن.",
    header: "#include <sys/wait.h>"
  },
  {
    name: "exit()",
    en: "terminates the current process and exits with a given number/status.",
    ar: "تنهي العملية الحالية وتخرج برقم أو حالة محددة.",
    usageEn: "Used to end the current process and return an exit status.",
    usageAr: "تُستخدم لإنهاء العملية الحالية وإعادة حالة الخروج.",
    header: "#include <stdlib.h>"
  }
];

/* ---------------------------------------------------------------------
   3. QUESTIONS DATA
   --------------------------------------------------------------------- */
const QUESTIONS = [
  /* =================== LAB 2 =================== */
  {
    id: "lab2_q41",
    lab: 2,
    qNum: "4.1",
    titleAr: "البرنامج Hello World",
    titleEn: "Hello World Program",
    descriptionAr: "برنامج بسيط يطبع Hello World على الشاشة.",
    descriptionEn: "A simple program that prints Hello World on the screen.",
    isExample: false,
    showsForkOrderNote: false,
    code:
`#include <stdio.h>
int main(void)
{
    printf("Hello World!\\n");
}`,
    steps: [
      {
        highlight: [1],
        ar: "نُضمّن مكتبة stdio.h لاستخدام دالة printf.",
        en: "Include stdio.h to use printf.",
        stateAr: "البرنامج لم يبدأ",
        stateEn: "Program has not started",
        output: ""
      },
      {
        highlight: [2],
        ar: "تبدأ الدالة main، وهي نقطة بداية تنفيذ البرنامج.",
        en: "The main function starts; it is the entry point of the program.",
        stateAr: "بدأ تنفيذ البرنامج",
        stateEn: "Program execution started",
        output: ""
      },
      {
        highlight: [4],
        ar: "يتم تنفيذ printf، فتطبع Hello World على الشاشة.",
        en: "printf is executed, so Hello World is printed on the screen.",
        stateAr: "العملية الرئيسية تعمل",
        stateEn: "Main process is running",
        output: "Hello World!\n"
      },
      {
        highlight: [5],
        ar: "تنتهي الدالة main وينتهي البرنامج.",
        en: "The main function ends and the program terminates.",
        stateAr: "اكتمل التنفيذ",
        stateEn: "Execution complete",
        output: "Hello World!\n"
      }
    ],
    fullOutput: "Hello World!"
  },

  {
    id: "lab2_q42",
    lab: 2,
    qNum: "4.2",
    titleAr: "إيجاد أكبر عدد من ثلاثة أرقام",
    titleEn: "Find the Maximum of Three Numbers",
    descriptionAr: "برنامج يستخدم if و else if و else لإيجاد أكبر عدد بين ثلاثة أرقام.",
    descriptionEn: "A program that uses if, else if, and else to find the largest of three numbers.",
    isExample: false,
    showsForkOrderNote: false,
    code:
`#include<stdio.h>
void main()
{
    int a,b,c,max;
    printf("Please Input three Numbers: ");
    scanf("%d %d %d",&a,&b,&c);
    if(a>b && a>c)
        max=a;
    else if(b>a && b>c)
        max=b;
    else
        max=c;
    printf("\\nThe maximum of %d, %d, %d is = %d\\n",a,b,c,max);
}`,
    steps: [
      {
        highlight: [1],
        ar: "نُضمّن مكتبة stdio.h لاستخدام printf و scanf.",
        en: "Include stdio.h to use printf and scanf.",
        stateAr: "البرنامج لم يبدأ",
        stateEn: "Program has not started",
        output: ""
      },
      {
        highlight: [2],
        ar: "تبدأ الدالة main.",
        en: "The main function starts.",
        stateAr: "بدأ البرنامج",
        stateEn: "Program started",
        output: ""
      },
      {
        highlight: [4],
        ar: "يتم تعريف المتغيرات a و b و c للأرقام، و max لتخزين أكبر رقم.",
        en: "Variables a, b, and c are declared for the numbers, and max stores the largest number.",
        stateAr: "تم تعريف المتغيرات",
        stateEn: "Variables declared",
        output: ""
      },
      {
        highlight: [5],
        ar: "يطبع البرنامج رسالة تطلب من المستخدم إدخال ثلاثة أرقام.",
        en: "The program prints a message asking the user to input three numbers.",
        stateAr: "في انتظار الإدخال",
        stateEn: "Waiting for input",
        output: "Please Input three Numbers: "
      },
      {
        highlight: [6],
        ar: "يقرأ البرنامج ثلاثة أرقام. في هذه المحاكاة نفترض أن الإدخال هو: 5 3 8.",
        en: "The program reads three numbers. In this simulation, the input is: 5 3 8.",
        stateAr: "a = 5, b = 3, c = 8",
        stateEn: "a = 5, b = 3, c = 8",
        output: "Please Input three Numbers: 5 3 8\n"
      },
      {
        highlight: [7],
        ar: "يفحص الشرط: هل a أكبر من b و c؟ هنا الشرط غير صحيح لأن 5 ليست أكبر من 8.",
        en: "Check whether a is greater than b and c. Here the condition is false because 5 is not greater than 8.",
        stateAr: "الشرط الأول غير صحيح",
        stateEn: "First condition is false",
        output: "Please Input three Numbers: 5 3 8\n"
      },
      {
        highlight: [9],
        ar: "يفحص الشرط الثاني: هل b أكبر من a و c؟ الشرط غير صحيح لأن 3 ليست أكبر من 5 و 8.",
        en: "Check the second condition: whether b is greater than a and c. It is false because 3 is not greater than 5 and 8.",
        stateAr: "الشرط الثاني غير صحيح",
        stateEn: "Second condition is false",
        output: "Please Input three Numbers: 5 3 8\n"
      },
      {
        highlight: [11],
        ar: "بما أن الشرطين السابقين غير صحيحين، ينتقل البرنامج إلى else.",
        en: "Since the previous two conditions are false, the program moves to else.",
        stateAr: "الدخول إلى else",
        stateEn: "Entering else",
        output: "Please Input three Numbers: 5 3 8\n"
      },
      {
        highlight: [12],
        ar: "يتم وضع قيمة c داخل max، لأن c هي الأكبر.",
        en: "The value of c is stored in max because c is the largest.",
        stateAr: "max = 8",
        stateEn: "max = 8",
        output: "Please Input three Numbers: 5 3 8\n"
      },
      {
        highlight: [13],
        ar: "يطبع البرنامج النتيجة النهائية.",
        en: "The program prints the final result.",
        stateAr: "اكتمل التنفيذ",
        stateEn: "Execution complete",
        output: "Please Input three Numbers: 5 3 8\n\nThe maximum of 5, 3, 8 is = 8\n"
      }
    ],
    fullOutput: "Please Input three Numbers: 5 3 8\n\nThe maximum of 5, 3, 8 is = 8"
  },

  {
    id: "lab2_q43",
    lab: 2,
    qNum: "4.3",
    titleAr: "حلقات for و while",
    titleEn: "For-loop and While-loop",
    descriptionAr: "مثال توضيحي يشرح استخدام حلقة for وحلقة while.",
    descriptionEn: "An example that explains the use of for-loop and while-loop.",
    isExample: true,
    showsForkOrderNote: false,
    code:
`#include <stdio.h>
int main(void)
{
    int i;

    printf("Numbers using for-loop:\\n");
    for(i = 1; i <= 5; i++)
    {
        printf("%d ", i);
    }
    printf("\\n");

    printf("Numbers using while-loop:\\n");
    i = 1;
    while(i <= 5)
    {
        printf("%d ", i);
        i++;
    }
    printf("\\n");

    return 0;
}`,
    steps: [
      {
        highlight: [1],
        ar: "نُضمّن مكتبة stdio.h لاستخدام printf.",
        en: "Include stdio.h to use printf.",
        stateAr: "البرنامج لم يبدأ",
        stateEn: "Program has not started",
        output: ""
      },
      {
        highlight: [2],
        ar: "تبدأ الدالة main.",
        en: "The main function starts.",
        stateAr: "بدأ البرنامج",
        stateEn: "Program started",
        output: ""
      },
      {
        highlight: [4],
        ar: "يتم تعريف المتغير i ليستخدم كعداد للحلقات.",
        en: "Variable i is declared to be used as a loop counter.",
        stateAr: "تم تعريف i",
        stateEn: "i declared",
        output: ""
      },
      {
        highlight: [6],
        ar: "يطبع البرنامج عنوان حلقة for.",
        en: "The program prints the for-loop heading.",
        stateAr: "البرنامج يطبع العنوان",
        stateEn: "Program prints heading",
        output: "Numbers using for-loop:\n"
      },
      {
        highlight: [7],
        ar: "تبدأ حلقة for من i = 1 وتستمر حتى i <= 5.",
        en: "The for-loop starts at i = 1 and continues while i <= 5.",
        stateAr: "بدء حلقة for",
        stateEn: "Starting for-loop",
        output: "Numbers using for-loop:\n"
      },
      {
        highlight: [9],
        ar: "تطبع حلقة for الأرقام من 1 إلى 5.",
        en: "The for-loop prints the numbers from 1 to 5.",
        stateAr: "تنفيذ حلقة for",
        stateEn: "Executing for-loop",
        output: "Numbers using for-loop:\n1 2 3 4 5 "
      },
      {
        highlight: [11],
        ar: "يطبع البرنامج سطرًا جديدًا بعد انتهاء حلقة for.",
        en: "The program prints a newline after the for-loop ends.",
        stateAr: "انتهت حلقة for",
        stateEn: "For-loop ended",
        output: "Numbers using for-loop:\n1 2 3 4 5 \n"
      },
      {
        highlight: [13],
        ar: "يطبع البرنامج عنوان حلقة while.",
        en: "The program prints the while-loop heading.",
        stateAr: "البرنامج يطبع العنوان الثاني",
        stateEn: "Program prints second heading",
        output: "Numbers using for-loop:\n1 2 3 4 5 \nNumbers using while-loop:\n"
      },
      {
        highlight: [14],
        ar: "يتم إرجاع قيمة i إلى 1 قبل بدء while.",
        en: "i is reset to 1 before starting while.",
        stateAr: "i = 1",
        stateEn: "i = 1",
        output: "Numbers using for-loop:\n1 2 3 4 5 \nNumbers using while-loop:\n"
      },
      {
        highlight: [15],
        ar: "تبدأ حلقة while وتستمر ما دامت i <= 5.",
        en: "The while-loop starts and continues while i <= 5.",
        stateAr: "بدء حلقة while",
        stateEn: "Starting while-loop",
        output: "Numbers using for-loop:\n1 2 3 4 5 \nNumbers using while-loop:\n"
      },
      {
        highlight: [17],
        ar: "تطبع حلقة while قيمة i الحالية.",
        en: "The while-loop prints the current value of i.",
        stateAr: "تنفيذ while",
        stateEn: "Executing while",
        output: "Numbers using for-loop:\n1 2 3 4 5 \nNumbers using while-loop:\n1 2 3 4 5 "
      },
      {
        highlight: [18],
        ar: "تزيد i بمقدار 1 في كل دورة حتى لا تصبح الحلقة لا نهائية.",
        en: "i increases by 1 each iteration to avoid an infinite loop.",
        stateAr: "زيادة i",
        stateEn: "Incrementing i",
        output: "Numbers using for-loop:\n1 2 3 4 5 \nNumbers using while-loop:\n1 2 3 4 5 "
      },
      {
        highlight: [20],
        ar: "يطبع البرنامج سطرًا جديدًا بعد انتهاء while.",
        en: "The program prints a newline after while ends.",
        stateAr: "انتهت while",
        stateEn: "While-loop ended",
        output: "Numbers using for-loop:\n1 2 3 4 5 \nNumbers using while-loop:\n1 2 3 4 5 \n"
      },
      {
        highlight: [22],
        ar: "return 0 تعني أن البرنامج انتهى بنجاح.",
        en: "return 0 means the program ended successfully.",
        stateAr: "اكتمل التنفيذ",
        stateEn: "Execution complete",
        output: "Numbers using for-loop:\n1 2 3 4 5 \nNumbers using while-loop:\n1 2 3 4 5 \n"
      }
    ],
    fullOutput: "Numbers using for-loop:\n1 2 3 4 5 \nNumbers using while-loop:\n1 2 3 4 5"
  },

  /* =================== LAB 3 =================== */
  {
    id: "lab3_q51",
    lab: 3,
    qNum: "5.1",
    titleAr: "أول استخدام لـ fork()",
    titleEn: "First Use of fork()",
    descriptionAr: "برنامج يوضح أن fork() تنشئ عملية ابن، وبعدها يكمل الأب والابن من السطر التالي.",
    descriptionEn: "A program showing that fork() creates a child process, then both parent and child continue from the next line.",
    isExample: false,
    showsForkOrderNote: true,
    code:
`#include <stdio.h>
#include <unistd.h> /* contains fork prototype */
int main(void)
{
    printf("Hello World!\\n");
    fork();
    printf("I am after forking\\n");
    printf("\\tI am process %d.\\n", getpid());
}`,
    steps: [
      {
        highlight: [1],
        ar: "نُضمّن stdio.h لاستخدام printf.",
        en: "Include stdio.h to use printf.",
        stateAr: "البرنامج لم يبدأ",
        stateEn: "Program has not started",
        output: ""
      },
      {
        highlight: [2],
        ar: "نُضمّن unistd.h لأنها تحتوي على fork() و getpid().",
        en: "Include unistd.h because it contains fork() and getpid().",
        stateAr: "البرنامج لم يبدأ",
        stateEn: "Program has not started",
        output: ""
      },
      {
        highlight: [3],
        ar: "تبدأ الدالة main بعملية واحدة فقط وهي الأب.",
        en: "main starts with only one process, the parent.",
        stateAr: "الأب فقط — PID 1234",
        stateEn: "Parent only — PID 1234",
        output: ""
      },
      {
        highlight: [5],
        ar: "الأب يطبع Hello World قبل fork()، لذلك تظهر مرة واحدة فقط.",
        en: "The parent prints Hello World before fork(), so it appears only once.",
        stateAr: "الأب فقط يعمل",
        stateEn: "Only parent is running",
        output: "Hello World!\n"
      },
      {
        highlight: [6],
        ar: "يتم تنفيذ fork(). الأب يحصل على قيمة موجبة، والابن يحصل على 0.",
        en: "fork() is executed. The parent receives a positive value, and the child receives 0.",
        stateAr: "تم إنشاء الابن — الأب 1234، الابن 1235",
        stateEn: "Child created — Parent 1234, Child 1235",
        output: "Hello World!\n"
      },
      {
        highlight: [7],
        ar: "نبدأ بمسار الأب. الأب ينفذ أول سطر بعد fork() ويطبع I am after forking.",
        en: "We start with the parent path. The parent executes the first line after fork() and prints I am after forking.",
        stateAr: "الأب يعمل — fork() رجعت قيمة موجبة",
        stateEn: "Parent runs — fork() returned a positive value",
        output: "Hello World!\nI am after forking\n"
      },
      {
        highlight: [8],
        ar: "الأب ينفذ السطر التالي ويطبع PID الخاص به.",
        en: "The parent executes the next line and prints its own PID.",
        stateAr: "الأب يطبع PID",
        stateEn: "Parent prints PID",
        output: "Hello World!\nI am after forking\n\tI am process 1234.\n"
      },
      {
        highlight: [7],
        ar: "الآن نعرض مسار الابن. الابن يبدأ من نفس السطر الذي بعد fork() ويطبع I am after forking.",
        en: "Now we show the child path. The child starts from the same line after fork() and prints I am after forking.",
        stateAr: "الابن يعمل — fork() رجعت 0",
        stateEn: "Child runs — fork() returned 0",
        output: "Hello World!\nI am after forking\n\tI am process 1234.\nI am after forking\n"
      },
      {
        highlight: [8],
        ar: "الابن ينفذ السطر التالي ويطبع PID الخاص به.",
        en: "The child executes the next line and prints its own PID.",
        stateAr: "الابن يطبع PID",
        stateEn: "Child prints PID",
        output: "Hello World!\nI am after forking\n\tI am process 1234.\nI am after forking\n\tI am process 1235.\n"
      },
      {
        highlight: [9],
        ar: "تنتهي main في الأب والابن.",
        en: "main ends in both parent and child.",
        stateAr: "اكتمل التنفيذ",
        stateEn: "Execution complete",
        output: "Hello World!\nI am after forking\n\tI am process 1234.\nI am after forking\n\tI am process 1235.\n"
      }
    ],
    fullOutput: "Hello World!\nI am after forking\n\tI am process 1234.\nI am after forking\n\tI am process 1235."
  },

  {
    id: "lab3_q52",
    lab: 3,
    qNum: "5.2",
    titleAr: "fork() مع getpid()",
    titleEn: "fork() with getpid()",
    descriptionAr: "برنامج يستخدم قيمة fork() للتفريق بين الأب والابن.",
    descriptionEn: "A program that uses fork() return value to distinguish parent and child.",
    isExample: false,
    showsForkOrderNote: true,
    code:
`#include <stdio.h>
#include <unistd.h> /* contains fork prototype */
int main(void)
{
    int pid;
    printf("Hello World!\\n");
    printf("I am the parent process and pid is : %d .\\n",getpid());
    printf("Here i am before use of forking\\n");
    pid = fork();
    printf("Here I am just after forking\\n");
    if (pid == 0)
        printf("I am the child process and pid is :%d.\\n",getpid());
    else
        printf("I am the parent process and pid is: %d .\\n",getpid());
}`,
    steps: [
      {
        highlight: [1],
        ar: "نُضمّن stdio.h لاستخدام printf.",
        en: "Include stdio.h to use printf.",
        stateAr: "البرنامج لم يبدأ",
        stateEn: "Program has not started",
        output: ""
      },
      {
        highlight: [2],
        ar: "نُضمّن unistd.h لاستخدام fork() و getpid().",
        en: "Include unistd.h to use fork() and getpid().",
        stateAr: "البرنامج لم يبدأ",
        stateEn: "Program has not started",
        output: ""
      },
      {
        highlight: [5],
        ar: "يتم تعريف المتغير pid لتخزين قيمة fork().",
        en: "Variable pid is declared to store fork() return value.",
        stateAr: "الأب فقط — PID 1234",
        stateEn: "Parent only — PID 1234",
        output: ""
      },
      {
        highlight: [6],
        ar: "الأب يطبع Hello World قبل fork().",
        en: "The parent prints Hello World before fork().",
        stateAr: "الأب فقط يعمل",
        stateEn: "Only parent is running",
        output: "Hello World!\n"
      },
      {
        highlight: [7],
        ar: "الأب يطبع PID الخاص به باستخدام getpid().",
        en: "The parent prints its PID using getpid().",
        stateAr: "الأب PID 1234",
        stateEn: "Parent PID 1234",
        output: "Hello World!\nI am the parent process and pid is : 1234 .\n"
      },
      {
        highlight: [8],
        ar: "الأب يطبع رسالة قبل استخدام fork().",
        en: "The parent prints a message before using fork().",
        stateAr: "لم يتم إنشاء الابن بعد",
        stateEn: "Child has not been created yet",
        output: "Hello World!\nI am the parent process and pid is : 1234 .\nHere i am before use of forking\n"
      },
      {
        highlight: [9],
        ar: "يتم تنفيذ fork(). في الأب pid يصبح قيمة موجبة مثل 1235، وفي الابن pid يصبح 0.",
        en: "fork() is executed. In the parent, pid becomes a positive value such as 1235. In the child, pid becomes 0.",
        stateAr: "تم إنشاء الابن — الأب 1234، الابن 1235",
        stateEn: "Child created — Parent 1234, Child 1235",
        output: "Hello World!\nI am the parent process and pid is : 1234 .\nHere i am before use of forking\n"
      },
      {
        highlight: [10],
        ar: "نبدأ بمسار الأب. الأب ينفذ السطر بعد fork() ويطبع الرسالة.",
        en: "We start with the parent path. The parent executes the line after fork() and prints the message.",
        stateAr: "الأب يعمل أولًا — pid = 1235",
        stateEn: "Parent runs first — pid = 1235",
        output: "Hello World!\nI am the parent process and pid is : 1234 .\nHere i am before use of forking\nHere I am just after forking\n"
      },
      {
        highlight: [11],
        ar: "الأب يفحص if (pid == 0). الشرط غير صحيح لأن pid عند الأب موجب.",
        en: "The parent checks if (pid == 0). The condition is false because the parent's pid is positive.",
        stateAr: "الأب لا يدخل if",
        stateEn: "Parent does not enter if",
        output: "Hello World!\nI am the parent process and pid is : 1234 .\nHere i am before use of forking\nHere I am just after forking\n"
      },
      {
        highlight: [13],
        ar: "الأب ينتقل إلى else.",
        en: "The parent moves to else.",
        stateAr: "الأب يدخل else",
        stateEn: "Parent enters else",
        output: "Hello World!\nI am the parent process and pid is : 1234 .\nHere i am before use of forking\nHere I am just after forking\n"
      },
      {
        highlight: [14],
        ar: "الأب يطبع رسالة أنه العملية الأب مع PID الخاص به.",
        en: "The parent prints that it is the parent process with its own PID.",
        stateAr: "الأب يطبع PID",
        stateEn: "Parent prints PID",
        output: "Hello World!\nI am the parent process and pid is : 1234 .\nHere i am before use of forking\nHere I am just after forking\nI am the parent process and pid is: 1234 .\n"
      },
      {
        highlight: [10],
        ar: "الآن نعرض مسار الابن. الابن يبدأ من السطر بعد fork() ويطبع الرسالة.",
        en: "Now we show the child path. The child starts from the line after fork() and prints the message.",
        stateAr: "الابن يعمل — pid = 0",
        stateEn: "Child runs — pid = 0",
        output: "Hello World!\nI am the parent process and pid is : 1234 .\nHere i am before use of forking\nHere I am just after forking\nI am the parent process and pid is: 1234 .\nHere I am just after forking\n"
      },
      {
        highlight: [11],
        ar: "الابن يفحص if (pid == 0). الشرط صحيح لأن pid عند الابن يساوي 0.",
        en: "The child checks if (pid == 0). The condition is true because the child's pid equals 0.",
        stateAr: "الابن يدخل if",
        stateEn: "Child enters if",
        output: "Hello World!\nI am the parent process and pid is : 1234 .\nHere i am before use of forking\nHere I am just after forking\nI am the parent process and pid is: 1234 .\nHere I am just after forking\n"
      },
      {
        highlight: [12],
        ar: "الابن يطبع رسالة أنه العملية الابن مع PID الخاص به.",
        en: "The child prints that it is the child process with its own PID.",
        stateAr: "الابن يطبع PID",
        stateEn: "Child prints PID",
        output: "Hello World!\nI am the parent process and pid is : 1234 .\nHere i am before use of forking\nHere I am just after forking\nI am the parent process and pid is: 1234 .\nHere I am just after forking\nI am the child process and pid is :1235.\n"
      },
      {
        highlight: [15],
        ar: "تنتهي main في الأب والابن.",
        en: "main ends in both parent and child.",
        stateAr: "اكتمل التنفيذ",
        stateEn: "Execution complete",
        output: "Hello World!\nI am the parent process and pid is : 1234 .\nHere i am before use of forking\nHere I am just after forking\nI am the parent process and pid is: 1234 .\nHere I am just after forking\nI am the child process and pid is :1235.\n"
      }
    ],
    fullOutput: "Hello World!\nI am the parent process and pid is : 1234 .\nHere i am before use of forking\nHere I am just after forking\nI am the parent process and pid is: 1234 .\nHere I am just after forking\nI am the child process and pid is :1235."
  },

  {
    id: "lab3_q53",
    lab: 3,
    qNum: "5.3",
    titleAr: "استخدام fork() أكثر من مرة",
    titleEn: "Using fork() More Than Once",
    descriptionAr: "برنامج يستخدم fork() مرتين، وكل fork() تضاعف عدد العمليات.",
    descriptionEn: "A program that uses fork() twice, where each fork() doubles the number of processes.",
    isExample: false,
    showsForkOrderNote: true,
    code:
`#include <stdio.h>
#include <unistd.h> /* contains fork prototype */
main(void)
{
    printf("Here I am just before first forking statement\\n");
    fork();
    printf("Here I am just after first forking statement\\n");
    fork();
    printf("Here I am just after second forking statement\\n");
    printf("\\t\\tHello World from process %d!\\n", getpid());
}`,
    steps: [
      {
        highlight: [1],
        ar: "نُضمّن stdio.h لاستخدام printf.",
        en: "Include stdio.h to use printf.",
        stateAr: "البرنامج لم يبدأ",
        stateEn: "Program has not started",
        output: ""
      },
      {
        highlight: [2],
        ar: "نُضمّن unistd.h لاستخدام fork() و getpid().",
        en: "Include unistd.h to use fork() and getpid().",
        stateAr: "البرنامج لم يبدأ",
        stateEn: "Program has not started",
        output: ""
      },
      {
        highlight: [3],
        ar: "تبدأ main بعملية واحدة فقط.",
        en: "main starts with one process only.",
        stateAr: "عملية واحدة — P1000",
        stateEn: "One process — P1000",
        output: ""
      },
      {
        highlight: [5],
        ar: "قبل أول fork() توجد عملية واحدة فقط، لذلك يطبع هذا السطر مرة واحدة.",
        en: "Before the first fork(), only one process exists, so this line prints once.",
        stateAr: "P1000 فقط",
        stateEn: "Only P1000",
        output: "Here I am just before first forking statement\n"
      },
      {
        highlight: [6],
        ar: "يتم تنفيذ أول fork(). الأب P1000 يحصل على قيمة موجبة، والابن P1001 يحصل على 0.",
        en: "The first fork() is executed. Parent P1000 gets a positive value, and child P1001 gets 0.",
        stateAr: "تم إنشاء P1001",
        stateEn: "P1001 created",
        output: "Here I am just before first forking statement\n"
      },
      {
        highlight: [7],
        ar: "نبدأ بمسار P1000. يطبع السطر بعد أول fork().",
        en: "We start with P1000 path. It prints the line after the first fork().",
        stateAr: "P1000 يعمل",
        stateEn: "P1000 running",
        output: "Here I am just before first forking statement\nHere I am just after first forking statement\n"
      },
      {
        highlight: [8],
        ar: "P1000 ينفذ ثاني fork()، فينشئ P1002.",
        en: "P1000 executes the second fork(), creating P1002.",
        stateAr: "P1000 أنشأ P1002",
        stateEn: "P1000 created P1002",
        output: "Here I am just before first forking statement\nHere I am just after first forking statement\n"
      },
      {
        highlight: [9],
        ar: "P1000 يكمل بعد ثاني fork() ويطبع رسالة after second forking.",
        en: "P1000 continues after the second fork() and prints the after second forking message.",
        stateAr: "P1000 يكمل التنفيذ",
        stateEn: "P1000 continues execution",
        output: "Here I am just before first forking statement\nHere I am just after first forking statement\nHere I am just after second forking statement\n"
      },
      {
        highlight: [10],
        ar: "P1000 يطبع Hello World مع PID الخاص به.",
        en: "P1000 prints Hello World with its own PID.",
        stateAr: "P1000 يطبع PID",
        stateEn: "P1000 prints PID",
        output: "Here I am just before first forking statement\nHere I am just after first forking statement\nHere I am just after second forking statement\n\t\tHello World from process 1000!\n"
      },
      {
        highlight: [9],
        ar: "الآن نعرض P1002. يبدأ من السطر بعد ثاني fork() ويطبع رسالة after second forking.",
        en: "Now we show P1002. It starts from the line after the second fork() and prints the after second forking message.",
        stateAr: "P1002 يعمل",
        stateEn: "P1002 running",
        output: "Here I am just before first forking statement\nHere I am just after first forking statement\nHere I am just after second forking statement\n\t\tHello World from process 1000!\nHere I am just after second forking statement\n"
      },
      {
        highlight: [10],
        ar: "P1002 يطبع Hello World مع PID الخاص به.",
        en: "P1002 prints Hello World with its own PID.",
        stateAr: "P1002 يطبع PID",
        stateEn: "P1002 prints PID",
        output: "Here I am just before first forking statement\nHere I am just after first forking statement\nHere I am just after second forking statement\n\t\tHello World from process 1000!\nHere I am just after second forking statement\n\t\tHello World from process 1002!\n"
      },
      {
        highlight: [7],
        ar: "الآن نعرض P1001، وهو الابن الناتج من أول fork(). يبدأ من السطر بعد أول fork().",
        en: "Now we show P1001, the child created by the first fork(). It starts from the line after the first fork().",
        stateAr: "P1001 يعمل",
        stateEn: "P1001 running",
        output: "Here I am just before first forking statement\nHere I am just after first forking statement\nHere I am just after second forking statement\n\t\tHello World from process 1000!\nHere I am just after second forking statement\n\t\tHello World from process 1002!\nHere I am just after first forking statement\n"
      },
      {
        highlight: [8],
        ar: "P1001 ينفذ ثاني fork()، فينشئ P1003.",
        en: "P1001 executes the second fork(), creating P1003.",
        stateAr: "P1001 أنشأ P1003",
        stateEn: "P1001 created P1003",
        output: "Here I am just before first forking statement\nHere I am just after first forking statement\nHere I am just after second forking statement\n\t\tHello World from process 1000!\nHere I am just after second forking statement\n\t\tHello World from process 1002!\nHere I am just after first forking statement\n"
      },
      {
        highlight: [9],
        ar: "P1001 يكمل بعد ثاني fork() ويطبع رسالة after second forking.",
        en: "P1001 continues after the second fork() and prints the after second forking message.",
        stateAr: "P1001 يكمل التنفيذ",
        stateEn: "P1001 continues execution",
        output: "Here I am just before first forking statement\nHere I am just after first forking statement\nHere I am just after second forking statement\n\t\tHello World from process 1000!\nHere I am just after second forking statement\n\t\tHello World from process 1002!\nHere I am just after first forking statement\nHere I am just after second forking statement\n"
      },
      {
        highlight: [10],
        ar: "P1001 يطبع Hello World مع PID الخاص به.",
        en: "P1001 prints Hello World with its own PID.",
        stateAr: "P1001 يطبع PID",
        stateEn: "P1001 prints PID",
        output: "Here I am just before first forking statement\nHere I am just after first forking statement\nHere I am just after second forking statement\n\t\tHello World from process 1000!\nHere I am just after second forking statement\n\t\tHello World from process 1002!\nHere I am just after first forking statement\nHere I am just after second forking statement\n\t\tHello World from process 1001!\n"
      },
      {
        highlight: [9],
        ar: "أخيرًا نعرض P1003. يبدأ من السطر بعد ثاني fork() داخل P1001.",
        en: "Finally, we show P1003. It starts from the line after the second fork() inside P1001.",
        stateAr: "P1003 يعمل",
        stateEn: "P1003 running",
        output: "Here I am just before first forking statement\nHere I am just after first forking statement\nHere I am just after second forking statement\n\t\tHello World from process 1000!\nHere I am just after second forking statement\n\t\tHello World from process 1002!\nHere I am just after first forking statement\nHere I am just after second forking statement\n\t\tHello World from process 1001!\nHere I am just after second forking statement\n"
      },
      {
        highlight: [10],
        ar: "P1003 يطبع Hello World مع PID الخاص به.",
        en: "P1003 prints Hello World with its own PID.",
        stateAr: "P1003 يطبع PID",
        stateEn: "P1003 prints PID",
        output: "Here I am just before first forking statement\nHere I am just after first forking statement\nHere I am just after second forking statement\n\t\tHello World from process 1000!\nHere I am just after second forking statement\n\t\tHello World from process 1002!\nHere I am just after first forking statement\nHere I am just after second forking statement\n\t\tHello World from process 1001!\nHere I am just after second forking statement\n\t\tHello World from process 1003!\n"
      },
      {
        highlight: [11],
        ar: "تنتهي main في جميع العمليات الأربع.",
        en: "main ends in all four processes.",
        stateAr: "اكتمل التنفيذ — 4 عمليات",
        stateEn: "Execution complete — 4 processes",
        output: "Here I am just before first forking statement\nHere I am just after first forking statement\nHere I am just after second forking statement\n\t\tHello World from process 1000!\nHere I am just after second forking statement\n\t\tHello World from process 1002!\nHere I am just after first forking statement\nHere I am just after second forking statement\n\t\tHello World from process 1001!\nHere I am just after second forking statement\n\t\tHello World from process 1003!\n"
      }
    ],
    fullOutput: "Here I am just before first forking statement\nHere I am just after first forking statement\nHere I am just after second forking statement\n\t\tHello World from process 1000!\nHere I am just after second forking statement\n\t\tHello World from process 1002!\nHere I am just after first forking statement\nHere I am just after second forking statement\n\t\tHello World from process 1001!\nHere I am just after second forking statement\n\t\tHello World from process 1003!"
  },

  {
    id: "lab3_q54",
    lab: 3,
    qNum: "5.4",
    titleAr: "استخدام perror()",
    titleEn: "Using perror()",
    descriptionAr: "برنامج يوضح فحص خطأ fork() باستخدام perror() و exit().",
    descriptionEn: "A program demonstrating fork() error checking using perror() and exit().",
    isExample: false,
    showsForkOrderNote: true,
    code:
`#include <stdio.h>
int main(void)
{
    int pid;
    int status;
    printf("Hello World!\\n");
    pid = fork();
    if (pid < 0) /* check for error in fork */
    {
        perror("bad fork");
        exit(1);
    }
    if (pid == 0)
        printf("I am the child process.\\n");
    else
        printf("I am the parent process.\\n");
}`,
    steps: [
      {
        highlight: [1],
        ar: "نُضمّن stdio.h لاستخدام printf و perror.",
        en: "Include stdio.h to use printf and perror.",
        stateAr: "البرنامج لم يبدأ",
        stateEn: "Program has not started",
        output: ""
      },
      {
        highlight: [4],
        ar: "يتم تعريف pid لتخزين قيمة fork().",
        en: "pid is declared to store fork() return value.",
        stateAr: "الأب فقط — PID 1234",
        stateEn: "Parent only — PID 1234",
        output: ""
      },
      {
        highlight: [5],
        ar: "يتم تعريف status، لكنه غير مستخدم فعليًا في هذا الكود.",
        en: "status is declared, but it is not actually used in this code.",
        stateAr: "تم تعريف المتغيرات",
        stateEn: "Variables declared",
        output: ""
      },
      {
        highlight: [6],
        ar: "الأب يطبع Hello World قبل fork().",
        en: "The parent prints Hello World before fork().",
        stateAr: "الأب فقط يعمل",
        stateEn: "Only parent is running",
        output: "Hello World!\n"
      },
      {
        highlight: [7],
        ar: "يتم تنفيذ fork(). نفترض أنها نجحت: الأب يحصل على قيمة موجبة، والابن يحصل على 0.",
        en: "fork() is executed. We assume it succeeds: the parent gets a positive value, and the child gets 0.",
        stateAr: "تم إنشاء الابن",
        stateEn: "Child created",
        output: "Hello World!\n"
      },
      {
        highlight: [8],
        ar: "يفحص البرنامج هل pid < 0. بما أننا نفترض نجاح fork() فالشرط غير صحيح.",
        en: "The program checks whether pid < 0. Since we assume fork() succeeded, the condition is false.",
        stateAr: "لا يوجد خطأ في fork()",
        stateEn: "No fork() error",
        output: "Hello World!\n"
      },
      {
        highlight: [13],
        ar: "نبدأ بمسار الأب. عند الأب pid لا يساوي 0، لذلك لا يدخل if.",
        en: "We start with the parent path. In the parent, pid is not 0, so it does not enter if.",
        stateAr: "الأب لا يدخل if",
        stateEn: "Parent does not enter if",
        output: "Hello World!\n"
      },
      {
        highlight: [15],
        ar: "الأب ينتقل إلى else.",
        en: "The parent moves to else.",
        stateAr: "الأب يدخل else",
        stateEn: "Parent enters else",
        output: "Hello World!\n"
      },
      {
        highlight: [16],
        ar: "الأب يطبع I am the parent process.",
        en: "The parent prints I am the parent process.",
        stateAr: "الأب يطبع",
        stateEn: "Parent prints",
        output: "Hello World!\nI am the parent process.\n"
      },
      {
        highlight: [13],
        ar: "الآن نعرض مسار الابن. عند الابن pid يساوي 0، لذلك يدخل if.",
        en: "Now we show the child path. In the child, pid equals 0, so it enters if.",
        stateAr: "الابن يدخل if",
        stateEn: "Child enters if",
        output: "Hello World!\nI am the parent process.\n"
      },
      {
        highlight: [14],
        ar: "الابن يطبع I am the child process.",
        en: "The child prints I am the child process.",
        stateAr: "الابن يطبع",
        stateEn: "Child prints",
        output: "Hello World!\nI am the parent process.\nI am the child process.\n"
      },
      {
        highlight: [17],
        ar: "تنتهي main في الأب والابن.",
        en: "main ends in both parent and child.",
        stateAr: "اكتمل التنفيذ",
        stateEn: "Execution complete",
        output: "Hello World!\nI am the parent process.\nI am the child process.\n"
      }
    ],
    fullOutput: "Hello World!\nI am the parent process.\nI am the child process."
  },

  /* =================== LAB 4 =================== */
  {
    id: "lab4_q41",
    lab: 4,
    qNum: "4.1",
    titleAr: "استخدام getpid() مع fork()",
    titleEn: "Using getpid() with fork()",
    descriptionAr: "برنامج يوضح PID لكل من الأب والابن بعد fork().",
    descriptionEn: "A program showing the PID of both parent and child after fork().",
    isExample: false,
    showsForkOrderNote: true,
    code:
`#include <stdio.h>
#include <unistd.h>
#include <stdlib.h>
#include <sys/wait.h>
main()
{
    int pid;
    printf("%d: I am the parent. Remember my number!\\n", getpid());
    printf("%d: I am now going to fork ... \\n", getpid());
    pid = fork();
    if (pid != 0)
    {
        /* the parent will execute this code */
        printf("Hello! I am the parent process %d\\n", getpid());
    }
    else /* forkresult == 0 */
    {
        /* the child will execute this code */
        printf("Hi! I am the child.%d \\n", getpid());
    }
    printf("Like father like son. %d\\n", getpid());
}`,
    steps: [
      {
        highlight: [1],
        ar: "نُضمّن stdio.h لاستخدام printf.",
        en: "Include stdio.h to use printf.",
        stateAr: "البرنامج لم يبدأ",
        stateEn: "Program has not started",
        output: ""
      },
      {
        highlight: [2],
        ar: "نُضمّن unistd.h لاستخدام fork() و getpid().",
        en: "Include unistd.h to use fork() and getpid().",
        stateAr: "البرنامج لم يبدأ",
        stateEn: "Program has not started",
        output: ""
      },
      {
        highlight: [7],
        ar: "يتم تعريف pid لتخزين قيمة fork().",
        en: "pid is declared to store fork() return value.",
        stateAr: "الأب فقط — PID 1234",
        stateEn: "Parent only — PID 1234",
        output: ""
      },
      {
        highlight: [8],
        ar: "الأب يطبع PID الخاص به قبل fork().",
        en: "The parent prints its PID before fork().",
        stateAr: "الأب فقط يعمل",
        stateEn: "Only parent is running",
        output: "1234: I am the parent. Remember my number!\n"
      },
      {
        highlight: [9],
        ar: "الأب يطبع أنه سيقوم بتنفيذ fork().",
        en: "The parent prints that it is going to execute fork().",
        stateAr: "لم يتم إنشاء الابن بعد",
        stateEn: "Child has not been created yet",
        output: "1234: I am the parent. Remember my number!\n1234: I am now going to fork ... \n"
      },
      {
        highlight: [10],
        ar: "يتم تنفيذ fork(). الأب يحصل على قيمة موجبة، والابن يحصل على 0.",
        en: "fork() is executed. The parent gets a positive value, and the child gets 0.",
        stateAr: "تم إنشاء الابن — الأب 1234، الابن 1235",
        stateEn: "Child created — Parent 1234, Child 1235",
        output: "1234: I am the parent. Remember my number!\n1234: I am now going to fork ... \n"
      },
      {
        highlight: [11],
        ar: "نبدأ بمسار الأب. عند الأب pid لا يساوي 0، لذلك يدخل if.",
        en: "We start with the parent path. In the parent, pid is not 0, so it enters if.",
        stateAr: "الأب يدخل if",
        stateEn: "Parent enters if",
        output: "1234: I am the parent. Remember my number!\n1234: I am now going to fork ... \n"
      },
      {
        highlight: [14],
        ar: "الأب يطبع رسالة أنه العملية الأب مع PID الخاص به.",
        en: "The parent prints that it is the parent process with its own PID.",
        stateAr: "الأب يطبع",
        stateEn: "Parent prints",
        output: "1234: I am the parent. Remember my number!\n1234: I am now going to fork ... \nHello! I am the parent process 1234\n"
      },
      {
        highlight: [20],
        ar: "الأب ينفذ السطر المشترك خارج if و else، ويطبع Like father like son مع PID الخاص به.",
        en: "The parent executes the shared line outside if and else, printing Like father like son with its PID.",
        stateAr: "الأب يطبع السطر المشترك",
        stateEn: "Parent prints shared line",
        output: "1234: I am the parent. Remember my number!\n1234: I am now going to fork ... \nHello! I am the parent process 1234\nLike father like son. 1234\n"
      },
      {
        highlight: [11],
        ar: "الآن نعرض مسار الابن. عند الابن pid يساوي 0، لذلك لا يدخل if.",
        en: "Now we show the child path. In the child, pid equals 0, so it does not enter if.",
        stateAr: "الابن لا يدخل if",
        stateEn: "Child does not enter if",
        output: "1234: I am the parent. Remember my number!\n1234: I am now going to fork ... \nHello! I am the parent process 1234\nLike father like son. 1234\n"
      },
      {
        highlight: [16],
        ar: "الابن ينتقل إلى else لأن pid عنده يساوي 0.",
        en: "The child moves to else because its pid equals 0.",
        stateAr: "الابن يدخل else",
        stateEn: "Child enters else",
        output: "1234: I am the parent. Remember my number!\n1234: I am now going to fork ... \nHello! I am the parent process 1234\nLike father like son. 1234\n"
      },
      {
        highlight: [19],
        ar: "الابن يطبع رسالة أنه العملية الابن مع PID الخاص به.",
        en: "The child prints that it is the child process with its own PID.",
        stateAr: "الابن يطبع",
        stateEn: "Child prints",
        output: "1234: I am the parent. Remember my number!\n1234: I am now going to fork ... \nHello! I am the parent process 1234\nLike father like son. 1234\nHi! I am the child.1235 \n"
      },
      {
        highlight: [20],
        ar: "الابن ينفذ السطر المشترك خارج if و else، ويطبع Like father like son مع PID الخاص به.",
        en: "The child executes the shared line outside if and else, printing Like father like son with its PID.",
        stateAr: "الابن يطبع السطر المشترك",
        stateEn: "Child prints shared line",
        output: "1234: I am the parent. Remember my number!\n1234: I am now going to fork ... \nHello! I am the parent process 1234\nLike father like son. 1234\nHi! I am the child.1235 \nLike father like son. 1235\n"
      },
      {
        highlight: [21],
        ar: "تنتهي main في الأب والابن.",
        en: "main ends in both parent and child.",
        stateAr: "اكتمل التنفيذ",
        stateEn: "Execution complete",
        output: "1234: I am the parent. Remember my number!\n1234: I am now going to fork ... \nHello! I am the parent process 1234\nLike father like son. 1234\nHi! I am the child.1235 \nLike father like son. 1235\n"
      }
    ],
    fullOutput: "1234: I am the parent. Remember my number!\n1234: I am now going to fork ... \nHello! I am the parent process 1234\nLike father like son. 1234\nHi! I am the child.1235 \nLike father like son. 1235"
  },

  {
    id: "lab4_q42",
    lab: 4,
    qNum: "4.2",
    titleAr: "getpid() و getppid() معًا",
    titleEn: "getpid() and getppid() Together",
    descriptionAr: "برنامج يوضح الفرق بين PID للعملية الحالية و PPID للعملية الأب.",
    descriptionEn: "A program showing the difference between the current process PID and the parent process PPID.",
    isExample: false,
    showsForkOrderNote: true,
    code:
`#include <stdio.h>
main()
{
    int pid;
    printf("I'am the original process with PID %d and PPID %d.\\n", getpid(), getppid());
    pid = fork(); /* Duplicate. Child and parent continue from here */
    if (pid != 0) /* pid is non-zero, so I must be the parent */
    {
        printf("I'am the parent with PID %d and PPID %d.\\n", getpid(), getppid());
    }
    else /* pid is zero, so I must be the child */
    {
        printf("I'm the child with PID %d and PPID %d.\\n", getpid(), getppid());
    }
}`,
    steps: [
      {
        highlight: [1],
        ar: "نُضمّن stdio.h لاستخدام printf.",
        en: "Include stdio.h to use printf.",
        stateAr: "البرنامج لم يبدأ",
        stateEn: "Program has not started",
        output: ""
      },
      {
        highlight: [4],
        ar: "يتم تعريف pid لتخزين قيمة fork().",
        en: "pid is declared to store fork() return value.",
        stateAr: "عملية واحدة — PID 1234، PPID 1000",
        stateEn: "One process — PID 1234, PPID 1000",
        output: ""
      },
      {
        highlight: [5],
        ar: "العملية الأصلية تطبع PID الخاص بها و PPID الخاص بالعملية التي شغّلتها.",
        en: "The original process prints its PID and the PPID of the process that started it.",
        stateAr: "الأب الأصلي يعمل",
        stateEn: "Original parent running",
        output: "I'am the original process with PID 1234 and PPID 1000.\n"
      },
      {
        highlight: [6],
        ar: "يتم تنفيذ fork(). الأب يحصل على قيمة موجبة، والابن يحصل على 0.",
        en: "fork() is executed. The parent gets a positive value, and the child gets 0.",
        stateAr: "تم إنشاء الابن — PID الابن 1235",
        stateEn: "Child created — Child PID 1235",
        output: "I'am the original process with PID 1234 and PPID 1000.\n"
      },
      {
        highlight: [7],
        ar: "نبدأ بمسار الأب. عند الأب pid لا يساوي 0، لذلك يدخل if.",
        en: "We start with the parent path. In the parent, pid is not 0, so it enters if.",
        stateAr: "الأب يدخل if",
        stateEn: "Parent enters if",
        output: "I'am the original process with PID 1234 and PPID 1000.\n"
      },
      {
        highlight: [9],
        ar: "الأب يطبع PID الخاص به و PPID الخاص به.",
        en: "The parent prints its PID and PPID.",
        stateAr: "الأب يطبع PID و PPID",
        stateEn: "Parent prints PID and PPID",
        output: "I'am the original process with PID 1234 and PPID 1000.\nI'am the parent with PID 1234 and PPID 1000.\n"
      },
      {
        highlight: [7],
        ar: "الآن نعرض مسار الابن. عند الابن pid يساوي 0، لذلك لا يدخل if.",
        en: "Now we show the child path. In the child, pid equals 0, so it does not enter if.",
        stateAr: "الابن لا يدخل if",
        stateEn: "Child does not enter if",
        output: "I'am the original process with PID 1234 and PPID 1000.\nI'am the parent with PID 1234 and PPID 1000.\n"
      },
      {
        highlight: [11],
        ar: "الابن ينتقل إلى else لأن pid عنده يساوي 0.",
        en: "The child moves to else because its pid equals 0.",
        stateAr: "الابن يدخل else",
        stateEn: "Child enters else",
        output: "I'am the original process with PID 1234 and PPID 1000.\nI'am the parent with PID 1234 and PPID 1000.\n"
      },
      {
        highlight: [13],
        ar: "الابن يطبع PID الخاص به و PPID، حيث يكون PPID هو PID الأب.",
        en: "The child prints its PID and PPID, where PPID is the parent's PID.",
        stateAr: "الابن يطبع PID و PPID",
        stateEn: "Child prints PID and PPID",
        output: "I'am the original process with PID 1234 and PPID 1000.\nI'am the parent with PID 1234 and PPID 1000.\nI'm the child with PID 1235 and PPID 1234.\n"
      },
      {
        highlight: [15],
        ar: "تنتهي main في الأب والابن.",
        en: "main ends in both parent and child.",
        stateAr: "اكتمل التنفيذ",
        stateEn: "Execution complete",
        output: "I'am the original process with PID 1234 and PPID 1000.\nI'am the parent with PID 1234 and PPID 1000.\nI'm the child with PID 1235 and PPID 1234.\n"
      }
    ],
    fullOutput: "I'am the original process with PID 1234 and PPID 1000.\nI'am the parent with PID 1234 and PPID 1000.\nI'm the child with PID 1235 and PPID 1234."
  },

  {
    id: "lab4_q43",
    lab: 4,
    qNum: "4.3",
    titleAr: "استخدام exit() و sleep()",
    titleEn: "Using exit() and sleep()",
    descriptionAr: "برنامج يوضح أن الأب ينام 5 ثواني، بينما الابن يطبع أولًا، ثم الأب يكمل وينهي نفسه باستخدام exit().",
    descriptionEn: "A program showing that the parent sleeps for 5 seconds while the child prints first, then the parent continues and terminates using exit().",
    isExample: false,
    showsForkOrderNote: true,
    code:
`#include <stdio.h>
main()
{
    int pid;
    pid = fork();
    if (pid != 0) /* pid is non-zero, so I must be the parent */
    {
        sleep(5); /* stop executing for 5 seconds */
        printf("I am in parent block after sleep \\n");
        exit(42); /* exit with any number */
        printf("I am in parent block after executing exit() command ");
    }
    else /* pid is zero, so I must be the child */
    {
        printf("Helloooo! I am in child block \\n");
        printf("I am the child process \\n");
    }
}`,
    steps: [
      {
        highlight: [1],
        ar: "نُضمّن stdio.h لاستخدام printf.",
        en: "Include stdio.h to use printf.",
        stateAr: "البرنامج لم يبدأ",
        stateEn: "Program has not started",
        output: ""
      },
      {
        highlight: [4],
        ar: "يتم تعريف pid لتخزين قيمة fork().",
        en: "pid is declared to store fork() return value.",
        stateAr: "عملية واحدة — الأب 1234",
        stateEn: "One process — Parent 1234",
        output: ""
      },
      {
        highlight: [5],
        ar: "يتم تنفيذ fork(). الأب يحصل على قيمة موجبة، والابن يحصل على 0.",
        en: "fork() is executed. The parent gets a positive value, and the child gets 0.",
        stateAr: "تم إنشاء الابن — 1235",
        stateEn: "Child created — 1235",
        output: ""
      },
      {
        highlight: [6],
        ar: "الأب يدخل if لأن pid عنده لا يساوي 0.",
        en: "The parent enters if because its pid is not 0.",
        stateAr: "الأب يدخل if",
        stateEn: "Parent enters if",
        output: ""
      },
      {
        highlight: [8],
        ar: "الأب ينفذ sleep(5)، لذلك يتوقف 5 ثواني. خلال هذا الوقت يعمل الابن.",
        en: "The parent executes sleep(5), so it pauses for 5 seconds. During this time, the child runs.",
        stateAr: "الأب نائم، الابن سيعمل",
        stateEn: "Parent sleeping, child will run",
        output: ""
      },
      {
        highlight: [13],
        ar: "الابن لا يدخل if، بل ينتقل إلى else لأن pid عنده يساوي 0.",
        en: "The child does not enter if; it moves to else because its pid equals 0.",
        stateAr: "الابن يدخل else",
        stateEn: "Child enters else",
        output: ""
      },
      {
        highlight: [15],
        ar: "الابن يطبع أول رسالة.",
        en: "The child prints the first message.",
        stateAr: "الابن يطبع",
        stateEn: "Child prints",
        output: "Helloooo! I am in child block \n"
      },
      {
        highlight: [16],
        ar: "الابن يطبع الرسالة الثانية.",
        en: "The child prints the second message.",
        stateAr: "الابن يطبع",
        stateEn: "Child prints",
        output: "Helloooo! I am in child block \nI am the child process \n"
      },
      {
        highlight: [17],
        ar: "ينتهي مسار الابن.",
        en: "The child path ends.",
        stateAr: "انتهى الابن",
        stateEn: "Child finished",
        output: "Helloooo! I am in child block \nI am the child process \n"
      },
      {
        highlight: [9],
        ar: "بعد انتهاء sleep، الأب يكمل ويطبع رسالة بعد النوم.",
        en: "After sleep ends, the parent continues and prints the message after sleep.",
        stateAr: "الأب استيقظ ويطبع",
        stateEn: "Parent woke up and prints",
        output: "Helloooo! I am in child block \nI am the child process \nI am in parent block after sleep \n"
      },
      {
        highlight: [10],
        ar: "الأب ينفذ exit(42)، فتنتهي عملية الأب مباشرة.",
        en: "The parent executes exit(42), so the parent process terminates immediately.",
        stateAr: "الأب انتهى باستخدام exit(42)",
        stateEn: "Parent terminated using exit(42)",
        output: "Helloooo! I am in child block \nI am the child process \nI am in parent block after sleep \n"
      },
      {
        highlight: [11],
        ar: "هذا السطر لن يُنفذ أبدًا لأنه يأتي بعد exit().",
        en: "This line will never execute because it comes after exit().",
        stateAr: "سطر غير قابل للوصول",
        stateEn: "Unreachable line",
        output: "Helloooo! I am in child block \nI am the child process \nI am in parent block after sleep \n"
      }
    ],
    fullOutput: "Helloooo! I am in child block \nI am the child process \nI am in parent block after sleep "
  }
];

/* ---------------------------------------------------------------------
   4. STATE
   --------------------------------------------------------------------- */
const state = {
  lang: "ar",
  theme: "light",
  currentLab: 2,
  currentQuestionId: "lab2_q41",
  currentStep: 0,
  fullOutputVisible: false
};

/* ---------------------------------------------------------------------
   5. DOM REFERENCES
   --------------------------------------------------------------------- */
const $ = (id) => document.getElementById(id);

const dom = {
  html: document.documentElement,
  body: document.body,
  pageTitle: document.querySelector("title"),
  siteTitle: null,
  siteSubtitle: null,
  langBtn: null,
  themeBtn: null,
  navButtons: null,
  questionList: null,
  questionTitle: null,
  questionDesc: null,
  exampleBadge: null,
  codeBlock: null,
  copyCodeBtn: null,
  prevBtn: null,
  nextBtn: null,
  restartBtn: null,
  fullOutputBtn: null,
  stepCounter: null,
  explanationTitle: null,
  explanationText: null,
  processStateTitle: null,
  processStateText: null,
  stepOutputTitle: null,
  stepOutput: null,
  fullOutputSection: null,
  fullOutputTitle: null,
  fullOutputBox: null,
  fullOutputNote: null,
  assumptionBox: null,
  assumptionTitle: null,
  assumptionText: null,
  defsContainer: null,
  defsTitle: null,
  defsSubtitle: null,
  introText: null
};

/* ---------------------------------------------------------------------
   6. INITIALIZATION
   --------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  dom.siteTitle = $("siteTitle");
  dom.siteSubtitle = $("siteSubtitle");
  dom.langBtn = $("langBtn");
  dom.themeBtn = $("themeBtn");
  dom.navButtons = document.querySelectorAll(".nav-btn");
  dom.questionList = $("questionList");
  dom.questionTitle = $("questionTitle");
  dom.questionDesc = $("questionDesc");
  dom.exampleBadge = $("exampleBadge");
  dom.codeBlock = $("codeBlock");
  dom.copyCodeBtn = $("copyCodeBtn");
  dom.prevBtn = $("prevBtn");
  dom.nextBtn = $("nextBtn");
  dom.restartBtn = $("restartBtn");
  dom.fullOutputBtn = $("fullOutputBtn");
  dom.stepCounter = $("stepCounter");
  dom.explanationTitle = $("explanationTitle");
  dom.explanationText = $("explanationText");
  dom.processStateTitle = $("processStateTitle");
  dom.processStateText = $("processStateText");
  dom.stepOutputTitle = $("stepOutputTitle");
  dom.stepOutput = $("stepOutput");
  dom.fullOutputSection = $("fullOutputSection");
  dom.fullOutputTitle = $("fullOutputTitle");
  dom.fullOutputBox = $("fullOutputBox");
  dom.fullOutputNote = $("fullOutputNote");
  dom.assumptionBox = $("assumptionBox");
  dom.assumptionTitle = $("assumptionTitle");
  dom.assumptionText = $("assumptionText");
  dom.defsContainer = $("defsContainer");
  dom.defsTitle = $("defsTitle");
  dom.defsSubtitle = $("defsSubtitle");
  dom.introText = $("introText");

  const savedTheme = localStorage.getItem("os-lab-theme");
  state.theme = savedTheme === "dark" ? "dark" : "light";

  const savedLang = localStorage.getItem("os-lab-lang");
  state.lang = savedLang === "en" ? "en" : "ar";

  bindEvents();
  applyTheme();
  applyLanguage();
  renderQuestionList();
  loadQuestion(state.currentQuestionId);
  renderDefinitions();
});

function bindEvents() {
  dom.langBtn.addEventListener("click", toggleLang);
  dom.themeBtn.addEventListener("click", toggleTheme);
  dom.copyCodeBtn.addEventListener("click", copyCode);
  dom.prevBtn.addEventListener("click", prevStep);
  dom.nextBtn.addEventListener("click", nextStep);
  dom.restartBtn.addEventListener("click", restart);
  dom.fullOutputBtn.addEventListener("click", toggleFullOutput);

  dom.navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.target;

      if (target === "defs") {
        document.getElementById("definitions").scrollIntoView({ behavior: "smooth" });
        return;
      }

      const lab = Number(target);
      switchLab(lab);
      document.getElementById("learner").scrollIntoView({ behavior: "smooth" });
    });
  });
}

/* ---------------------------------------------------------------------
   7. THEME
   --------------------------------------------------------------------- */
function applyTheme() {
  dom.html.setAttribute("data-theme", state.theme);

  if (dom.themeBtn) {
    dom.themeBtn.textContent = state.theme === "dark"
      ? UI[state.lang].themeLight
      : UI[state.lang].themeDark;
  }
}

function toggleTheme() {
  state.theme = state.theme === "dark" ? "light" : "dark";
  localStorage.setItem("os-lab-theme", state.theme);
  applyTheme();
}

/* ---------------------------------------------------------------------
   8. LANGUAGE
   --------------------------------------------------------------------- */
function toggleLang() {
  state.lang = state.lang === "ar" ? "en" : "ar";
  localStorage.setItem("os-lab-lang", state.lang);

  applyLanguage();
  renderQuestionList();
  loadQuestion(state.currentQuestionId, false);
  renderDefinitions();
}

function applyLanguage() {
  const t = UI[state.lang];

  dom.html.setAttribute("lang", state.lang);
  dom.html.setAttribute("dir", state.lang === "ar" ? "rtl" : "ltr");
  document.title = t.pageTitle;

  if (dom.siteTitle) dom.siteTitle.textContent = t.siteTitle;
  if (dom.siteSubtitle) dom.siteSubtitle.textContent = t.siteSubtitle;
  if (dom.langBtn) dom.langBtn.textContent = t.langButton;
  if (dom.themeBtn) {
    dom.themeBtn.textContent = state.theme === "dark" ? t.themeLight : t.themeDark;
  }
  if (dom.introText) dom.introText.textContent = t.intro;

  dom.navButtons.forEach((btn) => {
    const target = btn.dataset.target;
    if (target === "2") btn.textContent = t.navLab2;
    if (target === "3") btn.textContent = t.navLab3;
    if (target === "4") btn.textContent = t.navLab4;
    if (target === "defs") btn.textContent = t.navDefs;
  });

  if (dom.copyCodeBtn) dom.copyCodeBtn.textContent = t.btnCopyCode;
  if (dom.prevBtn) dom.prevBtn.textContent = t.btnPrev;
  if (dom.nextBtn) dom.nextBtn.textContent = t.btnNext;
  if (dom.restartBtn) dom.restartBtn.textContent = t.btnRestart;
  if (dom.fullOutputBtn) {
    dom.fullOutputBtn.textContent = state.fullOutputVisible ? t.btnHideFull : t.btnShowFull;
  }

  if (dom.explanationTitle) dom.explanationTitle.textContent = t.explanationTitle;
  if (dom.processStateTitle) dom.processStateTitle.textContent = t.processStateTitle;
  if (dom.stepOutputTitle) dom.stepOutputTitle.textContent = t.stepOutputTitle;
  if (dom.fullOutputTitle) dom.fullOutputTitle.textContent = t.fullOutputTitle;
  if (dom.fullOutputNote) dom.fullOutputNote.textContent = t.fullOutputNote;
  if (dom.assumptionTitle) dom.assumptionTitle.textContent = t.assumptionTitle;
  if (dom.assumptionText) dom.assumptionText.textContent = t.assumptionFork;
  if (dom.defsTitle) dom.defsTitle.textContent = t.defsTitle;
  if (dom.defsSubtitle) dom.defsSubtitle.textContent = t.defsSubtitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });
}

/* ---------------------------------------------------------------------
   9. QUESTION LIST
   --------------------------------------------------------------------- */
function renderQuestionList() {
  const t = UI[state.lang];
  const questionsForLab = QUESTIONS.filter((q) => q.lab === state.currentLab);

  dom.questionList.innerHTML = "";

  questionsForLab.forEach((q) => {
    const btn = document.createElement("button");
    btn.className = "question-btn";
    btn.dataset.qid = q.id;

    if (q.id === state.currentQuestionId) {
      btn.classList.add("active");
    }

    const title = state.lang === "ar" ? q.titleAr : q.titleEn;

    btn.innerHTML = `
      <span class="q-num">${t.questionLabel} ${q.qNum}</span>
      <span class="q-title">${title}</span>
    `;

    btn.addEventListener("click", () => {
      state.currentQuestionId = q.id;
      loadQuestion(q.id);
      renderQuestionList();
    });

    dom.questionList.appendChild(btn);
  });

  dom.navButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.target === String(state.currentLab));
  });
}

function switchLab(lab) {
  state.currentLab = lab;
  const first = QUESTIONS.find((q) => q.lab === lab);

  if (first) {
    state.currentQuestionId = first.id;
    loadQuestion(first.id);
    renderQuestionList();
  }
}

/* ---------------------------------------------------------------------
   10. QUESTION LOADING
   --------------------------------------------------------------------- */
function getQuestion(id) {
  return QUESTIONS.find((q) => q.id === id);
}

function loadQuestion(id, resetStep = true) {
  const q = getQuestion(id);
  if (!q) return;

  const t = UI[state.lang];

  if (resetStep) {
    state.currentStep = 0;
  }

  if (state.currentStep >= q.steps.length) {
    state.currentStep = 0;
  }

  dom.questionTitle.textContent =
    `${t.questionLabel} ${q.qNum} — ` +
    (state.lang === "ar" ? q.titleAr : q.titleEn);

  dom.questionDesc.textContent =
    state.lang === "ar" ? q.descriptionAr : q.descriptionEn;

  if (q.isExample) {
    dom.exampleBadge.style.display = "inline-block";
    dom.exampleBadge.textContent = t.exampleNote;
  } else {
    dom.exampleBadge.style.display = "none";
  }

  renderCode(q.code, []);

  dom.assumptionBox.style.display = q.showsForkOrderNote ? "block" : "none";

  dom.fullOutputBox.textContent = q.fullOutput || "";
  dom.fullOutputNote.style.display = q.showsForkOrderNote ? "block" : "none";

  renderStep();
}

/* ---------------------------------------------------------------------
   11. CODE RENDERING
   --------------------------------------------------------------------- */
function renderCode(code, highlightLines) {
  const lines = code.split("\n");
  const safeHighlight = Array.isArray(highlightLines) ? highlightLines.slice(0, 1) : [];

  let html = "";

  lines.forEach((line, index) => {
    const lineNumber = index + 1;
    const isHighlighted = safeHighlight.includes(lineNumber);
    const escaped = escapeHtml(line) || "&nbsp;";

    html += `<div class="code-line${isHighlighted ? " highlighted" : ""}"><span class="line-num">${lineNumber}</span><span class="line-content">${escaped}</span></div>`;
  });

  dom.codeBlock.innerHTML = html;
}
  const lines = code.split("\n");
  const safeHighlight = Array.isArray(highlightLines) ? highlightLines.slice(0, 1) : [];

  let html 

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/* ---------------------------------------------------------------------
   12. STEP RENDERING
   --------------------------------------------------------------------- */
function renderStep() {
  const q = getQuestion(state.currentQuestionId);
  const t = UI[state.lang];

  if (!q) return;

  const totalSteps = q.steps.length;
  const stepIndex = Math.min(state.currentStep, totalSteps - 1);
  const step = q.steps[stepIndex];

  dom.stepCounter.textContent = `${t.stepCounter} ${stepIndex + 1} ${t.stepOf} ${totalSteps}`;

  const singleLineHighlight = Array.isArray(step.highlight)
    ? [step.highlight[0]]
    : [];

  renderCode(q.code, singleLineHighlight);

  dom.explanationText.textContent = state.lang === "ar" ? step.ar : step.en;
  dom.processStateText.textContent = state.lang === "ar" ? step.stateAr : step.stateEn;
  dom.stepOutput.textContent = step.output || "";

  dom.prevBtn.disabled = stepIndex === 0;
  dom.nextBtn.disabled = stepIndex === totalSteps - 1;
}

/* ---------------------------------------------------------------------
   13. STEP NAVIGATION
   --------------------------------------------------------------------- */
function nextStep() {
  const q = getQuestion(state.currentQuestionId);
  if (!q) return;

  if (state.currentStep < q.steps.length - 1) {
    state.currentStep += 1;
    renderStep();
  }
}

function prevStep() {
  if (state.currentStep > 0) {
    state.currentStep -= 1;
    renderStep();
  }
}

function restart() {
  state.currentStep = 0;
  renderStep();
}

/* ---------------------------------------------------------------------
   14. FULL OUTPUT
   --------------------------------------------------------------------- */
function toggleFullOutput() {
  state.fullOutputVisible = !state.fullOutputVisible;

  const t = UI[state.lang];

  if (state.fullOutputVisible) {
    dom.fullOutputSection.classList.add("visible");
    dom.fullOutputBtn.textContent = t.btnHideFull;
  } else {
    dom.fullOutputSection.classList.remove("visible");
    dom.fullOutputBtn.textContent = t.btnShowFull;
  }
}

/* ---------------------------------------------------------------------
   15. COPY HELPERS
   --------------------------------------------------------------------- */
function copyCode() {
  const q = getQuestion(state.currentQuestionId);
  if (!q) return;

  copyToClipboard(q.code).then(() => {
    dom.copyCodeBtn.textContent = UI[state.lang].btnCopied;

    setTimeout(() => {
      dom.copyCodeBtn.textContent = UI[state.lang].btnCopyCode;
    }, 1500);
  });
}

function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }

  return new Promise((resolve, reject) => {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";

      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);

      resolve();
    } catch (error) {
      reject(error);
    }
  });
}

/* ---------------------------------------------------------------------
   16. FUNCTION DEFINITIONS
   --------------------------------------------------------------------- */
function renderDefinitions() {
  const t = UI[state.lang];

  dom.defsContainer.innerHTML = "";

  FUNCTIONS.forEach((fn, index) => {
    const card = document.createElement("article");
    card.className = "def-card";

    const arabicBlock = `
      <div class="def-block def-arabic" dir="rtl">
        <h4 class="def-block-title">${t.defArabic}</h4>
        <p>${fn.ar}</p>
      </div>
    `;

    const englishBlock = `
      <div class="def-block def-english" dir="ltr">
        <h4 class="def-block-title">${t.defEnglish}</h4>
        <p>${fn.en}</p>
      </div>
    `;

    const blocks = state.lang === "ar"
      ? arabicBlock + englishBlock
      : englishBlock + arabicBlock;

    const usageText = state.lang === "ar" ? fn.usageAr : fn.usageEn;

    card.innerHTML = `
      <header class="def-head">
        <h3 class="def-name">${fn.name}</h3>
        <button class="def-copy-btn" data-index="${index}" type="button">${t.btnCopyDef}</button>
      </header>

      <div class="def-body">
        ${blocks}

        <div class="def-meta">
          <div class="def-meta-row">
            <span class="def-meta-label">${t.defUsage}:</span>
            <span>${usageText}</span>
          </div>

          <div class="def-meta-row">
            <span class="def-meta-label">${t.defHeader}:</span>
            <code>${fn.header}</code>
          </div>
        </div>
      </div>
    `;

    dom.defsContainer.appendChild(card);
  });

  document.querySelectorAll(".def-copy-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.index);
      const fn = FUNCTIONS[index];

      copyToClipboard(buildDefinitionText(fn)).then(() => {
        button.textContent = UI[state.lang].btnCopiedDef;

        setTimeout(() => {
          button.textContent = UI[state.lang].btnCopyDef;
        }, 1500);
      });
    });
  });
}

function buildDefinitionText(fn) {
  return (
    `${fn.name}\n\n` +
    `English: ${fn.en}\n\n` +
    `Arabic: ${fn.ar}\n\n` +
    `Usage English: ${fn.usageEn}\n` +
    `Usage Arabic: ${fn.usageAr}\n\n` +
    `Header: ${fn.header}`
  );
}