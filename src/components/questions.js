export const questions = {
  
  // ---------------- Programming ----------------
  JavaScript: [
    {
      question: "What is a closure?",
      options: [
        "A variable",
        "A function inside another function",
        "An object",
        "None of these",
      ],
      answer: "A function inside another function",
    },
    {
      question: "Which company developed JavaScript?",
      options: ["Google", "Apple", "Netscape", "Microsoft"],
      answer: "Netscape",
    },
    {
      question: "What is the output of 2 + '2' in JS?",
      options: ["4", "22", "NaN", "Error"],
      answer: "22",
    },
    {
      question: "Which method converts JSON to object?",
      options: [
        "JSON.stringify()",
        "JSON.toObj()",
        "JSON.object()",
        "JSON.parse()",
      ],
      answer: "JSON.parse()",
    },
    {
      question: "What does '===' mean?",
      options: ["Equal value", "Not equal", "Equal value & type", "Assignment"],
      answer: "Equal value & type",
    },
    {
      question: "Which of these is a JS data type?",
      options: ["Integer", "String", "Char", "Double"],
      answer: "String",
    },
    {
      question: "What is NaN in JS?",
      options: ["Zero", "Not a Number", "Null", "Undefined"],
      answer: "Not a Number",
    },
    {
      question: "How to declare a variable in JS?",
      options: ["const", "let", "All of these", "var"],
      answer: "All of these",
    },
    {
      question: "Which is used for comments in JS?",
      options: ["//", "Both // and /* */", "/* */", "#"],
      answer: "Both // and /* */",
    },
    {
      question: "Which symbol is used for single line comment?",
      options: ["//", "/*", "#", "--"],
      answer: "//",
    },
  ],

  React: [
    {
      question: "What is JSX?",
      options: [
        "Java Syntax eXtension",
        "JSON Syntax",
        "JavaScript XML",
        "None",
      ],
      answer: "JavaScript XML",
    },
    {
      question: "Which hook is used for state?",
      options: ["useEffect", "useReducer", "useState", "useContext"],
      answer: "useState",
    },
    {
      question: "What does 'props' mean?",
      options: ["Hooks", "Events", "Functions", "Properties"],
      answer: "Properties",
    },
    {
      question: "What is useEffect used for?",
      options: ["State updates", "Side effects", "Routing", "Props passing"],
      answer: "Side effects",
    },
    {
      question: "How do you create a component?",
      options: ["Function", "Both", "Class", "None"],
      answer: "Both",
    },
    {
      question: "Which hook is for context API?",
      options: ["useContext", "useEffect", "useState", "useReducer"],
      answer: "useContext",
    },
    {
      question: "What is Virtual DOM?",
      options: ["Actual DOM", "Browser API", "Lightweight JS copy", "None"],
      answer: "Lightweight JS copy",
    },
    {
      question: "React is developed by?",
      options: ["Google", "Microsoft", "Apple", "Facebook"],
      answer: "Facebook",
    },
    {
      question: "What is a key in React?",
      options: [
        "Hook name",
        "Unique identifier for list",
        "Variable name",
        "Function name",
      ],
      answer: "Unique identifier for list",
    },
    {
      question: "React follows which architecture?",
      options: ["OOP", "Functional", "MVC", "Component-based"],
      answer: "Component-based",
    },
  ],

  CSS: [
    {
      question: "What does CSS stand for?",
      options: [
        "Cascading Style Sheets",
        "Computer Style Sheets",
        "Creative Style Syntax",
        "Color Style Sheets",
      ],
      answer: "Cascading Style Sheets",
    },
    {
      question: "Which property changes text color?",
      options: ["background-color", "text-color", "font-color", "color"],
      answer: "color",
    },
    {
      question: "Which property is used for spacing between lines?",
      options: ["text-indent", "line-height", "letter-spacing", "word-spacing"],
      answer: "line-height",
    },
    {
      question: "Which CSS selector selects by id?",
      options: ["#", "*", ".", "&"],
      answer: "#",
    },
    {
      question: "Which property is for font size?",
      options: ["text-size", "size-font", "font-style", "font-size"],
      answer: "font-size",
    },
    {
      question: "Which unit is relative to parent?",
      options: ["px", "em", "%", "pt"],
      answer: "em",
    },
    {
      question: "Which property sets element transparency?",
      options: ["opacity", "visibility", "filter", "alpha"],
      answer: "opacity",
    },
    {
      question: "Which property is for background image?",
      options: ["background-image", "bg-image", "image-background", "img-bg"],
      answer: "background-image",
    },
    {
      question: "Which property sets flex direction?",
      options: ["flex-align", "direction-flex", "flex-flow", "flex-direction"],
      answer: "flex-direction",
    },
    {
      question: "What does z-index do?",
      options: ["Font size", "Positioning", "Opacity", "Layer order"],
      answer: "Layer order",
    },
  ],

  HTML: [
    {
      question: "What does HTML stand for?",
      options: [
        "HyperText Markdown Language",
        "Home Tool Markup Language",
        "Hyperlinks Text Markup",
        "HyperText Markup Language",
      ],
      answer: "HyperText Markup Language",
    },
    {
      question: "Which tag is for a paragraph?",
      options: ["<paragraph>", "<p>", "<para>", "<text>"],
      answer: "<p>",
    },
    {
      question: "Which tag is for a link?",
      options: ["<link>", "<a>", "<href>", "<lnk>"],
      answer: "<a>",
    },
    {
      question: "Which tag is for image?",
      options: ["<pic>", "<img>", "<photo>", "<image>"],
      answer: "<img>",
    },
    {
      question: "HTML is?",
      options: [
        "Markup language",
        "Programming language",
        "Scripting language",
        "Database",
      ],
      answer: "Markup language",
    },
    {
      question: "Which tag defines a list item?",
      options: ["<ul>", "<ol>", "<li>", "<item>"],
      answer: "<li>",
    },
    {
      question: "Which tag creates a table?",
      options: ["<table>", "<tab>", "<tr>", "<t>"],
      answer: "<table>",
    },
    {
      question: "Which tag is for bold text?",
      options: ["<b>", "<strong>", "Both <b> & <strong>", "<bold>"],
      answer: "Both <b> & <strong>",
    },
    {
      question: "Which tag is for line break?",
      options: ["<br>", "<lb>", "<break>", "<hr>"],
      answer: "<br>",
    },
    {
      question: "Which tag defines the document title?",
      options: ["<head>", "<h1>", "<doc>", "<title>"],
      answer: "<title>",
    },
  ],
  // ---------------- Programming continued ----------------
  Python: [
    {
      question: "Which keyword defines a function in Python?",
      options: ["def", "function", "fun", "define"],
      answer: "def",
    },
    {
      question: "Python is ___ typed language?",
      options: ["Strongly", "Dynamically", "Statically", "Weakly"],
      answer: "Dynamically",
    },
    {
      question: "Which symbol is used for comments?",
      options: ["#", "//", "/* */", "<!-- -->"],
      answer: "#",
    },
    {
      question: "Which function returns length of a string?",
      options: ["size()", "length()", "len()", "count()"],
      answer: "len()",
    },
    {
      question: "What is Python mainly used for?",
      options: [
        "Automation",
        "Web development",
        "Data Science",
        "All of these",
      ],
      answer: "All of these",
    },
    {
      question: "Which loop is used to iterate over a sequence?",
      options: ["for", "do-while", "loop", "while"],
      answer: "for",
    },
    {
      question: "Which operator is used for exponentiation?",
      options: ["*", "**", "%", "^"],
      answer: "**",
    },
    {
      question: "Which data type stores True/False?",
      options: ["bool", "int", "str", "list"],
      answer: "bool",
    },
    {
      question: "What does 'None' represent?",
      options: ["Null value", "False", "Zero", "Empty string"],
      answer: "Null value",
    },
    {
      question: "Which keyword is used for exception handling?",
      options: ["try", "catch", "except", "handle"],
      answer: "try",
    },
  ],

  Java: [
    {
      question: "Java was developed by?",
      options: ["Sun Microsystems", "Microsoft", "Oracle", "IBM"],
      answer: "Sun Microsystems",
    },
    {
      question: "Which keyword is used to inherit a class?",
      options: ["extends", "implements", "inherits", "super"],
      answer: "extends",
    },
    {
      question: "What is JVM?",
      options: [
        "Java Virtual Machine",
        "Java Variable Method",
        "Java Visual Module",
        "Java Value Memory",
      ],
      answer: "Java Virtual Machine",
    },
    {
      question: "Which is a primitive data type?",
      options: ["Array", "String", "int", "Class"],
      answer: "int",
    },
    {
      question: "Java follows ___ paradigm?",
      options: [
        "Procedural",
        "Both Object-Oriented & Functional",
        "Functional",
        "Object-Oriented",
      ],
      answer: "Object-Oriented",
    },
    {
      question: "Which method is the entry point of Java program?",
      options: ["main()", "start()", "init()", "run()"],
      answer: "main()",
    },
    {
      question: "Which keyword is used to create a thread?",
      options: ["Both", "extends Thread", "implements Runnable", "None"],
      answer: "Both",
    },
    {
      question: "Which exception is checked?",
      options: [
        "IOException",
        "ArithmeticException",
        "NullPointerException",
        "ArrayIndexOutOfBoundsException",
      ],
      answer: "IOException",
    },
    {
      question: "Which method is used to start a thread?",
      options: ["run()", "begin()", "start()", "init()"],
      answer: "start()",
    },
    {
      question: "Which keyword is used to prevent inheritance?",
      options: ["final", "static", "private", "const"],
      answer: "final",
    },
  ],

  CPlusPlus: [
    {
      question: "C++ is ___ language?",
      options: [
        "Object-Oriented",
        "Procedural",
        "Functional",
        "Both Procedural & Object-Oriented",
      ],
      answer: "Both Procedural & Object-Oriented",
    },
    {
      question: "Which operator is used for scope resolution?",
      options: ["::", ".", ":", "->"],
      answer: "::",
    },
    {
      question: "Which header file is needed for cout?",
      options: ["<iostream>", "<stdio.h>", "<conio.h>", "<stdlib.h>"],
      answer: "<iostream>",
    },
    {
      question: "Which keyword is used to inherit a class?",
      options: ["extends", "inherits", ":", "super"],
      answer: ":",
    },
    {
      question: "Which of these is a C++ access specifier?",
      options: ["public", "global", "protected", "Both public & protected"],
      answer: "Both public & protected",
    },
    {
      question: "Which operator is used to allocate memory dynamically?",
      options: ["malloc", "new", "alloc", "dynamic"],
      answer: "new",
    },
    {
      question: "Which symbol is used for single line comment?",
      options: ["//", "/* */", "#", "--"],
      answer: "//",
    },
    {
      question: "Which method is used to free dynamic memory?",
      options: ["delete", "free()", "remove", "clear()"],
      answer: "delete",
    },
    {
      question: "C++ was developed by?",
      options: [
        "Bjarne Stroustrup",
        "Dennis Ritchie",
        "James Gosling",
        "Guido van Rossum",
      ],
      answer: "Bjarne Stroustrup",
    },
    {
      question: "Which operator is used for pointer access?",
      options: ["->", "*", "&", "%"],
      answer: "->",
    },
  ],
  // ---------------- Sports ----------------
  Football: [
    {
      question: "How many players are on a football team?",
      options: ["11", "10", "12", "9"],
      answer: "11",
    },
    {
      question: "Which country won the 2018 FIFA World Cup?",
      options: ["France", "Croatia", "Brazil", "Germany"],
      answer: "France",
    },
    {
      question: "How long is a standard football match?",
      options: ["90 minutes", "60 minutes", "120 minutes", "100 minutes"],
      answer: "90 minutes",
    },
    {
      question: "Which position defends the goal?",
      options: ["Goalkeeper", "Forward", "Midfielder", "Defender"],
      answer: "Goalkeeper",
    },
    {
      question: "Which tournament is held every four years?",
      options: [
        "FIFA World Cup",
        "UEFA Champions League",
        "Premier League",
        "La Liga",
      ],
      answer: "FIFA World Cup",
    },
    {
      question: "Which country is known as the 'Samba Nation'?",
      options: ["Brazil", "Argentina", "Spain", "Germany"],
      answer: "Brazil",
    },
    {
      question: "What is a hat-trick?",
      options: [
        "3 goals by same player",
        "3 corners",
        "3 fouls",
        "3 yellow cards",
      ],
      answer: "3 goals by same player",
    },
    {
      question: "Which color card indicates a player is sent off?",
      options: ["Red", "Yellow", "Green", "Blue"],
      answer: "Red",
    },
    {
      question: "Which part of the foot is used to kick the ball?",
      options: ["Instep", "Heel", "Toe", "Side"],
      answer: "Instep",
    },
    {
      question: "Which player leads the team on field?",
      options: ["Captain", "Coach", "Manager", "Referee"],
      answer: "Captain",
    },
  ],

  Cricket: [
    {
      question: "How many players in a cricket team?",
      options: ["11", "10", "12", "9"],
      answer: "11",
    },
    {
      question: "What is a 'Duck'?",
      options: ["Out without scoring", "6 runs", "4 runs", "50 runs"],
      answer: "Out without scoring",
    },
    {
      question: "Who holds record for most runs in Test cricket?",
      options: [
        "Sachin Tendulkar",
        "Ricky Ponting",
        "Brian Lara",
        "Jacques Kallis",
      ],
      answer: "Sachin Tendulkar",
    },
    {
      question: "Which format is 20 overs per side?",
      options: ["T20", "ODI", "Test", "First-class"],
      answer: "T20",
    },
    {
      question: "Which equipment is mandatory for batsman?",
      options: ["Helmet", "Gloves", "Pads", "All of these"],
      answer: "All of these",
    },
    {
      question: "How many balls in an over?",
      options: ["6", "4", "5", "8"],
      answer: "6",
    },
    {
      question: "Who won 2019 Cricket World Cup?",
      options: ["England", "New Zealand", "Australia", "India"],
      answer: "England",
    },
    {
      question: "Which ground is called 'Home of Cricket'?",
      options: ["Lord's", "Eden Gardens", "MCG", "The Oval"],
      answer: "Lord's",
    },
    {
      question: "Which bowler bowls fastest ball?",
      options: ["Fast bowler", "Spinner", "All-rounder", "Wicket-keeper"],
      answer: "Fast bowler",
    },
    {
      question: "What is LBW?",
      options: [
        "Leg Before Wicket",
        "Line Beyond Wicket",
        "Lost Ball Wicket",
        "Last Ball Wicket",
      ],
      answer: "Leg Before Wicket",
    },
  ],

  Basketball: [
    {
      question: "How many players per team on court?",
      options: ["5", "6", "7", "4"],
      answer: "5",
    },
    {
      question: "How many points for a free throw?",
      options: ["1", "2", "3", "0"],
      answer: "1",
    },
    {
      question: "How many points for a 3-pointer?",
      options: ["3", "2", "1", "4"],
      answer: "3",
    },
    {
      question: "Which part touches the court first when dribbling?",
      options: ["Ball", "Hand", "Foot", "Elbow"],
      answer: "Ball",
    },
    {
      question: "Which player can score the most points?",
      options: ["Center", "Forward", "Guard", "All"],
      answer: "All",
    },
    {
      question: "How long is a standard NBA game?",
      options: ["48 minutes", "40 minutes", "60 minutes", "50 minutes"],
      answer: "48 minutes",
    },
    {
      question: "Which line is 3-point line?",
      options: ["Outside arc", "Free throw line", "Baseline", "Sideline"],
      answer: "Outside arc",
    },
    {
      question: "How many periods in a basketball game?",
      options: ["4", "2", "3", "5"],
      answer: "4",
    },
    {
      question: "Which player usually rebounds?",
      options: ["Center", "Guard", "Forward", "All"],
      answer: "Center",
    },
    {
      question: "Which league is top professional basketball league?",
      options: ["NBA", "FIBA", "EuroLeague", "CBA"],
      answer: "NBA",
    },
  ],
  // ---------------- Sports continued ----------------
  Tennis: [
    {
      question: "How many players in a singles tennis match?",
      options: ["1", "2", "4", "3"],
      answer: "2",
    },
    {
      question: "Which surface is used at Wimbledon?",
      options: ["Grass", "Clay", "Hard", "Carpet"],
      answer: "Grass",
    },
    {
      question: "What is a 'love' score in tennis?",
      options: ["0", "15", "30", "40"],
      answer: "0",
    },
    {
      question: "How many sets in a standard Grand Slam match for men?",
      options: ["5", "3", "4", "6"],
      answer: "5",
    },
    {
      question: "Which shot goes over the net?",
      options: ["Serve", "Volley", "Smash", "Drop shot"],
      answer: "Serve",
    },
    {
      question: "Who won the most Wimbledon titles?",
      options: [
        "Roger Federer",
        "Rafael Nadal",
        "Novak Djokovic",
        "Pete Sampras",
      ],
      answer: "Roger Federer",
    },
    {
      question: "Which part of racket hits the ball?",
      options: ["Strings", "Handle", "Frame", "Grip"],
      answer: "Strings",
    },
    {
      question: "What is a 'deuce'?",
      options: ["40-40", "30-30", "15-15", "Game point"],
      answer: "40-40",
    },
    {
      question: "Which term indicates a serve fault?",
      options: ["Let", "Ace", "Double fault", "Smash"],
      answer: "Double fault",
    },
    {
      question: "Which tournament is on clay court?",
      options: ["French Open", "Wimbledon", "US Open", "Australian Open"],
      answer: "French Open",
    },
  ],

  Hockey: [
    {
      question: "How many players per field hockey team?",
      options: ["11", "10", "12", "9"],
      answer: "11",
    },
    {
      question: "What is used to hit the ball?",
      options: ["Stick", "Racket", "Bat", "Paddle"],
      answer: "Stick",
    },
    {
      question: "Which country won the 2018 Men's Hockey World Cup?",
      options: ["Belgium", "Netherlands", "Australia", "Germany"],
      answer: "Belgium",
    },
    {
      question: "What is the main objective?",
      options: ["Score goals", "Defend only", "Pass only", "Dribble only"],
      answer: "Score goals",
    },
    {
      question: "Which part of stick is used to hit?",
      options: ["Flat side", "Rounded side", "Handle", "Both sides"],
      answer: "Flat side",
    },
    {
      question: "How long is a standard hockey match?",
      options: ["60 minutes", "70 minutes", "90 minutes", "50 minutes"],
      answer: "60 minutes",
    },
    {
      question: "Which player guards the goal?",
      options: ["Goalkeeper", "Forward", "Defender", "Midfielder"],
      answer: "Goalkeeper",
    },
    {
      question: "Which is the penalty area?",
      options: ["Circle", "Rectangle", "Triangle", "Square"],
      answer: "Circle",
    },
    {
      question: "Which color card means warning?",
      options: ["Green", "Yellow", "Red", "Blue"],
      answer: "Green",
    },
    {
      question: "Which surface is most common for hockey?",
      options: ["Artificial turf", "Grass", "Clay", "Concrete"],
      answer: "Artificial turf",
    },
  ],

  // ---------------- Arts ----------------
  Painting: [
    {
      question: "Which artist painted the Mona Lisa?",
      options: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"],
      answer: "Leonardo da Vinci",
    },
    {
      question: "Which style uses geometric shapes?",
      options: ["Cubism", "Impressionism", "Realism", "Surrealism"],
      answer: "Cubism",
    },
    {
      question: "Which color is a primary color?",
      options: ["Green", "Blue", "Orange", "Purple"],
      answer: "Blue",
    },
    {
      question: "Which medium uses watercolors?",
      options: ["Watercolor paints", "Oil paints", "Acrylic paints", "Pastels"],
      answer: "Watercolor paints",
    },
    {
      question: "Who painted Starry Night?",
      options: [
        "Vincent van Gogh",
        "Pablo Picasso",
        "Claude Monet",
        "Salvador Dali",
      ],
      answer: "Vincent van Gogh",
    },
    {
      question: "Which tool is used for painting?",
      options: ["Brush", "Chisel", "Pen", "Pencil"],
      answer: "Brush",
    },
    {
      question: "What is fresco painting?",
      options: [
        "Painting on wet plaster",
        "Oil on canvas",
        "Watercolor on paper",
        "Digital painting",
      ],
      answer: "Painting on wet plaster",
    },
    {
      question: "Which art is 3D?",
      options: ["Sculpture", "Sketch", "Painting", "Drawing"],
      answer: "Sculpture",
    },
    {
      question: "Which movement focused on light and color?",
      options: ["Impressionism", "Cubism", "Surrealism", "Expressionism"],
      answer: "Impressionism",
    },
    {
      question: "Which tool mixes paint?",
      options: ["Palette", "Easel", "Brush", "Canvas"],
      answer: "Palette",
    },
  ],

  Music: [
    {
      question: "Which instrument has keys and pedals?",
      options: ["Piano", "Guitar", "Violin", "Drum"],
      answer: "Piano",
    },
    {
      question: "Who composed the 9th Symphony?",
      options: ["Beethoven", "Mozart", "Bach", "Chopin"],
      answer: "Beethoven",
    },
    {
      question: "Which symbol denotes a sharp note?",
      options: ["#", "b", "♭", "♮"],
      answer: "#",
    },
    {
      question: "Which instrument is stringed?",
      options: ["Violin", "Flute", "Trumpet", "Drum"],
      answer: "Violin",
    },
    {
      question: "Which genre is classical music?",
      options: ["Beethoven", "Pop", "Rock", "Jazz"],
      answer: "Beethoven",
    },
    {
      question: "Which is a percussion instrument?",
      options: ["Drum", "Piano", "Guitar", "Violin"],
      answer: "Drum",
    },
    {
      question: "Which note is highest in standard scale?",
      options: ["G", "C", "E", "B"],
      answer: "B",
    },
    {
      question: "Which group sings in harmony?",
      options: ["Choir", "Orchestra", "Band", "Soloist"],
      answer: "Choir",
    },
    {
      question: "Which genre uses improvisation?",
      options: ["Jazz", "Classical", "Rock", "Pop"],
      answer: "Jazz",
    },
    {
      question: "Which string instrument is plucked?",
      options: ["Guitar", "Violin", "Cello", "Piano"],
      answer: "Guitar",
    },
  ],
  // ---------------- Arts continued ----------------
  Dance: [
    {
      question: "Which dance is classical in India?",
      options: ["Bharatanatyam", "Salsa", "Hip-hop", "Ballet"],
      answer: "Bharatanatyam",
    },
    {
      question: "Which dance originated in Argentina?",
      options: ["Tango", "Waltz", "Samba", "Flamenco"],
      answer: "Tango",
    },
    {
      question: "Which is a Latin dance?",
      options: ["Salsa", "Bharatanatyam", "Ballet", "Kathak"],
      answer: "Salsa",
    },
    {
      question: "Which dance uses pointe shoes?",
      options: ["Ballet", "Jazz", "Hip-hop", "Contemporary"],
      answer: "Ballet",
    },
    {
      question: "Which dance involves improvisation?",
      options: ["Hip-hop", "Kathak", "Ballet", "Salsa"],
      answer: "Hip-hop",
    },
    {
      question: "Which is a traditional Japanese dance?",
      options: ["Kabuki", "Flamenco", "Ballet", "Hip-hop"],
      answer: "Kabuki",
    },
    {
      question: "Which dance uses fast footwork?",
      options: ["Tap dance", "Bharatanatyam", "Ballet", "Jazz"],
      answer: "Tap dance",
    },
    {
      question: "Which dance tells a story?",
      options: ["Kathakali", "Salsa", "Hip-hop", "Breakdance"],
      answer: "Kathakali",
    },
    {
      question: "Which is a ballroom dance?",
      options: ["Waltz", "Bharatanatyam", "Hip-hop", "Jazz"],
      answer: "Waltz",
    },
    {
      question: "Which dance uses masks?",
      options: ["Kathakali", "Hip-hop", "Ballet", "Samba"],
      answer: "Kathakali",
    },
  ],

  Theatre: [
    {
      question: "Who wrote 'Hamlet'?",
      options: [
        "Shakespeare",
        "Molière",
        "Tennessee Williams",
        "Arthur Miller",
      ],
      answer: "Shakespeare",
    },
    {
      question: "Which is a form of musical theatre?",
      options: ["Opera", "Mime", "Stand-up", "Drama"],
      answer: "Opera",
    },
    {
      question: "Which is a comedy genre?",
      options: ["Farce", "Tragedy", "Drama", "Musical"],
      answer: "Farce",
    },
    {
      question: "Which theatre uses masks?",
      options: ["Greek theatre", "Modern theatre", "Opera", "Mime"],
      answer: "Greek theatre",
    },
    {
      question: "Who wrote 'Death of a Salesman'?",
      options: ["Arthur Miller", "Shakespeare", "Chekhov", "Ibsen"],
      answer: "Arthur Miller",
    },
    {
      question: "Which stage is closest to audience?",
      options: ["Thrust stage", "Proscenium", "Arena", "Black box"],
      answer: "Thrust stage",
    },
    {
      question: "Which is improvisational theatre?",
      options: ["Improvisation", "Opera", "Mime", "Tragedy"],
      answer: "Improvisation",
    },
    {
      question: "Which theatre is in the round?",
      options: ["Arena theatre", "Proscenium", "Thrust stage", "Black box"],
      answer: "Arena theatre",
    },
    {
      question: "Which play is a tragedy?",
      options: [
        "Macbeth",
        "Twelfth Night",
        "As You Like It",
        "A Midsummer Night's Dream",
      ],
      answer: "Macbeth",
    },
    {
      question: "Which theatre form is silent?",
      options: ["Mime", "Opera", "Drama", "Comedy"],
      answer: "Mime",
    },
  ],

  Photography: [
    {
      question: "Which element affects brightness?",
      options: ["Aperture", "ISO", "Shutter speed", "Focal length"],
      answer: "Aperture",
    },
    {
      question: "Which setting controls light sensitivity?",
      options: ["ISO", "Shutter speed", "Aperture", "Focus"],
      answer: "ISO",
    },
    {
      question: "Which lens type is wide-angle?",
      options: [
        "Short focal length",
        "Long focal length",
        "Medium focal length",
        "Zoom lens",
      ],
      answer: "Short focal length",
    },
    {
      question: "Which type of photography is for landscapes?",
      options: ["Landscape", "Portrait", "Macro", "Street"],
      answer: "Landscape",
    },
    {
      question: "Which speed freezes motion?",
      options: ["Fast shutter", "Slow shutter", "Auto", "Bulb"],
      answer: "Fast shutter",
    },
    {
      question: "Which format stores highest quality?",
      options: ["RAW", "JPEG", "PNG", "GIF"],
      answer: "RAW",
    },
    {
      question: "Which element controls depth of field?",
      options: ["Aperture", "ISO", "Shutter speed", "Focal length"],
      answer: "Aperture",
    },
    {
      question: "Which photography captures small objects?",
      options: ["Macro", "Landscape", "Street", "Portrait"],
      answer: "Macro",
    },
    {
      question: "Which lens is best for portraits?",
      options: ["50mm prime", "Wide-angle", "Fisheye", "Zoom"],
      answer: "50mm prime",
    },
    {
      question: "Which lighting reduces shadows?",
      options: ["Fill light", "Backlight", "Spotlight", "Key light"],
      answer: "Fill light",
    },
  ],

  // ---------------- History ----------------
  WorldWarII: [
    {
      question: "When did WWII start?",
      options: ["1939", "1940", "1941", "1938"],
      answer: "1939",
    },
    {
      question: "Who was UK Prime Minister?",
      options: [
        "Winston Churchill",
        "Neville Chamberlain",
        "Clement Attlee",
        "Margaret Thatcher",
      ],
      answer: "Winston Churchill",
    },
    {
      question: "Which country was Axis power?",
      options: ["Germany", "USA", "UK", "Soviet Union"],
      answer: "Germany",
    },
    {
      question: "Which event started WWII?",
      options: [
        "Invasion of Poland",
        "Pearl Harbor",
        "D-Day",
        "Battle of Britain",
      ],
      answer: "Invasion of Poland",
    },
    {
      question: "Which battle stopped German advance in USSR?",
      options: ["Stalingrad", "Kursk", "Moscow", "Leningrad"],
      answer: "Stalingrad",
    },
    {
      question: "Who was US President during most of WWII?",
      options: [
        "Franklin D. Roosevelt",
        "Harry Truman",
        "Dwight Eisenhower",
        "Theodore Roosevelt",
      ],
      answer: "Franklin D. Roosevelt",
    },
    {
      question: "Which city was bombed with atomic bomb?",
      options: ["Hiroshima", "Tokyo", "Nagasaki", "Osaka"],
      answer: "Hiroshima",
    },
    {
      question: "Which conference planned post-war Europe?",
      options: [
        "Yalta Conference",
        "Tehran Conference",
        "Potsdam Conference",
        "Munich Conference",
      ],
      answer: "Yalta Conference",
    },
    {
      question: "Which battle was in Normandy?",
      options: ["D-Day", "Battle of Britain", "Stalingrad", "Bulge"],
      answer: "D-Day",
    },
    {
      question: "Which leader led Nazi Germany?",
      options: [
        "Adolf Hitler",
        "Benito Mussolini",
        "Joseph Stalin",
        "Winston Churchill",
      ],
      answer: "Adolf Hitler",
    },
  ],
  // ---------------- History continued ----------------
  AncientEgypt: [
    {
      question: "Who built the Great Pyramid of Giza?",
      options: ["Khufu", "Tutankhamun", "Ramses II", "Cleopatra"],
      answer: "Khufu",
    },
    {
      question: "Which river was central to Egyptian civilization?",
      options: ["Nile", "Tigris", "Euphrates", "Amazon"],
      answer: "Nile",
    },
    {
      question: "Who was the famous female pharaoh?",
      options: ["Cleopatra", "Nefertiti", "Hatshepsut", "Isis"],
      answer: "Hatshepsut",
    },
    {
      question: "Which writing system did Egyptians use?",
      options: ["Hieroglyphics", "Cuneiform", "Latin", "Sanskrit"],
      answer: "Hieroglyphics",
    },
    {
      question: "Which structure is a tomb?",
      options: ["Pyramid", "Temple", "Obelisk", "Sphinx"],
      answer: "Pyramid",
    },
    {
      question: "Which god was sun god?",
      options: ["Ra", "Osiris", "Anubis", "Horus"],
      answer: "Ra",
    },
    {
      question: "What is the process of preserving bodies?",
      options: ["Mummification", "Embalming", "Cremation", "Burial"],
      answer: "Mummification",
    },
    {
      question: "Who was the last pharaoh?",
      options: ["Cleopatra", "Tutankhamun", "Ramses II", "Akhenaten"],
      answer: "Cleopatra",
    },
    {
      question: "Which material was used for writing?",
      options: ["Papyrus", "Clay", "Stone", "Parchment"],
      answer: "Papyrus",
    },
    {
      question: "Which monument has a lion body and human head?",
      options: ["Sphinx", "Obelisk", "Pyramid", "Temple"],
      answer: "Sphinx",
    },
  ],

  RomanEmpire: [
    {
      question: "Who was the first Roman emperor?",
      options: ["Augustus", "Julius Caesar", "Nero", "Caligula"],
      answer: "Augustus",
    },
    {
      question: "Which city was buried by a volcano?",
      options: ["Pompeii", "Rome", "Athens", "Carthage"],
      answer: "Pompeii",
    },
    {
      question: "Which language was official?",
      options: ["Latin", "Greek", "Hebrew", "Arabic"],
      answer: "Latin",
    },
    {
      question: "Which building is famous in Rome?",
      options: ["Colosseum", "Pantheon", "Acropolis", "Parthenon"],
      answer: "Colosseum",
    },
    {
      question: "Which system of government existed early Rome?",
      options: ["Republic", "Monarchy", "Democracy", "Empire"],
      answer: "Republic",
    },
    {
      question: "Who was assassinated in 44 BC?",
      options: ["Julius Caesar", "Augustus", "Nero", "Caligula"],
      answer: "Julius Caesar",
    },
    {
      question: "Which river runs through Rome?",
      options: ["Tiber", "Nile", "Danube", "Seine"],
      answer: "Tiber",
    },
    {
      question: "Which structure transports water?",
      options: ["Aqueduct", "Colosseum", "Forum", "Pantheon"],
      answer: "Aqueduct",
    },
    {
      question: "Which gladiator fought in arenas?",
      options: ["Gladiator", "Legionary", "Centurion", "Senator"],
      answer: "Gladiator",
    },
    {
      question: "Which empire followed Roman Empire?",
      options: ["Byzantine", "Ottoman", "Mongol", "Persian"],
      answer: "Byzantine",
    },
  ],

  MedievalTimes: [
    {
      question: "Which system dominated Europe?",
      options: ["Feudalism", "Capitalism", "Democracy", "Monarchy"],
      answer: "Feudalism",
    },
    {
      question: "Which disease killed millions?",
      options: ["Black Death", "Cholera", "Smallpox", "Plague of Athens"],
      answer: "Black Death",
    },
    {
      question: "Which structure is defensive?",
      options: ["Castle", "Cathedral", "Market", "Palace"],
      answer: "Castle",
    },
    {
      question: "Who were mounted soldiers?",
      options: ["Knights", "Archers", "Infantry", "Vikings"],
      answer: "Knights",
    },
    {
      question: "Which weapon was common in battles?",
      options: ["Sword", "Gun", "Cannon", "Rifle"],
      answer: "Sword",
    },
    {
      question: "Which group invaded Europe in 8th century?",
      options: ["Vikings", "Romans", "Mongols", "Huns"],
      answer: "Vikings",
    },
    {
      question: "Which religion was dominant in Europe?",
      options: ["Christianity", "Islam", "Hinduism", "Buddhism"],
      answer: "Christianity",
    },
    {
      question: "Which court tried crimes?",
      options: ["Inquisition", "Parliament", "Senate", "Forum"],
      answer: "Inquisition",
    },
    {
      question: "Which structure hosted tournaments?",
      options: ["Castle", "Church", "Market", "Town hall"],
      answer: "Castle",
    },
    {
      question: "Which system involved lords and vassals?",
      options: ["Feudalism", "Monarchy", "Empire", "Democracy"],
      answer: "Feudalism",
    },
  ],

  ColdWar: [
    {
      question: "Which two countries were main rivals?",
      options: ["USA & USSR", "USA & Germany", "USA & China", "USA & UK"],
      answer: "USA & USSR",
    },
    {
      question: "Which wall symbolized division?",
      options: ["Berlin Wall", "Great Wall", "Hadrian's Wall", "Wall of China"],
      answer: "Berlin Wall",
    },
    {
      question: "Which alliance was Western?",
      options: ["NATO", "Warsaw Pact", "UN", "EU"],
      answer: "NATO",
    },
    {
      question: "Which policy aimed to stop communism?",
      options: ["Containment", "Detente", "Appeasement", "Marshall Plan"],
      answer: "Containment",
    },
    {
      question: "Which war was proxy in Korea?",
      options: ["Korean War", "Vietnam War", "WWII", "Cold War"],
      answer: "Korean War",
    },
    {
      question: "Which leader was USSR head during Cuban Missile Crisis?",
      options: [
        "Nikita Khrushchev",
        "Joseph Stalin",
        "Leonid Brezhnev",
        "Mikhail Gorbachev",
      ],
      answer: "Nikita Khrushchev",
    },
    {
      question: "Which US President during Cold War?",
      options: [
        "John F. Kennedy",
        "Ronald Reagan",
        "Richard Nixon",
        "Harry Truman",
      ],
      answer: "John F. Kennedy",
    },
    {
      question: "Which 1969 event eased tensions?",
      options: [
        "Moon landing",
        "Berlin Crisis",
        "Cuban Missile Crisis",
        "Vietnam War",
      ],
      answer: "Moon landing",
    },
    {
      question: "Which military alliance was Eastern?",
      options: ["Warsaw Pact", "NATO", "SEATO", "UN"],
      answer: "Warsaw Pact",
    },
    {
      question: "Which term means nuclear threat?",
      options: [
        "Mutually Assured Destruction",
        "Cold Peace",
        "Detente",
        "Arms Reduction",
      ],
      answer: "Mutually Assured Destruction",
    },
  ],

  // ---------------- Science ----------------
  Physics: [
    {
      question: "Unit of force?",
      options: ["Newton", "Joule", "Watt", "Pascal"],
      answer: "Newton",
    },
    {
      question: "Speed of light?",
      options: ["3×10^8 m/s", "3×10^6 m/s", "3×10^5 m/s", "3×10^7 m/s"],
      answer: "3×10^8 m/s",
    },
    {
      question: "Which law explains F=ma?",
      options: [
        "Newton's Second Law",
        "Newton's First Law",
        "Ohm's Law",
        "Law of Gravity",
      ],
      answer: "Newton's Second Law",
    },
    {
      question: "Unit of energy?",
      options: ["Joule", "Newton", "Pascal", "Watt"],
      answer: "Joule",
    },
    {
      question: "Acceleration due to gravity?",
      options: ["9.8 m/s²", "10 m/s²", "9.2 m/s²", "8.9 m/s²"],
      answer: "9.8 m/s²",
    },
    {
      question: "Which wave requires medium?",
      options: ["Sound", "Light", "Radio", "X-ray"],
      answer: "Sound",
    },
    {
      question: "Which particle is negative?",
      options: ["Electron", "Proton", "Neutron", "Photon"],
      answer: "Electron",
    },
    {
      question: "Unit of pressure?",
      options: ["Pascal", "Newton", "Joule", "Watt"],
      answer: "Pascal",
    },
    {
      question: "Which law is for gravity?",
      options: [
        "Newton's Law of Gravitation",
        "Ohm's Law",
        "Hooke's Law",
        "Faraday's Law",
      ],
      answer: "Newton's Law of Gravitation",
    },
    {
      question: "Unit of electric current?",
      options: ["Ampere", "Volt", "Ohm", "Watt"],
      answer: "Ampere",
    },
  ],
  // ---------------- Science continued ----------------
  Chemistry: [
    {
      question: "Symbol of Sodium?",
      options: ["Na", "S", "So", "Sd"],
      answer: "Na",
    },
    {
      question: "pH of pure water?",
      options: ["7", "0", "14", "1"],
      answer: "7",
    },
    {
      question: "Which gas is produced in photosynthesis?",
      options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
      answer: "Oxygen",
    },
    {
      question: "Atomic number of Hydrogen?",
      options: ["1", "2", "3", "4"],
      answer: "1",
    },
    {
      question: "Which bond shares electrons?",
      options: ["Covalent", "Ionic", "Metallic", "Hydrogen"],
      answer: "Covalent",
    },
    {
      question: "Which acid is in vinegar?",
      options: [
        "Acetic acid",
        "Sulfuric acid",
        "Hydrochloric acid",
        "Nitric acid",
      ],
      answer: "Acetic acid",
    },
    {
      question: "Which element is noble gas?",
      options: ["Neon", "Sodium", "Chlorine", "Oxygen"],
      answer: "Neon",
    },
    {
      question: "Which substance speeds reaction?",
      options: ["Catalyst", "Inhibitor", "Reactant", "Solvent"],
      answer: "Catalyst",
    },
    {
      question: "Which is the lightest metal?",
      options: ["Lithium", "Sodium", "Potassium", "Magnesium"],
      answer: "Lithium",
    },
    {
      question: "Which process separates mixtures by boiling?",
      options: ["Distillation", "Filtration", "Sublimation", "Chromatography"],
      answer: "Distillation",
    },
  ],

  Biology: [
    {
      question: "Basic unit of life?",
      options: ["Cell", "Atom", "Molecule", "Tissue"],
      answer: "Cell",
    },
    {
      question: "Which organ pumps blood?",
      options: ["Heart", "Lungs", "Liver", "Kidney"],
      answer: "Heart",
    },
    {
      question: "Which biomolecule stores genetic info?",
      options: ["DNA", "RNA", "Protein", "Lipid"],
      answer: "DNA",
    },
    {
      question: "Which gas is needed for respiration?",
      options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
      answer: "Oxygen",
    },
    {
      question: "Which blood cells fight infection?",
      options: ["White blood cells", "Red blood cells", "Platelets", "Plasma"],
      answer: "White blood cells",
    },
    {
      question: "Which tissue connects muscles to bones?",
      options: ["Tendon", "Ligament", "Cartilage", "Nerve"],
      answer: "Tendon",
    },
    {
      question: "Which process makes new cells?",
      options: ["Mitosis", "Meiosis", "Photosynthesis", "Respiration"],
      answer: "Mitosis",
    },
    {
      question: "Which organelle produces energy?",
      options: ["Mitochondria", "Nucleus", "Ribosome", "Chloroplast"],
      answer: "Mitochondria",
    },
    {
      question: "Which blood component clots?",
      options: ["Platelets", "RBCs", "WBCs", "Plasma"],
      answer: "Platelets",
    },
    {
      question: "Which kingdom has multicellular organisms?",
      options: ["Animalia", "Monera", "Protista", "Fungi"],
      answer: "Animalia",
    },
  ],

  Astronomy: [
    {
      question: "Planet nearest to Sun?",
      options: ["Mercury", "Venus", "Earth", "Mars"],
      answer: "Mercury",
    },
    {
      question: "Largest planet in solar system?",
      options: ["Jupiter", "Saturn", "Earth", "Neptune"],
      answer: "Jupiter",
    },
    {
      question: "Which planet is red?",
      options: ["Mars", "Venus", "Jupiter", "Mercury"],
      answer: "Mars",
    },
    {
      question: "Which galaxy is Milky Way?",
      options: ["Spiral", "Elliptical", "Irregular", "Lenticular"],
      answer: "Spiral",
    },
    {
      question: "Which star is closest to Earth?",
      options: ["Sun", "Proxima Centauri", "Sirius", "Alpha Centauri"],
      answer: "Sun",
    },
    {
      question: "What causes day and night?",
      options: [
        "Earth rotation",
        "Earth orbit",
        "Sun rotation",
        "Moon rotation",
      ],
      answer: "Earth rotation",
    },
    {
      question: "Which planet has rings?",
      options: ["Saturn", "Jupiter", "Mars", "Earth"],
      answer: "Saturn",
    },
    {
      question: "Which moon orbits Earth?",
      options: ["Moon", "Europa", "Titan", "Ganymede"],
      answer: "Moon",
    },
    {
      question: "Which planet is blue?",
      options: ["Neptune", "Mars", "Earth", "Jupiter"],
      answer: "Neptune",
    },
    {
      question: "What is a light year?",
      options: [
        "Distance light travels in a year",
        "Time light takes to travel Sun",
        "Speed of light",
        "Distance Earth to Sun",
      ],
      answer: "Distance light travels in a year",
    },
  ],

  Geology: [
    {
      question: "Earth's outer layer?",
      options: ["Crust", "Mantle", "Core", "Lithosphere"],
      answer: "Crust",
    },
    {
      question: "Hardest mineral?",
      options: ["Diamond", "Quartz", "Topaz", "Graphite"],
      answer: "Diamond",
    },
    {
      question: "Molten rock under surface?",
      options: ["Magma", "Lava", "Basalt", "Granite"],
      answer: "Magma",
    },
    {
      question: "Which rock is sedimentary?",
      options: ["Sandstone", "Granite", "Basalt", "Marble"],
      answer: "Sandstone",
    },
    {
      question: "Which plate boundary causes earthquakes?",
      options: ["Transform", "Convergent", "Divergent", "All"],
      answer: "Transform",
    },
    {
      question: "Earth's core is mostly?",
      options: ["Iron and Nickel", "Oxygen", "Silicon", "Magnesium"],
      answer: "Iron and Nickel",
    },
    {
      question: "Which rock forms from lava?",
      options: ["Igneous", "Sedimentary", "Metamorphic", "Shale"],
      answer: "Igneous",
    },
    {
      question: "Which rock changes under pressure?",
      options: ["Metamorphic", "Igneous", "Sedimentary", "Basalt"],
      answer: "Metamorphic",
    },
    {
      question: "Earthquake measurement?",
      options: ["Richter scale", "Celsius", "Beaufort scale", "Decibel"],
      answer: "Richter scale",
    },
    {
      question: "Which layer is liquid?",
      options: ["Outer core", "Crust", "Mantle", "Inner core"],
      answer: "Outer core",
    },
  ],
};
