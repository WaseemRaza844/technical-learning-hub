window.PROGRAMMING = {
  "title": "Programming & Software Engineering — Core concepts across Python, Java, C and C++",
  "short": "Programming",
  "practice": "practice_programming.py",
  "language": "Python",
  "topics": [
    "1. Programming paradigms, types & execution",
    "2. Object-oriented programming & design principles",
    "3. Variables, references, mutability & copying",
    "4. C and C++ — memory, pointers & ownership",
    "5. Python — object model, iterators & data science",
    "6. Java — JVM, interfaces & object semantics",
    "7. Data structures, algorithms & complexity",
    "8. Concurrency, parallelism & asynchronous programming",
    "9. Software engineering, testing & reliability"
  ],
  "primer": [
    {
      "topic": 0,
      "title": "How programs are expressed, checked and executed",
      "paragraphs": [
        "Procedural programming organizes tasks into functions and explicit steps; OOP organizes state and behavior into objects; functional programming emphasizes function composition, immutability and controlled side effects. Declarative programming specifies desired results rather than detailed steps (SQL is a familiar example). Python, Java and C++ support multiple paradigms; C is primarily procedural. A scripting language is typically used for automation or orchestration, not a rigid category of execution model.",
        "Compilation translates code into another representation before execution; interpretation executes a representation through an interpreter. They can coexist. C and C++ commonly compile ahead of time to native code, with preprocessing, compilation, assembly and linking. Java commonly compiles to JVM bytecode, then interprets and/or JIT-compiles it. CPython normally compiles source to bytecode that its runtime executes. JIT means just-in-time compilation during execution.",
        "Static typing checks types primarily before running; dynamic typing checks operations against runtime objects. Python names can refer to objects of different types; C, C++ and Java generally have statically typed variables and expressions. Type inference does not mean dynamic typing. Scope determines where a name is visible; lifetime determines how long an object exists. Lexical scope follows program structure. Static typing, memory safety and compilation strategy are separate properties.",
        "A function encapsulates reusable behavior. Pure functions have no observable side effects and depend only on inputs; impure functions may modify state or perform I/O. Recursion requires a base case and progress toward it; stack depth can limit it. Errors can be compile-time diagnostics, runtime failures or logical defects. Exceptions propagate up the call stack unless handled; C commonly uses error codes and explicit cleanup."
      ],
      "sections": [
        {
          "heading": "Paradigms and abstraction",
          "text": "Procedural programming organizes tasks into functions and explicit steps; OOP organizes state and behavior into objects; functional programming emphasizes function composition, immutability and controlled side effects. Declarative programming specifies desired results rather than detailed steps (SQL is a familiar example). Python, Java and C++ support multiple paradigms; C is primarily procedural. A scripting language is typically used for automation or orchestration, not a rigid category of execution model."
        },
        {
          "heading": "Compilation, interpretation and runtime",
          "text": "Compilation translates code into another representation before execution; interpretation executes a representation through an interpreter. They can coexist. C and C++ commonly compile ahead of time to native code, with preprocessing, compilation, assembly and linking. Java commonly compiles to JVM bytecode, then interprets and/or JIT-compiles it. CPython normally compiles source to bytecode that its runtime executes. JIT means just-in-time compilation during execution."
        },
        {
          "heading": "Types, scope and lifetime",
          "text": "Static typing checks types primarily before running; dynamic typing checks operations against runtime objects. Python names can refer to objects of different types; C, C++ and Java generally have statically typed variables and expressions. Type inference does not mean dynamic typing. Scope determines where a name is visible; lifetime determines how long an object exists. Lexical scope follows program structure. Static typing, memory safety and compilation strategy are separate properties."
        },
        {
          "heading": "Functions, recursion and errors",
          "text": "A function encapsulates reusable behavior. Pure functions have no observable side effects and depend only on inputs; impure functions may modify state or perform I/O. Recursion requires a base case and progress toward it; stack depth can limit it. Errors can be compile-time diagnostics, runtime failures or logical defects. Exceptions propagate up the call stack unless handled; C commonly uses error codes and explicit cleanup."
        }
      ],
      "worked": "Example: a Python automation script parses KPI logs, calls reusable functions, and writes an output file. A C++ component may perform time-sensitive numerical processing. Java may host a long-running service. The languages differ in runtime and ownership, not just syntax.",
      "takeaway": "Avoid simplistic claims that Python is never compiled, Java is purely interpreted, or all compiled code is faster. Execution depends on implementation, workload, optimization and libraries.",
      "comparison": {
        "title": "Comparison and interview reference",
        "headers": [
          "Language",
          "Typical execution",
          "Type / memory model"
        ],
        "rows": [
          [
            "C",
            "Native ahead-of-time",
            "Static types; explicit memory management"
          ],
          [
            "C++",
            "Native ahead-of-time",
            "Static types; RAII and explicit ownership"
          ],
          [
            "Java",
            "Bytecode, JVM interpreter/JIT",
            "Static types; managed references"
          ],
          [
            "Python (CPython)",
            "Bytecode and runtime execution",
            "Dynamic typing; managed objects"
          ],
          [
            "JavaScript",
            "Runtime interpreter/JIT depending on engine",
            "Dynamic typing; managed objects"
          ]
        ]
      },
      "example": "# Python: names can be rebound to different types\nx = 10\nx = 'ten'\n// Java: a statically typed variable has a declared/inferred type\n// int x = 10; x = \"ten\";  // compilation error"
    },
    {
      "topic": 1,
      "title": "Object-oriented programming: design, not just syntax",
      "paragraphs": [
        "A class describes a type's behavior and usually its state layout; an object is an instance with identity, state and behavior. Constructors initialize valid objects. Instance members operate on individual instances, whereas class/static members belong to a class or type. Language semantics differ: Python class attributes may be shared across instances; Java static methods do not dispatch like overridden instance methods.",
        "Encapsulation bundles state and behavior and protects invariants through a controlled interface. Abstraction exposes essential operations and hides implementation details. Inheritance expresses subtype relationships when substitutability holds. Polymorphism permits different implementations behind a common operation. Compile-time overloading and runtime overriding are distinct mechanisms; Python commonly uses duck typing and default arguments rather than Java-style signature overloading.",
        "An interface defines a behavioral contract; Java interfaces can also have default/static methods. Abstract classes can hold shared state and implementation while requiring subclasses to complete operations. C++ commonly uses abstract base classes with pure virtual methods; Python uses duck typing, protocols or ABCs. Composition assembles objects via has-a relationships and often avoids fragile inheritance. C++ and Python support multiple class inheritance; Java classes extend one class but may implement many interfaces.",
        "SOLID: single responsibility (one reason to change), open/closed (extend without unnecessary modification), Liskov substitution (subtypes honor contracts), interface segregation (small focused interfaces), dependency inversion (depend on abstractions rather than concrete details). Strategy swaps behavior, Factory centralizes creation, Observer publishes changes, Adapter translates interfaces. Apply patterns to solve concrete problems rather than add needless layers."
      ],
      "sections": [
        {
          "heading": "Class, object, state and methods",
          "text": "A class describes a type's behavior and usually its state layout; an object is an instance with identity, state and behavior. Constructors initialize valid objects. Instance members operate on individual instances, whereas class/static members belong to a class or type. Language semantics differ: Python class attributes may be shared across instances; Java static methods do not dispatch like overridden instance methods."
        },
        {
          "heading": "Four pillars: encapsulation, abstraction, inheritance, polymorphism",
          "text": "Encapsulation bundles state and behavior and protects invariants through a controlled interface. Abstraction exposes essential operations and hides implementation details. Inheritance expresses subtype relationships when substitutability holds. Polymorphism permits different implementations behind a common operation. Compile-time overloading and runtime overriding are distinct mechanisms; Python commonly uses duck typing and default arguments rather than Java-style signature overloading."
        },
        {
          "heading": "Interfaces, abstract classes and composition",
          "text": "An interface defines a behavioral contract; Java interfaces can also have default/static methods. Abstract classes can hold shared state and implementation while requiring subclasses to complete operations. C++ commonly uses abstract base classes with pure virtual methods; Python uses duck typing, protocols or ABCs. Composition assembles objects via has-a relationships and often avoids fragile inheritance. C++ and Python support multiple class inheritance; Java classes extend one class but may implement many interfaces."
        },
        {
          "heading": "SOLID and patterns",
          "text": "SOLID: single responsibility (one reason to change), open/closed (extend without unnecessary modification), Liskov substitution (subtypes honor contracts), interface segregation (small focused interfaces), dependency inversion (depend on abstractions rather than concrete details). Strategy swaps behavior, Factory centralizes creation, Observer publishes changes, Adapter translates interfaces. Apply patterns to solve concrete problems rather than add needless layers."
        }
      ],
      "worked": "A NetworkMonitor uses a Detector interface with ThresholdDetector and MLDetector implementations. The monitor calls detect() without knowing the algorithm, and composition lets you replace the detector without rewriting monitoring logic.",
      "takeaway": "Encapsulation is about invariants, abstraction about the public contract, inheritance about is-a, composition about has-a, and polymorphism about interchangeable behavior.",
      "comparison": {
        "title": "Comparison and interview reference",
        "headers": [
          "Concept",
          "Question to ask",
          "Example"
        ],
        "rows": [
          [
            "Encapsulation",
            "How do we protect state?",
            "Validated update method"
          ],
          [
            "Abstraction",
            "What operation does the caller need?",
            "Detector.detect()"
          ],
          [
            "Inheritance",
            "Is this a valid subtype?",
            "MLDetector implements Detector"
          ],
          [
            "Composition",
            "Does one object contain/use another?",
            "Monitor has a Detector"
          ],
          [
            "Polymorphism",
            "Can callers use different implementations?",
            "Same detect() call"
          ],
          [
            "Overloading / overriding",
            "Same name with different signatures / replace inherited behavior",
            "Java overload vs override"
          ]
        ]
      },
      "example": "# Python: interchangeable behavior via composition\nclass Monitor:\n    def __init__(self, detector):\n        self.detector = detector\n    def run(self, sample):\n        return self.detector.detect(sample)"
    },
    {
      "topic": 2,
      "title": "Object identity, aliasing and copies",
      "paragraphs": [
        "Assignment can mean copying a value or binding a name to the same object, depending on language/type. Python assignment binds names; Java primitive assignment copies values and object-reference assignment copies a reference. C struct assignment copies its fields by value; pointer fields still refer to the same pointees. C++ value semantics depend on the type's copy operations. Identity asks whether two references denote the same object; equality asks whether their values compare equal.",
        "Mutable objects can change in place; immutable objects cannot change their own value. Python lists and dicts are mutable; strings and tuples are immutable (a tuple can contain mutable objects). Python uses object sharing: a function receives a binding to the same argument object; mutation may be visible, rebinding is local. Java is always pass-by-value, including copied reference values. C passes values, including pointers; C++ supports by-value, references and pointers.",
        "An alias refers to the same object. A shallow copy creates a new outer container but shares contained references. A deep copy recursively copies supported nested objects while preserving appropriate internal aliasing; custom behavior and external resources complicate this. A view is a separate object providing access to underlying storage, so changes may propagate. NumPy basic slicing generally returns a view; advanced indexing generally returns a copy when reading. reshape may be a view or copy; copy() creates independent array data, but object-dtype elements are still references.",
        "Python == compares values according to type; is tests identity. Java == compares primitive values or reference identity; equals() can define logical equality. Objects that compare equal must have equal hashes if used as hash keys; hash stability matters while stored in a collection. C string comparison needs strcmp rather than comparing char pointers; C++ std::string supports content equality. Immutable value objects are often easier to reason about."
      ],
      "sections": [
        {
          "heading": "Names, values and references",
          "text": "Assignment can mean copying a value or binding a name to the same object, depending on language/type. Python assignment binds names; Java primitive assignment copies values and object-reference assignment copies a reference. C struct assignment copies its fields by value; pointer fields still refer to the same pointees. C++ value semantics depend on the type's copy operations. Identity asks whether two references denote the same object; equality asks whether their values compare equal."
        },
        {
          "heading": "Mutability and argument passing",
          "text": "Mutable objects can change in place; immutable objects cannot change their own value. Python lists and dicts are mutable; strings and tuples are immutable (a tuple can contain mutable objects). Python uses object sharing: a function receives a binding to the same argument object; mutation may be visible, rebinding is local. Java is always pass-by-value, including copied reference values. C passes values, including pointers; C++ supports by-value, references and pointers."
        },
        {
          "heading": "Shallow copy, deep copy and view",
          "text": "An alias refers to the same object. A shallow copy creates a new outer container but shares contained references. A deep copy recursively copies supported nested objects while preserving appropriate internal aliasing; custom behavior and external resources complicate this. A view is a separate object providing access to underlying storage, so changes may propagate. NumPy basic slicing generally returns a view; advanced indexing generally returns a copy when reading. reshape may be a view or copy; copy() creates independent array data, but object-dtype elements are still references."
        },
        {
          "heading": "Equality, hashing and immutability",
          "text": "Python == compares values according to type; is tests identity. Java == compares primitive values or reference identity; equals() can define logical equality. Objects that compare equal must have equal hashes if used as hash keys; hash stability matters while stored in a collection. C string comparison needs strcmp rather than comparing char pointers; C++ std::string supports content equality. Immutable value objects are often easier to reason about."
        }
      ],
      "worked": "Given a=[[1],[2]], b=a, c=a.copy(), and d=copy.deepcopy(a), a[0].append(9) changes the nested list seen by a, b and c, but d remains [[1],[2]]. Replacing a[0] instead would not replace c[0], because c has its own outer list.",
      "takeaway": "Ask two separate questions: Is it a new object? Does it share nested references or underlying storage? A deep copy and a view serve opposite goals: isolation versus shared access.",
      "comparison": {
        "title": "Comparison and interview reference",
        "headers": [
          "Operation",
          "New outer object?",
          "Shares nested data/storage?"
        ],
        "rows": [
          [
            "b = a (Python)",
            "No",
            "Same object"
          ],
          [
            "b = a.copy() (list)",
            "Yes",
            "Nested references shared"
          ],
          [
            "copy.deepcopy(a)",
            "Usually for mutable containers",
            "Recursively copied, with type-specific exceptions"
          ],
          [
            "NumPy a[1:4]",
            "Yes, array view",
            "Usually shares underlying buffer"
          ],
          [
            "NumPy a.copy()",
            "Yes",
            "Independent array buffer"
          ],
          [
            "NumPy advanced indexing read",
            "Yes",
            "Independent array buffer"
          ]
        ]
      },
      "example": "import copy\nimport numpy as np\nx = [[1], [2]]\ny = x.copy(); z = copy.deepcopy(x)\nx[0].append(9)\n# y == [[1, 9], [2]], z == [[1], [2]]\na = np.arange(5)\nv = a[1:4]       # view\nc = a[1:4].copy() # independent buffer\nv[0] = 99        # a[1] == 99; c[0] == 1"
    },
    {
      "topic": 3,
      "title": "C and C++: lifetime, ownership and resource management",
      "paragraphs": [
        "Automatic local objects normally live until their scope ends; static-storage objects live for the program duration; dynamically allocated objects require lifetime management. Stack and heap are common implementation mechanisms, not exact language-level guarantees. A pointer stores an address-like value; dereferencing requires a valid appropriately typed object. A C++ reference is an alias, usually must be initialized, and cannot be reseated. A null pointer does not point to a valid object.",
        "malloc allocates uninitialized storage; calloc initializes bytes to zero; realloc may move storage, so preserve the original pointer until success. Pair allocations with free. A memory leak occurs when allocated storage is no longer released; dangling pointers refer to dead objects; use-after-free, out-of-bounds access and double-free can cause undefined behavior. C strings are NUL-terminated char sequences; buffer sizes must allow the terminator. sizeof array versus sizeof pointer differs, and arrays usually decay to pointers in function parameters.",
        "RAII (Resource Acquisition Is Initialization) ties resource ownership to object lifetime: constructors/acquisition create an owner and destructors release resources, including during normal exception unwinding. std::vector and std::string manage storage; unique_ptr expresses exclusive ownership, shared_ptr shared ownership, weak_ptr non-owning observation of shared resources. Avoid unnecessary shared ownership and shared_ptr cycles. Prefer make_unique/make_shared and containers over raw owning pointers.",
        "C++ copy constructors and assignments define copy semantics; compiler-generated copies are memberwise, so raw owning pointer members can cause double deletion if not managed. Move transfers resources when the type supports it; std::move is a cast that enables move overloads, not a transfer by itself. Moved-from standard-library objects are generally valid but unspecified unless documented otherwise. Rule of zero prefers RAII members; rule of five addresses copy/move/destructor for owning types. const constrains modification through an access path; virtual methods enable dynamic dispatch; a polymorphic base deleted through a base pointer should have a virtual destructor."
      ],
      "sections": [
        {
          "heading": "Memory and storage duration",
          "text": "Automatic local objects normally live until their scope ends; static-storage objects live for the program duration; dynamically allocated objects require lifetime management. Stack and heap are common implementation mechanisms, not exact language-level guarantees. A pointer stores an address-like value; dereferencing requires a valid appropriately typed object. A C++ reference is an alias, usually must be initialized, and cannot be reseated. A null pointer does not point to a valid object."
        },
        {
          "heading": "C allocation and pitfalls",
          "text": "malloc allocates uninitialized storage; calloc initializes bytes to zero; realloc may move storage, so preserve the original pointer until success. Pair allocations with free. A memory leak occurs when allocated storage is no longer released; dangling pointers refer to dead objects; use-after-free, out-of-bounds access and double-free can cause undefined behavior. C strings are NUL-terminated char sequences; buffer sizes must allow the terminator. sizeof array versus sizeof pointer differs, and arrays usually decay to pointers in function parameters."
        },
        {
          "heading": "C++ ownership, RAII and smart pointers",
          "text": "RAII (Resource Acquisition Is Initialization) ties resource ownership to object lifetime: constructors/acquisition create an owner and destructors release resources, including during normal exception unwinding. std::vector and std::string manage storage; unique_ptr expresses exclusive ownership, shared_ptr shared ownership, weak_ptr non-owning observation of shared resources. Avoid unnecessary shared ownership and shared_ptr cycles. Prefer make_unique/make_shared and containers over raw owning pointers."
        },
        {
          "heading": "Copy, move, const and polymorphism",
          "text": "C++ copy constructors and assignments define copy semantics; compiler-generated copies are memberwise, so raw owning pointer members can cause double deletion if not managed. Move transfers resources when the type supports it; std::move is a cast that enables move overloads, not a transfer by itself. Moved-from standard-library objects are generally valid but unspecified unless documented otherwise. Rule of zero prefers RAII members; rule of five addresses copy/move/destructor for owning types. const constrains modification through an access path; virtual methods enable dynamic dispatch; a polymorphic base deleted through a base pointer should have a virtual destructor."
        }
      ],
      "worked": "A C function allocates a buffer with malloc and must free it on all paths. A C++ function using std::vector allocates internally and automatically releases resources as the vector goes out of scope. Returning a reference or pointer to a local automatic object is invalid after its lifetime ends.",
      "takeaway": "Distinguish pointer ownership from mere access. Do not mix malloc/free with new/delete, and do not treat a dangling pointer as safe just because it is non-null.",
      "comparison": {
        "title": "Comparison and interview reference",
        "headers": [
          "Mechanism",
          "Typical use",
          "Lifetime rule"
        ],
        "rows": [
          [
            "Automatic object",
            "Local variable",
            "Scope exit"
          ],
          [
            "malloc / free",
            "C dynamic storage",
            "Explicit release"
          ],
          [
            "new / delete",
            "C++ raw allocation",
            "Matching delete form"
          ],
          [
            "std::vector / string",
            "C++ owned data",
            "RAII"
          ],
          [
            "unique_ptr",
            "One owner",
            "Automatic release"
          ],
          [
            "shared_ptr / weak_ptr",
            "Shared ownership / observer",
            "Release at last strong owner / no ownership"
          ]
        ]
      },
      "example": "// C++: RAII and exclusive ownership\n#include <memory>\n#include <vector>\nvoid work() {\n    std::vector<int> values{1, 2, 3};\n    auto p = std::make_unique<int>(42);\n} // both resources released automatically"
    },
    {
      "topic": 4,
      "title": "Python internals and data-oriented programming",
      "paragraphs": [
        "list is an ordered mutable sequence; tuple is an immutable sequence; dict maps hashable keys to values; set stores unique hashable elements. Dict/set operations are typically average O(1), not guaranteed worst-case. List append is amortized O(1); insertion near the front is O(n). Choose based on ordering, membership, indexing and mutation. Python default argument expressions are evaluated once at function definition; mutable defaults can accidentally retain state.",
        "An iterable can provide an iterator; an iterator yields successive items via next() until StopIteration. A generator function uses yield, suspends its state between values and normally produces items lazily; generator objects are generally single-pass. Decorators transform or wrap functions/classes, useful for timing, logging and authorization. Closures capture variables from an enclosing scope; Python's late binding can surprise in loops. Context managers define setup/cleanup through with.",
        "Modules organize reusable code; packages organize modules. Imports normally reuse a cached module within a process. try/except handles specific exceptions, finally handles cleanup, and with manages resources even when exceptions propagate. CPython commonly combines reference counting with cyclic garbage collection; Python language semantics do not guarantee immediate finalization, so explicitly manage external resources.",
        "NumPy arrays have dtype, shape, strides and a data buffer, unlike lists of object references. Broadcasting aligns dimensions from the right, permitting equal sizes or size 1. Vectorized operations often call optimized compiled routines and reduce Python-loop overhead. Basic slicing creates shared views, fancy indexing usually copies, and noncontiguous arrays may require copies for some operations. Pandas copy/view and assignment behavior depends on operation and version/configuration; use explicit copy() when isolation is intended and .loc for clear assignments."
      ],
      "sections": [
        {
          "heading": "Collections and object behavior",
          "text": "list is an ordered mutable sequence; tuple is an immutable sequence; dict maps hashable keys to values; set stores unique hashable elements. Dict/set operations are typically average O(1), not guaranteed worst-case. List append is amortized O(1); insertion near the front is O(n). Choose based on ordering, membership, indexing and mutation. Python default argument expressions are evaluated once at function definition; mutable defaults can accidentally retain state."
        },
        {
          "heading": "Iterables, iterators, generators and decorators",
          "text": "An iterable can provide an iterator; an iterator yields successive items via next() until StopIteration. A generator function uses yield, suspends its state between values and normally produces items lazily; generator objects are generally single-pass. Decorators transform or wrap functions/classes, useful for timing, logging and authorization. Closures capture variables from an enclosing scope; Python's late binding can surprise in loops. Context managers define setup/cleanup through with."
        },
        {
          "heading": "Modules, exceptions and managed memory",
          "text": "Modules organize reusable code; packages organize modules. Imports normally reuse a cached module within a process. try/except handles specific exceptions, finally handles cleanup, and with manages resources even when exceptions propagate. CPython commonly combines reference counting with cyclic garbage collection; Python language semantics do not guarantee immediate finalization, so explicitly manage external resources."
        },
        {
          "heading": "NumPy, vectorization and Python performance",
          "text": "NumPy arrays have dtype, shape, strides and a data buffer, unlike lists of object references. Broadcasting aligns dimensions from the right, permitting equal sizes or size 1. Vectorized operations often call optimized compiled routines and reduce Python-loop overhead. Basic slicing creates shared views, fancy indexing usually copies, and noncontiguous arrays may require copies for some operations. Pandas copy/view and assignment behavior depends on operation and version/configuration; use explicit copy() when isolation is intended and .loc for clear assignments."
        }
      ],
      "worked": "For a large file, yield one parsed log record at a time instead of reading everything into a list. For numerical data, an ndarray slice may share memory; use np.shares_memory(a, b) to inspect sharing for ordinary arrays. Copy intentionally before mutating a dataset used by another component.",
      "takeaway": "Generators save memory only if downstream processing stays streaming. Python name binding is not C++ reference passing; NumPy views are about shared buffer storage rather than only nested references.",
      "comparison": {
        "title": "Comparison and interview reference",
        "headers": [
          "Concept",
          "Behavior",
          "Common interview trap"
        ],
        "rows": [
          [
            "List / tuple",
            "Mutable / immutable outer sequence",
            "Tuple can contain mutable objects"
          ],
          [
            "Dict / set",
            "Hash-based lookup",
            "Hash stability matters"
          ],
          [
            "Generator",
            "Lazy single-pass iterator",
            "Exhausted after iteration"
          ],
          [
            "Decorator",
            "Wrap/transform callable",
            "Preserve metadata with wraps"
          ],
          [
            "Context manager",
            "Deterministic resource scope",
            "GC is not a file-close strategy"
          ],
          [
            "NumPy view",
            "Shares buffer",
            "Mutation can affect original"
          ]
        ]
      },
      "example": "def collect(item, items=None):\n    if items is None:\n        items = []\n    items.append(item)\n    return items\n\ndef squares(n):\n    for i in range(n):\n        yield i * i\n\nwith open('data.txt', encoding='utf-8') as f:\n    for line in f:\n        pass  # stream lines"
    },
    {
      "topic": 5,
      "title": "Java fundamentals and cross-language comparisons",
      "paragraphs": [
        "The JVM executes Java bytecode; the JDK provides development tools including javac and runtime components. A runtime environment includes the JVM and libraries; JRE is a traditional term, not necessarily a separate modern distribution. Bytecode can run on compatible JVMs. JIT compilation and garbage collection are implementation/runtime concerns, distinct from source-level typing.",
        "Java separates primitive values from reference types. It always passes arguments by value, even object references. Instance overriding normally dispatches based on the runtime type; overloading resolves using compile-time information. Static methods are hidden, not dynamically overridden. Interfaces allow multiple contracts; abstract classes can share state and constructors. final can prohibit reassignment, overriding or subclassing depending on context, but final references do not make objects immutable.",
        "ArrayList offers efficient indexed access and amortized append; LinkedList has linked nodes and linear indexed access. HashMap/HashSet use hashing; TreeMap maintains sorted keys; collection thread safety varies. Generic types provide compile-time checking, with Java generics largely implemented through erasure. equals() and hashCode() must agree. Strings are immutable; StringBuilder is useful for repeated mutable string construction.",
        "Checked exceptions generally must be caught or declared, while unchecked RuntimeException types need not be. Garbage collection reclaims unreachable managed objects, but retained references can cause memory leaks. Use try-with-resources for AutoCloseable resources. Java does not expose C-style direct pointer arithmetic. Concurrency uses threads, executors and synchronization; final/volatile/synchronized have different guarantees."
      ],
      "sections": [
        {
          "heading": "JVM, JDK and runtime",
          "text": "The JVM executes Java bytecode; the JDK provides development tools including javac and runtime components. A runtime environment includes the JVM and libraries; JRE is a traditional term, not necessarily a separate modern distribution. Bytecode can run on compatible JVMs. JIT compilation and garbage collection are implementation/runtime concerns, distinct from source-level typing."
        },
        {
          "heading": "Objects, methods, interfaces and access",
          "text": "Java separates primitive values from reference types. It always passes arguments by value, even object references. Instance overriding normally dispatches based on the runtime type; overloading resolves using compile-time information. Static methods are hidden, not dynamically overridden. Interfaces allow multiple contracts; abstract classes can share state and constructors. final can prohibit reassignment, overriding or subclassing depending on context, but final references do not make objects immutable."
        },
        {
          "heading": "Collections, generics and equality",
          "text": "ArrayList offers efficient indexed access and amortized append; LinkedList has linked nodes and linear indexed access. HashMap/HashSet use hashing; TreeMap maintains sorted keys; collection thread safety varies. Generic types provide compile-time checking, with Java generics largely implemented through erasure. equals() and hashCode() must agree. Strings are immutable; StringBuilder is useful for repeated mutable string construction."
        },
        {
          "heading": "Exceptions, GC and resource ownership",
          "text": "Checked exceptions generally must be caught or declared, while unchecked RuntimeException types need not be. Garbage collection reclaims unreachable managed objects, but retained references can cause memory leaks. Use try-with-resources for AutoCloseable resources. Java does not expose C-style direct pointer arithmetic. Concurrency uses threads, executors and synchronization; final/volatile/synchronized have different guarantees."
        }
      ],
      "worked": "If a Java function receives List<Integer> xs, xs.add(1) modifies the caller's list, while assigning xs = new ArrayList<>() changes only the function's local reference. The reference was copied by value; the original object was shared.",
      "takeaway": "Java is not pass-by-reference. Garbage collection manages reachability, not all external resources. Use equals() for logical object equality and keep hashCode consistent.",
      "comparison": {
        "title": "Comparison and interview reference",
        "headers": [
          "Feature",
          "Java",
          "Python / C++ contrast"
        ],
        "rows": [
          [
            "Typing",
            "Static with generics",
            "Python dynamic; C++ templates"
          ],
          [
            "Object arguments",
            "Copied reference value",
            "Python object sharing; C++ references possible"
          ],
          [
            "Dispatch",
            "Virtual instance methods by default with exceptions",
            "C++ uses virtual; Python dynamic lookup"
          ],
          [
            "Memory",
            "Managed GC",
            "C++ RAII; Python managed objects"
          ],
          [
            "Cleanup",
            "try-with-resources",
            "Python with; C++ destructors"
          ]
        ]
      },
      "example": "// Java: reference passed by value\nstatic void change(java.util.List<Integer> xs) {\n    xs.add(1);                  // caller sees mutation\n    xs = new java.util.ArrayList<>(); // caller reference unchanged\n}\n// Call with a mutable list, not List.of(...)."
    },
    {
      "topic": 6,
      "title": "Data structures and complexity: choose the right representation",
      "paragraphs": [
        "Big-O describes an asymptotic upper bound; Θ a tight bound and Ω a lower bound. Discuss worst, average and amortized cost distinctly. A single scan is O(n), nested independent loops over n items are often O(n²), binary search on sorted random-access data is O(log n), comparison sorting generally needs Ω(n log n) comparisons in the worst case. Space complexity includes auxiliary memory; recursion also consumes stack frames.",
        "Dynamic arrays provide O(1) indexed access and amortized O(1) append but middle insertion/deletion shifts elements. Linked lists allow O(1) insertion/deletion given the relevant node/links, but finding a position is O(n). Stack is LIFO; queue is FIFO; deque supports both ends. Python list is suitable as a stack, collections.deque for FIFO operations.",
        "Hash maps support expected/average constant-time lookup under suitable hashing and load; collisions require resolution. Balanced search trees provide O(log n) ordered operations. A binary heap supports O(1) peek and O(log n) insertion/removal of the root. Graph adjacency lists require O(V+E) traversal/storage for ordinary BFS/DFS. BFS finds minimum-edge paths in unweighted graphs; DFS explores deeply and supports cycle/structure analysis.",
        "Two pointers and sliding windows can replace nested scans for suitable sequence constraints. Hashing trades memory for fast lookup. Divide-and-conquer splits a problem into independent subproblems; dynamic programming caches overlapping subproblems with optimal substructure. Greedy algorithms need a correctness argument, not just locally best choices. Test boundaries, empty data, duplicates, invalid inputs and complexity."
      ],
      "sections": [
        {
          "heading": "Complexity and algorithm analysis",
          "text": "Big-O describes an asymptotic upper bound; Θ a tight bound and Ω a lower bound. Discuss worst, average and amortized cost distinctly. A single scan is O(n), nested independent loops over n items are often O(n²), binary search on sorted random-access data is O(log n), comparison sorting generally needs Ω(n log n) comparisons in the worst case. Space complexity includes auxiliary memory; recursion also consumes stack frames."
        },
        {
          "heading": "Arrays, linked lists, stacks and queues",
          "text": "Dynamic arrays provide O(1) indexed access and amortized O(1) append but middle insertion/deletion shifts elements. Linked lists allow O(1) insertion/deletion given the relevant node/links, but finding a position is O(n). Stack is LIFO; queue is FIFO; deque supports both ends. Python list is suitable as a stack, collections.deque for FIFO operations."
        },
        {
          "heading": "Hash tables, trees, heaps and graphs",
          "text": "Hash maps support expected/average constant-time lookup under suitable hashing and load; collisions require resolution. Balanced search trees provide O(log n) ordered operations. A binary heap supports O(1) peek and O(log n) insertion/removal of the root. Graph adjacency lists require O(V+E) traversal/storage for ordinary BFS/DFS. BFS finds minimum-edge paths in unweighted graphs; DFS explores deeply and supports cycle/structure analysis."
        },
        {
          "heading": "Common problem-solving patterns",
          "text": "Two pointers and sliding windows can replace nested scans for suitable sequence constraints. Hashing trades memory for fast lookup. Divide-and-conquer splits a problem into independent subproblems; dynamic programming caches overlapping subproblems with optimal substructure. Greedy algorithms need a correctness argument, not just locally best choices. Test boundaries, empty data, duplicates, invalid inputs and complexity."
        }
      ],
      "worked": "For finding duplicates in n device IDs, nested pair comparisons take O(n²), whereas a set-based scan typically takes O(n) time with O(n) additional space. If input is sorted, adjacent comparisons may avoid extra storage.",
      "takeaway": "State the assumptions behind complexity claims: binary search needs sorted random-access data, linked-list O(1) insertion needs an available position, and hash lookup is not universally worst-case O(1).",
      "comparison": {
        "title": "Comparison and interview reference",
        "headers": [
          "Structure",
          "Typical operations",
          "Example"
        ],
        "rows": [
          [
            "Dynamic array",
            "Index O(1), append amortized O(1)",
            "Python list / Java ArrayList / C++ vector"
          ],
          [
            "Hash map",
            "Lookup average O(1)",
            "dict / HashMap / unordered_map"
          ],
          [
            "Balanced BST",
            "Search/insert O(log n)",
            "TreeMap / std::map"
          ],
          [
            "Deque",
            "Append/pop at ends O(1) typical",
            "Python deque"
          ],
          [
            "Heap",
            "Peek O(1), push/pop O(log n)",
            "Priority queue"
          ],
          [
            "Graph adjacency list",
            "BFS/DFS O(V+E)",
            "Network topology"
          ]
        ]
      },
      "example": "# Hashing: expected O(n) time, O(n) auxiliary space\ndef has_duplicate(values):\n    seen = set()\n    for value in values:\n        if value in seen:\n            return True\n        seen.add(value)\n    return False"
    },
    {
      "topic": 7,
      "title": "Concurrency and parallel execution",
      "paragraphs": [
        "A process typically has its own virtual address space; threads within a process share memory and have separate execution stacks. Concurrency means multiple activities make progress over overlapping periods; parallelism means simultaneous execution. Context switching and synchronization have overhead. An asynchronous task cooperatively yields control at await points in an event loop, not necessarily on multiple CPU cores.",
        "A race condition occurs when correctness depends on timing; a data race in C/C++ has a narrower formal meaning involving conflicting unsynchronized accesses. Mutexes protect critical sections; semaphores count permits; condition variables coordinate state changes; atomics provide specific indivisible operations and memory-order guarantees. Deadlock involves waiting cycles; the classic four conditions are mutual exclusion, hold-and-wait, no preemption and circular wait. Consistent lock ordering helps avoid cycles.",
        "In conventional GIL-enabled CPython, only one thread executes Python bytecode at a time per interpreter, but I/O and native extensions can release the GIL; free-threaded builds differ. Use threads or async for many I/O workloads and processes/native libraries for CPU-heavy work when appropriate. Java and C++ can use multiple native threads for CPU parallelism; use synchronized/locks or C++ mutex/atomics and safe publication. GIL does not make compound operations or application invariants thread-safe.",
        "Async I/O lets one event loop handle many waiting operations; blocking calls inside an event loop stall other tasks. Bound concurrency, use timeouts and cancellation, and apply backpressure. Parallelism can be limited by serial work, memory bandwidth and coordination costs. Measure before optimizing; distinguish throughput (work per time) from latency (time per request)."
      ],
      "sections": [
        {
          "heading": "Processes, threads, tasks and scheduling",
          "text": "A process typically has its own virtual address space; threads within a process share memory and have separate execution stacks. Concurrency means multiple activities make progress over overlapping periods; parallelism means simultaneous execution. Context switching and synchronization have overhead. An asynchronous task cooperatively yields control at await points in an event loop, not necessarily on multiple CPU cores."
        },
        {
          "heading": "Synchronization and correctness",
          "text": "A race condition occurs when correctness depends on timing; a data race in C/C++ has a narrower formal meaning involving conflicting unsynchronized accesses. Mutexes protect critical sections; semaphores count permits; condition variables coordinate state changes; atomics provide specific indivisible operations and memory-order guarantees. Deadlock involves waiting cycles; the classic four conditions are mutual exclusion, hold-and-wait, no preemption and circular wait. Consistent lock ordering helps avoid cycles."
        },
        {
          "heading": "Python, Java and C++ execution models",
          "text": "In conventional GIL-enabled CPython, only one thread executes Python bytecode at a time per interpreter, but I/O and native extensions can release the GIL; free-threaded builds differ. Use threads or async for many I/O workloads and processes/native libraries for CPU-heavy work when appropriate. Java and C++ can use multiple native threads for CPU parallelism; use synchronized/locks or C++ mutex/atomics and safe publication. GIL does not make compound operations or application invariants thread-safe."
        },
        {
          "heading": "Async, performance and resource limits",
          "text": "Async I/O lets one event loop handle many waiting operations; blocking calls inside an event loop stall other tasks. Bound concurrency, use timeouts and cancellation, and apply backpressure. Parallelism can be limited by serial work, memory bandwidth and coordination costs. Measure before optimizing; distinguish throughput (work per time) from latency (time per request)."
        }
      ],
      "worked": "A monitoring service queries many independent network endpoints: async I/O or a thread pool may improve throughput. A CPU-heavy pure-Python simulation on a conventional GIL-enabled runtime may benefit more from process pools or compiled numerical libraries. Shared counters require appropriate synchronization.",
      "takeaway": "Concurrency is not a synonym for parallelism. A lock protects an invariant only if every relevant access follows the same synchronization protocol.",
      "comparison": {
        "title": "Comparison and interview reference",
        "headers": [
          "Mechanism",
          "Strength",
          "Trade-off"
        ],
        "rows": [
          [
            "Threads",
            "Shared-memory concurrency",
            "Races, synchronization"
          ],
          [
            "Processes",
            "Isolation and CPU parallelism",
            "IPC / serialization overhead"
          ],
          [
            "Async tasks",
            "Many I/O waits efficiently",
            "Blocking calls stall event loop"
          ],
          [
            "Mutex",
            "Exclusive critical section",
            "Contention / deadlock risk"
          ],
          [
            "Atomic operation",
            "Indivisible specific operation",
            "Multi-step invariants need more"
          ],
          [
            "Semaphore",
            "Bound simultaneous access",
            "Permit management"
          ]
        ]
      },
      "example": "# Python: protect a read-modify-write invariant\nfrom threading import Lock\nlock = Lock()\ncount = 0\ndef increment():\n    global count\n    with lock:\n        count += 1"
    },
    {
      "topic": 8,
      "title": "Building maintainable and reliable software",
      "paragraphs": [
        "Separate responsibilities into small cohesive units with stable interfaces; keep coupling low. An API defines expected inputs, outputs, errors and guarantees. Validate inputs at boundaries, use meaningful names and docstrings, and avoid leaking internal representation. Dependency injection provides dependencies externally to simplify replacement and testing. Idempotent operations have the same intended effect when repeated, useful for retries.",
        "Unit tests exercise isolated behavior; integration tests verify components together; end-to-end tests cover realistic user workflows. Arrange–Act–Assert clarifies structure. Mocks/stubs replace dependencies but can overfit implementation details. Debug by reproducing, reducing and observing; use structured logs, metrics and traces rather than random changes. Test success, failures, boundaries and invariants.",
        "Catch errors at an appropriate boundary, preserve context, and avoid silently swallowing failures. Release resources with context managers, try-with-resources or RAII. Validate external inputs, bind SQL parameters, keep credentials outside code, and limit permissions. Retries need timeouts, backoff and idempotency; not every failure is transient. Avoid logging sensitive data.",
        "Git commits are snapshots; branches allow independent development; merge combines histories and rebase replays commits. CI runs automated checks on changes; continuous delivery/deployment packages or publishes verified builds. Use code review, reproducible dependencies and rollback plans. A profiler identifies performance bottlenecks; optimize measured hot paths while maintaining correctness and clarity."
      ],
      "sections": [
        {
          "heading": "Modularity, APIs and design contracts",
          "text": "Separate responsibilities into small cohesive units with stable interfaces; keep coupling low. An API defines expected inputs, outputs, errors and guarantees. Validate inputs at boundaries, use meaningful names and docstrings, and avoid leaking internal representation. Dependency injection provides dependencies externally to simplify replacement and testing. Idempotent operations have the same intended effect when repeated, useful for retries."
        },
        {
          "heading": "Testing, debugging and observability",
          "text": "Unit tests exercise isolated behavior; integration tests verify components together; end-to-end tests cover realistic user workflows. Arrange–Act–Assert clarifies structure. Mocks/stubs replace dependencies but can overfit implementation details. Debug by reproducing, reducing and observing; use structured logs, metrics and traces rather than random changes. Test success, failures, boundaries and invariants."
        },
        {
          "heading": "Exceptions, failure handling and security",
          "text": "Catch errors at an appropriate boundary, preserve context, and avoid silently swallowing failures. Release resources with context managers, try-with-resources or RAII. Validate external inputs, bind SQL parameters, keep credentials outside code, and limit permissions. Retries need timeouts, backoff and idempotency; not every failure is transient. Avoid logging sensitive data."
        },
        {
          "heading": "Git, CI/CD and quality trade-offs",
          "text": "Git commits are snapshots; branches allow independent development; merge combines histories and rebase replays commits. CI runs automated checks on changes; continuous delivery/deployment packages or publishes verified builds. Use code review, reproducible dependencies and rollback plans. A profiler identifies performance bottlenecks; optimize measured hot paths while maintaining correctness and clarity."
        }
      ],
      "worked": "For a fault detection API, separate parsing, model invocation and reporting. Unit-test each; integration-test database/model interactions; track latency and failure metrics. A CI workflow can run tests before deploying the service.",
      "takeaway": "A good interview answer connects design choices to correctness, readability, testability and measurable performance. Patterns and abstractions should simplify maintenance, not merely increase complexity.",
      "comparison": {
        "title": "Comparison and interview reference",
        "headers": [
          "Practice",
          "Purpose",
          "Example"
        ],
        "rows": [
          [
            "Unit test",
            "Isolated behavior",
            "Parser handles invalid rows"
          ],
          [
            "Integration test",
            "Component interaction",
            "SQL query + service"
          ],
          [
            "End-to-end test",
            "User workflow",
            "Complete diagnosis request"
          ],
          [
            "Dependency injection",
            "Replace dependency easily",
            "Mock model client"
          ],
          [
            "CI/CD",
            "Automated validation/publishing",
            "GitHub Actions"
          ],
          [
            "Profiling",
            "Find actual bottleneck",
            "Measure slow loop"
          ]
        ]
      },
      "example": "def parse_count(text):\n    value = int(text)\n    if value < 0:\n        raise ValueError('count must be nonnegative')\n    return value\n\n# Tests: normal input, zero, negative, invalid text\nassert parse_count('3') == 3\nassert parse_count('0') == 0"
    }
  ],
  "oral": [
    {
      "id": "pg-o1",
      "topic": 0,
      "question": "Compare procedural, object-oriented, functional and scripting approaches.",
      "answer": "Procedural code organizes steps into functions; OOP models interacting objects with state and behavior; functional programming emphasizes functions, immutability and composition. Scripting describes common uses such as automation, not a mutually exclusive paradigm.",
      "detail": "For a network log pipeline, pure parsing functions can coexist with an object that manages a connection and a script that orchestrates the job. Python and C++ are multiparadigm; C is primarily procedural. Choose based on the problem and maintenance needs.",
      "rubric": "Paradigms; examples; scripting is not a strict paradigm."
    },
    {
      "id": "pg-o2",
      "topic": 0,
      "question": "Compare a compiler, interpreter and JIT. How do C, C++, Java and Python execute?",
      "answer": "A compiler translates code; an interpreter executes a representation; JIT compiles during execution. C/C++ commonly compile to native binaries, Java to JVM bytecode executed by interpretation/JIT, and CPython to bytecode executed by its runtime.",
      "detail": "The same language can have multiple implementations. C/C++ builds commonly preprocess, compile, assemble and link. Python numerical code may run compiled native kernels. Runtime performance cannot be inferred from the label alone.",
      "rubric": "Translation, execution, bytecode, implementation."
    },
    {
      "id": "pg-o3",
      "topic": 0,
      "question": "Compare static and dynamic typing. Does static typing mean the same as strong typing?",
      "answer": "Static typing checks types mainly before execution; dynamic typing checks object operations at runtime. Strong/weak typing is less precisely defined and often refers to coercion or type safety, so it is not the same axis.",
      "detail": "Java and C++ support type inference while remaining statically typed. Python names can refer to objects of different types, but objects still have types. Python type annotations can be checked by tools and are not normally runtime enforcement.",
      "rubric": "Type checking timing; inference; coercion."
    },
    {
      "id": "pg-o4",
      "topic": 0,
      "question": "What is the difference between scope, lifetime and visibility?",
      "answer": "Scope determines where a name is usable; lifetime determines when an object exists. Visibility/access control determines who can access a declaration or member.",
      "detail": "An object allocated dynamically can outlive the local variable that first referred to it. A closure can retain objects from an enclosing function. A C pointer to a local automatic variable becomes invalid once its lifetime ends, even if the pointer is still in scope.",
      "rubric": "Name scope versus object lifetime; access."
    },
    {
      "id": "pg-o5",
      "topic": 0,
      "question": "What are pure functions and side effects? Why are they useful?",
      "answer": "A pure function produces the same result for the same inputs and has no observable side effects. Side effects include mutating external state, file I/O or network calls. Pure functions simplify testing and composition.",
      "detail": "A function that calculates F1 from TP, FP and FN is pure; a function that also writes metrics to a database is not. Separate deterministic computation from I/O to improve testability. Not all useful operations can be pure.",
      "rubric": "Determinism, mutation, I/O, separation."
    },
    {
      "id": "pg-o6",
      "topic": 0,
      "question": "What is recursion? Compare recursion and iteration.",
      "answer": "Recursion solves a problem using calls to itself on smaller inputs and requires a base case. Iteration uses loops or explicit state. Recursion is natural for trees and divide-and-conquer, but may consume call-stack space.",
      "detail": "DFS on a tree may be expressed recursively or using an explicit stack. Factorial recursion has O(n) stack use without tail-call optimization; an iterative version uses O(1) auxiliary space. Languages differ in recursion limits and optimization.",
      "rubric": "Base case, progress, stack complexity."
    },
    {
      "id": "pg-o7",
      "topic": 1,
      "question": "Explain the four pillars of object-oriented programming with a practical example.",
      "answer": "Encapsulation protects state, abstraction exposes essential behavior, inheritance defines valid subtypes, and polymorphism lets clients use interchangeable implementations.",
      "detail": "A detector interface exposes detect(); specific ML and rule-based detectors implement it. A monitor calls that interface without knowing details. A detector can validate its state internally. Use inheritance only if subtype behavior honors the contract.",
      "rubric": "Encapsulation, abstraction, inheritance, polymorphism."
    },
    {
      "id": "pg-o8",
      "topic": 1,
      "question": "What is the difference between a class and an object? What are instance and static members?",
      "answer": "A class defines a type and behavior; an object is an instance. Instance fields and methods operate on individual objects, while static/class members are associated with the type.",
      "detail": "A Connection object may have its own endpoint, whereas a class-level constant can be shared. In Python mutable class attributes can inadvertently be shared across instances; Java static methods do not dynamically dispatch as ordinary instance overrides.",
      "rubric": "Type, instance, shared versus per-instance state."
    },
    {
      "id": "pg-o9",
      "topic": 1,
      "question": "Compare abstraction and encapsulation.",
      "answer": "Abstraction hides irrelevant implementation detail by defining what a component does. Encapsulation bundles data and operations and controls access to preserve invariants.",
      "detail": "A queue's enqueue/dequeue interface is an abstraction. Keeping its internal storage private or conventionally hidden and validating operations is encapsulation. They support one another but are not synonyms.",
      "rubric": "Interface versus state protection."
    },
    {
      "id": "pg-o10",
      "topic": 1,
      "question": "Compare inheritance and composition. Why prefer composition in many designs?",
      "answer": "Inheritance models is-a and subtype substitution. Composition models has-a or uses-a and delegates behavior. Composition often reduces coupling and allows changing behavior without a subclass explosion.",
      "detail": "A monitoring service has a retry policy rather than extending many separate retry subclasses. An interface plus interchangeable strategy objects allows reuse and testing. Inheritance is appropriate when there is a genuine stable subtype contract.",
      "rubric": "Is-a, has-a, coupling, substitution."
    },
    {
      "id": "pg-o11",
      "topic": 1,
      "question": "Compare method overloading and overriding.",
      "answer": "Overloading defines multiple operations with the same name but different signatures, usually selected at compile time in Java/C++. Overriding replaces inherited virtual behavior, selected at runtime.",
      "detail": "Java overloads by parameter types, not solely return type; overriding an instance method uses dynamic dispatch. Python does not implement Java-style overload resolution for ordinary definitions of the same method name; default arguments, dispatch helpers or duck typing can provide alternatives.",
      "rubric": "Signatures, compile vs runtime, Python distinction."
    },
    {
      "id": "pg-o12",
      "topic": 1,
      "question": "Compare an interface and an abstract class in Java, C++ and Python.",
      "answer": "An interface expresses a contract; an abstract class can share implementation and state while requiring missing operations. Java permits multiple interfaces but one class superclass. C++ uses pure virtual abstract classes; Python supports ABCs, protocols and duck typing.",
      "detail": "Java interfaces may have default/static methods; they are not simply classes with no code. C++ pure virtual functions and Python abstract methods enable a common interface with varying implementations. Select based on state sharing and substitutability.",
      "rubric": "Contract, shared state, multiple interfaces, language nuance."
    },
    {
      "id": "pg-o13",
      "topic": 1,
      "question": "What is polymorphism? Compare static and dynamic polymorphism.",
      "answer": "Polymorphism lets the same operation apply to different types. Static polymorphism includes compile-time overload selection and C++ templates; dynamic polymorphism uses runtime dispatch or dynamic method lookup.",
      "detail": "In C++, a virtual detect() called through a base reference selects the derived override. In Java, overridden instance methods usually dispatch dynamically. Python commonly relies on an object's supported operations rather than requiring a specific declared base class.",
      "rubric": "Overload, templates, virtual dispatch, duck typing."
    },
    {
      "id": "pg-o14",
      "topic": 1,
      "question": "What are SOLID principles? Give an example of dependency inversion.",
      "answer": "SOLID promotes single responsibility, open/closed extension, Liskov substitution, interface segregation and dependency inversion. Dependency inversion means high-level and low-level modules depend on appropriate abstractions.",
      "detail": "A service should depend on a Detector contract rather than instantiate a particular MLDetector everywhere. Injecting a detector lets production use the model and tests use a fake. This also supports extension and focused interfaces.",
      "rubric": "Five principles; abstraction; injection."
    },
    {
      "id": "pg-o15",
      "topic": 1,
      "question": "Explain Strategy, Factory, Observer and Adapter design patterns.",
      "answer": "Strategy encapsulates interchangeable algorithms, Factory centralizes object creation, Observer notifies subscribers of changes, and Adapter translates one interface into another.",
      "detail": "A detector strategy chooses rules or ML; a factory builds it from configuration; an observer sends fault events; an adapter wraps a legacy KPI API. Patterns are vocabulary for recurring problems, not requirements for every class.",
      "rubric": "Purpose, examples, avoid overengineering."
    },
    {
      "id": "pg-o16",
      "topic": 2,
      "question": "What is the difference between assignment, shallow copy and deep copy in Python?",
      "answer": "Assignment aliases the same object. A shallow copy creates a new outer container but shares nested object references. Deep copy recursively copies supported objects to isolate nested mutable state.",
      "detail": "For a=[[1],[2]], b=a, c=a.copy(), d=deepcopy(a), appending to a[0] affects b and c but not d. Replacing a[0] affects b but not c's outer slot. Deep copy may preserve internal aliasing and follow custom copy behavior.",
      "rubric": "Alias; outer container; nested mutation; deep copy."
    },
    {
      "id": "pg-o17",
      "topic": 2,
      "question": "Compare a NumPy view, shallow copy and deep copy.",
      "answer": "A NumPy view is a separate array object sharing its underlying data buffer. A numeric ndarray copy creates independent array storage. A shallow copy of a Python container instead shares references to its elements; deep copying can recursively copy those elements.",
      "detail": "For a=np.arange(5), v=a[1:4] shares storage and v[0]=99 changes a[1]. c=a[1:4].copy() isolates numeric data. Advanced indexing usually produces a copy when reading; reshape may share data. Object-dtype arrays can still share referenced objects after copying the buffer.",
      "rubric": "Object identity vs buffer sharing; slicing; object dtype."
    },
    {
      "id": "pg-o18",
      "topic": 2,
      "question": "Predict the output: a=[[1],[2]]; b=a.copy(); b[0].append(9); b.append([3]). What is a?",
      "answer": "a is [[1,9],[2]]. The nested list is shared, so the append to b[0] affects a. Appending a new outer element to b does not affect a's length.",
      "detail": "b is [[1,9],[2],[3]]. A shallow copy only duplicates the outer list. With copy.deepcopy(a) before either mutation, a would remain unchanged by both operations.",
      "rubric": "Trace identity, inner vs outer mutation."
    },
    {
      "id": "pg-o19",
      "topic": 2,
      "question": "Explain mutable and immutable objects. Is a Python tuple always deeply immutable?",
      "answer": "A mutable object can change its own state; an immutable object cannot change its own value or element bindings. A tuple's slots are fixed, but a mutable object inside it can still change.",
      "detail": "For t=([1],2), t[0].append(3) succeeds even though t[0]=[] fails. A tuple is hashable only if its elements are hashable. Immutability of the container does not guarantee deep immutability.",
      "rubric": "Outer vs nested mutability; hashability."
    },
    {
      "id": "pg-o20",
      "topic": 2,
      "question": "Compare argument passing in Python, Java, C and C++.",
      "answer": "Python passes object bindings by sharing; Java always passes values, including copied object references; C passes values, including pointer values; C++ supports by-value and reference parameters.",
      "detail": "Python/Java mutation through a shared object is visible, while local rebinding does not change the caller variable. C can modify caller storage through a pointer, and C++ through a reference or pointer. Passing a C++ object by value may copy or move it.",
      "rubric": "Value, reference, mutation, rebinding."
    },
    {
      "id": "pg-o21",
      "topic": 2,
      "question": "Compare identity and equality in Python and Java. Why do hashes matter?",
      "answer": "Python is tests identity and == compares values as defined by the type. Java == compares primitive values or reference identity; equals() can define logical equality. Equal hashable objects must have consistent equal hashes.",
      "detail": "Two separately created lists can be equal but not identical. In Java two equal-content strings may have different references. Hash-based containers rely on stable key hashes and equality while stored; mutable keys can break lookup invariants.",
      "rubric": "Identity, logical equality, hash contract."
    },
    {
      "id": "pg-o22",
      "topic": 3,
      "question": "Explain stack versus heap memory and object lifetime.",
      "answer": "Stack and heap are common implementation mechanisms for automatic and dynamic storage. Automatic local objects usually end at scope exit; dynamically allocated objects persist until their ownership/lifetime ends. Static objects have program-duration storage.",
      "detail": "C++ local std::vector has an automatic object that manages dynamic storage. Returning a pointer to a dead local is invalid. The physical location of an optimized object is not guaranteed by the language.",
      "rubric": "Storage duration vs implementation, scope, lifetime."
    },
    {
      "id": "pg-o23",
      "topic": 3,
      "question": "Compare pointers and references in C++ and pointers in C.",
      "answer": "A pointer can represent an address or null and can usually be reseated; a C++ reference is an alias initialized to an object or function and cannot be reseated. C has pointers but not C++ reference types.",
      "detail": "Both pointers and references can dangle. Use const T& for read-only non-owning access to a large object when appropriate, T& for required mutable access, and a pointer when nullability or reseating is meaningful. Ownership should be explicit.",
      "rubric": "Nullability, reseating, lifetime, ownership."
    },
    {
      "id": "pg-o24",
      "topic": 3,
      "question": "Compare malloc, calloc, realloc, free and C++ new/delete.",
      "answer": "malloc allocates uninitialized bytes; calloc zero-initializes allocated bytes; realloc can resize/move allocated storage; free releases it. C++ new allocates and constructs objects, delete destroys and deallocates them.",
      "detail": "Preserve the old pointer until realloc succeeds; use matching allocation/deallocation families and delete[] for new[]. Modern C++ normally prefers containers and smart pointers. Zeroed bytes do not guarantee every possible type has a valid zero value.",
      "rubric": "Allocation, initialization, matching cleanup."
    },
    {
      "id": "pg-o25",
      "topic": 3,
      "question": "What are memory leaks, dangling pointers, double free and buffer overflow?",
      "answer": "A leak is unreleased allocated resources; dangling pointers refer to objects whose lifetime ended; double free releases the same allocation twice; buffer overflow writes beyond allocated bounds. The latter errors can trigger undefined behavior.",
      "detail": "In C/C++, a non-null pointer is not proof of validity. Use clear ownership, bounds checks, sanitizers and RAII. Managed languages can still leak memory by retaining reachable references unnecessarily.",
      "rubric": "Lifetime, bounds, UB, prevention."
    },
    {
      "id": "pg-o26",
      "topic": 3,
      "question": "What is RAII? Compare unique_ptr, shared_ptr and weak_ptr.",
      "answer": "RAII binds resource ownership to object lifetime and destruction. unique_ptr owns exclusively; shared_ptr shares ownership with reference counting; weak_ptr observes shared ownership without extending lifetime.",
      "detail": "Use unique_ptr by default for one owner; shared_ptr only where ownership really is shared. A shared_ptr cycle can prevent destruction; use weak_ptr for non-owning links. RAII applies to locks, files and sockets as well as memory.",
      "rubric": "Ownership and deterministic cleanup."
    },
    {
      "id": "pg-o27",
      "topic": 3,
      "question": "Explain copy constructor, move constructor, Rule of Three/Five/Zero.",
      "answer": "Copy operations construct or assign independent or type-defined copies; move operations can transfer owned resources. Rule of Three/Five advises considering special members together for owning types; Rule of Zero prefers RAII members that manage ownership automatically.",
      "detail": "A class with a raw owning pointer and generated shallow copy may double-delete. Prefer std::vector or unique_ptr; generated special members then follow member semantics. std::move enables move overloads and does not itself move data.",
      "rubric": "Copy/move, ownership, RAII, special members."
    },
    {
      "id": "pg-o28",
      "topic": 3,
      "question": "What are const correctness, virtual functions and virtual destructors?",
      "answer": "const restricts mutation through a declared access path. A virtual function supports runtime dispatch through a base pointer/reference. A virtual destructor permits correct derived destruction when deleting polymorphically through a base pointer.",
      "detail": "A const reference may observe changes made through another alias; it does not make the entire object globally immutable. A base class intended for polymorphic deletion should have a public virtual destructor, or use an alternative protected nonvirtual destruction design.",
      "rubric": "Access path, runtime dispatch, safe destruction."
    },
    {
      "id": "pg-o29",
      "topic": 3,
      "question": "Compare an array and a pointer in C. What does sizeof return?",
      "answer": "An array is a contiguous sequence of elements with a known extent in its type in suitable contexts; a pointer is a separate value referring to an object. Arrays often decay to pointers in expressions and function parameters.",
      "detail": "For int a[10], sizeof a is 10*sizeof(int) in its defining scope; sizeof a in a function declared with int a[] measures the adjusted pointer parameter, not the caller's array length. Pass length separately. C strings require a NUL terminator.",
      "rubric": "Array extent, decay, pointer size, bounds."
    },
    {
      "id": "pg-o30",
      "topic": 4,
      "question": "Compare list, tuple, set and dictionary in Python.",
      "answer": "Lists are mutable ordered sequences, tuples immutable sequences, sets collections of unique hashable elements, and dictionaries key-value mappings with hashable keys.",
      "detail": "Use list for ordered samples, tuple for fixed coordinates, set for membership or deduplication, and dict for counts keyed by cell ID. Dict/set lookup is typically average O(1), while list membership is O(n). A tuple containing a list is not hashable.",
      "rubric": "Mutability, order, hashing, use cases."
    },
    {
      "id": "pg-o31",
      "topic": 4,
      "question": "Why are mutable default arguments dangerous in Python?",
      "answer": "Default argument expressions are evaluated when the function is defined, not each time it is called. A default list can therefore retain mutations across calls.",
      "detail": "def f(x, items=[]): items.append(x); return items causes f(1) then f(2) to share one list. Use items=None and initialize a new list inside when no list is supplied. Intentional shared defaults are possible but should be explicit.",
      "rubric": "Definition-time evaluation; None sentinel."
    },
    {
      "id": "pg-o32",
      "topic": 4,
      "question": "Compare iterable, iterator and generator.",
      "answer": "An iterable provides an iterator; an iterator yields successive values via next() until exhaustion. A generator is a kind of iterator typically produced by a yield function that suspends and resumes execution.",
      "detail": "A list is reusable as an iterable; iter(list) returns an iterator; a generator expression produces lazy values and normally cannot be restarted after exhaustion. Streaming saves memory only if you avoid collecting the entire result.",
      "rubric": "iter, next, yield, lazy, single-pass."
    },
    {
      "id": "pg-o33",
      "topic": 4,
      "question": "What are decorators, closures and context managers?",
      "answer": "A decorator wraps or transforms a callable or class. A closure retains access to enclosing variables. A context manager defines setup and cleanup around a with block.",
      "detail": "Use a decorator to measure runtime, a closure to configure a threshold, and with open(...) for reliable file cleanup. functools.wraps preserves metadata for wrappers. Closures may capture variables by late binding; use defaults or a factory where needed.",
      "rubric": "Wrapping, lexical scope, resource cleanup."
    },
    {
      "id": "pg-o34",
      "topic": 4,
      "question": "What is a lambda function? Compare map, filter, comprehensions and generator expressions.",
      "answer": "A lambda is an anonymous expression-bodied function. map transforms items, filter selects items, comprehensions build collections, and generator expressions produce values lazily.",
      "detail": "In Python 3, map and filter return iterators. [x*x for x in xs if x>0] builds a list; (x*x for x in xs if x>0) is lazy. Choose clarity, memory requirements and downstream consumption rather than assuming one is always faster.",
      "rubric": "Transformation, filtering, eager vs lazy."
    },
    {
      "id": "pg-o35",
      "topic": 4,
      "question": "What are NumPy broadcasting, vectorization and strides?",
      "answer": "Broadcasting aligns shapes from trailing dimensions, allowing equal sizes or size 1. Vectorization expresses array operations in bulk, often using compiled kernels. Strides describe byte steps between adjacent indices.",
      "detail": "A shape (3,1) array plus (1,4) produces shape (3,4). Broadcasting may avoid materializing repeated input data, but the result may allocate. A transposed array can be non-contiguous while sharing the buffer.",
      "rubric": "Shape compatibility, compiled loops, layout."
    },
    {
      "id": "pg-o36",
      "topic": 4,
      "question": "How does Python manage memory? What is garbage collection?",
      "answer": "Python objects are managed by the runtime. CPython normally uses reference counting and cyclic garbage collection. Other implementations may use different memory management. Unreachable objects may be reclaimed, but external resources should be closed explicitly.",
      "detail": "Deleting a name removes that binding, not necessarily the object if other references remain. Reference cycles may require cyclic GC. A cache holding references can create a memory leak despite garbage collection.",
      "rubric": "References, cycles, resource cleanup."
    },
    {
      "id": "pg-o37",
      "topic": 5,
      "question": "What are JVM, JDK, JRE and bytecode?",
      "answer": "Java source is commonly compiled to bytecode. The JVM runs compatible bytecode and may interpret or JIT-compile it. The JDK includes development tools and runtime components; JRE traditionally refers to runtime environment.",
      "detail": "The JVM provides execution and services such as garbage collection. Platform portability requires a compatible runtime and dependencies; native libraries may be platform-specific. Modern distributions may package runtimes differently.",
      "rubric": "Compilation, runtime, development tools."
    },
    {
      "id": "pg-o38",
      "topic": 5,
      "question": "Is Java pass-by-reference? Explain with a mutable object.",
      "answer": "No. Java always passes by value; an object argument copies a reference value. Mutating the shared object is visible to the caller, but rebinding the parameter is not.",
      "detail": "If change(List<Integer> xs) calls xs.add(1), the caller's mutable list changes. If change assigns xs=new ArrayList<>(), the caller's variable still references the original. This distinction also helps explain Python object sharing.",
      "rubric": "Copied reference, mutation, local rebinding."
    },
    {
      "id": "pg-o39",
      "topic": 5,
      "question": "Compare ==, equals() and hashCode() in Java.",
      "answer": "== compares primitives by value and references by identity. equals() defines logical equality when overridden; hashCode() must return equal values for objects considered equal.",
      "detail": "Two Strings with equal content should be compared using equals(). HashMap uses hashCode and equals to locate keys. If fields used in equality change after insertion, lookup may fail. Equal hashes do not imply equal objects.",
      "rubric": "Equality contract, hash collisions, stable keys."
    },
    {
      "id": "pg-o40",
      "topic": 5,
      "question": "Compare ArrayList, LinkedList, HashMap and TreeMap.",
      "answer": "ArrayList is a resizable array with fast indexing; LinkedList uses nodes and has slow indexed access. HashMap gives expected fast key lookup, while TreeMap maintains ordered keys with logarithmic operations.",
      "detail": "ArrayList is a common default for sequential data; use a deque for queue operations where appropriate. LinkedList insertion is constant time only given a suitable existing position. Choose TreeMap when ordered/range traversal is needed.",
      "rubric": "Index, traversal, hashing, ordering."
    },
    {
      "id": "pg-o41",
      "topic": 5,
      "question": "What are Java generics, final, checked exceptions and try-with-resources?",
      "answer": "Generics provide type-safe reusable abstractions; final restricts reassignment, overriding or inheritance depending on context. Checked exceptions generally need catch or declaration. Try-with-resources closes AutoCloseable resources.",
      "detail": "List<String> helps detect incorrect element types at compile time; much generic type information is erased at runtime. final List<String> cannot be rebound, but its contents may be mutable. Garbage collection is not a substitute for closing database connections.",
      "rubric": "Generics, final vs immutability, exceptions, cleanup."
    },
    {
      "id": "pg-o42",
      "topic": 6,
      "question": "Explain Big-O, Big-Theta and amortized complexity.",
      "answer": "Big-O is an asymptotic upper bound, Θ is a tight bound and Ω is a lower bound. Amortized complexity bounds the average cost across a sequence of operations, independent of probabilistic average-case analysis.",
      "detail": "Appending to a dynamic array can occasionally require O(n) resizing but has amortized O(1) cost with geometric growth. Nested loops often yield O(n²), but exact bounds depend on iteration counts.",
      "rubric": "Asymptotic bounds, average vs amortized."
    },
    {
      "id": "pg-o43",
      "topic": 6,
      "question": "Compare array, linked list, stack, queue and deque.",
      "answer": "Arrays provide indexed access; linked lists provide node-based traversal. Stacks are LIFO, queues FIFO, deques support both ends. These abstract behaviors can have different underlying representations.",
      "detail": "Use a dynamic array for random access and a deque for BFS or streaming queues. Linked-list insertion after a known node may be O(1), but searching for that node is O(n).",
      "rubric": "Access, insertion, LIFO/FIFO."
    },
    {
      "id": "pg-o44",
      "topic": 6,
      "question": "How do hash tables work? What causes collisions?",
      "answer": "A hash function maps a key to a hash/bucket location; collisions arise when different keys map to the same bucket or hash. Chaining or open addressing resolves collisions. Resizing maintains a useful load factor.",
      "detail": "Lookup is typically expected O(1) under suitable distribution, but worst-case behavior depends on implementation. Correct equality and stable hashes are required. A balanced tree offers logarithmic ordered operations instead.",
      "rubric": "Hash, collision, load, complexity."
    },
    {
      "id": "pg-o45",
      "topic": 6,
      "question": "Compare binary search, balanced trees and heaps.",
      "answer": "Binary search finds a target in sorted random-access data in O(log n). Balanced search trees support dynamic ordered operations in O(log n). A heap supports efficient access to the minimum/maximum but not arbitrary ordered lookup.",
      "detail": "Use a sorted array for mostly static search, a balanced tree for updates with ordering, and a heap for priority scheduling or top-k extraction. A heap is not a fully sorted array.",
      "rubric": "Sorted access, dynamic updates, priority."
    },
    {
      "id": "pg-o46",
      "topic": 6,
      "question": "Compare BFS and DFS. When would you choose each?",
      "answer": "BFS explores level by level using a queue, while DFS explores deeply using a stack or recursion. With adjacency lists, both take O(V+E) time when each vertex and edge is handled once.",
      "detail": "BFS finds shortest paths by edge count in unweighted graphs. DFS is useful for traversal, cycle detection and topological ordering variants. Use a visited set for general graphs; weighted shortest paths require other algorithms.",
      "rubric": "Queue/stack, complexity, path conditions."
    },
    {
      "id": "pg-o47",
      "topic": 6,
      "question": "Compare greedy, divide-and-conquer and dynamic programming.",
      "answer": "Greedy selects a locally preferred action and needs proof it yields a global optimum. Divide-and-conquer splits into largely independent subproblems; dynamic programming reuses solutions to overlapping subproblems with appropriate structure.",
      "detail": "Merge sort is divide-and-conquer; shortest path or edit distance variants can use DP; interval scheduling by earliest finish is a classic valid greedy method. Memoization is top-down caching; tabulation fills a table bottom-up.",
      "rubric": "Subproblem structure, proof, caching."
    },
    {
      "id": "pg-o48",
      "topic": 7,
      "question": "Compare a process, thread and asynchronous task.",
      "answer": "Processes typically have separate address spaces; threads share process memory; async tasks cooperate through an event loop and yield at await points. Each has different isolation, scheduling and communication costs.",
      "detail": "For CPU-heavy work, processes or native parallel threads may help; for network I/O, async or threads can be efficient. Processes communicate via IPC; threads require synchronization of shared state.",
      "rubric": "Isolation, shared memory, async yielding."
    },
    {
      "id": "pg-o49",
      "topic": 7,
      "question": "What is the difference between concurrency and parallelism?",
      "answer": "Concurrency means managing overlapping activities; parallelism means executing simultaneously. An event loop can be concurrent without running Python code on multiple cores.",
      "detail": "A server can interleave requests while waiting for I/O on one thread. Multiple cores can process independent tasks in parallel. A parallel workload still needs correct concurrency control if it shares resources.",
      "rubric": "Overlap vs simultaneity, examples."
    },
    {
      "id": "pg-o50",
      "topic": 7,
      "question": "What is a race condition? Compare mutex, semaphore and atomic operations.",
      "answer": "A race condition makes correctness dependent on timing. A mutex grants exclusive access; a semaphore manages a permit count; an atomic operation has defined indivisibility and ordering guarantees.",
      "detail": "Incrementing a shared counter can involve reading, modifying and writing, so use appropriate synchronization. A semaphore can limit ten simultaneous API requests. Atomic increments alone do not protect a multi-variable invariant.",
      "rubric": "Shared state, synchronization, invariants."
    },
    {
      "id": "pg-o51",
      "topic": 7,
      "question": "What is deadlock? How can it be prevented?",
      "answer": "Deadlock occurs when tasks wait indefinitely for resources held by each other. The classic conditions are mutual exclusion, hold-and-wait, no preemption and circular wait. Prevent by breaking at least one condition.",
      "detail": "If thread A takes lock X then Y and thread B takes Y then X, circular waiting can occur. Enforce a consistent lock acquisition order, avoid nested locks when possible and design timeouts/recovery appropriately.",
      "rubric": "Four conditions; lock ordering."
    },
    {
      "id": "pg-o52",
      "topic": 7,
      "question": "What is Python's GIL? Does it make Python programs thread-safe?",
      "answer": "In conventional GIL-enabled CPython, the Global Interpreter Lock limits concurrent execution of Python bytecode within an interpreter. It does not guarantee application-level thread safety. Free-threaded builds and other implementations differ.",
      "detail": "Threads can overlap I/O and native code that releases the GIL. CPU-heavy Python may benefit from processes or native kernels. Protect shared data invariants explicitly; do not rely on incidental atomicity.",
      "rubric": "Implementation-specific; I/O; CPU; synchronization."
    },
    {
      "id": "pg-o53",
      "topic": 7,
      "question": "When would you choose async/await, multithreading or multiprocessing?",
      "answer": "Async suits many I/O waits with compatible nonblocking libraries. Threads suit blocking I/O or shared-memory/native workloads. Multiprocessing can improve CPU parallelism with isolation but adds data transfer overhead.",
      "detail": "A KPI collector can asynchronously query many endpoints; a pure-Python CPU simulation may use a process pool; a NumPy workload may already use native threads. Benchmark and bound concurrency rather than spawning unbounded work.",
      "rubric": "I/O vs CPU, overhead, cancellation, limits."
    },
    {
      "id": "pg-o54",
      "topic": 8,
      "question": "Compare unit, integration and end-to-end testing.",
      "answer": "Unit tests check isolated behavior, integration tests check component interactions, and end-to-end tests check complete workflows. They trade speed, fidelity and diagnostic precision.",
      "detail": "For an ML service, unit-test input validation, integration-test retrieval and inference, and end-to-end test a real request path. Include edge cases and failures. Use mocks selectively and avoid testing only mocks.",
      "rubric": "Scope, examples, trade-offs."
    },
    {
      "id": "pg-o55",
      "topic": 8,
      "question": "What is dependency injection and why is it useful?",
      "answer": "Dependency injection supplies a component's dependencies from outside rather than constructing them internally. It reduces coupling and helps substitute test doubles or alternate implementations.",
      "detail": "A service receives a model client, database interface or clock as a parameter. Tests inject a fake client returning deterministic responses; production injects the real one. This supports dependency inversion without requiring a large framework.",
      "rubric": "External dependency, substitution, testing."
    },
    {
      "id": "pg-o56",
      "topic": 8,
      "question": "What is exception handling? Compare exceptions and error codes.",
      "answer": "Exceptions propagate failures to a handler, while error codes require callers to inspect returned status. Use mechanisms idiomatic to the language and preserve error context. Clean up resources reliably on every path.",
      "detail": "C often uses status codes; Java distinguishes checked and unchecked exceptions; Python and C++ support exceptions. Avoid catching all exceptions and ignoring them. RAII and context managers simplify cleanup.",
      "rubric": "Propagation, handling, cleanup, language distinctions."
    },
    {
      "id": "pg-o57",
      "topic": 8,
      "question": "What are idempotency, retries and timeouts in software systems?",
      "answer": "An idempotent operation has the same intended effect when repeated. Retries can recover from transient failures but need bounded attempts, backoff and timeouts. Non-idempotent operations need safeguards against duplicate effects.",
      "detail": "A retried payment or provisioning request should use an idempotency key or transactional deduplication. A network API should time out and classify errors before retrying. Never retry arbitrary permanent failures indefinitely.",
      "rubric": "Repeat effects, transient failures, deduplication."
    },
    {
      "id": "pg-o58",
      "topic": 8,
      "question": "Compare Git merge and rebase, and explain CI/CD.",
      "answer": "Merge combines histories, commonly through a merge commit or fast-forward; rebase replays commits onto another base and changes their identities. CI runs automated checks; continuous delivery/deployment publishes verified changes under defined policies.",
      "detail": "Avoid rewriting shared branch history without coordination. A CI/CD pipeline can validate code and tests, build artifacts, deploy to GitHub Pages and verify the live version. Use review and rollback practices.",
      "rubric": "History, collaboration, validation, deployment."
    },
    {
      "id": "pg-o59",
      "topic": 8,
      "question": "How would you debug a slow or incorrect production program?",
      "answer": "Reproduce the issue with a minimal example, inspect inputs and invariants, use logs/traces/metrics and tests, then profile measured hot paths. Change one hypothesis at a time and verify correctness and performance after the fix.",
      "detail": "A slow analytics pipeline may be dominated by I/O, unnecessary copies, repeated database queries or quadratic loops. Profile before optimizing; use regression tests to prevent recurrence and check representative workload latency.",
      "rubric": "Reproduce, instrument, profile, test."
    }
  ],
  "mcq": [
    {
      "id": "pg-m1",
      "topic": 0,
      "question": "Which statement best describes compilation and interpretation?",
      "options": [
        "They are mutually exclusive language categories",
        "A language runtime may use both compilation and interpretation",
        "Python source is never translated",
        "Java always runs native code without a runtime"
      ],
      "correct": 1,
      "explanation": "Compilation and interpretation describe execution techniques, not mutually exclusive language categories."
    },
    {
      "id": "pg-m2",
      "topic": 0,
      "question": "Which property distinguishes static typing from dynamic typing?",
      "options": [
        "Whether source code uses functions",
        "Whether memory is always on the heap",
        "When type constraints are primarily checked",
        "Whether code can run on Linux"
      ],
      "correct": 2,
      "explanation": "Static type checking occurs primarily before execution; dynamic checking occurs at runtime."
    },
    {
      "id": "pg-m3",
      "topic": 0,
      "question": "What distinguishes scope from lifetime?",
      "options": [
        "Scope is name visibility; lifetime is object existence",
        "Both mean only heap allocation",
        "Scope is execution speed",
        "Lifetime is always equal to scope"
      ],
      "correct": 0,
      "explanation": "An object may live after the name that originally referred to it leaves scope."
    },
    {
      "id": "pg-m4",
      "topic": 1,
      "question": "Which OOP concept protects state through controlled operations?",
      "options": [
        "Polymorphism",
        "Overloading",
        "Recursion",
        "Encapsulation"
      ],
      "correct": 3,
      "explanation": "Encapsulation helps preserve invariants rather than exposing arbitrary state changes."
    },
    {
      "id": "pg-m5",
      "topic": 1,
      "question": "A Monitor contains a Detector object and delegates detect(). What is this?",
      "options": [
        "Inheritance",
        "Composition",
        "Static typing",
        "Recursion"
      ],
      "correct": 1,
      "explanation": "Composition models a has-a/uses-a relationship."
    },
    {
      "id": "pg-m6",
      "topic": 1,
      "question": "In Java, an overridden virtual instance method is usually selected based on:",
      "options": [
        "Source file name",
        "Return type only",
        "Runtime type of the receiver",
        "Number of unrelated classes"
      ],
      "correct": 2,
      "explanation": "Runtime dispatch selects the implementation of the actual receiver object."
    },
    {
      "id": "pg-m7",
      "topic": 1,
      "question": "Which SOLID principle says subtypes must honor the base contract?",
      "options": [
        "Liskov substitution",
        "Single responsibility",
        "Interface segregation",
        "Open/closed"
      ],
      "correct": 0,
      "explanation": "LSP requires substitutability without breaking expected behavior."
    },
    {
      "id": "pg-m8",
      "topic": 2,
      "question": "Python a=[[1]]; b=a.copy(); b[0].append(2). What is a?",
      "options": [
        "[[1]]",
        "[1,2]",
        "[]",
        "[[1,2]]"
      ],
      "correct": 3,
      "explanation": "A shallow list copy shares the nested list."
    },
    {
      "id": "pg-m9",
      "topic": 2,
      "question": "For a numeric NumPy array a, which operation normally creates an independent buffer?",
      "options": [
        "b = a",
        "b = a.copy()",
        "b = a[1:3]",
        "b = a.view()"
      ],
      "correct": 1,
      "explanation": "copy() allocates a separate data buffer; basic slices and view() generally share storage."
    },
    {
      "id": "pg-m10",
      "topic": 2,
      "question": "What does Java pass when an object is supplied to a method?",
      "options": [
        "The entire object by deep copy",
        "The caller's variable by reference",
        "A copy of the reference value",
        "A pointer that must be freed manually"
      ],
      "correct": 2,
      "explanation": "Java passes all arguments by value, including object references."
    },
    {
      "id": "pg-m11",
      "topic": 2,
      "question": "Which statement about a tuple containing a list is true?",
      "options": [
        "The tuple's slot cannot be reassigned, but the list can mutate",
        "The nested list is automatically immutable",
        "The tuple is always hashable",
        "A tuple is a shallow copy of every list"
      ],
      "correct": 0,
      "explanation": "Tuple immutability applies to its own element bindings, not recursively to contained objects."
    },
    {
      "id": "pg-m12",
      "topic": 3,
      "question": "What is the main purpose of RAII?",
      "options": [
        "Garbage collect Java bytecode",
        "Make every pointer shared",
        "Prevent every possible data race",
        "Tie resource cleanup to object lifetime"
      ],
      "correct": 3,
      "explanation": "RAII ties resource release to destruction of an owning object."
    },
    {
      "id": "pg-m13",
      "topic": 3,
      "question": "Which C++ pointer represents exclusive ownership?",
      "options": [
        "weak_ptr",
        "unique_ptr",
        "shared_ptr",
        "An arbitrary raw pointer"
      ],
      "correct": 1,
      "explanation": "unique_ptr is move-only and expresses exclusive ownership."
    },
    {
      "id": "pg-m14",
      "topic": 3,
      "question": "Returning a pointer to a local automatic variable in C usually results in:",
      "options": [
        "A guaranteed persistent copy",
        "Automatic heap promotion guaranteed by C",
        "A dangling pointer after return",
        "A valid shared_ptr"
      ],
      "correct": 2,
      "explanation": "The local object's lifetime ends when the function exits."
    },
    {
      "id": "pg-m15",
      "topic": 3,
      "question": "What does std::move do by itself?",
      "options": [
        "Casts to enable move overloads",
        "Always copies every byte",
        "Frees its argument immediately",
        "Always resets its argument to zero"
      ],
      "correct": 0,
      "explanation": "std::move is a cast; a selected move operation may transfer resources."
    },
    {
      "id": "pg-m16",
      "topic": 4,
      "question": "Why can a Python function with default items=[] unexpectedly share state?",
      "options": [
        "List assignment always deep copies",
        "Python has no mutable objects",
        "Default arguments are rebuilt every loop",
        "The default list is created when the function is defined"
      ],
      "correct": 3,
      "explanation": "The same default object can be reused across calls."
    },
    {
      "id": "pg-m17",
      "topic": 4,
      "question": "What does a generator generally provide?",
      "options": [
        "Random access to all values",
        "Lazy iteration, usually single-pass",
        "Automatic parallelism",
        "A deep copy of all items"
      ],
      "correct": 1,
      "explanation": "Generators suspend at yield and produce values as requested."
    },
    {
      "id": "pg-m18",
      "topic": 4,
      "question": "Broadcasting arrays of shapes (3,1) and (1,4) produces:",
      "options": [
        "(3,1)",
        "An error always",
        "(3,4)",
        "(4,3,1)"
      ],
      "correct": 2,
      "explanation": "Trailing dimensions are compatible when equal or one is 1."
    },
    {
      "id": "pg-m19",
      "topic": 5,
      "question": "What does final List<String> xs mean in Java?",
      "options": [
        "The reference cannot be reassigned, but the object may be mutable",
        "The list can never contain elements",
        "The JVM cannot garbage collect it",
        "The list is necessarily thread-safe"
      ],
      "correct": 0,
      "explanation": "final restricts reassignment of the variable, not all mutations of the object."
    },
    {
      "id": "pg-m20",
      "topic": 5,
      "question": "Which pair must be consistent for Java hash-map keys?",
      "options": [
        "javac and JVM version only",
        "ArrayList and LinkedList",
        "main and static",
        "equals() and hashCode()"
      ],
      "correct": 3,
      "explanation": "Equal objects must produce equal hashes; keys should stay stable while stored."
    },
    {
      "id": "pg-m21",
      "topic": 5,
      "question": "Which is the most direct Java mechanism to close an AutoCloseable resource?",
      "options": [
        "Rely solely on GC",
        "try-with-resources",
        "Use == instead of equals",
        "Use a static variable"
      ],
      "correct": 1,
      "explanation": "try-with-resources closes resources at scope exit, including exceptional paths."
    },
    {
      "id": "pg-m22",
      "topic": 6,
      "question": "Which structure is a natural choice for FIFO queue operations in Python?",
      "options": [
        "tuple",
        "set",
        "collections.deque",
        "float"
      ],
      "correct": 2,
      "explanation": "deque efficiently supports append and popleft."
    },
    {
      "id": "pg-m23",
      "topic": 6,
      "question": "What is the amortized time of appending to a typical geometrically growing dynamic array?",
      "options": [
        "O(1)",
        "O(n²)",
        "O(log n) always",
        "O(n!)"
      ],
      "correct": 0,
      "explanation": "Occasional expensive resizes are spread over many cheap appends."
    },
    {
      "id": "pg-m24",
      "topic": 6,
      "question": "Which algorithm finds minimum-edge paths in an unweighted graph?",
      "options": [
        "Arbitrary DFS",
        "Linear regression",
        "Quick sort",
        "BFS"
      ],
      "correct": 3,
      "explanation": "BFS explores in increasing number of edges from the start."
    },
    {
      "id": "pg-m25",
      "topic": 7,
      "question": "What does an async event loop primarily enable?",
      "options": [
        "Guaranteed CPU parallelism for all Python code",
        "Overlapping I/O waits through cooperative scheduling",
        "Automatic thread safety",
        "Unbounded resource use"
      ],
      "correct": 1,
      "explanation": "Async tasks yield while waiting; blocking code can stall the event loop."
    },
    {
      "id": "pg-m26",
      "topic": 7,
      "question": "What is a common deadlock prevention approach?",
      "options": [
        "Acquire locks in random order",
        "Never release locks",
        "Use a consistent global lock order",
        "Remove all error handling"
      ],
      "correct": 2,
      "explanation": "Consistent ordering prevents circular waiting among locks acquired under that discipline."
    },
    {
      "id": "pg-m27",
      "topic": 7,
      "question": "Does a conventional CPython GIL guarantee a compound update is thread-safe?",
      "options": [
        "No; application invariants still need synchronization",
        "Yes, all operations are transactions",
        "Yes, for every Python implementation",
        "Only if the code is in a class"
      ],
      "correct": 0,
      "explanation": "The GIL is not a general synchronization guarantee."
    },
    {
      "id": "pg-m28",
      "topic": 8,
      "question": "A test runs the application against an actual test database to verify their interaction. What is it primarily?",
      "options": [
        "Unit test of a pure function",
        "Compiler check",
        "Static type annotation",
        "Integration test"
      ],
      "correct": 3,
      "explanation": "Integration tests verify interactions among components."
    },
    {
      "id": "pg-m29",
      "topic": 8,
      "question": "What is the advantage of injecting a model client into a service?",
      "options": [
        "It guarantees zero latency",
        "It enables replacement and isolated testing",
        "It prevents all network failures",
        "It removes the need for a contract"
      ],
      "correct": 1,
      "explanation": "Dependency injection makes dependencies replaceable, including test doubles."
    },
    {
      "id": "pg-m30",
      "topic": 8,
      "question": "Which operation should be designed carefully before automatic retry?",
      "options": [
        "A pure calculation",
        "An idempotent read",
        "A non-idempotent payment or state-changing request",
        "A local comparison"
      ],
      "correct": 2,
      "explanation": "Retries of non-idempotent operations can duplicate effects; use deduplication/idempotency mechanisms."
    }
  ],
  "code": [
    {
      "id": "pg-c1",
      "topic": 1,
      "title": "Strategy with dependency injection",
      "question": "Implement run_detector(detector,sample) returning bool(detector.detect(sample)). Do not inspect the detector's concrete class.",
      "starter": "def run_detector(detector, sample):\n    # TODO\n    pass",
      "solution": "def run_detector(detector, sample):\n    return bool(detector.detect(sample))",
      "explanation": "Polymorphism and duck typing: call the contract, not a concrete type."
    },
    {
      "id": "pg-c2",
      "topic": 2,
      "title": "Copy nested configuration safely",
      "question": "Implement clone_config(config) returning an independent deep copy of ordinary nested lists/dicts, without mutating the input.",
      "starter": "def clone_config(config):\n    # TODO\n    pass",
      "solution": "def clone_config(config):\n    from copy import deepcopy\n    return deepcopy(config)",
      "explanation": "An outer dict.copy() would retain shared nested objects. Deep copying has time and memory cost."
    },
    {
      "id": "pg-c3",
      "topic": 4,
      "title": "Avoid shared mutable defaults",
      "question": "Implement add_item(item, items=None), creating a new list only when items is None, otherwise appending to the supplied list. Return the list.",
      "starter": "def add_item(item, items=None):\n    # TODO\n    pass",
      "solution": "def add_item(item, items=None):\n    if items is None:\n        items = []\n    items.append(item)\n    return items",
      "explanation": "The None sentinel avoids accidental state sharing and preserves an explicitly supplied empty list."
    },
    {
      "id": "pg-c4",
      "topic": 4,
      "title": "Lazy filtering generator",
      "question": "Implement positive_values(values) yielding only values greater than zero without first constructing a list.",
      "starter": "def positive_values(values):\n    # TODO\n    pass",
      "solution": "def positive_values(values):\n    for value in values:\n        if value > 0:\n            yield value",
      "explanation": "Generator consumes the input lazily, with O(1) auxiliary storage excluding input/output."
    },
    {
      "id": "pg-c5",
      "topic": 6,
      "title": "First non-repeating character",
      "question": "Implement first_unique(text) returning the first character occurring exactly once, or None if there is no such character. Aim for O(n) expected time.",
      "starter": "def first_unique(text):\n    # TODO\n    pass",
      "solution": "def first_unique(text):\n    from collections import Counter\n    counts = Counter(text)\n    return next((ch for ch in text if counts[ch] == 1), None)",
      "explanation": "Count frequencies then scan original order. Expected O(n) time, O(k) space for k distinct characters."
    },
    {
      "id": "pg-c6",
      "topic": 6,
      "title": "Validate balanced brackets",
      "question": "Implement balanced(text) for (), [], {}. Return True if correctly nested and closed, ignoring other characters.",
      "starter": "def balanced(text):\n    # TODO\n    pass",
      "solution": "def balanced(text):\n    pairs = {')':'(', ']':'[', '}':'{'}\n    stack = []\n    for ch in text:\n        if ch in pairs.values():\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n    return not stack",
      "explanation": "LIFO matches the most recent opening bracket. O(n) time and O(n) worst-case auxiliary space."
    },
    {
      "id": "pg-c7",
      "topic": 6,
      "title": "Binary search",
      "question": "Implement binary_search(xs,target) for a sorted ascending list. Return any matching index or -1; handle empty lists.",
      "starter": "def binary_search(xs, target):\n    # TODO\n    pass",
      "solution": "def binary_search(xs, target):\n    lo, hi = 0, len(xs)-1\n    while lo <= hi:\n        mid = lo + (hi-lo)//2\n        if xs[mid] == target:\n            return mid\n        if xs[mid] < target:\n            lo = mid+1\n        else:\n            hi = mid-1\n    return -1",
      "explanation": "Maintain the candidate interval invariant. O(log n) time and O(1) auxiliary space."
    },
    {
      "id": "pg-c8",
      "topic": 8,
      "title": "Validate and normalize records",
      "question": "Implement parse_count(value) accepting a nonnegative integer or a string parseable as an integer. Reject bool, other types, negative or invalid values with ValueError.",
      "starter": "def parse_count(value):\n    # TODO\n    pass",
      "solution": "def parse_count(value):\n    if isinstance(value, bool) or not isinstance(value, (int, str)):\n        raise ValueError('expected an integer or integer string')\n    result = int(value)\n    if result < 0:\n        raise ValueError('expected nonnegative count')\n    return result",
      "explanation": "Validate at the boundary. bool is a subclass of int in Python; explicitly reject it. int() can raise ValueError for invalid strings."
    }
  ]
};
