// ======================================
// BCA LEARNING HUB - JAVASCRIPT
// ======================================

const subjects = [
    {
        name: "Computer Fundamentals",
        icon: "💻",
        topics: [
            {
                name: "Introduction to Computer",
                notes: {
                    intro: "A computer is an electronic device that accepts data as input, processes it according to instructions, stores it and produces meaningful information as output.",
                    definition: "A computer is a programmable electronic machine that performs arithmetic and logical operations on data.",
                    explanation: "A computer works on the IPO cycle: Input, Processing and Output. First, the user enters data through input devices. The CPU processes this data according to a set of instructions. The result is then displayed through output devices. Computers can also store data for future use.",
                    types: "Analog Computer, Digital Computer and Hybrid Computer.",
                    features: "Speed, Accuracy, Automation, Storage Capacity, Versatility and Reliability.",
                    advantages: "Fast calculations, large storage, automation, communication and improved productivity.",
                    disadvantages: "Security risks, dependency, health issues and lack of independent intelligence.",
                    example: "When you calculate two numbers using a calculator application, you enter the numbers, the CPU processes them and the result appears on the screen.",
                    important: "CPU is called the brain of the computer. Data means raw facts, while information means processed and meaningful data."
                },
                facts: [
                    {
                        q: "What is a computer?",
                        a: "An electronic device that processes data",
                        wrong: ["A mechanical clock", "An input device only", "A communication cable"],
                        e: "A computer accepts input, processes data and produces output."
                    },
                    {
                        q: "Which cycle describes computer working?",
                        a: "Input-Process-Output",
                        wrong: ["Output-Input-Delete", "Print-Scan-Copy", "Save-Open-Close"],
                        e: "The IPO cycle describes the basic working of a computer."
                    },
                    {
                        q: "Which part is called the brain of a computer?",
                        a: "CPU",
                        wrong: ["Monitor", "Keyboard", "Mouse"],
                        e: "The CPU executes instructions and controls computer operations."
                    },
                    {
                        q: "Which is an example of an output device?",
                        a: "Monitor",
                        wrong: ["Keyboard", "Mouse", "Scanner"],
                        e: "A monitor displays processed information to the user."
                    },
                    {
                        q: "Which of these is a feature of computers?",
                        a: "High speed",
                        wrong: ["Human emotions", "Independent thinking", "Natural intelligence"],
                        e: "Computers can process data at very high speed."
                    }
                ],
                short: [
                    "Define computer.",
                    "What is data?",
                    "What is information?",
                    "What is the IPO cycle?",
                    "What is CPU?",
                    "Name any two input devices.",
                    "Name any two output devices.",
                    "What is computer hardware?",
                    "What is computer software?",
                    "Write two characteristics of a computer."
                ],
                medium: [
                    "Explain the basic working of a computer.",
                    "Differentiate between data and information.",
                    "Explain the characteristics of a computer.",
                    "Differentiate between hardware and software.",
                    "Explain the types of computers."
                ],
                long: [
                    "Explain the block diagram and working of a computer in detail.",
                    "Describe the characteristics, advantages and disadvantages of computers.",
                    "Explain different types of computers with examples.",
                    "Discuss the applications of computers in education, business and healthcare.",
                    "Explain input, processing, output and storage units in detail."
                ]
            },
            {
                name: "Computer Hardware and Software",
                notes: {
                    intro: "Hardware and software are the two essential components of a computer system.",
                    definition: "Hardware refers to the physical parts of a computer. Software refers to programs and instructions that tell hardware what to do.",
                    explanation: "Hardware includes CPU, monitor, keyboard, mouse, motherboard, RAM and storage devices. Software is a collection of instructions. Hardware cannot perform useful tasks without software, and software needs hardware to execute.",
                    types: "Hardware: Input, Output, Processing and Storage devices. Software: System Software and Application Software.",
                    features: "Hardware is physical and can be touched. Software is logical and cannot be physically touched.",
                    advantages: "Together, hardware and software allow users to perform calculations, communication, storage and many other tasks.",
                    disadvantages: "Hardware can wear out or fail. Software can contain bugs, security vulnerabilities and compatibility issues.",
                    example: "A keyboard is hardware. A word processor such as a text editor is software.",
                    important: "Operating systems are examples of system software. A web browser is application software."
                },
                facts: [
                    {
                        q: "What is hardware?",
                        a: "Physical parts of a computer",
                        wrong: ["Computer programs", "Internet services", "Data files"],
                        e: "Hardware includes physical components such as keyboard and monitor."
                    },
                    {
                        q: "What is software?",
                        a: "A set of programs and instructions",
                        wrong: ["A physical device", "An electric cable", "A storage chip only"],
                        e: "Software provides instructions for computer hardware."
                    },
                    {
                        q: "Which is system software?",
                        a: "Operating System",
                        wrong: ["Calculator", "Paint application", "Photo file"],
                        e: "An operating system manages hardware and system resources."
                    },
                    {
                        q: "Which is an input device?",
                        a: "Keyboard",
                        wrong: ["Monitor", "Speaker", "Printer"],
                        e: "A keyboard is used to enter data into a computer."
                    },
                    {
                        q: "Which is application software?",
                        a: "Web Browser",
                        wrong: ["BIOS", "Device Driver", "Bootloader"],
                        e: "A web browser is used by users to access websites."
                    }
                ],
                short: [
                    "Define hardware.",
                    "Define software.",
                    "What is system software?",
                    "What is application software?",
                    "Give two examples of input devices.",
                    "Give two examples of output devices.",
                    "What is a storage device?",
                    "What is an operating system?",
                    "What is a device driver?",
                    "Differentiate between hardware and software."
                ],
                medium: [
                    "Explain different types of computer hardware.",
                    "Explain system software with examples.",
                    "Explain application software with examples.",
                    "Differentiate between system software and application software.",
                    "Explain the relationship between hardware and software."
                ],
                long: [
                    "Explain hardware and software in detail with examples.",
                    "Discuss different types of input and output devices.",
                    "Explain system software and application software.",
                    "Describe the major components of a computer system.",
                    "Explain the role of operating systems in a computer."
                ]
            }
        ]
    },

    {
        name: "Web Technology",
        icon: "🌐",
        topics: [
            {
                name: "Introduction to Internet and WWW",
                notes: {
                    intro: "The Internet is a global network that connects millions of computers and devices around the world.",
                    definition: "The Internet is a worldwide system of interconnected computer networks that communicate using standard protocols such as TCP/IP.",
                    explanation: "The Internet allows users to communicate, share information, browse websites, transfer files and access online services. The World Wide Web is a service that operates over the Internet. It uses web pages, hyperlinks, browsers and web servers.",
                    types: "Common Internet services include email, web browsing, file transfer, video conferencing and online communication.",
                    features: "Global connectivity, information sharing, communication, online services and remote access.",
                    advantages: "Fast communication, online education, research, digital business and easy access to information.",
                    disadvantages: "Cybercrime, misinformation, privacy risks and Internet addiction.",
                    example: "Opening a website through a browser uses the Internet to request and display web content.",
                    important: "Internet and WWW are not the same. WWW is one of the services available through the Internet."
                },
                facts: [
                    {
                        q: "What is the Internet?",
                        a: "A global network of interconnected networks",
                        wrong: ["A single computer", "A programming language", "An operating system"],
                        e: "The Internet connects computer networks worldwide."
                    },
                    {
                        q: "What is WWW?",
                        a: "World Wide Web",
                        wrong: ["World Web Window", "Wide World Wire", "Web World Work"],
                        e: "WWW stands for World Wide Web."
                    },
                    {
                        q: "Which protocol is commonly used for web communication?",
                        a: "HTTP",
                        wrong: ["FTP only", "SMTP only", "USB"],
                        e: "HTTP is used for communication between web clients and servers."
                    },
                    {
                        q: "Which software is used to access websites?",
                        a: "Web Browser",
                        wrong: ["Compiler", "Calculator", "Device Driver"],
                        e: "Browsers request and display web pages."
                    },
                    {
                        q: "What is a website?",
                        a: "A collection of related web pages",
                        wrong: ["A single keyboard", "An operating system", "A hardware component"],
                        e: "A website generally contains related pages under a domain."
                    }
                ],
                short: [
                    "Define Internet.",
                    "What is WWW?",
                    "What is a website?",
                    "What is a web page?",
                    "Define web browser.",
                    "What is a web server?",
                    "What is HTTP?",
                    "What is a URL?",
                    "What is a hyperlink?",
                    "Differentiate between Internet and WWW."
                ],
                medium: [
                    "Explain the working of the Internet.",
                    "Differentiate between Internet and World Wide Web.",
                    "Explain the functions of a web browser.",
                    "Explain HTTP and HTTPS.",
                    "Describe the advantages and disadvantages of the Internet."
                ],
                long: [
                    "Explain the Internet, its features, services and applications.",
                    "Describe the World Wide Web and its working.",
                    "Explain the client-server model in web technology.",
                    "Discuss the advantages and disadvantages of the Internet.",
                    "Explain web browsers, web servers, URLs and hyperlinks."
                ]
            },

            {
                name: "HTML Introduction and Structure",
                notes: {
                    intro: "HTML is the standard markup language used to create the structure of web pages.",
                    definition: "HTML stands for HyperText Markup Language. It describes the structure and content of a web page using elements and tags.",
                    explanation: "HTML documents contain elements such as headings, paragraphs, images, links, tables and forms. A browser reads HTML and displays the page. An HTML document generally begins with a DOCTYPE declaration, followed by html, head and body elements.",
                    types: "HTML has evolved through different versions, including HTML 4, XHTML and HTML5. HTML5 introduced semantic elements and built-in media support.",
                    features: "Simple structure, platform independence, hyperlinks, multimedia support and semantic elements.",
                    advantages: "Easy to learn, supported by browsers, free to use and suitable for structuring web content.",
                    disadvantages: "HTML alone cannot create advanced styling or complex interactive applications. CSS and JavaScript are commonly used with it.",
                    example: "A heading can be created using the h1 element and a paragraph can be created using the p element.",
                    important: "HTML is a markup language, not a programming language. Tags are written inside angle brackets."
                },
                facts: [
                    {
                        q: "What is the full form of HTML?",
                        a: "HyperText Markup Language",
                        wrong: ["HighText Machine Language", "Hyper Transfer Markup Link", "Home Tool Markup Language"],
                        e: "HTML stands for HyperText Markup Language."
                    },
                    {
                        q: "Which tag creates the largest default heading?",
                        a: "<h1>",
                        wrong: ["<h6>", "<head>", "<title>"],
                        e: "The h1 element represents the highest-level heading."
                    },
                    {
                        q: "Which tag creates a paragraph?",
                        a: "<p>",
                        wrong: ["<br>", "<img>", "<hr>"],
                        e: "The p element represents a paragraph."
                    },
                    {
                        q: "Which tag contains the visible page content?",
                        a: "<body>",
                        wrong: ["<head>", "<title>", "<meta>"],
                        e: "The body element contains the main content displayed on the page."
                    },
                    {
                        q: "Which declaration identifies an HTML5 document?",
                        a: "<!DOCTYPE html>",
                        wrong: ["<html5>", "<doctype>", "<version=5>"],
                        e: "The DOCTYPE declaration tells the browser to use standards mode."
                    }
                ],
                short: [
                    "What is HTML?",
                    "Write the full form of HTML.",
                    "What is an HTML tag?",
                    "What is an HTML element?",
                    "What is the use of the head tag?",
                    "What is the use of the body tag?",
                    "What is DOCTYPE?",
                    "What is an HTML attribute?",
                    "What is the title tag?",
                    "Why is HTML used?"
                ],
                medium: [
                    "Explain the basic structure of an HTML document.",
                    "Differentiate between HTML tags and elements.",
                    "Explain the features of HTML5.",
                    "Explain the uses of head and body elements.",
                    "Write the advantages and limitations of HTML."
                ],
                long: [
                    "Explain HTML in detail, including its features and applications.",
                    "Describe the complete structure of an HTML5 document with an example.",
                    "Explain HTML elements, tags and attributes with suitable examples.",
                    "Discuss the evolution and importance of HTML.",
                    "Explain how a browser processes and displays an HTML document."
                ]
            },
                        {
                name: "CSS Introduction",
                notes: {
                    intro: "CSS is used to style and design web pages.",
                    definition: "CSS stands for Cascading Style Sheets. It controls the presentation of HTML elements.",
                    explanation: "CSS controls colours, fonts, spacing, borders, layouts and responsive designs. It separates content from presentation.",
                    types: "Inline CSS, Internal CSS and External CSS.",
                    features: "Selectors, properties, values, cascading rules, responsive layouts and reusable styles.",
                    advantages: "Consistent design, less repeated code, easier maintenance and better presentation.",
                    disadvantages: "Browser compatibility issues, complex cascading rules and debugging difficulties.",
                    example: "The CSS rule p { color: blue; } makes paragraph text blue.",
                    important: "CSS is a style sheet language, not a programming language."
                },
                facts: [
                    {
                        q: "What is the full form of CSS?",
                        a: "Cascading Style Sheets",
                        wrong: ["Computer Style System", "Creative Sheet Syntax", "Colourful Style Software"],
                        e: "CSS stands for Cascading Style Sheets."
                    },
                    {
                        q: "Which CSS property changes text colour?",
                        a: "color",
                        wrong: ["font-size", "background", "border"],
                        e: "The color property sets the foreground text colour."
                    },
                    {
                        q: "Which symbol selects an ID in CSS?",
                        a: "#",
                        wrong: [".", "*", "&"],
                        e: "The hash symbol selects an element by its ID."
                    },
                    {
                        q: "Which symbol selects a class in CSS?",
                        a: ".",
                        wrong: ["#", "@", "$"],
                        e: "A dot is used to select a class."
                    },
                    {
                        q: "Which CSS type uses a separate file?",
                        a: "External CSS",
                        wrong: ["Inline CSS", "Internal CSS", "Embedded HTML"],
                        e: "External CSS is written in a separate .css file."
                    }
                ],
                short: [
                    "Define CSS.",
                    "Write the full form of CSS.",
                    "What is a CSS selector?",
                    "What is a CSS property?",
                    "What is inline CSS?",
                    "What is internal CSS?",
                    "What is external CSS?",
                    "What is a class selector?",
                    "What is an ID selector?",
                    "Why is CSS used?"
                ],
                medium: [
                    "Explain the different types of CSS.",
                    "Differentiate between class and ID selectors.",
                    "Explain CSS selectors with examples.",
                    "Explain the advantages of using external CSS.",
                    "Describe the role of CSS in web designing."
                ],
                long: [
                    "Explain CSS in detail with its features and advantages.",
                    "Describe inline, internal and external CSS with examples.",
                    "Explain different CSS selectors with suitable examples.",
                    "Discuss the role of CSS in responsive web design.",
                    "Explain important CSS properties used in web development."
                ]
            }
        ]
    },

    {
        name: "C Programming",
        icon: "👨‍💻",
        topics: [
            {
                name: "Introduction to C Language",
                notes: {
                    intro: "C is a general-purpose programming language developed by Dennis Ritchie.",
                    definition: "C is a structured, procedural programming language widely used for system and application programming.",
                    explanation: "C programs are written using functions, variables, operators and statements. A compiler translates C source code into machine code. The main function is the starting point of a standard C program.",
                    types: "C supports structured and procedural programming. It provides data types, operators, loops, functions and arrays.",
                    features: "Simple syntax, portability, efficiency, rich operators, functions and pointer support.",
                    advantages: "Fast execution, portability, low-level memory access and a large collection of libraries.",
                    disadvantages: "Manual memory management, limited built-in object-oriented features and fewer automatic safety checks.",
                    example: "A simple C program can display Hello World using printf().",
                    important: "Dennis Ritchie developed C at Bell Labs. C is often called a middle-level language."
                },
                facts: [
                    {
                        q: "Who developed C language?",
                        a: "Dennis Ritchie",
                        wrong: ["James Gosling", "Bjarne Stroustrup", "Guido van Rossum"],
                        e: "Dennis Ritchie developed C at Bell Laboratories."
                    },
                    {
                        q: "Where was C developed?",
                        a: "Bell Laboratories",
                        wrong: ["Microsoft", "Google", "IBM Research only"],
                        e: "C was developed at Bell Laboratories."
                    },
                    {
                        q: "Which function is the usual entry point of a C program?",
                        a: "main()",
                        wrong: ["start()", "begin()", "run()"],
                        e: "Execution of a standard hosted C program begins at main()."
                    },
                    {
                        q: "Which function displays formatted output in C?",
                        a: "printf()",
                        wrong: ["scanf()", "input()", "read()"],
                        e: "printf() is commonly used to display formatted output."
                    },
                    {
                        q: "What is the extension of a C source file?",
                        a: ".c",
                        wrong: [".java", ".html", ".py"],
                        e: "C source files commonly use the .c extension."
                    }
                ],
                short: [
                    "What is C language?",
                    "Who developed C language?",
                    "Where was C language developed?",
                    "What is a compiler?",
                    "What is the main() function?",
                    "What is printf()?",
                    "What is scanf()?",
                    "What is a header file?",
                    "What is a keyword?",
                    "Write two features of C language."
                ],
                medium: [
                    "Explain the history of C language.",
                    "Describe the features of C programming.",
                    "Explain the basic structure of a C program.",
                    "Differentiate between compiler and interpreter.",
                    "Explain the advantages and limitations of C language."
                ],
                long: [
                    "Explain C language, its history, features and applications.",
                    "Describe the structure of a C program with a suitable example.",
                    "Explain the process of compiling and executing a C program.",
                    "Discuss the advantages and disadvantages of C language.",
                    "Explain the importance of C language in computer programming."
                ]
            },

            {
                name: "Variables and Data Types",
                notes: {
                    intro: "Variables and data types are fundamental concepts in C programming.",
                    definition: "A variable is a named memory location used to store a value. A data type specifies the kind of data that a variable can hold.",
                    explanation: "A variable must be declared before it is used. Common data types include int, char, float and double. The compiler uses data types to determine storage requirements and permitted operations.",
                    types: "Basic types: int, char, float and double. Other categories include arrays, pointers, structures and unions.",
                    features: "Variable names identify storage locations. Data types determine the nature of stored values.",
                    advantages: "Variables allow reusable storage and data types help organize information correctly.",
                    disadvantages: "Incorrect declarations or unsuitable types can cause errors, unexpected results or data loss due to limited ranges.",
                    example: "int age = 20; declares an integer variable named age.",
                    important: "C is case-sensitive. A variable name cannot be a reserved keyword and must follow identifier naming rules."
                },
                facts: [
                    {
                        q: "Which data type stores an integer in C?",
                        a: "int",
                        wrong: ["float", "char", "double"],
                        e: "int is used for integer values."
                    },
                    {
                        q: "Which data type stores a single character?",
                        a: "char",
                        wrong: ["int", "float", "double"],
                        e: "char is used to store a character."
                    },
                    {
                        q: "Which data type stores decimal values?",
                        a: "float",
                        wrong: ["char", "void", "int"],
                        e: "float stores floating-point numbers."
                    },
                    {
                        q: "Which operator assigns a value to a variable?",
                        a: "=",
                        wrong: ["==", "!=", ">"],
                        e: "The assignment operator = assigns a value."
                    },
                    {
                        q: "Which of these is a valid C identifier?",
                        a: "total_marks",
                        wrong: ["2marks", "float", "total-marks"],
                        e: "An identifier can contain letters, digits and underscores but cannot begin with a digit."
                    }
                ],
                short: [
                    "What is a variable?",
                    "Define data type.",
                    "What is an integer data type?",
                    "What is the use of char?",
                    "What is float?",
                    "What is double?",
                    "What is an identifier?",
                    "What is a constant?",
                    "What is variable declaration?",
                    "What is initialization?"
                ],
                medium: [
                    "Explain basic data types in C.",
                    "Differentiate between float and double.",
                    "Explain the rules for naming variables.",
                    "Differentiate between declaration and initialization.",
                    "Explain constants and variables with examples."
                ],
                long: [
                    "Explain different data types in C with examples.",
                    "Describe variables, constants and identifiers in detail.",
                    "Explain variable declaration, initialization and scope.",
                    "Discuss the classification of data types in C.",
                    "Explain type conversion and type casting in C."
                ]
            }
        ]
    },

    {
        name: "Mathematics",
        icon: "📐",
        topics: [
            {
                name: "Set Theory",
                notes: {
                    intro: "Set theory is a branch of mathematics that studies collections of distinct objects.",
                    definition: "A set is a well-defined collection of distinct objects called elements.",
                    explanation: "Sets are usually represented by capital letters and their elements are written inside curly brackets. For example, A = {1, 2, 3}. Set operations include union, intersection, difference and complement.",
                    types: "Empty set, finite set, infinite set, singleton set, equal sets, equivalent sets, subset and universal set.",
                    features: "Sets have well-defined membership, unique elements and can be represented using roster or set-builder notation.",
                    advantages: "Set theory helps classify objects, solve logical problems and form the foundation of many mathematical concepts.",
                    disadvantages: "Complex set notation may be confusing for beginners. Some advanced set concepts require careful logical reasoning.",
                    example: "If A = {1, 2, 3} and B = {3, 4, 5}, then A union B = {1, 2, 3, 4, 5}.",
                    important: "The symbol ∪ means union, ∩ means intersection and ⊆ means subset."
                },
                facts: [
                    {
                        q: "What is a set?",
                        a: "A well-defined collection of objects",
                        wrong: ["A random calculation", "A single equation", "A type of graph"],
                        e: "A set is a well-defined collection of distinct elements."
                    },
                    {
                        q: "Which symbol represents union?",
                        a: "∪",
                        wrong: ["∩", "⊂", "∈"],
                        e: "Union combines elements from both sets."
                    },
                    {
                        q: "Which symbol represents intersection?",
                        a: "∩",
                        wrong: ["∪", "⊆", "∉"],
                        e: "Intersection contains common elements of sets."
                    },
                    {
                        q: "What is an empty set?",
                        a: "A set containing no elements",
                        wrong: ["A set with one element", "An infinite set", "A universal set"],
                        e: "An empty set has zero elements."
                    },
                    {
                        q: "Which brackets are commonly used to write a set?",
                        a: "{ }",
                        wrong: ["( )", "[ ]", "< >"],
                        e: "Curly brackets are used in roster notation."
                    }
                ],
                short: [
                    "Define set.",
                    "What is an empty set?",
                    "What is a finite set?",
                    "What is an infinite set?",
                    "Define subset.",
                    "What is a universal set?",
                    "What is union of sets?",
                    "What is intersection of sets?",
                    "What is a singleton set?",
                    "What is the complement of a set?"
                ],
                medium: [
                    "Explain different types of sets with examples.",
                    "Explain union and intersection of sets.",
                    "Differentiate between finite and infinite sets.",
                    "Explain subset and proper subset.",
                    "Describe roster and set-builder notation."
                ],
                long: [
                    "Explain set theory and its basic concepts with examples.",
                    "Discuss different types of sets in detail.",
                    "Explain union, intersection, difference and complement of sets.",
                    "Describe important laws of set algebra.",
                    "Explain Venn diagrams and their applications."
                ]
            }
        ]
    },

    {
        name: "DBMS",
        icon: "🗄️",
        topics: [
            {
                name: "Introduction to DBMS",
                notes: {
                    intro: "A Database Management System helps users store, organize and retrieve data efficiently.",
                    definition: "DBMS is software that allows users to define, create, maintain and control access to databases.",
                    explanation: "A DBMS acts as an interface between users or applications and the database. It provides facilities for inserting, updating, deleting and retrieving records. It also supports security, integrity and backup.",
                    types: "Hierarchical DBMS, Network DBMS, Relational DBMS and Object-Oriented DBMS.",
                    features: "Data storage, query processing, security, integrity, backup, recovery and concurrent access.",
                    advantages: "Reduced redundancy, improved consistency, controlled access, data sharing and easier backup.",
                    disadvantages: "Cost, complexity, maintenance requirements and possible performance overhead.",
                    example: "A college database can store student details, courses, attendance and examination results.",
                    important: "RDBMS stores data in related tables. SQL is commonly used to work with relational databases."
                },
                facts: [
                    {
                        q: "What is the full form of DBMS?",
                        a: "Database Management System",
                        wrong: ["Data Backup Management Software", "Digital Base Machine System", "Database Memory Storage"],
                        e: "DBMS stands for Database Management System."
                    },
                    {
                        q: "Which language is commonly used with relational databases?",
                        a: "SQL",
                        wrong: ["HTML", "CSS", "XML only"],
                        e: "SQL is used to define, query and manipulate relational data."
                    },
                    {
                        q: "What is a table?",
                        a: "A collection of rows and columns",
                        wrong: ["A programming loop", "A computer cable", "An operating system"],
                        e: "Relational databases organize records in tables."
                    },
                    {
                        q: "What is a primary key?",
                        a: "A field that uniquely identifies a record",
                        wrong: ["A duplicate field", "A blank column", "A table name only"],
                        e: "A primary key uniquely identifies each row in a table."
                    },
                    {
                        q: "Which DBMS feature protects data from unauthorized access?",
                        a: "Security",
                        wrong: ["Formatting", "Printing", "Sorting only"],
                        e: "Database security controls access to data."
                    }
                ],
                short: [
                    "Define DBMS.",
                    "Write the full form of DBMS.",
                    "What is a database?",
                    "What is a table?",
                    "What is a record?",
                    "What is a field?",
                    "Define primary key.",
                    "What is SQL?",
                    "What is data redundancy?",
                    "What is data integrity?"
                ],
                medium: [
                    "Explain the features of DBMS.",
                    "Differentiate between DBMS and file system.",
                    "Explain advantages and disadvantages of DBMS.",
                    "Describe different types of DBMS.",
                    "Explain primary key and foreign key."
                ],
                long: [
                    "Explain DBMS, its architecture, features and applications.",
                    "Discuss advantages and disadvantages of database management systems.",
                    "Explain different types of database management systems.",
                    "Describe relational database concepts with examples.",
                    "Explain database keys and their importance."
                ]
            }
        ]
    },

    {
        name: "Digital Electronics",
        icon: "🔌",
        topics: [
            {
                name: "Number System",
                notes: {
                    intro: "Number systems are methods of representing numbers using a set of symbols and a base.",
                    definition: "A number system is a way to represent numerical values using digits according to a specific radix or base.",
                    explanation: "Digital electronics commonly uses binary numbers because electronic circuits operate with two logical states. Decimal uses ten digits, binary uses two, octal uses eight and hexadecimal uses sixteen.",
                    types: "Decimal (base 10), Binary (base 2), Octal (base 8) and Hexadecimal (base 16).",
                    features: "Each number system has a base and positional weights. The value of a digit depends on its position.",
                    advantages: "Binary is suitable for digital circuits. Octal and hexadecimal provide shorter representations of binary values.",
                    disadvantages: "Binary numbers can become lengthy. Converting between different bases requires calculations.",
                    example: "Binary 1010 represents decimal 10.",
                    important: "Binary digits are 0 and 1. Hexadecimal uses digits 0-9 and letters A-F."
                },
                facts: [
                    {
                        q: "What is the base of binary number system?",
                        a: "2",
                        wrong: ["8", "10", "16"],
                        e: "Binary uses only two digits: 0 and 1."
                    },
                    {
                        q: "What is the base of decimal number system?",
                        a: "10",
                        wrong: ["2", "8", "16"],
                        e: "Decimal uses ten digits from 0 to 9."
                    },
                    {
                        q: "What is the base of octal number system?",
                        a: "8",
                        wrong: ["2", "10", "16"],
                        e: "Octal uses digits from 0 to 7."
                    },
                    {
                        q: "What is the base of hexadecimal number system?",
                        a: "16",
                        wrong: ["2", "8", "10"],
                        e: "Hexadecimal uses sixteen symbols: 0-9 and A-F."
                    },
                    {
                        q: "Which digits are used in binary?",
                        a: "0 and 1",
                        wrong: ["0 to 7", "0 to 9", "1 to 9"],
                        e: "Binary is a base-2 number system."
                    }
                ],
                short: [
                    "What is a number system?",
                    "Define binary number system.",
                    "What is decimal number system?",
                    "What is octal number system?",
                    "What is hexadecimal number system?",
                    "What is the base of binary?",
                    "What is a bit?",
                    "What is a nibble?",
                    "What is a byte?",
                    "Convert decimal 5 into binary."
                ],
                medium: [
                    "Explain different types of number systems.",
                    "Differentiate between binary and decimal systems.",
                    "Explain the importance of binary numbers in digital electronics.",
                    "Describe the positional value system.",
                    "Explain binary to decimal conversion with an example."
                ],
                long: [
                    "Explain decimal, binary, octal and hexadecimal number systems in detail.",
                    "Describe the methods of converting numbers between different bases.",
                    "Explain binary arithmetic with suitable examples.",
                    "Discuss the importance of number systems in digital computers.",
                    "Explain binary, octal and hexadecimal number representations."
                ]
            }
        ]
    },

    {
        name: "Communication Skills",
        icon: "🗣️",
        topics: [
            {
                name: "Introduction to Communication",
                notes: {
                    intro: "Communication is the process of exchanging information, ideas and feelings between people.",
                    definition: "Communication is a process in which a sender conveys a message to a receiver through a suitable channel.",
                    explanation: "The communication process includes sender, encoding, message, channel, receiver, decoding and feedback. Effective communication requires clarity and understanding.",
                    types: "Verbal, Non-verbal, Written and Visual communication.",
                    features: "Clarity, completeness, correctness, courtesy, conciseness and proper feedback.",
                    advantages: "Improves teamwork, builds relationships, supports decision-making and reduces misunderstandings.",
                    disadvantages: "Language barriers, noise, cultural differences and poor listening can create communication problems.",
                    example: "A teacher explaining a topic to students and receiving their questions is an example of communication.",
                    important: "Feedback completes the communication cycle. Noise refers to anything that disturbs the message."
                },
                facts: [
                    {
                        q: "What is communication?",
                        a: "Exchange of information and ideas",
                        wrong: ["Only writing letters", "Only speaking loudly", "A computer operation"],
                        e: "Communication involves sharing information, thoughts and feelings."
                    },
                    {
                        q: "Who sends the message?",
                        a: "Sender",
                        wrong: ["Receiver", "Audience only", "Observer"],
                        e: "The sender initiates the communication process."
                    },
                    {
                        q: "What is feedback?",
                        a: "Response of the receiver",
                        wrong: ["Original message", "Communication noise", "Transmission cable"],
                        e: "Feedback indicates how the receiver responds to a message."
                    },
                    {
                        q: "Which is an example of non-verbal communication?",
                        a: "Facial expressions",
                        wrong: ["Email text", "Written report", "Printed letter"],
                        e: "Facial expressions communicate without spoken or written words."
                    },
                    {
                        q: "What can disturb communication?",
                        a: "Noise",
                        wrong: ["Feedback", "Clarity", "Listening"],
                        e: "Noise can interfere with the transmission or understanding of a message."
                    }
                ],
                short: [
                    "Define communication.",
                    "What is a sender?",
                    "Who is a receiver?",
                    "What is a message?",
                    "Define feedback.",
                    "What is verbal communication?",
                    "What is non-verbal communication?",
                    "What is written communication?",
                    "What is communication noise?",
                    "What is effective communication?"
                ],
                medium: [
                    "Explain the communication process.",
                    "Differentiate between verbal and non-verbal communication.",
                    "Explain the importance of feedback.",
                    "Describe barriers to effective communication.",
                    "Explain the characteristics of effective communication."
                ],
                long: [
                    "Explain the communication process with a suitable diagram description.",
                    "Discuss different types of communication with examples.",
                    "Explain barriers to communication and methods to overcome them.",
                    "Describe the importance of communication skills in professional life.",
                    "Explain the principles of effective communication."
                ]
            }
        ]
    }
];

// ======================================
// COMMON VARIABLES AND HELPER FUNCTIONS
// ======================================

let currentSubject = null;
let currentTopic = null;
let currentQuizQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let totalXp = Number(localStorage.getItem("bcaTotalXp")) || 0;

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (char) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };
        return entities[char];
    });
}

function shuffleArray(array) {
    const copy = [...array];

    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
}

function getAllTopics() {
    return subjects.flatMap(subject =>
        subject.topics.map(topic => ({
            ...topic,
            subjectName: subject.name
        }))
    );
}

function saveProgress() {
    localStorage.setItem("bcaTotalXp", totalXp);
    updateHeader();
}

function updateHeader() {
    const xp = document.getElementById("headerXp");
    const total = document.getElementById("totalXp");

    if (xp) xp.textContent = totalXp;
    if (total) total.textContent = totalXp;
}

function addXP(points) {
    totalXp += points;
    saveProgress();
}

function getLevel() {
    return Math.floor(totalXp / 100) + 1;
}

function updateStudentName() {
    const name = localStorage.getItem("bcaStudentName") || "Student";

    const sidebarName = document.getElementById("sidebarName");
    const welcomeName = document.getElementById("welcomeName");
    const avatar = document.getElementById("avatarInitial");
    const level = document.getElementById("sidebarLevel");

    if (sidebarName) sidebarName.textContent = name;
    if (welcomeName) welcomeName.textContent = name;
    if (avatar) avatar.textContent = name.charAt(0).toUpperCase();
    if (level) level.textContent = `Level ${getLevel()} • Learner`;
}
// ======================================
// ANSWER GENERATOR
// ======================================

function generateModelAnswer(question, topic, type) {
    const n = topic.notes;
    const q = question.toLowerCase();

    let sections = [];

    if (q.includes("define") || q.includes("what is") || q.includes("meaning")) {
        sections.push(["Definition", n.definition]);
    }

    if (q.includes("introduction") || q.includes("history")) {
        sections.push(["Introduction", n.intro]);
    }

    if (q.includes("types") || q.includes("different")) {
        sections.push(["Types", n.types]);
    }

    if (q.includes("features") || q.includes("characteristics")) {
        sections.push(["Features", n.features]);
    }

    if (q.includes("advantages") || q.includes("disadvantages")) {
        sections.push(["Advantages", n.advantages]);
        sections.push(["Disadvantages", n.disadvantages]);
    }

    if (q.includes("example")) {
        sections.push(["Example", n.example]);
    }

    if (q.includes("working") || q.includes("explain") || q.includes("describe")) {
        sections.push(["Detailed Explanation", n.explanation]);
        sections.push(["Important Points", n.important]);
    }

    if (sections.length === 0) {
        sections = [
            ["Definition", n.definition],
            ["Explanation", n.explanation],
            ["Example", n.example]
        ];
    }

    if (type === "short") {
        sections = sections.slice(0, 2);
    } else if (type === "medium") {
        sections = sections.slice(0, 4);
    } else {
        sections = [
            ["Introduction", n.intro],
            ["Definition", n.definition],
            ["Detailed Explanation", n.explanation],
            ["Types", n.types],
            ["Features", n.features],
            ["Advantages", n.advantages],
            ["Disadvantages", n.disadvantages],
            ["Example", n.example],
            ["Important Points", n.important]
        ];
    }

    let answer = sections.map(section => {
        return `<h4>${escapeHTML(section[0])}</h4>
                <p>${escapeHTML(section[1])}</p>`;
    }).join("");

    if (type === "long") {
        answer += "<p><strong>Conclusion:</strong> Thus, " +
            escapeHTML(topic.name) +
            " is an important topic in BCA studies.</p>";
    }

    return answer;
}


// ======================================
// PAGE NAVIGATION
// ======================================

function showPage(page) {
    document.querySelectorAll(".page").forEach(p => {
        p.classList.remove("active");
    });

    const target = document.getElementById(page + "Page");

    if (target) {
        target.classList.add("active");
    }

    document.querySelectorAll(".nav-link").forEach(btn => {
        btn.classList.toggle(
            "active",
            btn.dataset.page === page
        );
    });
}


// ======================================
// DASHBOARD
// ======================================

function renderDashboard() {
    const container = document.getElementById("dashboardSubjects");

    if (!container) return;

    container.innerHTML = subjects.map((subject, index) => `
        <article class="subject-card" onclick="openSubject(${index})">
            <div class="subject-icon">${subject.icon}</div>
            <h3>${escapeHTML(subject.name)}</h3>
            <p>${subject.topics.length} Topics</p>
            <span>Start Learning →</span>
        </article>
    `).join("");

    const totalSubjects = document.getElementById("subjectCount");
    if (totalSubjects) {
        totalSubjects.textContent = subjects.length + " Subjects";
    }

    updateStats();
}


// ======================================
// SUBJECTS
// ======================================

function renderSubjects() {
    const container = document.getElementById("allSubjects");

    if (!container) return;

    const search = document.getElementById("subjectSearch");
    const term = search ? search.value.toLowerCase() : "";

    const filtered = subjects.map((subject, index) => ({
        subject,
        index
    })).filter(item =>
        item.subject.name.toLowerCase().includes(term) ||
        item.subject.topics.some(topic =>
            topic.name.toLowerCase().includes(term)
        )
    );

    container.innerHTML = filtered.map(item => `
        <article class="subject-card" onclick="openSubject(${item.index})">
            <div class="subject-icon">${item.subject.icon}</div>
            <h3>${escapeHTML(item.subject.name)}</h3>
            <p>${item.subject.topics.length} Topics Available</p>
            <span>Explore Subject →</span>
        </article>
    `).join("");

    const count = document.getElementById("subjectCount");
    if (count) {
        count.textContent = filtered.length + " Subjects";
    }
}


// ======================================
// OPEN SUBJECT
// ======================================

function openSubject(index) {
    currentSubject = index;

    const subject = subjects[index];

    const container = document.getElementById("subjectDetail");

    if (!container) return;

    container.innerHTML = `
        <div class="page-heading">
            <p class="eyebrow">BCA FIRST YEAR</p>
            <h1>${subject.icon} ${escapeHTML(subject.name)}</h1>
            <p class="muted">Select a topic to start learning.</p>
        </div>

        <div class="topic-grid">
            ${subject.topics.map((topic, i) => `
                <article class="topic-card" onclick="openTopic(${i})">
                    <span>📘 Topic ${i + 1}</span>
                    <h3>${escapeHTML(topic.name)}</h3>
                    <p>Notes • MCQs • Questions</p>
                    <button class="primary-btn">Study Now →</button>
                </article>
            `).join("")}
        </div>
    `;

    showPage("topic");
}


// ======================================
// OPEN TOPIC
// ======================================

function openTopic(index) {
    currentTopic = index;

    const topic = subjects[currentSubject].topics[index];

    const container = document.getElementById("lessonDetail");

    if (!container) return;

    container.innerHTML = `
        <div class="page-heading">
            <p class="eyebrow">${escapeHTML(subjects[currentSubject].name)}</p>
            <h1>${escapeHTML(topic.name)}</h1>
        </div>

        <div class="tabs">
            <button class="tab-btn active" onclick="showStudyTab('notes', this)">📖 Notes</button>
            <button class="tab-btn" onclick="showStudyTab('mcq', this)">🎯 MCQs</button>
            <button class="tab-btn" onclick="showStudyTab('short', this)">Short Questions</button>
            <button class="tab-btn" onclick="showStudyTab('medium', this)">Medium Questions</button>
            <button class="tab-btn" onclick="showStudyTab('long', this)">Long Questions</button>
        </div>

        <div id="studyContent" class="study-content"></div>

        <button class="primary-btn" onclick="completeTopic()">
            ✅ Mark Topic Completed
        </button>
    `;

    showPage("lesson");

    showStudyTab("notes");
}


// ======================================
// STUDY TABS
// ======================================

function showStudyTab(tab, button) {
    const topic = subjects[currentSubject].topics[currentTopic];

    const content = document.getElementById("studyContent");

    if (!content) return;

    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    if (button) {
        button.classList.add("active");
    }

    if (tab === "notes") {
        const n = topic.notes;

        const noteSections = [
            ["📌 Introduction", n.intro],
            ["📖 Definition", n.definition],
            ["🧠 Detailed Explanation", n.explanation],
            ["📚 Types", n.types],
            ["⭐ Features", n.features],
            ["✅ Advantages", n.advantages],
            ["⚠️ Disadvantages", n.disadvantages],
            ["💡 Example", n.example],
            ["🔔 Important Points", n.important]
        ];

        content.innerHTML = `
            <div class="notes-container">
                ${noteSections.map(section => `
                    <article class="note-box">
                        <h3>${section[0]}</h3>
                        <p>${escapeHTML(section[1])}</p>
                    </article>
                `).join("")}
            </div>
        `;

    } else if (tab === "mcq") {

        content.innerHTML = `
            <div class="panel">
                <h2>🎯 MCQ Practice</h2>
                <p>Test your knowledge with 20 practice questions.</p>
                <p>Each correct answer earns 5 XP.</p>
                <button class="primary-btn" onclick="startQuiz()">
                    Start MCQ Test →
                </button>
            </div>
        `;

    } else {

        const questions = topic[tab];

        const title = {
            short: "Short Answer Questions",
            medium: "Medium Answer Questions",
            long: "Long Answer Questions"
        };

        content.innerHTML = `
            <h2>${title[tab]}</h2>

            ${questions.map((q, i) => `
                <article class="question-card">
                    <h3>Q${i + 1}. ${escapeHTML(q)}</h3>

                    <button class="secondary-btn"
                        onclick="toggleAnswer('answer-${tab}-${i}', this)">
                        Show Answer 👁️
                    </button>

                    <div class="answer-box hidden"
                        id="answer-${tab}-${i}">
                        ${generateModelAnswer(q, topic, tab)}
                    </div>
                </article>
            `).join("")}
        `;
    }
}


// ======================================
// SHOW / HIDE ANSWERS
// ======================================

function toggleAnswer(id, button) {
    const answer = document.getElementById(id);

    if (!answer) return;

    answer.classList.toggle("hidden");

    if (answer.classList.contains("hidden")) {
        button.textContent = "Show Answer 👁️";
    } else {
        button.textContent = "Hide Answer 🙈";
    }
}


// ======================================
// MCQ GENERATOR
// ======================================

function generateMCQs(topic) {
    const questions = [];

    topic.facts.forEach(fact => {
        const options = [
            fact.a,
            ...fact.wrong
        ];

        const variations = [
            fact.q,
            "Choose the correct answer: " + fact.q,
            "Select the right option: " + fact.q,
            "Which statement is correct? " + fact.q
        ];

        variations.forEach(question => {
            questions.push({
                q: question,
                options: shuffleArray(options),
                answer: fact.a,
                explanation: fact.e
            });
        });
    });

    return shuffleArray(questions).slice(0, 20);
}


// ======================================
// QUIZ START
// ======================================

function startQuiz() {
    const topic = subjects[currentSubject].topics[currentTopic];

    currentQuizQuestions = generateMCQs(topic);

    currentQuestionIndex = 0;
    score = 0;

    const modal = document.getElementById("quizModal");

    if (modal) {
        modal.classList.remove("hidden");
    }

    showQuizQuestion();
}


// ======================================
// SHOW QUIZ QUESTION
// ======================================

function showQuizQuestion() {
    const area = document.getElementById("quizContent");

    if (!area) return;

    if (currentQuestionIndex >= currentQuizQuestions.length) {
        finishQuiz();
        return;
    }

    const q = currentQuizQuestions[currentQuestionIndex];

    area.innerHTML = `
        <h2 id="quizTitle">🎯 MCQ Challenge</h2>

        <p>Question ${currentQuestionIndex + 1}
        / ${currentQuizQuestions.length}</p>

        <div class="progress-track">
            <div class="progress-fill"
                style="width:${(currentQuestionIndex / currentQuizQuestions.length) * 100}%">
            </div>
        </div>

        <h3>${escapeHTML(q.q)}</h3>

        <div class="quiz-options">
            ${q.options.map((option, index) => `
                <button class="option-btn"
                    onclick="checkQuizAnswer(this, ${index})">
                    ${escapeHTML(option)}
                </button>
            `).join("")}
        </div>

        <div id="quizFeedback"></div>

        <button id="nextQuizBtn"
            class="primary-btn hidden"
            onclick="nextQuizQuestion()">
            Next Question →
        </button>
    `;
}


// ======================================
// CHECK ANSWER
// ======================================

function checkQuizAnswer(button, index) {
    const q = currentQuizQuestions[currentQuestionIndex];

    const selected = q.options[index];

    const correct = selected === q.answer;

    document.querySelectorAll(".option-btn").forEach(btn => {
        btn.disabled = true;

        if (btn.textContent.trim() === q.answer) {
            btn.classList.add("correct");
        }
    });

    if (correct) {
        score++;
        addXP(5);
        button.classList.add("correct");
    } else {
        button.classList.add("wrong");
    }

    const feedback = document.getElementById("quizFeedback");

    feedback.innerHTML = `
        <div class="feedback-box">
            <h3>${correct ? "✅ Correct Answer!" : "❌ Wrong Answer!"}</h3>
            <p><strong>Correct Answer:</strong>
            ${escapeHTML(q.answer)}</p>
            <p><strong>Explanation:</strong>
            ${escapeHTML(q.explanation)}</p>
        </div>
    `;

    const next = document.getElementById("nextQuizBtn");

    if (next) {
        next.classList.remove("hidden");
    }
}


// ======================================
// NEXT QUESTION
// ======================================

function nextQuizQuestion() {
    currentQuestionIndex++;
    showQuizQuestion();
}


// ======================================
// FINISH QUIZ
// ======================================

function finishQuiz() {
    const area = document.getElementById("quizContent");

    const total = currentQuizQuestions.length;

    const percentage = total
        ? Math.round(score / total * 100)
        : 0;

    area.innerHTML = `
        <div class="quiz-result">
            <h2>🎉 Quiz Completed!</h2>

            <h3>Your Score: ${score} / ${total}</h3>

            <h3>Accuracy: ${percentage}%</h3>

            <p>XP Earned: ${score * 5}</p>

            <button class="primary-btn" onclick="startQuiz()">
                Try Again 🔄
            </button>

            <button class="secondary-btn" onclick="closeQuiz()">
                Close Quiz
            </button>
        </div>
    `;
}


// ======================================
// CLOSE QUIZ
// ======================================

function closeQuiz() {
    const modal = document.getElementById("quizModal");

    if (modal) {
        modal.classList.add("hidden");
    }
}


// ======================================
// COMPLETE TOPIC
// ======================================

function completeTopic() {
    const key = currentSubject + "-" + currentTopic;

    let completed = JSON.parse(
        localStorage.getItem("bcaCompletedTopics") || "[]"
    );

    if (!completed.includes(key)) {
        completed.push(key);

        localStorage.setItem(
            "bcaCompletedTopics",
            JSON.stringify(completed)
        );

        addXP(20);

        alert("🎉 Topic Completed! You earned 20 XP.");
    } else {
        alert("This topic is already completed.");
    }

    updateStats();
}


// ======================================
// EXAM PRACTICE
// ======================================

function renderExam() {
    const select = document.getElementById("examSubject");

    if (!select) return;

    select.innerHTML = subjects.map((subject, index) => `
        <option value="${index}">
            ${escapeHTML(subject.name)}
        </option>
    `).join("");

    renderExamQuestions();
}


function renderExamQuestions() {
    const container = document.getElementById("examQuestions");

    if (!container) return;

    const subjectSelect = document.getElementById("examSubject");
    const typeSelect = document.getElementById("examType");

    const subjectIndex = subjectSelect
        ? Number(subjectSelect.value)
        : 0;

    const type = typeSelect ? typeSelect.value : "all";

    const subject = subjects[subjectIndex];

    let html = "";

    subject.topics.forEach(topic => {
        const types = type === "all"
            ? ["short", "medium", "long"]
            : [type];

        types.forEach(questionType => {
            topic[questionType].forEach((q, index) => {
                const id = `exam-${subjectIndex}-${topic.name}-${questionType}-${index}`
                    .replace(/[^a-zA-Z0-9_-]/g, "");

                html += `
                    <article class="question-card">
                        <span class="tag">${escapeHTML(questionType.toUpperCase())}</span>

                        <h3>${escapeHTML(q)}</h3>

                        <button class="secondary-btn"
                            onclick="toggleAnswer('${id}', this)">
                            Show Answer
                        </button>

                        <div id="${id}" class="answer-box hidden">
                            ${generateModelAnswer(q, topic, questionType)}
                        </div>
                    </article>
                `;
            });
        });
    });

    container.innerHTML = html;
}


// ======================================
// GAME ZONE
// ======================================

function startGame(mode) {
    const allQuestions = [];

    subjects.forEach(subject => {
        subject.topics.forEach(topic => {
            generateMCQs(topic).forEach(q => {
                allQuestions.push(q);
            });
        });
    });

    currentQuizQuestions = shuffleArray(allQuestions).slice(0, 20);
    currentQuestionIndex = 0;
    score = 0;

    const gameArea = document.getElementById("gameArea");

    if (gameArea) {
        gameArea.classList.remove("hidden");
    }

    showGameQuestion(mode);
}


function showGameQuestion(mode) {
    const area = document.getElementById("gameArea");

    if (!area) return;

    if (currentQuestionIndex >= currentQuizQuestions.length) {
        area.innerHTML = `
            <h2>🎉 Game Completed!</h2>
            <h3>Score: ${score} / ${currentQuizQuestions.length}</h3>
            <button class="primary-btn" onclick="startGame('normal')">
                Play Again
            </button>
        `;
        return;
    }

    const q = currentQuizQuestions[currentQuestionIndex];

    area.innerHTML = `
        <h3>${mode === "speed" ? "⚡ Speed Challenge" : "🎯 Quiz Battle"}</h3>

        <p>Question ${currentQuestionIndex + 1}
        / ${currentQuizQuestions.length}</p>

        <h2>${escapeHTML(q.q)}</h2>

        ${q.options.map((option, index) => `
            <button class="option-btn"
                onclick="answerGame(this, ${index}, '${mode}')">
                ${escapeHTML(option)}
            </button>
        `).join("")}

        <div id="gameFeedback"></div>
    `;
}


function answerGame(button, index, mode) {
    const q = currentQuizQuestions[currentQuestionIndex];

    const selected = q.options[index];

    const correct = selected === q.answer;

    document.querySelectorAll("#gameArea .option-btn").forEach(btn => {
        btn.disabled = true;

        if (btn.textContent.trim() === q.answer) {
            btn.classList.add("correct");
        }
    });

    if (correct) {
        score++;
        addXP(5);
        button.classList.add("correct");
    } else {
        button.classList.add("wrong");
    }

    document.getElementById("gameFeedback").innerHTML = `
        <p>${correct ? "✅ Correct!" : "❌ Incorrect!"}</p>
        <p>Correct Answer: ${escapeHTML(q.answer)}</p>
        <p>${escapeHTML(q.explanation)}</p>
        <button class="primary-btn"
            onclick="nextGameQuestion('${mode}')">
            Next →
        </button>
    `;
}


function nextGameQuestion(mode) {
    currentQuestionIndex++;
    showGameQuestion(mode);
}


// ======================================
// PROGRESS
// ======================================

function updateStats() {
    const completed = JSON.parse(
        localStorage.getItem("bcaCompletedTopics") || "[]"
    );

    const totalTopics = subjects.reduce(
        (sum, subject) => sum + subject.topics.length,
        0
    );

    const percentage = totalTopics
        ? Math.round(completed.length / totalTopics * 100)
        : 0;

    const completedElement = document.getElementById("completedTopics");
    const xpElement = document.getElementById("totalXp");
    const percentElement = document.getElementById("overallPercent");
    const bar = document.getElementById("overallBar");
    const level = document.getElementById("progressLevel");

    if (completedElement) completedElement.textContent = completed.length;
    if (xpElement) xpElement.textContent = totalXp;
    if (percentElement) percentElement.textContent = percentage + "%";
    if (bar) bar.style.width = percentage + "%";
    if (level) level.textContent = "Level " + getLevel();

    const accuracy = document.getElementById("accuracy");
    if (accuracy) accuracy.textContent = "Practice your quizzes!";

    const progressMessage = document.getElementById("progressMessage");

    if (progressMessage) {
        progressMessage.textContent =
            percentage === 100
                ? "Amazing! All topics completed."
                : "Keep learning to improve your progress.";
    }

    renderSubjectProgress(completed);
}


function renderSubjectProgress(completed) {
    const container = document.getElementById("subjectProgress");

    if (!container) return;

    container.innerHTML = subjects.map((subject, index) => {
        const count = subject.topics.filter((topic, topicIndex) =>
            completed.includes(index + "-" + topicIndex)
        ).length;

        const percent = Math.round(
            count / subject.topics.length * 100
        );

        return `
            <div class="progress-subject">
                <h3>${subject.icon} ${escapeHTML(subject.name)}</h3>
                <p>${count} / ${subject.topics.length} Topics Completed</p>

                <div class="progress-track">
                    <div class="progress-fill"
                        style="width:${percent}%"></div>
                </div>
            </div>
        `;
    }).join("");
}


function showProgress() {
    updateStats();
    showPage("progress");
}


// ======================================
// RESET PROGRESS
// ======================================

function resetProgress() {
    const confirmReset = confirm(
        "Are you sure you want to reset your learning progress?"
    );

    if (!confirmReset) return;

    totalXp = 0;

    localStorage.removeItem("bcaTotalXp");
    localStorage.removeItem("bcaCompletedTopics");

    saveProgress();
    updateStats();

    alert("Your progress has been reset.");
}


// ======================================
// DARK MODE
// ======================================

function toggleTheme() {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    localStorage.setItem("bcaDarkMode", isDark ? "true" : "false");
}


function loadTheme() {
    const dark = localStorage.getItem("bcaDarkMode");

    if (dark === "true") {
        document.body.classList.add("dark");
    }
}


// ======================================
// EVENT LISTENERS
// ======================================

function setupEventListeners() {

    document.querySelectorAll(".nav-link").forEach(button => {
        button.addEventListener("click", () => {
            showPage(button.dataset.page);
        });
    });

    document.querySelectorAll("[data-go]").forEach(button => {
        button.addEventListener("click", () => {
            showPage(button.dataset.go);
        });
    });

    const search = document.getElementById("subjectSearch");

    if (search) {
        search.addEventListener("input", renderSubjects);
    }

    const examSubject = document.getElementById("examSubject");

    if (examSubject) {
        examSubject.addEventListener("change", renderExamQuestions);
    }

    const examType = document.getElementById("examType");

    if (examType) {
        examType.addEventListener("change", renderExamQuestions);
    }

    const themeButton = document.getElementById("themeToggle");

    if (themeButton) {
        themeButton.addEventListener("click", toggleTheme);
    }

    const closeButton = document.getElementById("closeQuiz");

    if (closeButton) {
        closeButton.addEventListener("click", closeQuiz);
    }

    const resetButton = document.getElementById("resetProgress");

    if (resetButton) {
        resetButton.addEventListener("click", resetProgress);
    }

    const continueButton = document.getElementById("continueLearning");

    if (continueButton) {
        continueButton.addEventListener("click", () => {
            openSubject(0);
        });
    }

    const gameQuiz = document.getElementById("startGameQuiz");

    if (gameQuiz) {
        gameQuiz.addEventListener("click", () => startGame("normal"));
    }

    const speedQuiz = document.getElementById("startSpeedQuiz");

    if (speedQuiz) {
        speedQuiz.addEventListener("click", () => startGame("speed"));
    }

    const trueFalse = document.getElementById("startTrueFalse");

    if (trueFalse) {
        trueFalse.addEventListener("click", () => startGame("normal"));
    }

    const fill = document.getElementById("startFill");

    if (fill) {
        fill.addEventListener("click", () => startGame("normal"));
    }
}


// ======================================
// INITIALIZE APPLICATION
// ======================================

function initialize() {
    loadTheme();

    updateStudentName();

    updateHeader();

    renderDashboard();

    renderSubjects();

    renderExam();

    updateStats();

    setupEventListeners();
}


// ======================================
// START APPLICATION
// ======================================

document.addEventListener("DOMContentLoaded", initialize);