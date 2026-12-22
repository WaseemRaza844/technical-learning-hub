window.DB = {
  "title": "Databases & SQL — Relational design, RDBMS and query practice",
  "short": "Databases & SQL",
  "language": "SQL",
  "practice": "practice_sql.py",
  "topics": [
    "1. Database fundamentals & relational model",
    "2. Keys, constraints & relationships",
    "3. Schema design, ER modeling & normalization",
    "4. SQL fundamentals & filtering",
    "5. Joins, aggregation & subqueries",
    "6. CTEs, window functions & advanced SQL",
    "7. Transactions, indexes & database engineering"
  ],
  "primer": [
    {
      "topic": 0,
      "title": "From data to relational databases",
      "paragraphs": [
        "A database is organized persistent data. A DBMS manages storage, retrieval, concurrent access, security and recovery. An RDBMS implements the relational model: data is represented in relations (usually tables) and connected through values and constraints. PostgreSQL, MySQL, SQL Server and SQLite are examples. SQL is a language, not a database engine.",
        "A table represents a kind of entity or relationship. A row (tuple) is one occurrence; a column (attribute) describes a property. A schema defines tables, types, constraints and relationships. A database instance is its current data. NULL means missing or unknown, not zero or an empty string.",
        "Relational systems fit structured relationships, transactions and joins. Document, key-value, wide-column and graph stores support other access patterns. OLTP handles frequent small transactions; OLAP emphasizes large analytical scans and aggregations. Choose based on consistency requirements, access patterns and scale, not a universal ranking."
      ],
      "sections": [
        {
          "heading": "Database, DBMS and RDBMS",
          "text": "A database is organized persistent data. A DBMS manages storage, retrieval, concurrent access, security and recovery. An RDBMS implements the relational model: data is represented in relations (usually tables) and connected through values and constraints. PostgreSQL, MySQL, SQL Server and SQLite are examples. SQL is a language, not a database engine."
        },
        {
          "heading": "Tables, rows, columns and schemas",
          "text": "A table represents a kind of entity or relationship. A row (tuple) is one occurrence; a column (attribute) describes a property. A schema defines tables, types, constraints and relationships. A database instance is its current data. NULL means missing or unknown, not zero or an empty string."
        },
        {
          "heading": "Relational vs NoSQL and workloads",
          "text": "Relational systems fit structured relationships, transactions and joins. Document, key-value, wide-column and graph stores support other access patterns. OLTP handles frequent small transactions; OLAP emphasizes large analytical scans and aggregations. Choose based on consistency requirements, access patterns and scale, not a universal ranking."
        }
      ],
      "worked": "A university system stores Students, Courses and Enrollments separately. A student's address is stored once; enrollments refer to the student's identifier rather than duplicating all attributes.",
      "takeaway": "Think of the schema as a contract and the rows as the current facts. SQL tables may contain duplicate rows unless constrained; the mathematical relational model is set-based.",
      "comparison": {
        "title": "Quick reference and comparison",
        "headers": [
          "Term",
          "Meaning",
          "Example"
        ],
        "rows": [
          [
            "DBMS",
            "Database management software",
            "SQLite"
          ],
          [
            "RDBMS",
            "Relational DBMS",
            "PostgreSQL"
          ],
          [
            "SQL",
            "Query and definition language",
            "SELECT"
          ],
          [
            "Schema",
            "Logical structure",
            "Student(id, name)"
          ],
          [
            "Instance",
            "Current contents",
            "Student rows"
          ],
          [
            "OLTP / OLAP",
            "Transactional / analytical workload",
            "Orders / revenue analysis"
          ]
        ]
      },
      "sql": "SELECT name, sql FROM sqlite_master WHERE type = 'table' ORDER BY name;"
    },
    {
      "topic": 1,
      "title": "Keys and how tables connect",
      "paragraphs": [
        "A superkey uniquely identifies a row, possibly with unnecessary columns. A candidate key is a minimal superkey. Choose one candidate key as the primary key (PK); the others are alternate keys. A primary key must be unique and non-null. A composite key combines columns, and may itself be a candidate or primary key.",
        "A foreign key (FK) references a candidate key represented by a primary or suitable UNIQUE constraint in another table or the same table. It enforces referential integrity. Foreign keys may repeat and may be NULL unless restricted. Natural keys come from domain data (e.g., course code); surrogate keys are generated identifiers. Secondary key is ambiguous: it often means a non-primary search/index key, not necessarily unique or a foreign key.",
        "One-to-many: put a foreign key on the many side. One-to-one: use a foreign key plus UNIQUE, or a shared PK; NOT NULL determines whether a reference is required. Many-to-many: introduce a junction table with two FKs, often a composite PK. UNIQUE, NOT NULL, CHECK and DEFAULT have distinct purposes. ON DELETE CASCADE removes dependent rows; RESTRICT/NO ACTION prevents invalid references, subject to engine semantics."
      ],
      "sections": [
        {
          "heading": "Superkey, candidate key and primary key",
          "text": "A superkey uniquely identifies a row, possibly with unnecessary columns. A candidate key is a minimal superkey. Choose one candidate key as the primary key (PK); the others are alternate keys. A primary key must be unique and non-null. A composite key combines columns, and may itself be a candidate or primary key."
        },
        {
          "heading": "Foreign key, natural key and surrogate key",
          "text": "A foreign key (FK) references a candidate key represented by a primary or suitable UNIQUE constraint in another table or the same table. It enforces referential integrity. Foreign keys may repeat and may be NULL unless restricted. Natural keys come from domain data (e.g., course code); surrogate keys are generated identifiers. Secondary key is ambiguous: it often means a non-primary search/index key, not necessarily unique or a foreign key."
        },
        {
          "heading": "Cardinality and constraints",
          "text": "One-to-many: put a foreign key on the many side. One-to-one: use a foreign key plus UNIQUE, or a shared PK; NOT NULL determines whether a reference is required. Many-to-many: introduce a junction table with two FKs, often a composite PK. UNIQUE, NOT NULL, CHECK and DEFAULT have distinct purposes. ON DELETE CASCADE removes dependent rows; RESTRICT/NO ACTION prevents invalid references, subject to engine semantics."
        }
      ],
      "worked": "Students and Courses are many-to-many. Enrollments(student_id, course_id, grade) has PK(student_id, course_id). Each column separately is an FK, may repeat, and together they prevent duplicate enrollment. The same student can enroll in several courses.",
      "takeaway": "Always ask: What identifies one row? Which table owns this attribute? Is the relationship 1:1, 1:N or M:N? Never assume the foreign key has to be unique.",
      "comparison": {
        "title": "Quick reference and comparison",
        "headers": [
          "Key",
          "Uniqueness",
          "Example"
        ],
        "rows": [
          [
            "Primary",
            "Unique, non-null",
            "students.student_id"
          ],
          [
            "Candidate",
            "Minimal unique identifier",
            "student_id or non-null email"
          ],
          [
            "Alternate",
            "Candidate not chosen as PK",
            "email"
          ],
          [
            "Composite",
            "Combination identifies row",
            "(student_id,course_id)"
          ],
          [
            "Foreign",
            "Must reference valid key when non-null",
            "enrollments.student_id"
          ],
          [
            "Secondary/search",
            "May be nonunique; terminology varies",
            "Index on last_name"
          ]
        ]
      },
      "sql": "CREATE TABLE enrollments (\n  student_id INTEGER NOT NULL REFERENCES students(student_id),\n  course_id INTEGER NOT NULL REFERENCES courses(course_id),\n  grade INTEGER CHECK (grade BETWEEN 0 AND 100),\n  PRIMARY KEY (student_id, course_id)\n);"
    },
    {
      "topic": 2,
      "title": "Designing tables without redundant facts",
      "paragraphs": [
        "Identify entities, attributes, identifiers and business rules. Draw cardinality and optionality before writing SQL. Departments have many students; students take many courses via enrollments. Store department_name in departments, not every student row. Relationships may have attributes of their own, such as enrollment grade.",
        "X → Y means each X value determines exactly one Y value under the business rules. Redundant facts cause update anomalies (inconsistent edits), insertion anomalies (cannot add one fact without another) and deletion anomalies (losing unrelated facts). Functional dependencies are about semantics, not accidental uniqueness in a small sample.",
        "1NF: attribute values are atomic relative to the domain, with no repeating groups. 2NF: 1NF plus every non-prime attribute fully depends on every candidate key, not a proper subset. 3NF: for every nontrivial FD X→A, X is a superkey or A is prime. BCNF is stricter: every determinant of a nontrivial FD is a superkey. Decompose with lossless joins; preserve dependencies where possible.",
        "Normalization reduces redundancy and protects consistency. Denormalization intentionally stores redundant or precomputed data for measured read-performance needs, at the cost of maintenance and potential inconsistency. Analytics often uses fact and dimension tables (star schema) rather than a fully normalized OLTP design."
      ],
      "sections": [
        {
          "heading": "Entity–relationship modeling",
          "text": "Identify entities, attributes, identifiers and business rules. Draw cardinality and optionality before writing SQL. Departments have many students; students take many courses via enrollments. Store department_name in departments, not every student row. Relationships may have attributes of their own, such as enrollment grade."
        },
        {
          "heading": "Functional dependencies and anomalies",
          "text": "X → Y means each X value determines exactly one Y value under the business rules. Redundant facts cause update anomalies (inconsistent edits), insertion anomalies (cannot add one fact without another) and deletion anomalies (losing unrelated facts). Functional dependencies are about semantics, not accidental uniqueness in a small sample."
        },
        {
          "heading": "1NF, 2NF, 3NF and BCNF",
          "text": "1NF: attribute values are atomic relative to the domain, with no repeating groups. 2NF: 1NF plus every non-prime attribute fully depends on every candidate key, not a proper subset. 3NF: for every nontrivial FD X→A, X is a superkey or A is prime. BCNF is stricter: every determinant of a nontrivial FD is a superkey. Decompose with lossless joins; preserve dependencies where possible."
        },
        {
          "heading": "Normalization vs denormalization",
          "text": "Normalization reduces redundancy and protects consistency. Denormalization intentionally stores redundant or precomputed data for measured read-performance needs, at the cost of maintenance and potential inconsistency. Analytics often uses fact and dimension tables (star schema) rather than a fully normalized OLTP design."
        }
      ],
      "worked": "Start with Enrollment(student_id, student_name, dept_id, dept_name, course_id, course_title, grade), key(student_id,course_id). student_id→student_name,dept_id and course_id→course_title are partial dependencies; dept_id→dept_name is transitive through student_id. Decompose into Departments, Students, Courses and Enrollments. Grade depends on the whole enrollment key.",
      "takeaway": "Normalize using real functional dependencies, not merely splitting every table. Preserve the ability to reconstruct facts without creating spurious rows.",
      "comparison": {
        "title": "Quick reference and comparison",
        "headers": [
          "Form",
          "What it addresses",
          "Example fix"
        ],
        "rows": [
          [
            "1NF",
            "Repeating groups",
            "One enrollment per row"
          ],
          [
            "2NF",
            "Partial dependency",
            "Move student name to Students"
          ],
          [
            "3NF",
            "Non-key transitive dependency",
            "Move department name to Departments"
          ],
          [
            "BCNF",
            "Non-superkey determinant",
            "Decompose according to determinant"
          ]
        ]
      },
      "sql": "Departments(dept_id PK, name)\nStudents(student_id PK, dept_id FK, name, email UNIQUE)\nCourses(course_id PK, dept_id FK, title)\nEnrollments(student_id PK/FK, course_id PK/FK, grade)\n\nDepartments 1 ─── N Students\nDepartments 1 ─── N Courses\nStudents 1 ─── N Enrollments N ─── 1 Courses"
    },
    {
      "topic": 3,
      "title": "SQL command families and filtering",
      "paragraphs": [
        "DDL defines schema: CREATE, ALTER, DROP. DML changes rows: INSERT, UPDATE, DELETE; SELECT is often separately called DQL, although classifications vary. DCL includes GRANT and REVOKE in engines with database roles. TCL includes BEGIN, COMMIT, ROLLBACK and SAVEPOINT. SQLite does not implement GRANT/REVOKE as server-style permissions.",
        "SELECT chooses expressions/columns, FROM identifies tables, WHERE filters rows, ORDER BY sorts results, LIMIT limits rows in SQLite/PostgreSQL. Without ORDER BY, order is not guaranteed. Use IS NULL or IS NOT NULL; comparisons with NULL yield UNKNOWN. BETWEEN includes endpoints. IN, LIKE, AND, OR and NOT enable flexible filtering.",
        "INSERT supplies new rows; UPDATE changes matching rows; DELETE removes matching rows. Always verify a WHERE condition before applying UPDATE or DELETE. Use parameterized statements for external input and transactions for related changes. In SQLite, enable PRAGMA foreign_keys=ON per connection. Type enforcement differs from stricter database engines."
      ],
      "sections": [
        {
          "heading": "DDL, DML, queries, privileges and transactions",
          "text": "DDL defines schema: CREATE, ALTER, DROP. DML changes rows: INSERT, UPDATE, DELETE; SELECT is often separately called DQL, although classifications vary. DCL includes GRANT and REVOKE in engines with database roles. TCL includes BEGIN, COMMIT, ROLLBACK and SAVEPOINT. SQLite does not implement GRANT/REVOKE as server-style permissions."
        },
        {
          "heading": "SELECT, WHERE, ORDER BY and NULL",
          "text": "SELECT chooses expressions/columns, FROM identifies tables, WHERE filters rows, ORDER BY sorts results, LIMIT limits rows in SQLite/PostgreSQL. Without ORDER BY, order is not guaranteed. Use IS NULL or IS NOT NULL; comparisons with NULL yield UNKNOWN. BETWEEN includes endpoints. IN, LIKE, AND, OR and NOT enable flexible filtering."
        },
        {
          "heading": "Modifying data safely",
          "text": "INSERT supplies new rows; UPDATE changes matching rows; DELETE removes matching rows. Always verify a WHERE condition before applying UPDATE or DELETE. Use parameterized statements for external input and transactions for related changes. In SQLite, enable PRAGMA foreign_keys=ON per connection. Type enforcement differs from stricter database engines."
        }
      ],
      "worked": "To retrieve CS students, use WHERE dept_id = 10. To list students without a department, use WHERE dept_id IS NULL, not dept_id = NULL. Use ORDER BY student_id for predictable ordering.",
      "takeaway": "A query may return no rows, NULL values or duplicate rows; those are different situations. SQL evaluates WHERE before SELECT aliases in the usual logical order.",
      "comparison": {
        "title": "Quick reference and comparison",
        "headers": [
          "Command",
          "Purpose",
          "Example"
        ],
        "rows": [
          [
            "CREATE TABLE",
            "Define schema",
            "CREATE TABLE t(id INTEGER PRIMARY KEY)"
          ],
          [
            "INSERT",
            "Add rows",
            "INSERT INTO t VALUES (1)"
          ],
          [
            "SELECT",
            "Read rows",
            "SELECT * FROM t"
          ],
          [
            "UPDATE",
            "Modify rows",
            "UPDATE t SET id=2 WHERE id=1"
          ],
          [
            "DELETE",
            "Remove rows",
            "DELETE FROM t WHERE id=2"
          ],
          [
            "DROP",
            "Remove object",
            "DROP TABLE t"
          ]
        ]
      },
      "sql": "SELECT student_id, name, email\nFROM students\nWHERE dept_id = 10 AND email IS NOT NULL\nORDER BY student_id;"
    },
    {
      "topic": 4,
      "title": "Joining and summarizing related tables",
      "paragraphs": [
        "INNER returns matching pairs. LEFT keeps every left row and fills missing right columns with NULL. RIGHT is the mirror of LEFT; FULL keeps unmatched rows from both sides. CROSS returns the Cartesian product. A self-join uses aliases to join a table to itself. Support for RIGHT/FULL varies across engines/versions.",
        "Join on the appropriate key relationship, e.g., students.student_id=enrollments.student_id. One student with three enrollments legitimately produces three rows. Joining two independent one-to-many tables may multiply rows; aggregate each to the desired grain before combining. DISTINCT is not a substitute for correct join logic.",
        "GROUP BY forms groups; COUNT, SUM, AVG, MIN, MAX summarize them. COUNT(*) counts rows; COUNT(column) ignores NULL. WHERE filters before grouping; HAVING filters groups afterward. EXISTS tests whether matching rows exist; NOT EXISTS is a robust anti-join. NOT IN can return unexpected results when its subquery contains NULL."
      ],
      "sections": [
        {
          "heading": "INNER, LEFT, RIGHT, FULL and CROSS JOIN",
          "text": "INNER returns matching pairs. LEFT keeps every left row and fills missing right columns with NULL. RIGHT is the mirror of LEFT; FULL keeps unmatched rows from both sides. CROSS returns the Cartesian product. A self-join uses aliases to join a table to itself. Support for RIGHT/FULL varies across engines/versions."
        },
        {
          "heading": "One-to-many joins and duplicate-looking rows",
          "text": "Join on the appropriate key relationship, e.g., students.student_id=enrollments.student_id. One student with three enrollments legitimately produces three rows. Joining two independent one-to-many tables may multiply rows; aggregate each to the desired grain before combining. DISTINCT is not a substitute for correct join logic."
        },
        {
          "heading": "Aggregation and subqueries",
          "text": "GROUP BY forms groups; COUNT, SUM, AVG, MIN, MAX summarize them. COUNT(*) counts rows; COUNT(column) ignores NULL. WHERE filters before grouping; HAVING filters groups afterward. EXISTS tests whether matching rows exist; NOT EXISTS is a robust anti-join. NOT IN can return unexpected results when its subquery contains NULL."
        }
      ],
      "worked": "A LEFT JOIN from students to enrollments keeps a student with no courses. COUNT(e.course_id) is zero for that student, whereas COUNT(*) is one because the unmatched left row remains. Place a right-table filter in ON to retain unmatched left rows when that is intended.",
      "takeaway": "First decide the desired result grain (one row per student, course, department, etc.). Then select joins and aggregates to match it.",
      "comparison": {
        "title": "Quick reference and comparison",
        "headers": [
          "Operation",
          "What remains",
          "Common purpose"
        ],
        "rows": [
          [
            "INNER JOIN",
            "Matched pairs only",
            "Students with enrollments"
          ],
          [
            "LEFT JOIN",
            "All left rows",
            "Include students without courses"
          ],
          [
            "FULL JOIN",
            "Both sides including unmatched",
            "Reconcile two datasets"
          ],
          [
            "CROSS JOIN",
            "Every combination",
            "Build all possible pairs"
          ],
          [
            "GROUP BY",
            "One row per group",
            "Average grade by course"
          ],
          [
            "NOT EXISTS",
            "Rows with no match",
            "Students not enrolled"
          ]
        ]
      },
      "sql": "SELECT s.student_id, s.name, COUNT(e.course_id) AS courses\nFROM students AS s\nLEFT JOIN enrollments AS e ON e.student_id = s.student_id\nGROUP BY s.student_id, s.name\nORDER BY s.student_id;"
    },
    {
      "topic": 5,
      "title": "CTEs, ranking and analytical queries",
      "paragraphs": [
        "A scalar subquery returns a single value; correlated subqueries reference the outer query. CTEs use WITH to name a temporary result within one statement and make multi-stage queries readable. A recursive CTE can traverse hierarchies. The optimizer may inline or materialize CTEs depending on engine and query.",
        "Window functions calculate across related rows without collapsing them. OVER(PARTITION BY ... ORDER BY ...) defines the logical group and ordering. ROW_NUMBER assigns unique sequence numbers; RANK leaves gaps after ties; DENSE_RANK does not. Add a unique tie-breaker for deterministic ROW_NUMBER.",
        "SUM(...) OVER(ORDER BY ... ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) computes a running total. Explicit frames prevent surprising peer-row behavior. Filter a window result in an outer query or CTE, because WHERE is evaluated before windows in the usual SQL processing order. UNION removes duplicates; UNION ALL retains them."
      ],
      "sections": [
        {
          "heading": "Subqueries and common table expressions",
          "text": "A scalar subquery returns a single value; correlated subqueries reference the outer query. CTEs use WITH to name a temporary result within one statement and make multi-stage queries readable. A recursive CTE can traverse hierarchies. The optimizer may inline or materialize CTEs depending on engine and query."
        },
        {
          "heading": "Window functions and partitions",
          "text": "Window functions calculate across related rows without collapsing them. OVER(PARTITION BY ... ORDER BY ...) defines the logical group and ordering. ROW_NUMBER assigns unique sequence numbers; RANK leaves gaps after ties; DENSE_RANK does not. Add a unique tie-breaker for deterministic ROW_NUMBER."
        },
        {
          "heading": "Window frames and query structure",
          "text": "SUM(...) OVER(ORDER BY ... ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) computes a running total. Explicit frames prevent surprising peer-row behavior. Filter a window result in an outer query or CTE, because WHERE is evaluated before windows in the usual SQL processing order. UNION removes duplicates; UNION ALL retains them."
        }
      ],
      "worked": "To find the highest grade in each course including ties, use DENSE_RANK() OVER(PARTITION BY course_id ORDER BY grade DESC) in a CTE, exclude NULL grades, then filter rank=1 in the outer query.",
      "takeaway": "GROUP BY collapses rows; window functions preserve rows. Use RANK/DENSE_RANK for ties and ROW_NUMBER when you want exactly one row per position.",
      "comparison": {
        "title": "Quick reference and comparison",
        "headers": [
          "Feature",
          "Output shape",
          "Purpose"
        ],
        "rows": [
          [
            "GROUP BY",
            "One row per group",
            "Course average"
          ],
          [
            "Window AVG",
            "Same row count",
            "Grade vs course average"
          ],
          [
            "ROW_NUMBER",
            "Unique sequence",
            "Exactly top N rows"
          ],
          [
            "RANK",
            "Ties, gaps",
            "Competition ranking"
          ],
          [
            "DENSE_RANK",
            "Ties, no gaps",
            "Top N distinct values"
          ],
          [
            "CTE",
            "Named result in statement",
            "Readable multi-step query"
          ]
        ]
      },
      "sql": "WITH ranked AS (\n  SELECT student_id, course_id, grade,\n         DENSE_RANK() OVER (PARTITION BY course_id ORDER BY grade DESC) AS rnk\n  FROM enrollments WHERE grade IS NOT NULL\n)\nSELECT * FROM ranked WHERE rnk = 1 ORDER BY course_id, student_id;"
    },
    {
      "topic": 6,
      "title": "Transactions, performance and real-world database access",
      "paragraphs": [
        "Atomicity: all or none. Consistency: transactions preserve declared invariants when correctly written. Isolation: concurrent effects respect the chosen isolation guarantees. Durability: committed data survives failures under the configured guarantees. Concurrency anomalies include dirty reads, nonrepeatable reads, phantoms and lost updates; isolation semantics vary by engine.",
        "An index helps locate rows without scanning every row; B-tree indexes support many equality, range and ordering patterns. A composite index on (dept_id,name) often helps queries filtering by dept_id or both columns, not necessarily name alone. Indexes consume storage and slow writes; use EXPLAIN or EXPLAIN QUERY PLAN and measure. An index is not necessarily a uniqueness constraint.",
        "Use sqlite3.connect, execute with placeholders, fetch rows or pandas.read_sql_query, commit changes and close connections. Avoid string concatenation of untrusted SQL values. Use least privilege, backups and tested recovery. Prefer migrations for schema changes. For ML, design time-aware joins and avoid using future labels or duplicated entity rows."
      ],
      "sections": [
        {
          "heading": "ACID and concurrency",
          "text": "Atomicity: all or none. Consistency: transactions preserve declared invariants when correctly written. Isolation: concurrent effects respect the chosen isolation guarantees. Durability: committed data survives failures under the configured guarantees. Concurrency anomalies include dirty reads, nonrepeatable reads, phantoms and lost updates; isolation semantics vary by engine."
        },
        {
          "heading": "Indexes, plans and trade-offs",
          "text": "An index helps locate rows without scanning every row; B-tree indexes support many equality, range and ordering patterns. A composite index on (dept_id,name) often helps queries filtering by dept_id or both columns, not necessarily name alone. Indexes consume storage and slow writes; use EXPLAIN or EXPLAIN QUERY PLAN and measure. An index is not necessarily a uniqueness constraint."
        },
        {
          "heading": "Python, security and operational design",
          "text": "Use sqlite3.connect, execute with placeholders, fetch rows or pandas.read_sql_query, commit changes and close connections. Avoid string concatenation of untrusted SQL values. Use least privilege, backups and tested recovery. Prefer migrations for schema changes. For ML, design time-aware joins and avoid using future labels or duplicated entity rows."
        }
      ],
      "worked": "A bank transfer must debit and credit in one transaction. If the credit fails, roll back both operations. For query performance, test CREATE INDEX idx_students_dept ON students(dept_id) with EXPLAIN QUERY PLAN; small tables may still favor a scan.",
      "takeaway": "An RDBMS is not just SQL syntax: design constraints, transactional boundaries, indexes and access patterns together. SQLite is an embedded engine, while server databases support different concurrency and administration models.",
      "comparison": {
        "title": "Quick reference and comparison",
        "headers": [
          "Concept",
          "Purpose",
          "Trade-off / detail"
        ],
        "rows": [
          [
            "Transaction",
            "Atomic unit of work",
            "Commit or roll back"
          ],
          [
            "Isolation",
            "Control concurrent visibility",
            "Stronger guarantees can cost concurrency"
          ],
          [
            "Index",
            "Faster access paths",
            "Write/storage overhead"
          ],
          [
            "UNIQUE index",
            "Enforce uniqueness",
            "NULL semantics vary"
          ],
          [
            "Parameterized query",
            "Separate values from SQL",
            "Identifiers need allowlists"
          ],
          [
            "Backup",
            "Recover data",
            "Test restores"
          ]
        ]
      },
      "sql": "BEGIN;\nUPDATE enrollments SET grade = 90 WHERE student_id = 1 AND course_id = 101;\nCOMMIT;\n-- On failure, ROLLBACK instead of COMMIT.\nCREATE INDEX IF NOT EXISTS idx_students_dept ON students(dept_id);\nEXPLAIN QUERY PLAN SELECT * FROM students WHERE dept_id = 10;"
    }
  ],
  "schema": "PRAGMA foreign_keys = ON;\nCREATE TABLE departments (\n  dept_id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL UNIQUE\n);\nCREATE TABLE students (\n  student_id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  email TEXT NOT NULL UNIQUE,\n  dept_id INTEGER REFERENCES departments(dept_id)\n);\nCREATE TABLE courses (\n  course_id INTEGER PRIMARY KEY,\n  title TEXT NOT NULL,\n  dept_id INTEGER NOT NULL REFERENCES departments(dept_id)\n);\nCREATE TABLE enrollments (\n  student_id INTEGER NOT NULL REFERENCES students(student_id),\n  course_id INTEGER NOT NULL REFERENCES courses(course_id),\n  grade INTEGER CHECK (grade BETWEEN 0 AND 100),\n  PRIMARY KEY (student_id, course_id)\n);\nINSERT INTO departments VALUES (10,'Computer Science'),(20,'Electrical Engineering'),(30,'Mathematics');\nINSERT INTO students VALUES\n(1,'Alice','alice@example.invalid',10),\n(2,'Bilal','bilal@example.invalid',20),\n(3,'Chen','chen@example.invalid',10),\n(4,'Diana','diana@example.invalid',30),\n(5,'Evan','evan@example.invalid',NULL),\n(6,'Fatima','fatima@example.invalid',20);\nINSERT INTO courses VALUES\n(101,'Databases',10),(102,'Machine Learning',10),(201,'Wireless Networks',20),(301,'Linear Algebra',30),(302,'Statistics',30);\nINSERT INTO enrollments VALUES\n(1,101,90),(1,102,95),(2,101,85),(2,201,92),(3,101,90),(3,102,88),(4,301,95),(6,201,NULL);\n",
  "diagram": "DEPARTMENTS (dept_id PK)\n    │ 1:N                       │ 1:N\n    ▼                           ▼\nSTUDENTS (student_id PK)      COURSES (course_id PK)\n    │ 1:N                       │ 1:N\n    └──────────► ENROLLMENTS ◄───┘\n                PK(student_id, course_id)\n                student_id FK → students\n                course_id  FK → courses\n                grade\n\nStudents ↔ Courses: many-to-many via Enrollments.\nStudents.dept_id is optional; Courses.dept_id is required.",
  "oral": [
    {
      "id": "db-o1",
      "topic": 0,
      "question": "What is the difference between a database, DBMS, RDBMS and SQL?",
      "answer": "A database is stored organized data; a DBMS is the software that manages it. An RDBMS manages relational tables and their integrity constraints. SQL is a language for querying and managing relational data, not the engine itself.",
      "detail": "SQLite and PostgreSQL are engines; SELECT is SQL. A database may exist in one SQLite file or in a server-managed storage system. A relational engine also provides transactions, indexing and query optimization.",
      "rubric": "Data vs software vs model vs language."
    },
    {
      "id": "db-o2",
      "topic": 0,
      "question": "Compare relational and NoSQL databases. When would you choose each?",
      "answer": "Use a relational database when structured relationships, joins and transactional integrity are central. NoSQL systems offer different data models, such as documents or key-value records, suited to particular access patterns.",
      "detail": "An order system benefits from customers, orders and line items with referential integrity. A document store can be useful for self-contained evolving documents. NoSQL does not mean no schema or no transactions; capabilities vary by product.",
      "rubric": "Data model, access patterns, consistency, trade-offs."
    },
    {
      "id": "db-o3",
      "topic": 0,
      "question": "What is the difference between a database schema and a database instance?",
      "answer": "The schema is the logical definition of tables, columns, types and constraints. The instance is the data currently stored according to that definition.",
      "detail": "Adding a student changes the instance; adding an email column changes the schema. Schema migrations change structure deliberately, ideally without corrupting existing records.",
      "rubric": "Definition versus current data."
    },
    {
      "id": "db-o4",
      "topic": 0,
      "question": "What are OLTP and OLAP?",
      "answer": "OLTP supports many short transactions such as placing orders; OLAP supports complex analytical queries across large datasets.",
      "detail": "OLTP often uses normalized operational tables, while analytical systems may favor star schemas or columnar storage. The choice reflects workload and latency requirements, not mutually exclusive categories.",
      "rubric": "Transactions vs analytics; normalized vs analytical design."
    },
    {
      "id": "db-o5",
      "topic": 1,
      "question": "Compare superkey, candidate key, primary key and alternate key.",
      "answer": "A superkey uniquely identifies rows and may contain unnecessary attributes. A candidate key is minimal. One candidate is selected as the primary key; remaining candidates are alternate keys.",
      "detail": "If student_id and a mandatory unique email each identify a student, both are candidate keys. {student_id,email} is a superkey but not minimal. Choose student_id as PK and enforce email with UNIQUE and NOT NULL.",
      "rubric": "Uniqueness, minimality, selection."
    },
    {
      "id": "db-o6",
      "topic": 1,
      "question": "What is a foreign key? Can it repeat or be NULL?",
      "answer": "A foreign key references a valid key in a parent table. It enforces referential integrity. Multiple child rows can reference the same parent; NULL is allowed unless NOT NULL or other rules prevent it.",
      "detail": "Many students can share dept_id=10. A nullable dept_id permits an unassigned student. A non-null dept_id=999 is rejected if no matching department exists and enforcement is enabled.",
      "rubric": "Reference, integrity, duplicates, optionality."
    },
    {
      "id": "db-o7",
      "topic": 1,
      "question": "Explain secondary key, alternate key and secondary index.",
      "answer": "Alternate key is a candidate key not chosen as primary. Secondary key is not a universally standardized term; it often denotes a non-primary search field. A secondary index is an additional access path, which may or may not be unique.",
      "detail": "An email can be an alternate key if mandatory and unique; an index on last_name is a secondary search path and may contain duplicates. Neither is automatically a foreign key.",
      "rubric": "Avoid equating secondary and foreign key."
    },
    {
      "id": "db-o8",
      "topic": 1,
      "question": "What are composite, natural and surrogate keys?",
      "answer": "A composite key consists of several columns. A natural key uses meaningful business attributes, and a surrogate key is generated independently of business meaning.",
      "detail": "Enrollment can use (student_id,course_id) as a composite primary key. A generated enrollment_id is another design, but then UNIQUE(student_id,course_id) is still needed if duplicate registrations are forbidden.",
      "rubric": "Combination, business meaning, generated ID, uniqueness."
    },
    {
      "id": "db-o9",
      "topic": 1,
      "question": "How do you implement one-to-one, one-to-many and many-to-many relationships?",
      "answer": "For 1:N, place the foreign key on the many side. For 1:1, add UNIQUE to the FK or use a shared PK. For M:N, create a junction table containing FKs to both entities.",
      "detail": "Departments→Students is 1:N. Student→StudentProfile can be 1:1 with student_id as both PK and FK. Students↔Courses becomes Enrollments with two FKs and a composite key. NOT NULL controls whether a reference is mandatory.",
      "rubric": "Cardinality, FK location, junction table."
    },
    {
      "id": "db-o10",
      "topic": 1,
      "question": "Compare PRIMARY KEY, UNIQUE, NOT NULL and CHECK.",
      "answer": "PRIMARY KEY identifies rows uniquely and non-null by relational intent. UNIQUE enforces uniqueness under the engine's NULL rules. NOT NULL requires a value; CHECK restricts permitted values.",
      "detail": "CHECK(grade BETWEEN 0 AND 100) permits NULL under ordinary SQL three-valued logic, so add NOT NULL if grade is mandatory. SQLite has legacy exceptions allowing NULL in some non-integer PK declarations; use explicit NOT NULL for composite keys.",
      "rubric": "Constraints serve distinct purposes; dialect differences."
    },
    {
      "id": "db-o11",
      "topic": 1,
      "question": "What is referential integrity? Compare ON DELETE CASCADE and RESTRICT.",
      "answer": "Referential integrity prevents non-null foreign keys from referencing nonexistent parent keys. CASCADE propagates parent deletion to children; RESTRICT prevents deleting a referenced parent.",
      "detail": "Deleting a course may intentionally remove its enrollments with CASCADE, but deleting an invoice customer may need RESTRICT to preserve history. Choose based on business rules; in SQLite turn FK enforcement on.",
      "rubric": "Orphan prevention; deletion policy."
    },
    {
      "id": "db-o12",
      "topic": 2,
      "question": "How would you design a database for students enrolling in courses?",
      "answer": "Use separate Students, Courses and Enrollments tables. Students and Courses each have a PK. Enrollments stores the two FKs and relationship attributes such as grade, with a composite PK for one enrollment per student/course.",
      "detail": "If students can retake a course, the original composite key is insufficient: include term or attempt number, or use a surrogate PK with a suitable UNIQUE business constraint. Store course title and student name only in their owning tables.",
      "rubric": "Entities, relationship, key, business rules."
    },
    {
      "id": "db-o13",
      "topic": 2,
      "question": "What is a functional dependency? Give an example.",
      "answer": "X→Y means any two valid rows with the same X must also have the same Y. It follows from the domain's rules.",
      "detail": "student_id→student_name, and course_id→course_title. In a one-enrollment-per-course schema, (student_id,course_id)→grade. Coincidental patterns in a sample do not establish a functional dependency.",
      "rubric": "Determinant, dependent, business rule."
    },
    {
      "id": "db-o14",
      "topic": 2,
      "question": "What are insertion, update and deletion anomalies?",
      "answer": "Insertion anomalies prevent adding facts independently, update anomalies require changing duplicate copies, and deletion anomalies unintentionally remove unrelated facts.",
      "detail": "If course title is repeated in each enrollment, renaming it requires many updates, creating a course before enrollment may be impossible, and deleting its last enrollment can lose course information. Separate entity tables avoid these problems.",
      "rubric": "Three anomalies and redundancy."
    },
    {
      "id": "db-o15",
      "topic": 2,
      "question": "Explain 1NF, 2NF, 3NF and BCNF with an example.",
      "answer": "1NF removes repeating groups. 2NF removes partial dependencies of non-prime attributes on candidate keys. 3NF restricts nontrivial dependencies to superkey determinants or prime dependents. BCNF requires every nontrivial determinant to be a superkey.",
      "detail": "From Enrollment(student_id,course_id,student_name,dept_id,dept_name,course_title,grade), move student and course properties out to achieve 2NF, then separate dept_name from Students to address the transitive dependency. Check lossless reconstruction and all candidate keys.",
      "rubric": "Atomicity, partial and transitive dependencies, stricter BCNF."
    },
    {
      "id": "db-o16",
      "topic": 2,
      "question": "When would you denormalize a database?",
      "answer": "After measuring a read bottleneck, denormalization can store redundant facts or precomputed aggregates to reduce joins. It introduces maintenance and consistency costs.",
      "detail": "An analytics table may cache daily department statistics. Keep operational facts normalized and rebuild summaries from their sources, with freshness guarantees. Do not denormalize solely because joins exist.",
      "rubric": "Measured trade-off, consistency, source of truth."
    },
    {
      "id": "db-o17",
      "topic": 3,
      "question": "Compare DDL, DML, DQL, DCL and TCL.",
      "answer": "DDL defines objects (CREATE, ALTER, DROP); DML changes data (INSERT, UPDATE, DELETE); DQL commonly refers to SELECT; DCL controls access (GRANT, REVOKE); TCL controls transactions (COMMIT, ROLLBACK).",
      "detail": "These classifications are conventions and SELECT is sometimes included in DML. SQLite lacks GRANT/REVOKE. TRUNCATE is also dialect-dependent and absent in SQLite.",
      "rubric": "Command families, examples, dialect."
    },
    {
      "id": "db-o18",
      "topic": 3,
      "question": "Compare DELETE, TRUNCATE and DROP.",
      "answer": "DELETE removes rows, optionally filtered. TRUNCATE removes all rows in engines that implement it, often with different logging and locking behavior. DROP removes the table object itself.",
      "detail": "SQLite does not support TRUNCATE TABLE; use DELETE FROM table. Transaction rollback, identity resets, FK restrictions and triggers differ by engine. Never assume TRUNCATE is always irreversible.",
      "rubric": "Rows vs structure; dialect-specific behavior."
    },
    {
      "id": "db-o19",
      "topic": 3,
      "question": "What is NULL? How does it affect WHERE and aggregate functions?",
      "answer": "NULL represents unknown or missing information. Comparisons with NULL usually yield UNKNOWN, so use IS NULL. COUNT(column) and AVG ignore NULL, whereas COUNT(*) counts rows.",
      "detail": "WHERE grade <> 90 excludes both grade=90 and NULL grades. To include missing grades use grade <> 90 OR grade IS NULL. SUM over an empty or all-null group can be NULL; use COALESCE where appropriate.",
      "rubric": "Three-valued logic; IS NULL; aggregates."
    },
    {
      "id": "db-o20",
      "topic": 4,
      "question": "Compare INNER, LEFT, RIGHT, FULL and CROSS JOIN.",
      "answer": "INNER returns matched pairs; LEFT/RIGHT preserve all rows from one side; FULL preserves unmatched rows from both sides. CROSS returns all combinations.",
      "detail": "For a student with no enrollment, INNER excludes the student, LEFT from Students retains the row with null enrollment columns. A cross join of 6 students and 5 courses produces 30 rows. Always check the join key and cardinality.",
      "rubric": "Matched vs unmatched; Cartesian product."
    },
    {
      "id": "db-o21",
      "topic": 4,
      "question": "What is the difference between WHERE and HAVING?",
      "answer": "WHERE filters individual rows before grouping. HAVING filters groups after aggregation.",
      "detail": "WHERE grade IS NOT NULL excludes ungraded enrollments before AVG. HAVING COUNT(*)>=2 returns only groups with at least two remaining rows. In general, filter non-aggregate predicates as early as semantically appropriate.",
      "rubric": "Row vs group filter; execution order."
    },
    {
      "id": "db-o22",
      "topic": 4,
      "question": "Why can a JOIN unexpectedly increase the number of rows?",
      "answer": "A join returns each matching combination. A one-to-many relationship naturally creates multiple result rows per parent, and joining multiple child tables can multiply those combinations.",
      "detail": "A student with three enrollments and two independent payments could yield six joined rows. Summing payment values afterward double-counts. Aggregate each child to student grain before joining or use EXISTS when only membership matters.",
      "rubric": "Cardinality, grain, preaggregation."
    },
    {
      "id": "db-o23",
      "topic": 4,
      "question": "Compare COUNT(*), COUNT(column) and COUNT(DISTINCT column).",
      "answer": "COUNT(*) counts all rows, COUNT(column) counts non-null values, and COUNT(DISTINCT column) counts distinct non-null values.",
      "detail": "With grades [90,90,NULL], these counts are 3, 2 and 1. In a LEFT JOIN, use COUNT(child.primary_key) to count actual children rather than the placeholder row.",
      "rubric": "Rows, nulls, duplicates."
    },
    {
      "id": "db-o24",
      "topic": 4,
      "question": "Compare EXISTS, IN and NOT EXISTS. Why can NOT IN be tricky?",
      "answer": "EXISTS checks if a subquery returns any row; IN checks membership in a list of values. NOT EXISTS is useful for anti-joins. NOT IN may yield UNKNOWN if the list contains NULL and no equal match is found.",
      "detail": "Find students without enrollment with WHERE NOT EXISTS (SELECT 1 FROM enrollments e WHERE e.student_id=s.student_id). This is not affected by unrelated null values in a selected subquery column.",
      "rubric": "Membership, existence, NULL."
    },
    {
      "id": "db-o25",
      "topic": 5,
      "question": "Compare subqueries, CTEs and views.",
      "answer": "A subquery is nested within a statement. A CTE names a temporary query result for one statement. A view is a persistent schema object containing a query definition.",
      "detail": "CTEs improve readability and can be recursive; ordinary views generally do not store results, unlike materialized views in supporting engines. Optimizer behavior and performance depend on the engine.",
      "rubric": "Scope, reuse, materialization."
    },
    {
      "id": "db-o26",
      "topic": 5,
      "question": "How is a window function different from GROUP BY?",
      "answer": "GROUP BY collapses rows to a result per group. Window functions compute values over related rows while preserving individual rows.",
      "detail": "AVG(grade) OVER(PARTITION BY course_id) attaches the course average to each enrollment. GROUP BY course_id instead produces one average per course. Windows are useful for running totals and rankings.",
      "rubric": "Preserved vs collapsed rows."
    },
    {
      "id": "db-o27",
      "topic": 5,
      "question": "Compare ROW_NUMBER, RANK and DENSE_RANK.",
      "answer": "ROW_NUMBER gives unique sequential numbers, RANK gives equal ranks for ties and leaves gaps, DENSE_RANK gives equal ranks without gaps.",
      "detail": "For grades 95,90,90,80: ROW_NUMBER is 1,2,3,4 (tie order needs a deterministic key); RANK is 1,2,2,4; DENSE_RANK is 1,2,2,3. Use DENSE_RANK to find the second distinct grade.",
      "rubric": "Tie handling, rank gaps."
    },
    {
      "id": "db-o28",
      "topic": 5,
      "question": "What is the logical processing order of a SQL SELECT?",
      "answer": "A useful conceptual order is FROM/JOIN, WHERE, GROUP BY, HAVING, SELECT (including window calculations), DISTINCT, ORDER BY, then limiting rows.",
      "detail": "This is logical semantics, not the engine's physical execution plan. It explains why a window rank cannot normally be filtered in WHERE of the same query; use an outer query or CTE.",
      "rubric": "Logical vs physical order."
    },
    {
      "id": "db-o29",
      "topic": 6,
      "question": "Explain ACID with a bank-transfer example.",
      "answer": "Atomicity means debit and credit both occur or neither does. Consistency preserves valid balances and constraints; isolation controls visibility of concurrent operations; durability preserves the committed result.",
      "detail": "If the credit fails after debit, roll back the transaction. Use appropriate isolation and locking/conditional updates to prevent concurrent overdrafts. ACID alone does not enforce every business rule unless implemented.",
      "rubric": "All four properties; transaction."
    },
    {
      "id": "db-o30",
      "topic": 6,
      "question": "What is an index? What are the disadvantages of indexing every column?",
      "answer": "An index is an auxiliary structure that accelerates some queries. It can also enforce uniqueness when declared unique. Each index consumes storage and must be maintained on inserts, updates and deletes.",
      "detail": "A B-tree index on dept_id may improve a selective department filter. For a tiny table or low selectivity the optimizer may scan instead. Use EXPLAIN QUERY PLAN and representative performance data.",
      "rubric": "Lookup, write overhead, query plan."
    },
    {
      "id": "db-o31",
      "topic": 6,
      "question": "How does a composite index differ from a composite primary key?",
      "answer": "A composite index orders or indexes multiple columns to support access patterns. A composite PK identifies a row through the combination and enforces integrity. An index may be nonunique.",
      "detail": "An index on (dept_id,name) can help lookups by dept_id and name, but does not require uniqueness. The enrollment PK(student_id,course_id) forbids duplicate pairs. Engines often create indexes for keys automatically.",
      "rubric": "Performance vs identity; leftmost prefix."
    },
    {
      "id": "db-o32",
      "topic": 6,
      "question": "What are dirty reads, nonrepeatable reads and phantom reads?",
      "answer": "A dirty read sees another transaction's uncommitted data. A nonrepeatable read sees a previously read row change between reads. A phantom is a change in the set of rows matching a predicate.",
      "detail": "Isolation levels constrain these effects differently across implementations. Lost updates are another concurrency issue; appropriate locking, optimistic version checks or atomic statements may be necessary.",
      "rubric": "Concurrency anomalies and engine-specific isolation."
    },
    {
      "id": "db-o33",
      "topic": 6,
      "question": "How do you query a database safely from Python?",
      "answer": "Open a connection, use parameterized execute or read_sql_query, fetch results, commit changes if needed and close the connection. Do not interpolate untrusted values into SQL strings.",
      "detail": "With SQLite use conn.execute('SELECT * FROM students WHERE dept_id = ?', (10,)). Placeholders bind values rather than SQL syntax; dynamic identifiers require an allowlist. Enable foreign keys per connection and manage transactions.",
      "rubric": "Connect, bind, execute, fetch, close."
    },
    {
      "id": "db-o34",
      "topic": 6,
      "question": "How can relational SQL joins introduce data leakage in machine learning?",
      "answer": "A join may include future records, labels not available at prediction time or repeated entities across train and test. Define the feature timestamp and grain before constructing the dataset.",
      "detail": "For predicting next-day outages, aggregate only past KPIs and join by cell ID and valid timestamps. Ensure many-to-many joins do not inflate examples. Split by time or group and validate the resulting row counts.",
      "rubric": "Point-in-time correctness, grain, split."
    }
  ],
  "mcq": [
    {
      "id": "db-m1",
      "topic": 0,
      "question": "Which statement is correct?",
      "options": [
        "SQL is a database engine",
        "SQLite is a relational database engine",
        "A schema is the same as its current rows",
        "All databases are relational"
      ],
      "correct": 1,
      "explanation": "SQLite implements a relational database; SQL is the language used to interact with it."
    },
    {
      "id": "db-m2",
      "topic": 0,
      "question": "Which workload typically emphasizes large analytical aggregations?",
      "options": [
        "OLTP",
        "A primary key lookup",
        "OLAP",
        "A single-row insert"
      ],
      "correct": 2,
      "explanation": "OLAP is analytical processing; OLTP emphasizes transactions."
    },
    {
      "id": "db-m3",
      "topic": 1,
      "question": "Which key is a minimal superkey?",
      "options": [
        "Candidate key",
        "Any foreign key",
        "Nonunique index",
        "Any table column"
      ],
      "correct": 0,
      "explanation": "Candidate keys uniquely identify rows and contain no unnecessary attributes."
    },
    {
      "id": "db-m4",
      "topic": 1,
      "question": "A student table has student_id as PK and mandatory unique email. What is email?",
      "options": [
        "A foreign key automatically",
        "A duplicate primary key",
        "A nonunique secondary index",
        "An alternate candidate key"
      ],
      "correct": 3,
      "explanation": "Email is another candidate key not selected as primary."
    },
    {
      "id": "db-m5",
      "topic": 1,
      "question": "Where should a department FK be stored for one department to many students?",
      "options": [
        "Only in a junction table",
        "In Students, the many side",
        "Only in Departments",
        "In both tables as primary keys"
      ],
      "correct": 1,
      "explanation": "Each student references its department; department attributes remain in Departments."
    },
    {
      "id": "db-m6",
      "topic": 1,
      "question": "Which schema best models students taking many courses?",
      "options": [
        "Store comma-separated course names in Students",
        "Add a course column to Departments",
        "Enrollments(student_id FK, course_id FK) with a composite PK",
        "Make student_id the sole PK of Courses"
      ],
      "correct": 2,
      "explanation": "A junction table resolves M:N into two 1:N relationships and protects pair uniqueness."
    },
    {
      "id": "db-m7",
      "topic": 1,
      "question": "Must a foreign key be unique?",
      "options": [
        "No, it can repeat unless a uniqueness constraint is added",
        "Yes, always",
        "Only if its type is text",
        "Only for a composite key"
      ],
      "correct": 0,
      "explanation": "Repeating FK values are normal in one-to-many relationships."
    },
    {
      "id": "db-m8",
      "topic": 2,
      "question": "Which normal form removes partial dependency of a non-prime attribute on a candidate key?",
      "options": [
        "1NF",
        "BCNF only",
        "No normal form",
        "2NF"
      ],
      "correct": 3,
      "explanation": "2NF requires full dependency on candidate keys for non-prime attributes."
    },
    {
      "id": "db-m9",
      "topic": 2,
      "question": "Student name is repeated in every enrollment row. What is a potential problem?",
      "options": [
        "Automatically improved consistency",
        "Update anomaly",
        "An enforced primary key",
        "A lossless decomposition"
      ],
      "correct": 1,
      "explanation": "Changing a name may require updating many rows, creating inconsistent copies."
    },
    {
      "id": "db-m10",
      "topic": 3,
      "question": "Which predicate selects missing grades?",
      "options": [
        "grade = NULL",
        "grade <> NULL",
        "grade IS NULL",
        "grade = 0"
      ],
      "correct": 2,
      "explanation": "NULL is unknown; IS NULL is the correct test."
    },
    {
      "id": "db-m11",
      "topic": 3,
      "question": "Which SQL command removes the table definition itself?",
      "options": [
        "DROP TABLE",
        "DELETE FROM",
        "UPDATE",
        "SELECT"
      ],
      "correct": 0,
      "explanation": "DROP removes the schema object; DELETE removes rows."
    },
    {
      "id": "db-m12",
      "topic": 4,
      "question": "Which join retains students even if they have no enrollment?",
      "options": [
        "INNER JOIN",
        "CROSS JOIN",
        "INNER JOIN with DISTINCT",
        "LEFT JOIN from students"
      ],
      "correct": 3,
      "explanation": "LEFT JOIN preserves rows from the left table, filling missing right values with NULL."
    },
    {
      "id": "db-m13",
      "topic": 4,
      "question": "A LEFT JOIN produces one unmatched row with a NULL child key. What does COUNT(child_key) return for that parent?",
      "options": [
        "1",
        "0",
        "NULL",
        "An error"
      ],
      "correct": 1,
      "explanation": "COUNT(column) ignores NULL; COUNT(*) would count the placeholder row."
    },
    {
      "id": "db-m14",
      "topic": 4,
      "question": "Which clause filters groups based on COUNT(*)?",
      "options": [
        "WHERE",
        "ORDER BY",
        "HAVING",
        "FROM"
      ],
      "correct": 2,
      "explanation": "HAVING evaluates conditions on grouped results."
    },
    {
      "id": "db-m15",
      "topic": 5,
      "question": "Which window function assigns ranks 1,2,2,3 for tied values?",
      "options": [
        "DENSE_RANK",
        "ROW_NUMBER",
        "RANK",
        "COUNT(*)"
      ],
      "correct": 0,
      "explanation": "DENSE_RANK has no gaps after ties; RANK would give 1,2,2,4."
    },
    {
      "id": "db-m16",
      "topic": 5,
      "question": "Which query operator removes duplicate rows between two compatible result sets?",
      "options": [
        "UNION ALL",
        "LEFT JOIN",
        "CROSS JOIN",
        "UNION"
      ],
      "correct": 3,
      "explanation": "UNION removes duplicates; UNION ALL preserves them."
    },
    {
      "id": "db-m17",
      "topic": 6,
      "question": "Which ACID property means all changes in a transaction succeed or none do?",
      "options": [
        "Durability",
        "Atomicity",
        "Isolation",
        "Indexing"
      ],
      "correct": 1,
      "explanation": "Atomicity treats a transaction as an indivisible unit."
    },
    {
      "id": "db-m18",
      "topic": 6,
      "question": "Which approach prevents SQL injection through untrusted values?",
      "options": [
        "Concatenate strings with quotes",
        "Use a larger index",
        "Bind values using parameterized queries",
        "Use SELECT DISTINCT"
      ],
      "correct": 2,
      "explanation": "Bound parameters separate SQL syntax from data."
    },
    {
      "id": "db-m19",
      "topic": 6,
      "question": "What is a typical cost of adding more indexes?",
      "options": [
        "Additional storage and write maintenance",
        "Guaranteed duplicate rows",
        "Loss of all constraints",
        "SQL no longer supports joins"
      ],
      "correct": 0,
      "explanation": "Indexes accelerate selected reads at the cost of storage and write overhead."
    }
  ],
  "code": [
    {
      "id": "db-c1",
      "topic": 3,
      "title": "Filter and sort students",
      "question": "Return student_id and name for students in department 10, ordered by student_id.",
      "starter": "SELECT -- TODO: choose columns\nFROM students\nWHERE -- TODO\nORDER BY student_id;",
      "solution": "SELECT student_id, name FROM students WHERE dept_id=10 ORDER BY student_id;",
      "explanation": "Expected: (1,Alice), (3,Chen). WHERE filters individual rows.",
      "expected": [
        [
          1,
          "Alice"
        ],
        [
          3,
          "Chen"
        ]
      ]
    },
    {
      "id": "db-c2",
      "topic": 3,
      "title": "Find missing values",
      "question": "Return student_id and name for students without a department, ordered by student_id.",
      "starter": "SELECT student_id, name\nFROM students\nWHERE -- TODO;",
      "solution": "SELECT student_id,name FROM students WHERE dept_id IS NULL ORDER BY student_id;",
      "explanation": "Expected: (5,Evan). Use IS NULL, not equality.",
      "expected": [
        [
          5,
          "Evan"
        ]
      ]
    },
    {
      "id": "db-c3",
      "topic": 4,
      "title": "Connect two tables",
      "question": "Return student_id, student name and department name for all assigned students, ordered by student_id.",
      "starter": "SELECT -- TODO\nFROM students AS s\nJOIN departments AS d ON -- TODO;",
      "solution": "SELECT s.student_id,s.name,d.name FROM students s JOIN departments d ON s.dept_id=d.dept_id ORDER BY s.student_id;",
      "explanation": "INNER JOIN excludes Evan because the department reference is NULL.",
      "expected": [
        [
          1,
          "Alice",
          "Computer Science"
        ],
        [
          2,
          "Bilal",
          "Electrical Engineering"
        ],
        [
          3,
          "Chen",
          "Computer Science"
        ],
        [
          4,
          "Diana",
          "Mathematics"
        ],
        [
          6,
          "Fatima",
          "Electrical Engineering"
        ]
      ]
    },
    {
      "id": "db-c4",
      "topic": 4,
      "title": "Join through a junction table",
      "question": "Return student name, course title and grade for all enrollments, ordered by student_id then course_id. Include ungraded enrollments.",
      "starter": "SELECT -- TODO\nFROM enrollments AS e\nJOIN students AS s ON -- TODO\nJOIN courses AS c ON -- TODO;",
      "solution": "SELECT s.name,c.title,e.grade FROM enrollments e JOIN students s ON s.student_id=e.student_id JOIN courses c ON c.course_id=e.course_id ORDER BY e.student_id,e.course_id;",
      "explanation": "The junction row connects one student and one course. Fatima's grade remains NULL.",
      "expected": [
        [
          "Alice",
          "Databases",
          90
        ],
        [
          "Alice",
          "Machine Learning",
          95
        ],
        [
          "Bilal",
          "Databases",
          85
        ],
        [
          "Bilal",
          "Wireless Networks",
          92
        ],
        [
          "Chen",
          "Databases",
          90
        ],
        [
          "Chen",
          "Machine Learning",
          88
        ],
        [
          "Diana",
          "Linear Algebra",
          95
        ],
        [
          "Fatima",
          "Wireless Networks",
          null
        ]
      ]
    },
    {
      "id": "db-c5",
      "topic": 4,
      "title": "Count courses for every student",
      "question": "Return student_id and number of enrolled courses, including students with zero, ordered by student_id.",
      "starter": "SELECT s.student_id, -- TODO\nFROM students AS s\nLEFT JOIN enrollments AS e ON -- TODO\nGROUP BY -- TODO;",
      "solution": "SELECT s.student_id,COUNT(e.course_id) FROM students s LEFT JOIN enrollments e ON e.student_id=s.student_id GROUP BY s.student_id ORDER BY s.student_id;",
      "explanation": "Use LEFT JOIN plus COUNT(non-null child key), not COUNT(*).",
      "expected": [
        [
          1,
          2
        ],
        [
          2,
          2
        ],
        [
          3,
          2
        ],
        [
          4,
          1
        ],
        [
          5,
          0
        ],
        [
          6,
          1
        ]
      ]
    },
    {
      "id": "db-c6",
      "topic": 4,
      "title": "Find courses with at least two enrollments",
      "question": "Return course_id and enrollment count for courses with at least two enrollments, ordered by course_id.",
      "starter": "SELECT course_id, COUNT(*)\nFROM enrollments\nGROUP BY course_id\nHAVING -- TODO;",
      "solution": "SELECT course_id,COUNT(*) FROM enrollments GROUP BY course_id HAVING COUNT(*)>=2 ORDER BY course_id;",
      "explanation": "HAVING filters groups; enrollment count includes ungraded records.",
      "expected": [
        [
          101,
          3
        ],
        [
          102,
          2
        ],
        [
          201,
          2
        ]
      ]
    },
    {
      "id": "db-c7",
      "topic": 4,
      "title": "Find students without enrollments",
      "question": "Return student_id and name for students who have never enrolled, ordered by student_id. Use NOT EXISTS.",
      "starter": "SELECT s.student_id,s.name\nFROM students AS s\nWHERE NOT EXISTS (\n  -- TODO\n);",
      "solution": "SELECT s.student_id,s.name FROM students s WHERE NOT EXISTS (SELECT 1 FROM enrollments e WHERE e.student_id=s.student_id) ORDER BY s.student_id;",
      "explanation": "NOT EXISTS checks absence of any matching child. Evan has no enrollment.",
      "expected": [
        [
          5,
          "Evan"
        ]
      ]
    },
    {
      "id": "db-c8",
      "topic": 4,
      "title": "Compute average grade for each course",
      "question": "Return course_id and average non-null grade rounded to two decimals, including courses with no graded enrollments. Order by course_id.",
      "starter": "SELECT c.course_id, -- TODO\nFROM courses AS c\nLEFT JOIN enrollments AS e ON -- TODO\nGROUP BY c.course_id;",
      "solution": "SELECT c.course_id,ROUND(AVG(e.grade),2) FROM courses c LEFT JOIN enrollments e ON e.course_id=c.course_id GROUP BY c.course_id ORDER BY c.course_id;",
      "explanation": "AVG ignores NULL; a course with no graded enrollment has NULL average, not zero.",
      "expected": [
        [
          101,
          88.33
        ],
        [
          102,
          91.5
        ],
        [
          201,
          92
        ],
        [
          301,
          95
        ],
        [
          302,
          null
        ]
      ]
    },
    {
      "id": "db-c9",
      "topic": 5,
      "title": "Highest grade in each course, including ties",
      "question": "Return course_id, student_id and grade for top graded students per course, including ties. Use DENSE_RANK or equivalent. Sort by course_id, student_id.",
      "starter": "WITH ranked AS (\n  SELECT -- TODO\n  FROM enrollments WHERE grade IS NOT NULL\n)\nSELECT -- TODO FROM ranked;",
      "solution": "WITH ranked AS (SELECT course_id,student_id,grade,DENSE_RANK() OVER(PARTITION BY course_id ORDER BY grade DESC) AS rnk FROM enrollments WHERE grade IS NOT NULL) SELECT course_id,student_id,grade FROM ranked WHERE rnk=1 ORDER BY course_id,student_id;",
      "explanation": "Databases has two top students tied at 90. Exclude NULL grades before ranking.",
      "expected": [
        [
          101,
          1,
          90
        ],
        [
          101,
          3,
          90
        ],
        [
          102,
          1,
          95
        ],
        [
          201,
          2,
          92
        ],
        [
          301,
          4,
          95
        ]
      ]
    },
    {
      "id": "db-c10",
      "topic": 5,
      "title": "Second-highest distinct grade",
      "question": "Return one column containing the second-highest distinct non-null grade across all enrollments. Use a CTE, DENSE_RANK or DISTINCT plus LIMIT/OFFSET.",
      "starter": "SELECT DISTINCT grade\nFROM enrollments\nWHERE grade IS NOT NULL\n-- TODO: order and select second distinct value",
      "solution": "SELECT DISTINCT grade FROM enrollments WHERE grade IS NOT NULL ORDER BY grade DESC LIMIT 1 OFFSET 1;",
      "explanation": "The highest distinct grade is 95 and second is 92. Duplicate values must not consume the second position.",
      "expected": [
        [
          92
        ]
      ]
    },
    {
      "id": "db-c11",
      "topic": 5,
      "title": "Compare a grade to its course average",
      "question": "Return course_id, student_id, grade, and course average rounded to 2 decimals for every graded enrollment. Preserve one row per enrollment. Order by course_id,student_id.",
      "starter": "SELECT course_id, student_id, grade,\n       -- TODO: AVG window\nFROM enrollments\nWHERE grade IS NOT NULL;",
      "solution": "SELECT course_id,student_id,grade,ROUND(AVG(grade) OVER(PARTITION BY course_id),2) FROM enrollments WHERE grade IS NOT NULL ORDER BY course_id,student_id;",
      "explanation": "Window AVG preserves each row; GROUP BY would collapse them.",
      "expected": [
        [
          101,
          1,
          90,
          88.33
        ],
        [
          101,
          2,
          85,
          88.33
        ],
        [
          101,
          3,
          90,
          88.33
        ],
        [
          102,
          1,
          95,
          91.5
        ],
        [
          102,
          3,
          88,
          91.5
        ],
        [
          201,
          2,
          92,
          92
        ],
        [
          301,
          4,
          95,
          95
        ]
      ]
    },
    {
      "id": "db-c12",
      "topic": 5,
      "title": "Department statistics without row multiplication",
      "question": "Return dept_id, number of students assigned to the department and number of courses owned by it. Include all departments and order by dept_id. Aggregate students and courses separately before joining.",
      "starter": "WITH student_counts AS (\n  -- TODO\n), course_counts AS (\n  -- TODO\n)\nSELECT -- TODO;",
      "solution": "WITH student_counts AS (SELECT dept_id,COUNT(*) AS n FROM students GROUP BY dept_id), course_counts AS (SELECT dept_id,COUNT(*) AS n FROM courses GROUP BY dept_id) SELECT d.dept_id,COALESCE(s.n,0),COALESCE(c.n,0) FROM departments d LEFT JOIN student_counts s ON s.dept_id=d.dept_id LEFT JOIN course_counts c ON c.dept_id=d.dept_id ORDER BY d.dept_id;",
      "explanation": "A direct join of both child tables multiplies rows. Preaggregation ensures one row per department per child source.",
      "expected": [
        [
          10,
          2,
          2
        ],
        [
          20,
          2,
          1
        ],
        [
          30,
          1,
          2
        ]
      ]
    }
  ]
};
