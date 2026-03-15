export interface DocSection {
  id: string
  title: string
  content: string
}

export const DOC_SECTIONS: DocSection[] = [
  {
    id: 'strings',
    title: 'Strings',
    content: `## Python Strings

**Basics**
- \`s.lower()\` — convert to lowercase
- \`s.upper()\` — convert to uppercase
- \`s.strip()\` — remove leading/trailing whitespace
- \`len(s)\` — length of string

**Search & Split**
- \`s.split(delim)\` — split into list by delimiter (e.g. \`split("@")\`)
- \`s.find(sub)\` — index of first occurrence, -1 if not found
- \`s.rfind(sub)\` — index of last occurrence
- \`s.replace(old, new)\` — replace all occurrences

**Slicing**
- \`s[0:n]\` or \`s[:n]\` — first n characters
- \`s[n:]\` — from index n to end
- \`s[-1]\` — last character`,
  },
  {
    id: 'lists',
    title: 'Lists & Arrays',
    content: `## Python Lists

**Creation**
- \`[]\` — empty list
- \`[1, 2, 3]\` — list literal
- \`list(dict.fromkeys(arr))\` — unique values, preserves order

**Methods**
- \`arr.append(x)\` — add to end
- \`arr.extend(other)\` — add all items from another list
- \`arr.index(x)\` — first index of x
- \`arr.count(x)\` — count occurrences
- \`arr.sort()\` — sort in place
- \`sorted(arr)\` — return new sorted list

**List comprehensions**
- \`[x*2 for x in arr]\` — transform
- \`[x for x in arr if x > 0]\` — filter`,
  },
  {
    id: 'dicts',
    title: 'Dictionaries',
    content: `## Python Dictionaries

**Basics**
- \`d[key]\` — get value (KeyError if missing)
- \`d.get(key, default)\` — get with default
- \`key in d\` — check if key exists
- \`d.keys()\`, \`d.values()\`, \`d.items()\`

**Modify**
- \`d[key] = value\` — set
- \`d.setdefault(key, default)\` — get or set default
- \`del d[key]\` — remove

**Grouping**
- Use \`defaultdict(list)\` or manual \`if key not in d: d[key] = []\`
- \`dict.fromkeys(iterable)\` — unique keys, preserves order`,
  },
  {
    id: 'functions',
    title: 'Functions',
    content: `## Python Functions

**Definition**
\`\`\`python
def my_func(arg1, arg2, default=None):
    return result
\`\`\`

**Lambda**
- \`lambda x: x * 2\` — anonymous function
- Use with \`map()\`, \`filter()\`, \`sorted(key=...)\`

**functools**
- \`reduce(fn, iterable, initial)\` — fold/accumulate
- \`from functools import reduce\``,
  },
  {
    id: 'regex',
    title: 'Regular Expressions',
    content: `## Python Regex (re module)

\`\`\`python
import re
\`\`\`

**Common functions**
- \`re.sub(pattern, replacement, string)\` — replace all matches
- \`re.search(pattern, string)\` — find first match
- \`re.match(pattern, string)\` — match from start
- \`re.findall(pattern, string)\` — all matches

**Patterns**
- \`r'[a-z0-9]'\` — character class
- \`r'\\s+'\` — one or more whitespace
- \`r'^...$'\` — start/end anchors`,
  },
  {
    id: 'loops',
    title: 'Loops & Iteration',
    content: `## Loops

**for**
\`\`\`python
for item in items:
    process(item)

for i, item in enumerate(items):
    # i is index
\`\`\`

**while**
\`\`\`python
while condition:
    do_something()
\`\`\`

**Recursion**
- Call function from within itself
- Base case: when to stop
- Recursive case: call with smaller input`,
  },
  {
    id: 'conditionals',
    title: 'Conditionals',
    content: `## If / Else

\`\`\`python
if x > 0:
    result = "positive"
elif x < 0:
    result = "negative"
else:
    result = "zero"
\`\`\`

**Truthiness**
- \`0\`, \`""\`, \`[]\`, \`None\` are falsy
- Use \`if not items:\` for empty check`,
  },
  {
    id: 'json',
    title: 'JSON',
    content: `## Working with JSON

**Parse (String → Python)**
- \`json.loads(string)\` — parse JSON string to dict/list
- \`json.load(file)\` — parse JSON file

**Serialize (Python → String)**
- \`json.dumps(obj)\` — convert to JSON string
- \`json.dumps(obj, indent=2)\` — pretty-printed
- \`json.dump(obj, file)\` — write to file

**Common patterns**
- \`data = json.loads(response_text)\`
- \`data["key"]\` — access field
- \`data.get("key", default)\` — safe access`,
  },
  {
    id: 'api',
    title: 'API & HTTP',
    content: `## API & HTTP Patterns

**URL Components**
- Protocol: \`https://\`
- Host: \`api.example.com\`
- Path: \`/users\`
- Query: \`?page=1&limit=10\`

**HTTP Methods**
- GET — read data
- POST — create data
- PUT — update (full replace)
- PATCH — update (partial)
- DELETE — remove

**Status Codes**
- 200 OK, 201 Created
- 400 Bad Request, 401 Unauthorized
- 404 Not Found, 500 Server Error

**Python urllib**
- \`from urllib.parse import urlparse, parse_qs\`
- \`urlparse(url).scheme\` — protocol
- \`urlparse(url).netloc\` — host`,
  },
  {
    id: 'errors',
    title: 'Error Handling',
    content: `## Try / Except

\`\`\`python
try:
    result = risky_operation()
except ValueError as e:
    print(f"Error: {e}")
except (TypeError, KeyError):
    print("Type or key error")
finally:
    cleanup()
\`\`\`

**Common Exceptions**
- \`ValueError\` — wrong value (e.g. int("abc"))
- \`KeyError\` — dict key not found
- \`TypeError\` — wrong type
- \`ZeroDivisionError\` — division by zero
- \`FileNotFoundError\` — file doesn't exist

**Raise**
- \`raise ValueError("message")\``,
  },
  {
    id: 'oop',
    title: 'OOP & Classes',
    content: `## Object-Oriented Programming

**Class definition**
\`\`\`python
class MyClass:
    def __init__(self, value):
        self.value = value

    def get_value(self):
        return self.value
\`\`\`

**Patterns**
- Builder: \`return self\` for method chaining
- Observer: store callbacks, emit events
- Singleton: class-level instance

**Dunder methods**
- \`__init__\` — constructor
- \`__str__\` — string representation
- \`__repr__\` — debug representation
- \`__len__\` — len() support`,
  },
  {
    id: 'tips',
    title: 'Tips & Best Practices',
    content: `## General Tips

- Use \`snake_case\` for variables and functions
- Handle edge cases: empty input, single item
- \`isinstance(x, list)\` to check type
- \`return\` exits function immediately
- Test with small examples first

**Debugging**
- Use \`print()\` to trace values
- Check types with \`type(x)\`
- Read error messages from bottom up

**Code quality**
- One function = one job
- Name things clearly
- Avoid deeply nested code`,
  },
]
