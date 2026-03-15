import type { Lesson, Module } from '@/curriculum/types'

export const modules: Module[] = [
  {
    id: 'strings',
    title: 'Strings',
    description: 'String manipulation and processing techniques',
    level: 1,
    lessons: [
      {
        id: 'validate-email',
        title: 'Validate Email',
        description: 'Write a function to validate email addresses',
        level: 1,
        difficulty: 'easy',
        concepts: ['String', 'RegExp'],
        estimatedMinutes: 5,
        problem: `You're building a signup form. Write a function \`is_valid_email(email)\` that returns True if the email has a valid format (contains @ and a domain with a dot).`,
        starterCode: `def is_valid_email(email):
    # Check if email contains @ and valid domain
    parts = email.___("@")  # split
    if len(parts) != ___:
        return False  # 2
    domain = parts[1]
    return domain.___('.') > 0  # find

# Test
print(is_valid_email("user@example.com"))  # True
print(is_valid_email("invalid-email"))      # False
print(is_valid_email("no@dotcom"))          # False`,
        solution: `def is_valid_email(email):
    parts = email.split("@")
    if len(parts) != 2:
        return False
    domain = parts[1]
    return domain.find('.') > 0

print(is_valid_email("user@example.com"))
print(is_valid_email("invalid-email"))
print(is_valid_email("no@dotcom"))`,
        hints: [
          'Use split("@") to separate the email into local and domain parts',
          'The domain must contain a dot - use find() to check',
        ],
        tips: [
          'split() divides a string into a list by a delimiter',
          'find() returns -1 if not found, or the position if found',
          'For production, use a proper regex or a validation library',
        ],
        testCases: [
          { input: 'is_valid_email("user@example.com")', expected: 'true', description: 'Valid email' },
          { input: 'is_valid_email("invalid-email")', expected: 'false', description: 'Missing @' },
          { input: 'is_valid_email("no@dotcom")', expected: 'false', description: 'No dot in domain' },
          { input: 'is_valid_email("a@b.c")', expected: 'true', description: 'Minimal valid email' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'split', message: 'Use split to separate email parts' },
          { type: 'contains', target: 'solution.py', value: 'return', message: 'Function must return a value' },
        ],
      },
      {
        id: 'slugify',
        title: 'URL Slugify',
        description: 'Convert a string to a URL-friendly slug',
        level: 1,
        difficulty: 'easy',
        concepts: ['String', 'RegExp', 'replace'],
        estimatedMinutes: 5,
        problem: `Your CMS needs URL-friendly slugs from article titles. Write \`slugify(text)\` that converts "Hello World!" into "hello-world".`,
        starterCode: `import re

def slugify(text):
    s = text.___().strip()  # lower
    s = re.sub(r'[^a-z0-9\\s-]', ___, s)  # ''
    s = re.sub(r'[\\s_]+', ___, s)  # '-'
    return re.sub(r'-+', '-', s)

print(slugify("Hello World!"))
print(slugify("  Multiple   Spaces  "))
print(slugify("Special @#$ Characters!"))`,
        solution: `import re

def slugify(text):
    return re.sub(
        r'-+', '-',
        re.sub(r'[\\s_]+', '-',
            re.sub(r'[^a-z0-9\\s-]', '', text.lower().strip())
        )
    )

print(slugify("Hello World!"))
print(slugify("  Multiple   Spaces  "))
print(slugify("Special @#$ Characters!"))`,
        hints: [
          'Use text.lower().strip() then re.sub for replacements',
          'Use regex to remove special chars, replace spaces with hyphens',
        ],
        tips: [
          're.sub(pattern, replacement, string) replaces all matches',
          'Nested re.sub calls for multiple replacements',
        ],
        testCases: [
          { input: 'slugify("Hello World!")', expected: '"hello-world"' },
          { input: 'slugify("  Multiple   Spaces  ")', expected: '"multiple-spaces"' },
          { input: 'slugify("Special @#$ Characters!")', expected: '"special-characters"' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'lower', message: 'Must convert to lowercase' },
        ],
      },
      {
        id: 'truncate-text',
        title: 'Truncate Text',
        description: 'Truncate long text with ellipsis without breaking words',
        level: 1,
        difficulty: 'easy',
        concepts: ['String', 'lastIndexOf'],
        estimatedMinutes: 5,
        problem: `Your blog shows article previews. Write \`truncate(text, max_len)\` that truncates text at the last space before max_len and adds "..." — never breaking a word.`,
        starterCode: `def truncate(text, max_len):
    if len(text) <= ___:
        return text  # max_len
    trimmed = text[___:max_len]  # 0
    last_space = trimmed.___(' ')  # rfind
    return trimmed[:last_space] + '...'

print(truncate("The quick brown fox jumps over the lazy dog", 20))
print(truncate("Short", 20))`,
        solution: `def truncate(text, max_len):
    if len(text) <= max_len:
        return text
    trimmed = text[0:max_len]
    last_space = trimmed.rfind(' ')
    return trimmed[:last_space] + '...'

print(truncate("The quick brown fox jumps over the lazy dog", 20))
print(truncate("Short", 20))`,
        hints: [
          'Use rfind(" ") to find the last word boundary',
          'text[0:n] or text[:n] extracts a substring',
        ],
        tips: [
          'rfind searches from the end of the string',
          'Always handle the edge case where text is shorter than max_len',
        ],
        testCases: [
          { input: 'truncate("The quick brown fox jumps over the lazy dog", 20)', expected: '"The quick brown fox..."' },
          { input: 'truncate("Short", 20)', expected: '"Short"' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'rfind', message: 'Use rfind for word boundary' },
        ],
      },
    ],
  },
  {
    id: 'arrays',
    title: 'Arrays',
    description: 'Array processing, transformation, and search patterns',
    level: 1,
    lessons: [
      {
        id: 'unique-values',
        title: 'Unique Values',
        description: 'Remove duplicates from an array',
        level: 1,
        difficulty: 'easy',
        concepts: ['Array', 'Set', 'filter'],
        estimatedMinutes: 5,
        problem: `Your analytics dashboard receives event tags with duplicates. Write \`unique(arr)\` that returns a new list with only unique values, preserving order.`,
        starterCode: `def unique(arr):
    return list(___(arr))  # dict.fromkeys

def unique_filter(arr):
    return [x for i, x in enumerate(arr) if arr.___(x) == i]  # index

print(unique([1, 2, 2, 3, 3, 3]))
print(unique_filter(["a", "b", "a", "c"]))`,
        solution: `def unique(arr):
    return list(dict.fromkeys(arr))

def unique_filter(arr):
    return [x for i, x in enumerate(arr) if arr.index(x) == i]

print(unique([1, 2, 2, 3, 3, 3]))
print(unique_filter(["a", "b", "a", "c"]))`,
        hints: [
          'dict.fromkeys(arr) preserves order and removes duplicates',
          'Or use a list to track seen items',
        ],
        tips: [
          'dict.fromkeys is the fastest way to deduplicate while preserving order',
          'The list approach works but is O(n^2)',
        ],
        testCases: [
          { input: 'unique([1, 2, 2, 3, 3, 3])', expected: '[1, 2, 3]' },
          { input: 'unique(["a", "b", "a", "c"])', expected: '["a", "b", "c"]' },
          { input: 'unique([])', expected: '[]' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'fromkeys', message: 'Use dict.fromkeys for deduplication' },
        ],
      },
      {
        id: 'group-by',
        title: 'Group By',
        description: 'Group array items by a key function',
        level: 1,
        difficulty: 'medium',
        concepts: ['Array', 'reduce', 'Object'],
        estimatedMinutes: 8,
        problem: `Your API returns a flat list of products. Write \`group_by(arr, key_fn)\` that groups items into a dict where keys come from calling key_fn on each item.`,
        starterCode: `from functools import reduce

def group_by(arr, key_fn):
    def reducer(acc, item):
        key = ___(item)  # key_fn
        if key not in acc:
            acc[key] = []
        acc[key].___(item)  # append
        return acc
    return reduce(___, arr, {})  # reducer

people = [
    {"name": "Alice", "dept": "eng"},
    {"name": "Bob", "dept": "sales"},
    {"name": "Carol", "dept": "eng"},
]
print(group_by(people, lambda p: p["dept"]))`,
        solution: `from functools import reduce

def group_by(arr, key_fn):
    def reducer(acc, item):
        key = key_fn(item)
        if key not in acc:
            acc[key] = []
        acc[key].append(item)
        return acc
    return reduce(reducer, arr, {})

people = [
    {"name": "Alice", "dept": "eng"},
    {"name": "Bob", "dept": "sales"},
    {"name": "Carol", "dept": "eng"},
]
print(group_by(people, lambda p: p["dept"]))`,
        hints: [
          'reduce() accumulates a result dict',
          'The key_fn extracts the grouping key from each item',
        ],
        tips: [
          'functools.reduce is the Swiss army knife for list transforms',
          'Initialize the accumulator as {} for dict results',
        ],
        testCases: [
          { input: 'len(group_by([{"t":"a"},{"t":"b"},{"t":"a"}], lambda x:x["t"]))', expected: '2' },
          { input: 'len(group_by([1,2,3,4,5], lambda n: "even" if n%2==0 else "odd")["odd"])', expected: '3' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'reduce', message: 'Use reduce to build groups' },
        ],
      },
      {
        id: 'flatten-deep',
        title: 'Deep Flatten',
        description: 'Flatten a deeply nested array',
        level: 1,
        difficulty: 'medium',
        concepts: ['Array', 'Recursion', 'concat'],
        estimatedMinutes: 8,
        problem: `You receive nested data structures from an API. Write \`flatten(arr)\` that recursively flattens lists of any depth into a single flat list.`,
        starterCode: `def flatten(arr):
    result = []
    for item in arr:
        if isinstance(item, ___):  # list
            result.___(flatten(item))  # extend
        else:
            result.append(item)
    return result

print(flatten([1, [2, [3, [4]], 5]]))
print(flatten([[1, 2], [3, [4, [5]]]]))`,
        solution: `def flatten(arr):
    result = []
    for item in arr:
        if isinstance(item, list):
            result.extend(flatten(item))
        else:
            result.append(item)
    return result

print(flatten([1, [2, [3, [4]], 5]]))
print(flatten([[1, 2], [3, [4, [5]]]]))`,
        hints: [
          'Use recursion: if an item is a list, flatten it first',
          'isinstance(item, list) checks if something is a list',
        ],
        tips: [
          'Recursive iteration is a powerful pattern for nested data',
          'Python has no built-in deep flatten - this is the standard approach',
        ],
        testCases: [
          { input: '",".join(map(str, flatten([1, [2, [3, [4]], 5]])))', expected: '"1,2,3,4,5"' },
          { input: 'len(flatten([[1, 2], [3, [4, [5]]]]))', expected: '5' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'isinstance', message: 'Check if item is a list' },
        ],
      },
      {
        id: 'chunk-array',
        title: 'Chunk Array',
        description: 'Split an array into smaller chunks of specified size',
        level: 1,
        difficulty: 'easy',
        concepts: ['Array', 'slice', 'loop'],
        estimatedMinutes: 5,
        problem: `Your pagination system needs to split a list of items into pages. Write \`chunk(arr, size)\` that returns a list of sub-lists, each with at most \`size\` elements.`,
        starterCode: `def chunk(arr, size):
    result = []
    for i in range(0, len(arr), ___):  # size
        result.___(arr[i:i + size])  # append
    return result

print(chunk([1,2,3,4,5], 2))
print(chunk([1,2,3,4,5,6], 3))`,
        solution: `def chunk(arr, size):
    result = []
    for i in range(0, len(arr), size):
        result.append(arr[i:i + size])
    return result

print(chunk([1,2,3,4,5], 2))
print(chunk([1,2,3,4,5,6], 3))`,
        hints: [
          'range(0, len(arr), size) increments by size each iteration',
          'arr[i:i+size] extracts a slice without mutating',
        ],
        tips: [
          'Slicing is non-destructive — it never modifies the original',
          'This pattern is used in pagination, batch processing, and UI grids',
        ],
        testCases: [
          { input: 'len(chunk([1,2,3,4,5], 2))', expected: '3' },
          { input: 'str(chunk([1,2,3,4,5,6], 3))', expected: '"[[1, 2, 3], [4, 5, 6]]"' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'slice', message: 'Use slice to extract chunks' },
        ],
      },
    ],
  },
  {
    id: 'objects',
    title: 'Objects',
    description: 'Object manipulation, cloning, and transformation',
    level: 2,
    lessons: [
      {
        id: 'deep-clone',
        title: 'Deep Clone',
        description: 'Create a deep copy of an object',
        level: 2,
        difficulty: 'medium',
        concepts: ['Object', 'Recursion', 'typeof'],
        estimatedMinutes: 10,
        problem: `Your state management system needs to make immutable copies of state objects. Write \`deep_clone(obj)\` that creates a complete deep copy — nested dicts and lists must also be cloned.`,
        starterCode: `def deep_clone(obj):
    if obj is None or not isinstance(obj, (dict, ___)):
        return obj  # list
    if isinstance(obj, list):
        return [deep_clone(item) for item in obj]
    clone = {}
    for key in obj.___():  # keys
        clone[key] = ___(obj[key])  # deep_clone
    return clone

original = {"a": 1, "b": {"c": [1, 2, {"d": 3}]}}
copy = deep_clone(original)
copy["b"]["c"][2]["d"] = 999
print(original["b"]["c"][2]["d"])  # 3 (unchanged)
print(copy["b"]["c"][2]["d"])     # 999`,
        solution: `def deep_clone(obj):
    if obj is None or not isinstance(obj, (dict, list)):
        return obj
    if isinstance(obj, list):
        return [deep_clone(item) for item in obj]
    clone = {}
    for key in obj.keys():
        clone[key] = deep_clone(obj[key])
    return clone

original = {"a": 1, "b": {"c": [1, 2, {"d": 3}]}}
copy = deep_clone(original)
copy["b"]["c"][2]["d"] = 999
print(original["b"]["c"][2]["d"])
print(copy["b"]["c"][2]["d"])`,
        hints: [
          'Base case: primitives and None are returned directly',
          'Recursively clone each property/element',
        ],
        tips: [
          'copy.deepcopy() is the built-in for deep cloning',
          'Recursive deep clone handles most common cases',
        ],
        testCases: [
          { input: 'o={"a":{"b":1}}; c=deep_clone(o); c["a"]["b"]=2; o["a"]["b"]', expected: '1' },
          { input: 'o={"a":[1,2]}; c=deep_clone(o); c["a"].append(3); len(o["a"])', expected: '2' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'isinstance', message: 'Use isinstance to check types' },
        ],
      },
      {
        id: 'object-pick-omit',
        title: 'Pick & Omit',
        description: 'Select or exclude specific keys from objects',
        level: 2,
        difficulty: 'easy',
        concepts: ['Object', 'entries', 'fromEntries'],
        estimatedMinutes: 5,
        problem: `Your API returns user objects with sensitive fields. Write \`pick(obj, keys)\` to select only specified keys and \`omit(obj, keys)\` to exclude specified keys.`,
        starterCode: `def pick(obj, keys):
    return {k: v for k, v in obj.___() if k in keys}  # items

def omit(obj, keys):
    return {k: v for k, v in obj.items() if k not in ___}  # keys

user = {"name": "Alice", "email": "a@b.com", "password": "secret", "role": "admin"}
print(pick(user, ["name", "email"]))
print(omit(user, ["password"]))`,
        solution: `def pick(obj, keys):
    return {k: v for k, v in obj.items() if k in keys}

def omit(obj, keys):
    return {k: v for k, v in obj.items() if k not in keys}

user = {"name": "Alice", "email": "a@b.com", "password": "secret", "role": "admin"}
print(pick(user, ["name", "email"]))
print(omit(user, ["password"]))`,
        hints: [
          'obj.items() gives (key, value) pairs',
          'Dict comprehension filters and builds new dict',
        ],
        tips: [
          'Dict comprehension is a powerful transform',
          'These utilities are core to libraries like Lodash',
        ],
        testCases: [
          { input: '",".join(sorted(pick({"a":1,"b":2,"c":3}, ["a","c"])))', expected: '"a,c"' },
          { input: '",".join(sorted(omit({"a":1,"b":2,"c":3}, ["b"])))', expected: '"a,c"' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'items', message: 'Use dict items' },
        ],
      },
      {
        id: 'defaults-merge',
        title: 'Defaults Merge',
        description: 'Merge an object with default values',
        level: 2,
        difficulty: 'easy',
        concepts: ['Object', 'spread', 'nullish'],
        estimatedMinutes: 5,
        problem: `Your config system needs to merge user-provided options with default values. Write \`defaults(target, defs)\` that fills in missing keys from defs without overwriting existing values.`,
        starterCode: `def defaults(target, defs):
    result = dict(___)
    for key, val in defs.___():  # target, items
        if key not in result:
            result[key] = val
    return result

print(defaults({"host": "localhost"}, {"host": "0.0.0.0", "port": 3000, "debug": False}))`,
        solution: `def defaults(target, defs):
    result = dict(target)
    for key, val in defs.items():
        if key not in result:
            result[key] = val
    return result

print(defaults({"host": "localhost"}, {"host": "0.0.0.0", "port": 3000, "debug": False}))`,
        hints: [
          'Copy target first to avoid mutation',
          'Only assign default values if key is missing or None',
        ],
        tips: [
          'This pattern is used in every config/options system',
          'dict | other or {**defaults, **target} are alternatives',
        ],
        testCases: [
          { input: 'defaults({"a":1}, {"a":2, "b":3})["a"]', expected: '1' },
          { input: 'defaults({"a":1}, {"a":2, "b":3})["b"]', expected: '3' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'not in', message: 'Check for missing keys' },
        ],
      },
    ],
  },
  {
    id: 'async',
    title: 'Async JavaScript',
    description: 'Promises, async/await, and asynchronous patterns',
    level: 3,
    lessons: [
      {
        id: 'promise-delay',
        title: 'Promise Delay',
        description: 'Create a delay function using Promises',
        level: 3,
        difficulty: 'easy',
        concepts: ['Promise', 'setTimeout', 'async/await'],
        estimatedMinutes: 5,
        problem: `You need a utility to pause execution. Write \`delay(ms)\` that returns a coroutine that completes after the specified milliseconds.`,
        starterCode: `import asyncio

async def delay(ms):
    await asyncio.___(ms / 1000)  # sleep

async def main():
    print("Start")
    await delay(___)  # 1000
    print("After 1 second")

asyncio.run(main())`,
        solution: `import asyncio

async def delay(ms):
    await asyncio.sleep(ms / 1000)

async def main():
    print("Start")
    await delay(1000)
    print("After 1 second")

asyncio.run(main())`,
        hints: [
          'asyncio.sleep takes seconds, so divide ms by 1000',
          'await pauses the coroutine until sleep completes',
        ],
        tips: [
          'asyncio.sleep is the standard way to pause in async Python',
          'delay() is useful for retry logic, animations, and testing',
        ],
        testCases: [
          { input: 'import asyncio; hasattr(asyncio.ensure_future(delay(100)), "__await__")', expected: 'true', description: 'Returns awaitable' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'asyncio', message: 'Must use asyncio' },
          { type: 'pattern', target: 'solution.py', value: 'sleep', message: 'Must use sleep' },
        ],
      },
      {
        id: 'retry-async',
        title: 'Retry with Backoff',
        description: 'Retry a failing async operation with exponential backoff',
        level: 3,
        difficulty: 'hard',
        concepts: ['async/await', 'try/catch', 'recursion'],
        estimatedMinutes: 12,
        problem: `Your HTTP client sometimes gets transient errors. Write \`retry(fn, max_retries, delay_ms)\` that calls an async function, retrying up to max_retries times with increasing delay on failure.`,
        starterCode: `import asyncio

async def retry(fn, max_retries=3, delay_ms=1000):
    for attempt in range(max_retries + 1):
        try:
            return await ___()  # fn
        except Exception as err:
            if attempt == max_retries:
                ___ err  # raise
            wait = delay_ms * (2 ** ___)
            print(f"Retry {attempt + 1} after {wait}ms")
            await asyncio.sleep(wait / 1000)

# Simulate flaky API
calls = 0
async def flaky_api():
    global calls
    calls += 1
    if calls < 3:
        raise Exception("Network error")
    return "Success!"

asyncio.run(retry(flaky_api))`,
        solution: `import asyncio

async def retry(fn, max_retries=3, delay_ms=1000):
    for attempt in range(max_retries + 1):
        try:
            return await fn()
        except Exception as err:
            if attempt == max_retries:
                raise err
            wait = delay_ms * (2 ** attempt)
            print(f"Retry {attempt + 1} after {wait}ms")
            await asyncio.sleep(wait / 1000)

calls = 0
async def flaky_api():
    global calls
    calls += 1
    if calls < 3:
        raise Exception("Network error")
    return "Success!"

asyncio.run(retry(flaky_api))`,
        hints: [
          'Use a for loop with try/except inside',
          '2 ** attempt creates exponential backoff',
        ],
        tips: [
          'Exponential backoff: 1s, 2s, 4s, 8s... prevents thundering herd',
          'Always set a max retry limit to avoid infinite loops',
          'Real implementations add jitter (random variation) to the delay',
        ],
        testCases: [
          { input: 'import asyncio; asyncio.iscoroutine(retry(lambda: asyncio.sleep(0)))', expected: 'true', description: 'Returns coroutine' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'async', message: 'Must be async function' },
          { type: 'pattern', target: 'solution.py', value: 'raise', message: 'Must rethrow after max retries' },
        ],
      },
      {
        id: 'promise-all-settled',
        title: 'Parallel Tasks',
        description: 'Run multiple async tasks in parallel and collect results',
        level: 3,
        difficulty: 'medium',
        concepts: ['Promise.allSettled', 'async/await', 'map'],
        estimatedMinutes: 8,
        problem: `Your dashboard fetches data from multiple APIs. Write \`fetch_all(tasks)\` that runs all tasks in parallel and returns results — even if some fail.`,
        starterCode: `import asyncio

async def fetch_all(tasks):
    results = await asyncio.___(  # gather
        *[task() for task in tasks],
        return___=True  # exceptions
    )
    out = []
    for r in results:
        if isinstance(r, Exception):
            out.append({"ok": False, "error": str(r)})
        else:
            out.append({"ok": True, "value": r})
    return out

async def t1(): return "data1"
async def t2(): raise Exception("fail")
async def t3(): return "data3"
asyncio.run(fetch_all([t1, t2, t3]))`,
        solution: `import asyncio

async def fetch_all(tasks):
    results = await asyncio.gather(
        *[task() for task in tasks],
        return_exceptions=True
    )
    out = []
    for r in results:
        if isinstance(r, Exception):
            out.append({"ok": False, "error": str(r)})
        else:
            out.append({"ok": True, "value": r})
    return out

async def t1(): return "data1"
async def t2(): raise Exception("fail")
async def t3(): return "data3"
asyncio.run(fetch_all([t1, t2, t3]))`,
        hints: [
          'asyncio.gather with return_exceptions=True never raises',
          'Check isinstance(r, Exception) for failures',
        ],
        tips: [
          'asyncio.gather without return_exceptions fails fast',
          'return_exceptions=True returns all results regardless of failures',
        ],
        testCases: [
          { input: 'import asyncio; asyncio.run(fetch_all([lambda: asyncio.sleep(0) or 1]))[0]["ok"]', expected: 'true' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'gather', message: 'Use asyncio.gather' },
        ],
      },
    ],
  },
  {
    id: 'data-handling',
    title: 'Data Handling',
    description: 'Data transformation, formatting, and parsing',
    level: 3,
    lessons: [
      {
        id: 'format-currency',
        title: 'Format Currency',
        description: 'Format numbers as currency strings',
        level: 3,
        difficulty: 'easy',
        concepts: ['Number', 'toFixed', 'RegExp'],
        estimatedMinutes: 5,
        problem: `Your e-commerce app shows product prices. Write \`format_currency(amount, decimals)\` that formats a number like 1234.5 into "1,234.50".`,
        starterCode: `import re

def format_currency(amount, decimals=2):
    fixed = f"{amount:.{decimals}f}"
    int_part, dec_part = fixed.___('.')  # split
    with_commas = re.sub(r'(?<!\\d)(?=(\\d{3})+(?!\\d))', ___, int_part)  # ','
    return with_commas + '.' + dec_part

print(format_currency(1234.5))
print(format_currency(1000000))
print(format_currency(99.9))`,
        solution: `import re

def format_currency(amount, decimals=2):
    fixed = f"{amount:.{decimals}f}"
    int_part, dec_part = fixed.split('.')
    with_commas = re.sub(r'(?<!\\d)(?=(\\d{3})+(?!\\d))', ',', int_part)
    return with_commas + '.' + dec_part

print(format_currency(1234.5))
print(format_currency(1000000))
print(format_currency(99.9))`,
        hints: [
          'Use f-string with .{decimals}f for decimal places',
          're.sub with lookahead inserts commas every 3 digits',
        ],
        tips: [
          'f"{x:.2f}" formats to 2 decimal places',
          'locale.format_string is an alternative for locale-aware formatting',
        ],
        testCases: [
          { input: 'format_currency(1234.5)', expected: '"1,234.50"' },
          { input: 'format_currency(1000000)', expected: '"1,000,000.00"' },
          { input: 'format_currency(99.9)', expected: '"99.90"' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'split', message: 'Use split for decimal parts' },
        ],
      },
      {
        id: 'parse-query-string',
        title: 'Parse Query String',
        description: 'Parse a URL query string into an object',
        level: 3,
        difficulty: 'medium',
        concepts: ['String', 'split', 'reduce', 'decodeURIComponent'],
        estimatedMinutes: 8,
        problem: `Your router needs to parse URL query strings. Write \`parse_query(str)\` that converts "?name=alice&age=30&active=true" into {"name": "alice", "age": "30", "active": "true"}.`,
        starterCode: `from urllib.parse import unquote

def parse_query(str):
    params = {}
    for pair in str.replace('?', '', 1).___('&'):  # split
        parts = pair.___('=', 1)  # split
        key = unquote(parts[0])
        val = unquote(parts[1] if len(parts) > 1 else '')
        params[key] = val
    return params

print(parse_query("?name=alice&age=30&active=true"))
print(parse_query("?q=hello+world&page=1"))`,
        solution: `from urllib.parse import unquote

def parse_query(str):
    params = {}
    for pair in str.replace('?', '', 1).split('&'):
        parts = pair.split('=', 1)
        key = unquote(parts[0])
        val = unquote(parts[1] if len(parts) > 1 else '')
        params[key] = val
    return params

print(parse_query("?name=alice&age=30&active=true"))
print(parse_query("?q=hello+world&page=1"))`,
        hints: [
          'Remove leading ?, split by &, then split each pair by =',
          'urllib.parse.unquote handles encoded characters like %20',
        ],
        tips: [
          'urllib.parse.parse_qs is an alternative',
          'Always decode both key and value',
          'Handle missing values gracefully',
        ],
        testCases: [
          { input: 'parse_query("?name=alice&age=30")["name"]', expected: '"alice"' },
          { input: 'parse_query("?a=1&b=2&c=3")["c"]', expected: '"3"' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'split', message: 'Use split to parse pairs' },
        ],
      },
      {
        id: 'format-file-size',
        title: 'Format File Size',
        description: 'Convert bytes to human-readable file sizes',
        level: 3,
        difficulty: 'easy',
        concepts: ['Math', 'loop', 'Number formatting'],
        estimatedMinutes: 5,
        problem: `Your file manager shows file sizes. Write \`format_size(bytes)\` that converts a byte count to a human-readable string like "1.5 MB".`,
        starterCode: `def format_size(bytes):
    units = ['B', 'KB', 'MB', 'GB', 'TB']
    i = 0
    while bytes >= ___ and i < len(units) - 1:  # 1024
        bytes /= ___
        i += 1  # 1024
    return f"{bytes:.___} {units[i]}"  # 1f

print(format_size(0))
print(format_size(1024))
print(format_size(1536000))
print(format_size(1073741824))`,
        solution: `def format_size(bytes):
    units = ['B', 'KB', 'MB', 'GB', 'TB']
    i = 0
    while bytes >= 1024 and i < len(units) - 1:
        bytes /= 1024
        i += 1
    return f"{bytes:.1f} {units[i]}"

print(format_size(0))
print(format_size(1024))
print(format_size(1536000))
print(format_size(1073741824))`,
        hints: [
          'Divide by 1024 repeatedly until < 1024 or max unit reached',
          'f"{x:.1f}" formats to one decimal place',
        ],
        tips: [
          'Use 1024 for binary (KiB, MiB) or 1000 for SI (KB, MB)',
          'Always guard against exceeding the units list',
          'This utility appears in nearly every file-handling app',
        ],
        testCases: [
          { input: 'format_size(0)', expected: '"0.0 B"' },
          { input: 'format_size(1024)', expected: '"1.0 KB"' },
          { input: 'format_size(1073741824)', expected: '"1.0 GB"' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: '1f', message: 'Format the number with decimal' },
        ],
      },
    ],
  },
  {
    id: 'algorithms',
    title: 'Algorithms',
    description: 'Classic algorithm patterns and problem-solving techniques',
    level: 4,
    lessons: [
      {
        id: 'binary-search',
        title: 'Binary Search',
        description: 'Implement binary search on a sorted array',
        level: 4,
        difficulty: 'medium',
        concepts: ['Algorithm', 'Binary Search', 'while loop'],
        estimatedMinutes: 10,
        problem: `Your sorted dataset has millions of entries. Write \`binary_search(arr, target)\` that returns the index of the target or -1 if not found, in O(log n) time.`,
        starterCode: `def binary_search(arr, target):
    left = 0
    right = len(arr) - ___  # 1
    while left <= right:
        mid = (left + right) // ___  # 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            left = mid + 1
        else:
            right = mid - ___  # 1
    return -1

print(binary_search([1,3,5,7,9,11,13], 7))
print(binary_search([1,3,5,7,9,11,13], 6))`,
        solution: `def binary_search(arr, target):
    left = 0
    right = len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

print(binary_search([1,3,5,7,9,11,13], 7))
print(binary_search([1,3,5,7,9,11,13], 6))`,
        hints: [
          'Narrow the search range by half each step',
          'Update left or right based on comparison with mid element',
        ],
        tips: [
          'Binary search is O(log n) — searching 1M items takes ~20 steps',
          'Use // for integer division',
          'Works only on sorted arrays — sort first if needed',
        ],
        testCases: [
          { input: 'binary_search([1,3,5,7,9,11,13], 7)', expected: '3' },
          { input: 'binary_search([1,3,5,7,9,11,13], 6)', expected: '-1' },
          { input: 'binary_search([2,4,6,8], 2)', expected: '0' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'while', message: 'Use a while loop for binary search' },
        ],
      },
      {
        id: 'debounce',
        title: 'Debounce',
        description: 'Implement a debounce function for event handlers',
        level: 4,
        difficulty: 'medium',
        concepts: ['Closure', 'setTimeout', 'clearTimeout'],
        estimatedMinutes: 8,
        problem: `Your search input fires on every keystroke. Write \`debounce(fn, ms)\` that returns a new function which only calls fn after ms milliseconds of inactivity.`,
        starterCode: `import threading

def debounce(fn, ms):
    timer = ___
    def wrapper(*args):  # None
        nonlocal timer
        if timer:
            timer.___()  # cancel
        timer = threading.Timer(ms / 1000, lambda: fn(*args))
        timer.start()
    return wrapper

log = debounce(lambda x: print("Searched:", x), 300)
log("h"); log("he"); log("hel"); log("help")`,
        solution: `import threading

def debounce(fn, ms):
    timer = None
    def wrapper(*args):
        nonlocal timer
        if timer:
            timer.cancel()
        timer = threading.Timer(ms / 1000, lambda: fn(*args))
        timer.start()
    return wrapper

log = debounce(lambda x: print("Searched:", x), 300)
log("h"); log("he"); log("hel"); log("help")`,
        hints: [
          'Each call cancels the previous timer and sets a new one',
          'threading.Timer runs the callback after delay',
        ],
        tips: [
          'Debounce waits for silence — good for search inputs',
          'Throttle fires at intervals — good for scroll/resize',
          'Always cancel the previous timer before setting a new one',
        ],
        testCases: [
          { input: 'callable(debounce(lambda: None, 100))', expected: 'true', description: 'Returns a function' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'cancel', message: 'Must cancel previous timer' },
          { type: 'pattern', target: 'solution.py', value: 'Timer', message: 'Must use Timer' },
        ],
      },
      {
        id: 'memoize',
        title: 'Memoize',
        description: 'Cache function results for repeated calls',
        level: 4,
        difficulty: 'medium',
        concepts: ['Closure', 'Map', 'Cache'],
        estimatedMinutes: 8,
        problem: `Your app makes expensive computations. Write \`memoize(fn)\` that caches results — if fn is called again with the same arguments, return the cached result instead of recomputing.`,
        starterCode: `import json

def memoize(fn):
    cache = ___
    def wrapper(*args):  # {}
        key = json.___(args)  # dumps
        if key in cache:
            return cache[key]
        result = fn(*args)
        cache[key] = result
        return result
    return wrapper

def factorial(n):
    print("Computing", n)
    return 1 if n <= 1 else n * factorial(n - 1)
factorial = memoize(factorial)

print(factorial(5))
print(factorial(5))`,
        solution: `import json

def memoize(fn):
    cache = {}
    def wrapper(*args):
        key = json.dumps(args)
        if key in cache:
            return cache[key]
        result = fn(*args)
        cache[key] = result
        return result
    return wrapper

def factorial(n):
    print("Computing", n)
    return 1 if n <= 1 else n * factorial(n - 1)
factorial = memoize(factorial)

print(factorial(5))
print(factorial(5))`,
        hints: [
          'Use json.dumps(args) as a cache key',
          'Dict checks: key in cache',
        ],
        tips: [
          'Memoization trades memory for speed',
          'json.dumps works for primitive args but not for objects with circular refs',
          'Consider cache eviction (LRU) for long-running apps',
        ],
        testCases: [
          { input: 'm = memoize(lambda x: x*2); m(5) == m(5)', expected: 'true' },
          { input: 'm = memoize(lambda x: x*2); m(3)', expected: '6' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'cache', message: 'Use cache dict' },
        ],
      },
    ],
  },
  {
    id: 'real-world',
    title: 'Real-world Tasks',
    description: 'Practical coding scenarios from production applications',
    level: 5,
    lessons: [
      {
        id: 'event-emitter',
        title: 'Event Emitter',
        description: 'Build a simple pub/sub event system',
        level: 5,
        difficulty: 'hard',
        concepts: ['Class', 'Map', 'Pub/Sub pattern'],
        estimatedMinutes: 15,
        problem: `Build a mini event system like Node's EventEmitter. Implement \`on(event, cb)\`, \`off(event, cb)\`, and \`emit(event, *args)\`.`,
        starterCode: `class EventEmitter:
    def __init__(self):
        self.events = ___

    def on(self, event, cb):  # {}
        if event not in self.events:
            self.events[event] = []
        self.events[event].___(cb)  # append

    def off(self, event, cb):
        if event not in self.events:
            return
        self.events[event] = [fn for fn in self.events[event] if fn != cb]

    def emit(self, event, *args):
        for cb in self.events.get(event, ___):
            cb(*args)  # []

bus = EventEmitter()
def handler(msg): print("Got:", msg)
bus.on("msg", handler)
bus.emit("msg", "hello")
bus.off("msg", handler)
bus.emit("msg", "ignored")`,
        solution: `class EventEmitter:
    def __init__(self):
        self.events = {}

    def on(self, event, cb):
        if event not in self.events:
            self.events[event] = []
        self.events[event].append(cb)

    def off(self, event, cb):
        if event not in self.events:
            return
        self.events[event] = [fn for fn in self.events[event] if fn != cb]

    def emit(self, event, *args):
        for cb in self.events.get(event, []):
            cb(*args)

bus = EventEmitter()
def handler(msg): print("Got:", msg)
bus.on("msg", handler)
bus.emit("msg", "hello")
bus.off("msg", handler)
bus.emit("msg", "ignored")`,
        hints: [
          'Use a dict where keys are event names and values are lists of callbacks',
          'List comprehension removes a specific callback in off()',
        ],
        tips: [
          'This pattern is the foundation of Node.js EventEmitter',
          'Used in every UI framework for component communication',
          'Consider adding once() for one-time listeners',
        ],
        testCases: [
          { input: 'e = EventEmitter(); e.on("x", lambda: None); callable(e.emit)', expected: 'true' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'class EventEmitter', message: 'Define EventEmitter class' },
          { type: 'pattern', target: 'solution.py', value: 'emit', message: 'Must implement emit method' },
        ],
      },
      {
        id: 'rate-limiter',
        title: 'Rate Limiter',
        description: 'Build a simple rate limiter for API calls',
        level: 5,
        difficulty: 'hard',
        concepts: ['Closure', 'Date', 'Queue'],
        estimatedMinutes: 12,
        problem: `Your API needs rate limiting. Write \`create_rate_limiter(max_requests, window_ms)\` that returns a function \`try_request()\` which returns True if allowed, False if rate limit exceeded.`,
        starterCode: `import time

def create_rate_limiter(max_requests, window_ms):
    timestamps = []
    def try_request():
        now = time.___() * 1000  # time
        while timestamps and timestamps[0] <= now - ___:  # window_ms
            timestamps.___(0)  # pop
        if len(timestamps) >= max_requests:
            return False
        timestamps.append(now)
        return True
    return try_request

limiter = create_rate_limiter(3, 1000)
print(limiter())
print(limiter())
print(limiter())
print(limiter())`,
        solution: `import time

def create_rate_limiter(max_requests, window_ms):
    timestamps = []
    def try_request():
        now = time.time() * 1000
        while timestamps and timestamps[0] <= now - window_ms:
            timestamps.pop(0)
        if len(timestamps) >= max_requests:
            return False
        timestamps.append(now)
        return True
    return try_request

limiter = create_rate_limiter(3, 1000)
print(limiter())
print(limiter())
print(limiter())
print(limiter())`,
        hints: [
          'Track timestamps of recent requests',
          'Remove timestamps older than the window',
        ],
        tips: [
          'Sliding window is simple but memory-intensive at scale',
          'Token bucket and leaky bucket are more efficient alternatives',
          'Rate limiting is essential for API protection',
        ],
        testCases: [
          { input: 'l = create_rate_limiter(2, 1000); l(); l(); l()', expected: 'false' },
          { input: 'l = create_rate_limiter(1, 1000); l()', expected: 'true' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'time', message: 'Track time with time' },
        ],
      },
      {
        id: 'simple-router',
        title: 'URL Router',
        description: 'Build a basic URL pattern matcher',
        level: 5,
        difficulty: 'hard',
        concepts: ['RegExp', 'String', 'Map', 'URL patterns'],
        estimatedMinutes: 15,
        problem: `Build a simple URL router. Write \`create_router()\` that supports \`add(pattern, handler)\` and \`match(path)\`. Patterns can have params like "/users/:id".`,
        starterCode: `import re

def create_router():
    routes = []
    def add(pattern, handler):
        param_names = []
        def repl(m):
            param_names.append(m.group(1))
            return '([^/]+)'
        regex_str = re.sub(r':(\\w+)', repl, pattern)
        routes.append({
            'regex': re.___(f'^{regex_str}$'),  # compile
            'param_names': param_names,
            'handler': handler
        })
    def match(path):
        for route in routes:
            m = route['regex'].___(path)  # match
            if m:
                params = {name: m.group(i+1) for i, name in enumerate(route['param_names'])}
                return {'handler': route['handler'], 'params': params}
        return None
    return type('R', (), {'add': lambda s,p,h: add(p,h), 'match': lambda s,path: match(path)})()

router = create_router()
router.add("/users/:id", "getUser")
print(router.match("/users/42"))`,
        solution: `import re

def create_router():
    routes = []
    def add(pattern, handler):
        param_names = []
        def repl(m):
            param_names.append(m.group(1))
            return '([^/]+)'
        regex_str = re.sub(r':(\\w+)', repl, pattern)
        routes.append({
            'regex': re.compile(f'^{regex_str}$'),
            'param_names': param_names,
            'handler': handler
        })
    def match(path):
        for route in routes:
            m = route['regex'].match(path)
            if m:
                params = {name: m.group(i+1) for i, name in enumerate(route['param_names'])}
                return {'handler': route['handler'], 'params': params}
        return None
    return type('R', (), {'add': lambda s,p,h: add(p,h), 'match': lambda s,path: match(path)})()

router = create_router()
router.add("/users/:id", "getUser")
router.add("/posts/:postId/comments/:commentId", "getComment")
print(router.match("/users/42"))
print(router.match("/unknown"))`,
        hints: [
          'Convert :param patterns to regex capture groups',
          'Use re.match() to test paths against compiled patterns',
        ],
        tips: [
          'This is how Express.js routing works under the hood',
          'Regex capture groups (parentheses) map to parameter values',
        ],
        testCases: [
          { input: 'r = create_router(); r.add("/u/:id","h"); r.match("/u/1")["params"]["id"]', expected: '"1"' },
          { input: 'r = create_router(); r.add("/u/:id","h"); r.match("/other")', expected: 'null' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 're', message: 'Use re for pattern matching' },
        ],
      },
    ],
  },
  {
    id: 'basics',
    title: 'Basics',
    description: 'Fundamental operations and simple patterns',
    level: 1,
    lessons: [
      {
        id: 'sum-two-numbers',
        title: 'Sum Two Numbers',
        description: 'Add two numbers and return the result',
        level: 1,
        difficulty: 'easy',
        concepts: ['Number', 'Function'],
        estimatedMinutes: 3,
        problem: 'Write a function `sum(a, b)` that returns the sum of two numbers.',
        starterCode: `def sum(a, b):
    return a ___ b  # +

print(sum(2, 3))`,
        solution: `def sum(a, b):
    return a + b

print(sum(2, 3))`,
        hints: ['Use the + operator to add numbers'],
        tips: ['Keep it simple - just return a + b'],
        testCases: [
          { input: 'sum(2, 3)', expected: '5' },
          { input: 'sum(-1, 1)', expected: '0' },
        ],
        validation: [{ type: 'contains', target: 'solution.py', value: 'return', message: 'Function must return a value' }],
      },
      {
        id: 'double-array',
        title: 'Double Array',
        description: 'Double each element in an array',
        level: 1,
        difficulty: 'easy',
        concepts: ['Array', 'map'],
        estimatedMinutes: 4,
        problem: 'Write a function `double(arr)` that returns a new list with each element doubled.',
        starterCode: `def double(arr):
    return [x * 2 for x in arr]

print(double([1, 2, 3]))`,
        solution: `def double(arr):
    return [x * 2 for x in arr]

print(double([1, 2, 3]))`,
        hints: ['Use a list comprehension to transform each element'],
        tips: ['List comprehension returns a new list without mutating the original'],
        testCases: [
          { input: '",".join(map(str, double([1, 2, 3])))', expected: '"2,4,6"' },
          { input: 'len(double([0, 5]))', expected: '2' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'for', message: 'Use iteration to transform array' }],
      },
      {
        id: 'capitalize-first',
        title: 'Capitalize First',
        description: 'Capitalize the first letter of a string',
        level: 1,
        difficulty: 'easy',
        concepts: ['String', 'charAt', 'slice'],
        estimatedMinutes: 4,
        problem: 'Write a function `capitalize_first(s)` that returns the string with the first letter capitalized.',
        starterCode: `def capitalize_first(s):
    return s[0].___() + s[1:]  # upper

print(capitalize_first("hello"))`,
        solution: `def capitalize_first(s):
    return s[0].upper() + s[1:]

print(capitalize_first("hello"))`,
        hints: ['Use s[0] for first char, s[1:] for the rest'],
        tips: ['Handle empty string if needed'],
        testCases: [
          { input: 'capitalize_first("hello")', expected: '"Hello"' },
          { input: 'capitalize_first("world")', expected: '"World"' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'upper', message: 'Use upper' }],
      },
      {
        id: 'count-vowels',
        title: 'Count Vowels',
        description: 'Count vowels in a string',
        level: 1,
        difficulty: 'easy',
        concepts: ['String', 'loop', 'includes'],
        estimatedMinutes: 5,
        problem: 'Write a function `count_vowels(s)` that returns the number of vowels (a, e, i, o, u) in a string.',
        starterCode: `def count_vowels(s):
    vowels = "aeiou"
    count = 0
    for c in s.___():  # lower
        if c in vowels:
            count += 1
    return count

print(count_vowels("hello"))`,
        solution: `def count_vowels(s):
    vowels = "aeiou"
    count = 0
    for c in s.lower():
        if c in vowels:
            count += 1
    return count

print(count_vowels("hello"))`,
        hints: ['Use lower() to handle uppercase letters', 'Loop through each character and check if it is a vowel'],
        tips: ['"in" checks if a string contains a character'],
        testCases: [
          { input: 'count_vowels("hello")', expected: '2' },
          { input: 'count_vowels("aeiou")', expected: '5' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'in', message: 'Use in to check vowels' }],
      },
      {
        id: 'reverse-string',
        title: 'Reverse String',
        description: 'Reverse a string',
        level: 1,
        difficulty: 'easy',
        concepts: ['String', 'split', 'reverse', 'join'],
        estimatedMinutes: 4,
        problem: 'Write a function `reverse_string(s)` that returns the reversed string.',
        starterCode: `def reverse_string(s):
    return s[___::-1]  # :

print(reverse_string("hello"))`,
        solution: `def reverse_string(s):
    return s[::-1]

print(reverse_string("hello"))`,
        hints: ['Use slicing s[::-1] to reverse'],
        tips: ['s[::-1] reverses the string'],
        testCases: [
          { input: 'reverse_string("hello")', expected: '"olleh"' },
          { input: 'reverse_string("a")', expected: '"a"' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: '::-1', message: 'Use slice to reverse' }],
      },
      {
        id: 'max-of-two',
        title: 'Max of Two',
        description: 'Return the larger of two numbers',
        level: 1,
        difficulty: 'easy',
        concepts: ['Number', 'Math'],
        estimatedMinutes: 3,
        problem: 'Write a function `max_of_two(a, b)` that returns the larger number.',
        starterCode: `def max_of_two(a, b):
    return ___(a, b)  # max

print(max_of_two(5, 10))`,
        solution: `def max_of_two(a, b):
    return max(a, b)

print(max_of_two(5, 10))`,
        hints: ['max() returns the largest of the given numbers'],
        tips: ['You can also use a if a > b else b'],
        testCases: [
          { input: 'max_of_two(5, 10)', expected: '10' },
          { input: 'max_of_two(3, 3)', expected: '3' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'max', message: 'Use max' }],
      },
      {
        id: 'is-even',
        title: 'Is Even',
        description: 'Check if a number is even',
        level: 1,
        difficulty: 'easy',
        concepts: ['Number', 'modulo'],
        estimatedMinutes: 3,
        problem: 'Write a function `is_even(n)` that returns True if n is even, False otherwise.',
        starterCode: `def is_even(n):
    return n ___ 2 == 0  # %

print(is_even(4))`,
        solution: `def is_even(n):
    return n % 2 == 0

print(is_even(4))`,
        hints: ['Use modulo % to get the remainder'],
        tips: ['Even numbers have remainder 0 when divided by 2'],
        testCases: [
          { input: 'is_even(4)', expected: 'true' },
          { input: 'is_even(5)', expected: 'false' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: '%', message: 'Use modulo operator' }],
      },
      {
        id: 'array-sum',
        title: 'Array Sum',
        description: 'Sum all elements in an array',
        level: 1,
        difficulty: 'easy',
        concepts: ['Array', 'reduce'],
        estimatedMinutes: 4,
        problem: 'Write a function `array_sum(arr)` that returns the sum of all numbers in the list.',
        starterCode: `def array_sum(arr):
    return ___(arr)  # sum

print(array_sum([1, 2, 3]))`,
        solution: `def array_sum(arr):
    return sum(arr)

print(array_sum([1, 2, 3]))`,
        hints: ['Use the built-in sum() function'],
        tips: ['sum() returns 0 for empty list'],
        testCases: [
          { input: 'array_sum([1, 2, 3])', expected: '6' },
          { input: 'array_sum([])', expected: '0' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'sum', message: 'Use sum' }],
      },
      {
        id: 'repeat-string',
        title: 'Repeat String',
        description: 'Repeat a string n times',
        level: 1,
        difficulty: 'easy',
        concepts: ['String', 'repeat'],
        estimatedMinutes: 3,
        problem: 'Write a function `repeat_string(s, n)` that returns s repeated n times.',
        starterCode: `def repeat_string(s, n):
    return s ___ n  # *

print(repeat_string("ab", 3))`,
        solution: `def repeat_string(s, n):
    return s * n

print(repeat_string("ab", 3))`,
        hints: ['Use * operator to repeat string'],
        tips: ['s * 0 returns empty string'],
        testCases: [
          { input: 'repeat_string("ab", 3)', expected: '"ababab"' },
          { input: 'repeat_string("x", 5)', expected: '"xxxxx"' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: '*', message: 'Use * to repeat' }],
      },
      {
        id: 'first-element',
        title: 'First Element',
        description: 'Get the first element of an array',
        level: 1,
        difficulty: 'easy',
        concepts: ['Array', 'indexing'],
        estimatedMinutes: 3,
        problem: 'Write a function `first(arr)` that returns the first element, or None if empty.',
        starterCode: `def first(arr):
    return arr[___] if arr else None  # 0

print(first([1, 2, 3]))`,
        solution: `def first(arr):
    return arr[0] if arr else None

print(first([1, 2, 3]))`,
        hints: ['Lists are zero-indexed'],
        tips: ['arr[0] raises for empty list - check with "if arr"'],
        testCases: [
          { input: 'first([1, 2, 3])', expected: '1' },
          { input: 'first(["a", "b"])', expected: '"a"' },
        ],
        validation: [{ type: 'contains', target: 'solution.py', value: 'return', message: 'Must return a value' }],
      },
      {
        id: 'last-element',
        title: 'Last Element',
        description: 'Get the last element of an array',
        level: 1,
        difficulty: 'easy',
        concepts: ['Array', 'length'],
        estimatedMinutes: 3,
        problem: 'Write a function `last(arr)` that returns the last element, or None if empty.',
        starterCode: `def last(arr):
    return arr[___] if arr else None  # -1

print(last([1, 2, 3]))`,
        solution: `def last(arr):
    return arr[-1] if arr else None

print(last([1, 2, 3]))`,
        hints: ['Use arr[-1] for last element'],
        tips: ['Negative indices count from the end'],
        testCases: [
          { input: 'last([1, 2, 3])', expected: '3' },
          { input: 'last(["x"])', expected: '"x"' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: '-1', message: 'Use -1 for last' }],
      },
      {
        id: 'square-number',
        title: 'Square Number',
        description: 'Return the square of a number',
        level: 1,
        difficulty: 'easy',
        concepts: ['Number', 'Math'],
        estimatedMinutes: 3,
        problem: 'Write a function `square(n)` that returns n squared.',
        starterCode: `def square(n):
    return n ___ n  # *

print(square(5))`,
        solution: `def square(n):
    return n * n

print(square(5))`,
        hints: ['Multiply n by itself'],
        tips: ['Or use n ** 2'],
        testCases: [
          { input: 'square(5)', expected: '25' },
          { input: 'square(0)', expected: '0' },
        ],
        validation: [{ type: 'contains', target: 'solution.py', value: 'return', message: 'Must return a value' }],
      },
      {
        id: 'filter-positive',
        title: 'Filter Positive',
        description: 'Filter positive numbers from an array',
        level: 1,
        difficulty: 'easy',
        concepts: ['Array', 'filter'],
        estimatedMinutes: 4,
        problem: 'Write a function `filter_positive(arr)` that returns only positive numbers.',
        starterCode: `def filter_positive(arr):
    return [n for n in arr if n ___ 0]  # >

print(filter_positive([1, -2, 3, -4, 5]))`,
        solution: `def filter_positive(arr):
    return [n for n in arr if n > 0]

print(filter_positive([1, -2, 3, -4, 5]))`,
        hints: ['Use list comprehension with condition n > 0'],
        tips: ['List comprehension keeps elements that pass the test'],
        testCases: [
          { input: '",".join(map(str, filter_positive([1, -2, 3])))', expected: '"1,3"' },
          { input: 'len(filter_positive([-1, -2]))', expected: '0' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: '>', message: 'Use filter condition' }],
      },
    ],
  },
  {
    id: 'patterns',
    title: 'Object Patterns',
    description: 'Common object and data structure patterns',
    level: 2,
    lessons: [
      {
        id: 'merge-objects',
        title: 'Merge Objects',
        description: 'Merge two objects into one',
        level: 2,
        difficulty: 'easy',
        concepts: ['Object', 'spread'],
        estimatedMinutes: 4,
        problem: 'Write a function `merge(a, b)` that returns a new dict with properties from both a and b. b overrides a.',
        starterCode: `def merge(a, b):
    return {**___, **___}  # a, b

print(merge({"x":1}, {"y":2}))`,
        solution: `def merge(a, b):
    return {**a, **b}

print(merge({"x":1}, {"y":2}))`,
        hints: ['Use ** unpacking for both dicts'],
        tips: ['Later dicts override earlier ones'],
        testCases: [
          { input: 'merge({"a":1},{"b":2})["b"]', expected: '2' },
          { input: 'merge({"x":1},{"x":2})["x"]', expected: '2' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: '**', message: 'Use dict unpacking' }],
      },
      {
        id: 'get-nested',
        title: 'Get Nested',
        description: 'Safely get a nested property',
        level: 2,
        difficulty: 'easy',
        concepts: ['Object', 'optional chaining'],
        estimatedMinutes: 4,
        problem: 'Write a function `get_nested(obj, path)` that gets obj["a"]["b"]["c"] for path "a.b.c", or None if missing.',
        starterCode: `from functools import reduce

def get_nested(obj, path):
    return reduce(lambda o, k: o.___(k) if o else None, path.split('.'), obj)  # get

print(get_nested({"a":{"b":{"c":1}}}, "a.b.c"))`,
        solution: `from functools import reduce

def get_nested(obj, path):
    return reduce(lambda o, k: o.get(k) if isinstance(o, dict) else None, path.split('.'), obj)

print(get_nested({"a":{"b":{"c":1}}}, "a.b.c"))`,
        hints: ['Split path, then reduce with get()'],
        tips: ['dict.get(k) returns None if key missing'],
        testCases: [
          { input: 'get_nested({"a":{"b":1}},"a.b")', expected: '1' },
          { input: 'get_nested({},"x")', expected: 'null' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'reduce', message: 'Use reduce' }],
      },
      {
        id: 'keys-array',
        title: 'Keys Array',
        description: 'Get object keys as array',
        level: 2,
        difficulty: 'easy',
        concepts: ['Object', 'keys'],
        estimatedMinutes: 3,
        problem: 'Write a function `keys_array(obj)` that returns a list of the dict keys.',
        starterCode: `def keys_array(obj):
    return list(obj.___())  # keys

print(keys_array({"a":1,"b":2}))`,
        solution: `def keys_array(obj):
    return list(obj.keys())

print(keys_array({"a":1,"b":2}))`,
        hints: ['obj.keys() returns keys view'],
        tips: ['Use obj.values() for values, obj.items() for pairs'],
        testCases: [
          { input: '",".join(sorted(keys_array({"a":1,"b":2})))', expected: '"a,b"' },
          { input: 'len(keys_array({}))', expected: '0' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'keys', message: 'Use keys' }],
      },
      {
        id: 'invert-object',
        title: 'Invert Object',
        description: 'Swap keys and values',
        level: 2,
        difficulty: 'easy',
        concepts: ['Object', 'entries'],
        estimatedMinutes: 5,
        problem: 'Write a function `invert(obj)` that returns a dict with keys and values swapped.',
        starterCode: `def invert(obj):
    return {v: k for k, v in obj.___()}  # items

print(invert({"a":1,"b":2}))`,
        solution: `def invert(obj):
    return {v: k for k, v in obj.items()}

print(invert({"a":1,"b":2}))`,
        hints: ['obj.items() gives (key, value) pairs', 'Dict comprehension swaps k and v'],
        tips: ['Values must be unique for a proper invert'],
        testCases: [
          { input: 'invert({"a":1,"b":2})[1]', expected: '"a"' },
          { input: 'invert({"x":"y"})["y"]', expected: '"x"' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'items', message: 'Use items' }],
      },
      {
        id: 'has-key',
        title: 'Has Key',
        description: 'Check if object has a key',
        level: 2,
        difficulty: 'easy',
        concepts: ['Object', 'hasOwnProperty'],
        estimatedMinutes: 3,
        problem: 'Write a function `has_key(obj, key)` that returns True if obj has the key.',
        starterCode: `def has_key(obj, key):
    return key ___ obj  # in

print(has_key({"a":1}, "a"))`,
        solution: `def has_key(obj, key):
    return key in obj

print(has_key({"a":1}, "a"))`,
        hints: ['Use "key in obj" to check'],
        tips: ['"in" checks for key existence'],
        testCases: [
          { input: 'has_key({"a":1},"a")', expected: 'true' },
          { input: 'has_key({"a":1},"b")', expected: 'false' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'in', message: 'Use in' }],
      },
      {
        id: 'count-properties',
        title: 'Count Properties',
        description: 'Count object keys',
        level: 2,
        difficulty: 'easy',
        concepts: ['Object', 'keys'],
        estimatedMinutes: 3,
        problem: 'Write a function `count_properties(obj)` that returns the number of keys.',
        starterCode: `def count_properties(obj):
    return len(obj.___())  # keys

print(count_properties({"a":1,"b":2}))`,
        solution: `def count_properties(obj):
    return len(obj.keys())

print(count_properties({"a":1,"b":2}))`,
        hints: ['len(obj.keys()) or len(obj)'],
        tips: ['len(obj) also works for dicts'],
        testCases: [
          { input: 'count_properties({"a":1,"b":2})', expected: '2' },
          { input: 'count_properties({})', expected: '0' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'len', message: 'Use len' }],
      },
      {
        id: 'map-values',
        title: 'Map Values',
        description: 'Transform object values',
        level: 2,
        difficulty: 'medium',
        concepts: ['Object', 'entries', 'reduce'],
        estimatedMinutes: 5,
        problem: 'Write a function `map_values(obj, fn)` that returns a new dict with values transformed by fn.',
        starterCode: `def map_values(obj, fn):
    return {k: fn(v) for k, v in obj.___()}  # items

print(map_values({"a":1,"b":2}, lambda x: x*2))`,
        solution: `def map_values(obj, fn):
    return {k: fn(v) for k, v in obj.items()}

print(map_values({"a":1,"b":2}, lambda x: x*2))`,
        hints: ['Iterate items, apply fn to value, keep key'],
        tips: ['Dict comprehension for transform'],
        testCases: [
          { input: 'map_values({"a":1,"b":2}, lambda x:x*2)["a"]', expected: '2' },
          { input: 'map_values({"x":3}, lambda n:n+1)["x"]', expected: '4' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'items', message: 'Use items' }],
      },
      {
        id: 'freeze-check',
        title: 'Freeze Check',
        description: 'Check if object is frozen',
        level: 2,
        difficulty: 'easy',
        concepts: ['Object', 'isFrozen'],
        estimatedMinutes: 3,
        problem: 'Write a function `is_frozen_obj(obj)` that returns True if the object is frozen. (Note: Python has no built-in freeze; check if object is immutable like tuple.)',
        starterCode: `def is_frozen_obj(obj):
    return isinstance(obj, ___)  # tuple

# For demo, tuples are immutable
print(is_frozen_obj((1, 2)))
print(is_frozen_obj([1, 2]))`,
        solution: `def is_frozen_obj(obj):
    return isinstance(obj, (tuple, str, int, float, bool, type(None)))

print(is_frozen_obj((1, 2)))
print(is_frozen_obj([1, 2]))`,
        hints: ['In Python, tuples are immutable; dicts are mutable'],
        tips: ['No direct equivalent to Object.freeze - use tuple or frozenset'],
        testCases: [
          { input: 'is_frozen_obj((1, 2))', expected: 'true' },
          { input: 'is_frozen_obj([1, 2])', expected: 'false' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'isinstance', message: 'Check type' }],
      },
      {
        id: 'shallow-copy',
        title: 'Shallow Copy',
        description: 'Create a shallow copy of an object',
        level: 2,
        difficulty: 'easy',
        concepts: ['Object', 'spread'],
        estimatedMinutes: 4,
        problem: 'Write a function `shallow_copy(obj)` that returns a shallow copy of the dict.',
        starterCode: `def shallow_copy(obj):
    return dict(___)

print(shallow_copy({"a":1,"b":2}))`,
        solution: `def shallow_copy(obj):
    return dict(obj)

print(shallow_copy({"a":1,"b":2}))`,
        hints: ['Use dict() or obj.copy()'],
        tips: ['Shallow copy: top-level only, nested objects are shared'],
        testCases: [
          { input: 'o={"a":1}; c=shallow_copy(o); c["a"]=2; o["a"]', expected: '1' },
          { input: 'shallow_copy({"x":1})["x"]', expected: '1' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'dict', message: 'Use dict copy' }],
      },
      {
        id: 'object-empty',
        title: 'Object Empty',
        description: 'Check if object has no keys',
        level: 2,
        difficulty: 'easy',
        concepts: ['Object', 'keys'],
        estimatedMinutes: 3,
        problem: 'Write a function `is_empty(obj)` that returns True if the dict has no keys.',
        starterCode: `def is_empty(obj):
    return len(obj.___()) == 0  # keys

print(is_empty({}))`,
        solution: `def is_empty(obj):
    return len(obj.keys()) == 0

print(is_empty({}))`,
        hints: ['len(obj) also works for dicts'],
        tips: ['Handle None if needed'],
        testCases: [
          { input: 'is_empty({})', expected: 'true' },
          { input: 'is_empty({"a":1})', expected: 'false' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'len', message: 'Use len' }],
      },
      {
        id: 'values-array',
        title: 'Values Array',
        description: 'Get object values as array',
        level: 2,
        difficulty: 'easy',
        concepts: ['Object', 'values'],
        estimatedMinutes: 3,
        problem: 'Write a function `values_array(obj)` that returns a list of the dict values.',
        starterCode: `def values_array(obj):
    return list(obj.___())  # values

print(values_array({"a":1,"b":2}))`,
        solution: `def values_array(obj):
    return list(obj.values())

print(values_array({"a":1,"b":2}))`,
        hints: ['obj.values() returns values view'],
        tips: ['Complements keys() and items()'],
        testCases: [
          { input: '",".join(map(str, sorted(values_array({"a":1,"b":2}))))', expected: '"1,2"' },
          { input: 'len(values_array({}))', expected: '0' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'values', message: 'Use values' }],
      },
      {
        id: 'assign-default',
        title: 'Assign Default',
        description: 'Assign default value if key is missing',
        level: 2,
        difficulty: 'easy',
        concepts: ['Object', 'nullish'],
        estimatedMinutes: 4,
        problem: 'Write a function `assign_default(obj, key, default_value)` that sets obj[key] to default_value if not set, then returns obj.',
        starterCode: `def assign_default(obj, key, default_value):
    if key ___ in obj:  # not
        obj[key] = default_value
    return obj

print(assign_default({}, "x", 1))`,
        solution: `def assign_default(obj, key, default_value):
    if key not in obj:
        obj[key] = default_value
    return obj

print(assign_default({}, "x", 1))`,
        hints: ['Check if key not in obj before assigning'],
        tips: ['Or use obj.setdefault(key, default_value)'],
        testCases: [
          { input: 'assign_default({},"x",1)["x"]', expected: '1' },
          { input: 'assign_default({"x":5},"x",1)["x"]', expected: '5' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'not in', message: 'Check for missing key' }],
      },
      {
        id: 'object-from-pairs',
        title: 'Object From Pairs',
        description: 'Create object from key-value pairs',
        level: 2,
        difficulty: 'easy',
        concepts: ['Object', 'fromEntries'],
        estimatedMinutes: 4,
        problem: 'Write a function `from_pairs(pairs)` that converts [[k1,v1],[k2,v2]] into {k1:v1, k2:v2}.',
        starterCode: `def from_pairs(pairs):
    return dict(___)

print(from_pairs([["a",1],["b",2]]))`,
        solution: `def from_pairs(pairs):
    return dict(pairs)

print(from_pairs([["a",1],["b",2]]))`,
        hints: ['dict() takes iterable of (key, value) pairs'],
        tips: ['Opposite of list(obj.items())'],
        testCases: [
          { input: 'from_pairs([["a",1],["b",2]])["a"]', expected: '1' },
          { input: 'from_pairs([])', expected: '{}' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'dict', message: 'Use dict' }],
      },
      {
        id: 'object-to-pairs',
        title: 'Object To Pairs',
        description: 'Convert object to key-value pairs',
        level: 2,
        difficulty: 'easy',
        concepts: ['Object', 'entries'],
        estimatedMinutes: 4,
        problem: 'Write a function `to_pairs(obj)` that returns [[k1,v1],[k2,v2]] from a dict.',
        starterCode: `def to_pairs(obj):
    return list(obj.___())  # items

print(to_pairs({"a":1,"b":2}))`,
        solution: `def to_pairs(obj):
    return list(obj.items())

print(to_pairs({"a":1,"b":2}))`,
        hints: ['obj.items() returns (key, value) pairs'],
        tips: ['list() converts dict_items to list'],
        testCases: [
          { input: 'len(to_pairs({"a":1}))', expected: '1' },
          { input: 'to_pairs({"a":1,"b":2})[0][0]', expected: '"a"' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'items', message: 'Use items' }],
      },
      {
        id: 'deep-equal-simple',
        title: 'Deep Equal Simple',
        description: 'Compare two objects by JSON',
        level: 2,
        difficulty: 'easy',
        concepts: ['Object', 'JSON'],
        estimatedMinutes: 4,
        problem: 'Write a function `deep_equal_simple(a, b)` that returns True if a and b are structurally equal (use JSON).',
        starterCode: `import json

def deep_equal_simple(a, b):
    return json.___(a) == json.___(b)  # dumps, dumps

print(deep_equal_simple({"a":1},{"a":1}))`,
        solution: `import json

def deep_equal_simple(a, b):
    return json.dumps(a, sort_keys=True) == json.dumps(b, sort_keys=True)

print(deep_equal_simple({"a":1},{"a":1}))`,
        hints: ['json.dumps both and compare strings'],
        tips: ['sort_keys=True for consistent key order'],
        testCases: [
          { input: 'deep_equal_simple({"a":1},{"a":1})', expected: 'true' },
          { input: 'deep_equal_simple({"a":1},{"a":2})', expected: 'false' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'json.dumps', message: 'Use json.dumps' }],
      },
      {
        id: 'pluck',
        title: 'Pluck',
        description: 'Extract a property from array of objects',
        level: 2,
        difficulty: 'easy',
        concepts: ['Array', 'map', 'Object'],
        estimatedMinutes: 4,
        problem: 'Write a function `pluck(arr, key)` that returns list of obj[key] for each object.',
        starterCode: `def pluck(arr, key):
    return [obj.___(key) for obj in arr]  # get or [key]

print(pluck([{"a":1},{"a":2}], "a"))`,
        solution: `def pluck(arr, key):
    return [obj[key] for obj in arr]

print(pluck([{"a":1},{"a":2}], "a"))`,
        hints: ['Use list comprehension and access obj[key]'],
        tips: ['Common pattern for extracting a column'],
        testCases: [
          { input: '",".join(map(str, pluck([{"a":1},{"a":2}],"a")))', expected: '"1,2"' },
          { input: 'pluck([{"x":10}],"x")[0]', expected: '10' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'for', message: 'Use iteration' }],
      },
      {
        id: 'key-by',
        title: 'Key By',
        description: 'Create object keyed by property',
        level: 2,
        difficulty: 'medium',
        concepts: ['Array', 'reduce', 'Object'],
        estimatedMinutes: 5,
        problem: 'Write a function `key_by(arr, key)` that returns dict { obj[key]: obj } for each item.',
        starterCode: `def key_by(arr, key):
    return {obj.___(key): obj for obj in arr}  # [key]

print(key_by([{"id":1,"n":"a"},{"id":2,"n":"b"}], "id"))`,
        solution: `def key_by(arr, key):
    return {obj[key]: obj for obj in arr}

print(key_by([{"id":1,"n":"a"},{"id":2,"n":"b"}], "id"))`,
        hints: ['Use dict comprehension, key is obj[key], value is obj'],
        tips: ['Useful for O(1) lookup by id'],
        testCases: [
          { input: 'key_by([{"id":1}],"id")[1]["id"]', expected: '1' },
          { input: 'len(key_by([{"x":"a"},{"x":"b"}],"x"))', expected: '2' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'for', message: 'Use iteration' }],
      },
    ],
  },
  {
    id: 'async-patterns',
    title: 'Python Patterns',
    description: 'Common Python patterns and idioms',
    level: 3,
    lessons: [
      {
        id: 'time-sleep',
        title: 'Time Sleep',
        description: 'Pause execution for seconds',
        level: 3,
        difficulty: 'easy',
        concepts: ['time', 'sleep'],
        estimatedMinutes: 4,
        problem: 'Write a function `sleep_sec(seconds)` that pauses execution for the given number of seconds.',
        starterCode: `import ___
def sleep_sec(seconds):
    ___.___(seconds)

sleep_sec(0.1)
print("done")`,
        solution: `import time
def sleep_sec(seconds):
    time.sleep(seconds)

sleep_sec(0.1)
print("done")`,
        hints: ['Use time.sleep(seconds)'],
        tips: ['time.sleep blocks the current thread'],
        testCases: [
          { input: 'sleep_sec(0)', expected: 'null' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'sleep', message: 'Use time.sleep' }],
      },
      { id: 'map-list', title: 'Map List', description: 'Apply function to each element', level: 3, difficulty: 'easy', concepts: ['list', 'map'], estimatedMinutes: 4, problem: 'Write `map_list(arr, fn)` that returns [fn(x) for each x in arr].', starterCode: `def map_list(arr, fn):
    return [___(x) for x in arr]

print(map_list([1,2,3], lambda x: x*2))`, solution: `def map_list(arr, fn):
    return [fn(x) for x in arr]

print(map_list([1,2,3], lambda x: x*2))`, hints: ['Use list comprehension [fn(x) for x in arr]'], tips: ['Built-in map(fn, arr) does this'], testCases: [{ input: 'map_list([1,2], lambda x: x+1)', expected: '[2, 3]' }], validation: [{ type: 'pattern', target: 'solution.py', value: 'def', message: 'Define function' }] },
      { id: 'first-item', title: 'First Item', description: 'Get first element of list', level: 3, difficulty: 'easy', concepts: ['list', 'index'], estimatedMinutes: 3, problem: 'Write `first(arr)` that returns the first element or None if empty.', starterCode: `def first(arr):
    return arr[___] if arr else None

print(first([1,2,3]))`, solution: `def first(arr):
    return arr[0] if arr else None

print(first([1,2,3]))`, hints: ['Check if arr is non-empty, return arr[0]'], tips: ['arr[0] raises if empty - guard with "if arr"'], testCases: [{ input: 'first([1,2,3])', expected: '1' }, { input: 'first([])', expected: 'null' }], validation: [{ type: 'contains', target: 'solution.py', value: 'return', message: 'Must return' }] },
      { id: 'enumerate-list', title: 'Enumerate List', description: 'Get index and value pairs', level: 3, difficulty: 'easy', concepts: ['enumerate', 'loop'], estimatedMinutes: 4, problem: 'Write `enumerate_list(arr)` that returns [(0, arr[0]), (1, arr[1]), ...].', starterCode: `def enumerate_list(arr):
    return list(___(arr))

print(enumerate_list(["a","b"]))`, solution: `def enumerate_list(arr):
    return list(enumerate(arr))

print(enumerate_list(["a","b"]))`, hints: ['Use built-in enumerate(arr)'], tips: ['enumerate returns (index, value) tuples'], testCases: [{ input: 'enumerate_list(["x"])', expected: '[[0, "x"]]' }], validation: [{ type: 'pattern', target: 'solution.py', value: 'enumerate', message: 'Use enumerate' }] },
      { id: 'any-all', title: 'Any and All', description: 'Check if any or all match', level: 3, difficulty: 'easy', concepts: ['any', 'all'], estimatedMinutes: 4, problem: 'Write `any_match(arr, pred)` and `all_match(arr, pred)` using built-in any/all.', starterCode: `def any_match(arr, pred):
    return ___(pred(x) for x in arr)

def all_match(arr, pred):
    return ___(pred(x) for x in arr)

print(any_match([1,2,3], lambda x: x > 2))`, solution: `def any_match(arr, pred):
    return any(pred(x) for x in arr)

def all_match(arr, pred):
    return all(pred(x) for x in arr)

print(any_match([1,2,3], lambda x: x > 2))`, hints: ['any(iterable) and all(iterable)'], tips: ['Use generator expression for lazy evaluation'], testCases: [{ input: 'any_match([1,2,3], lambda x: x > 2)', expected: 'true' }, { input: 'all_match([2,4], lambda x: x % 2 == 0)', expected: 'true' }], validation: [{ type: 'pattern', target: 'solution.py', value: 'any', message: 'Use any' }] },
      { id: 'min-max', title: 'Min and Max', description: 'Find min/max of list', level: 3, difficulty: 'easy', concepts: ['min', 'max'], estimatedMinutes: 3, problem: 'Write `min_of(arr)` and `max_of(arr)` that return min and max.', starterCode: `def min_of(arr):
    return ___(arr) if arr else None

def max_of(arr):
    return ___(arr) if arr else None

print(min_of([3,1,2]))`, solution: `def min_of(arr):
    return min(arr) if arr else None

def max_of(arr):
    return max(arr) if arr else None

print(min_of([3,1,2]))`, hints: ['Use built-in min() and max()'], tips: ['Handle empty list - return None'], testCases: [{ input: 'min_of([3,1,2])', expected: '1' }, { input: 'max_of([3,1,2])', expected: '3' }], validation: [{ type: 'pattern', target: 'solution.py', value: 'min', message: 'Use min' }] },
      { id: 'reversed-list', title: 'Reversed List', description: 'Return reversed copy', level: 3, difficulty: 'easy', concepts: ['reversed', 'list'], estimatedMinutes: 3, problem: 'Write `reversed_list(arr)` that returns a new list in reverse order.', starterCode: `def reversed_list(arr):
    return list(___(arr))

print(reversed_list([1,2,3]))`, solution: `def reversed_list(arr):
    return list(reversed(arr))

print(reversed_list([1,2,3]))`, hints: ['Use reversed(arr) then list()'], tips: ['reversed returns iterator, list() converts to list'], testCases: [{ input: 'reversed_list([1,2,3])', expected: '[3, 2, 1]' }], validation: [{ type: 'pattern', target: 'solution.py', value: 'reversed', message: 'Use reversed' }] },
      { id: 'sorted-list', title: 'Sorted List', description: 'Return sorted copy', level: 3, difficulty: 'easy', concepts: ['sorted'], estimatedMinutes: 3, problem: 'Write `sorted_list(arr)` that returns a new sorted list.', starterCode: `def sorted_list(arr):
    return ___(arr)

print(sorted_list([3,1,2]))`, solution: `def sorted_list(arr):
    return sorted(arr)

print(sorted_list([3,1,2]))`, hints: ['Use built-in sorted(arr)'], tips: ['sorted returns new list, .sort() mutates in place'], testCases: [{ input: 'sorted_list([3,1,2])', expected: '[1, 2, 3]' }], validation: [{ type: 'pattern', target: 'solution.py', value: 'sorted', message: 'Use sorted' }] },
      { id: 'zip-lists', title: 'Zip Lists', description: 'Combine two lists pairwise', level: 3, difficulty: 'easy', concepts: ['zip'], estimatedMinutes: 4, problem: 'Write `zip_lists(a, b)` that returns [(a[0],b[0]), (a[1],b[1]), ...].', starterCode: `def zip_lists(a, b):
    return list(___(a, b))

print(zip_lists([1,2], ["a","b"]))`, solution: `def zip_lists(a, b):
    return list(zip(a, b))

print(zip_lists([1,2], ["a","b"]))`, hints: ['Use built-in zip(a, b)'], tips: ['zip stops at shortest list'], testCases: [{ input: 'zip_lists([1,2], ["a","b"])', expected: '[[1, "a"], [2, "b"]]' }], validation: [{ type: 'pattern', target: 'solution.py', value: 'zip', message: 'Use zip' }] },
      { id: 'dict-from-pairs', title: 'Dict From Pairs', description: 'Build dict from key-value pairs', level: 3, difficulty: 'easy', concepts: ['dict'], estimatedMinutes: 4, problem: 'Write `dict_from_pairs(pairs)` that converts [(k,v),...] to {k:v,...}.', starterCode: `def dict_from_pairs(pairs):
    return ___(pairs)

print(dict_from_pairs([("a",1), ("b",2)]))`, solution: `def dict_from_pairs(pairs):
    return dict(pairs)

print(dict_from_pairs([("a",1), ("b",2)]))`, hints: ['dict() accepts iterable of (k,v) pairs'], tips: ['dict([("a",1), ("b",2)]) works directly'], testCases: [{ input: 'dict_from_pairs([("x",1)])', expected: '{"x": 1}' }], validation: [{ type: 'pattern', target: 'solution.py', value: 'dict', message: 'Use dict' }] },
      { id: 'default-get', title: 'Default Get', description: 'Get dict value with default', level: 3, difficulty: 'easy', concepts: ['dict', 'get'], estimatedMinutes: 3, problem: 'Write `safe_get(d, key, default=None)` that returns d[key] or default.', starterCode: `def safe_get(d, key, default=None):
    return d.___(key, default)

print(safe_get({"a":1}, "a"))
print(safe_get({"a":1}, "b", 0))`, solution: `def safe_get(d, key, default=None):
    return d.get(key, default)

print(safe_get({"a":1}, "a"))
print(safe_get({"a":1}, "b", 0))`, hints: ['Use dict.get(key, default)'], tips: ['get avoids KeyError for missing keys'], testCases: [{ input: 'safe_get({"a":1}, "a")', expected: '1' }, { input: 'safe_get({}, "x", 42)', expected: '42' }], validation: [{ type: 'pattern', target: 'solution.py', value: 'get', message: 'Use get' }] },
      { id: 'join-strings', title: 'Join Strings', description: 'Join list of strings', level: 3, difficulty: 'easy', concepts: ['str', 'join'], estimatedMinutes: 3, problem: 'Write `join_strings(sep, parts)` that joins parts with sep.', starterCode: `def join_strings(sep, parts):
    return sep.___(parts)

print(join_strings("-", ["a","b","c"]))`, solution: `def join_strings(sep, parts):
    return sep.join(parts)

print(join_strings("-", ["a","b","c"]))`, hints: ['Use str.join(iterable) - sep.join(parts)'], tips: ['" ".join(["a","b"]) gives "a b"'], testCases: [{ input: 'join_strings("-", ["a","b"])', expected: '"a-b"' }], validation: [{ type: 'pattern', target: 'solution.py', value: 'join', message: 'Use join' }] },
      { id: 'split-string', title: 'Split String', description: 'Split string into list', level: 3, difficulty: 'easy', concepts: ['str', 'split'], estimatedMinutes: 3, problem: 'Write `split_string(s, sep=" ")` that splits s by sep.', starterCode: `def split_string(s, sep=" "):
    return s.___(sep)

print(split_string("a b c"))`, solution: `def split_string(s, sep=" "):
    return s.split(sep)

print(split_string("a b c"))`, hints: ['Use str.split(sep)'], tips: ['split() with no arg splits on whitespace'], testCases: [{ input: 'split_string("a-b-c", "-")', expected: '["a", "b", "c"]' }], validation: [{ type: 'pattern', target: 'solution.py', value: 'split', message: 'Use split' }] },
      { id: 'strip-string', title: 'Strip String', description: 'Remove leading/trailing whitespace', level: 3, difficulty: 'easy', concepts: ['str', 'strip'], estimatedMinutes: 3, problem: 'Write `strip_string(s)` that removes leading and trailing whitespace.', starterCode: `def strip_string(s):
    return s.___()

print(strip_string("  hello  "))`, solution: `def strip_string(s):
    return s.strip()

print(strip_string("  hello  "))`, hints: ['Use str.strip()'], tips: ['strip() removes spaces, tabs, newlines'], testCases: [{ input: 'strip_string("  x  ")', expected: '"x"' }], validation: [{ type: 'pattern', target: 'solution.py', value: 'strip', message: 'Use strip' }] },
    ],
  },
  {
    id: 'algorithm-patterns',
    title: 'Algorithm Patterns',
    description: 'Classic algorithm implementations',
    level: 4,
    lessons: [
      {
        id: 'linear-search',
        title: 'Linear Search',
        description: 'Find index of element in array',
        level: 4,
        difficulty: 'easy',
        concepts: ['Array', 'loop'],
        estimatedMinutes: 4,
        problem: 'Write a function `linear_search(arr, target)` that returns index of target or -1.',
        starterCode: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return ___

print(linear_search([1,2,3], 2))`,
        solution: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1

print(linear_search([1,2,3], 2))`,
        hints: ['Loop through indices, return when found'],
        tips: ['arr.index(x) does this natively'],
        testCases: [
          { input: 'linear_search([1,2,3], 2)', expected: '1' },
          { input: 'linear_search([1,2,3], 5)', expected: '-1' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'for', message: 'Use loop' }],
      },
      {
        id: 'factorial',
        title: 'Factorial',
        description: 'Compute factorial of n',
        level: 4,
        difficulty: 'easy',
        concepts: ['Recursion', 'Number'],
        estimatedMinutes: 5,
        problem: 'Write a function `factorial(n)` that returns n! (n * (n-1) * ... * 1).',
        starterCode: `def factorial(n):
    if n <= 1:
        return 1
    return n * ___(n - 1)  # factorial

print(factorial(5))`,
        solution: `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))`,
        hints: ['Base case: n<=1 return 1', 'Recursive: n * factorial(n-1)'],
        tips: ['Can also use a loop'],
        testCases: [
          { input: 'factorial(5)', expected: '120' },
          { input: 'factorial(0)', expected: '1' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'factorial', message: 'Use recursion' }],
      },
      {
        id: 'fibonacci',
        title: 'Fibonacci',
        description: 'Compute nth Fibonacci number',
        level: 4,
        difficulty: 'easy',
        concepts: ['Recursion', 'Number'],
        estimatedMinutes: 5,
        problem: 'Write a function `fib(n)` that returns the nth Fibonacci number (fib(0)=0, fib(1)=1).',
        starterCode: `def fib(n):
    if n <= 1:
        return n
    return ___(n-1) + fib(n-2)  # fib

print(fib(6))`,
        solution: `def fib(n):
    if n <= 1:
        return n
    return fib(n-1) + fib(n-2)

print(fib(6))`,
        hints: ['Base: fib(0)=0, fib(1)=1', 'Recursive: fib(n-1)+fib(n-2)'],
        tips: ['Memoize for large n'],
        testCases: [
          { input: 'fib(6)', expected: '8' },
          { input: 'fib(0)', expected: '0' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'fib', message: 'Use recursion' }],
      },
      {
        id: 'bubble-sort',
        title: 'Bubble Sort',
        description: 'Sort array with bubble sort',
        level: 4,
        difficulty: 'medium',
        concepts: ['Array', 'loop', 'swap'],
        estimatedMinutes: 8,
        problem: 'Write a function `bubble_sort(arr)` that sorts the list in place using bubble sort.',
        starterCode: `def bubble_sort(arr):
    for i in range(len(arr)):
        for j in range(len(arr) - 1 - i):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j+1] = arr[j+1], arr[___]  # j
    return arr

print(bubble_sort([3,1,2]))`,
        solution: `def bubble_sort(arr):
    for i in range(len(arr)):
        for j in range(len(arr) - 1 - i):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]
    return arr

print(bubble_sort([3,1,2]))`,
        hints: ['Nested loops, swap adjacent if out of order'],
        tips: ['O(n^2) - use sorted() in practice'],
        testCases: [
          { input: '",".join(map(str, bubble_sort([3,1,2])))', expected: '"1,2,3"' },
          { input: '",".join(map(str, bubble_sort([1])))', expected: '"1"' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'for', message: 'Use loops' }],
      },
      {
        id: 'palindrome',
        title: 'Palindrome',
        description: 'Check if string is palindrome',
        level: 4,
        difficulty: 'easy',
        concepts: ['String', 'reverse'],
        estimatedMinutes: 4,
        problem: 'Write a function `is_palindrome(s)` that returns True if s reads same forwards and backwards.',
        starterCode: `import re

def is_palindrome(s):
    cleaned = re.sub(r'[^a-z0-9]', '', s.lower())
    return cleaned == cleaned[___]  # ::-1

print(is_palindrome("racecar"))`,
        solution: `import re

def is_palindrome(s):
    cleaned = re.sub(r'[^a-z0-9]', '', s.lower())
    return cleaned == cleaned[::-1]

print(is_palindrome("racecar"))`,
        hints: ['Clean string, compare with reversed'],
        tips: ['s[::-1] reverses the string'],
        testCases: [
          { input: 'is_palindrome("racecar")', expected: 'true' },
          { input: 'is_palindrome("hello")', expected: 'false' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: '::-1', message: 'Use slice to reverse' }],
      },
      {
        id: 'gcd',
        title: 'GCD',
        description: 'Greatest common divisor',
        level: 4,
        difficulty: 'easy',
        concepts: ['Number', 'Euclidean algorithm'],
        estimatedMinutes: 5,
        problem: 'Write a function `gcd(a, b)` that returns the greatest common divisor using Euclidean algorithm.',
        starterCode: `def gcd(a, b):
    while b != 0:
        a, b = b, a ___ b  # %
    return a

print(gcd(48, 18))`,
        solution: `def gcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a

print(gcd(48, 18))`,
        hints: ['Euclidean: gcd(a,b) = gcd(b, a%b) until b=0'],
        tips: ['math.gcd is built-in'],
        testCases: [
          { input: 'gcd(48, 18)', expected: '6' },
          { input: 'gcd(7, 5)', expected: '1' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: '%', message: 'Use modulo' }],
      },
      {
        id: 'is-prime',
        title: 'Is Prime',
        description: 'Check if number is prime',
        level: 4,
        difficulty: 'easy',
        concepts: ['Number', 'loop'],
        estimatedMinutes: 5,
        problem: 'Write a function `is_prime(n)` that returns True if n is prime.',
        starterCode: `import math

def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(math.___(n)) + 1):  # sqrt
        if n % i == 0:
            return False
    return True

print(is_prime(7))`,
        solution: `import math

def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(math.sqrt(n)) + 1):
        if n % i == 0:
            return False
    return True

print(is_prime(7))`,
        hints: ['Check divisors from 2 to sqrt(n)'],
        tips: ['Only need to check up to sqrt(n)'],
        testCases: [
          { input: 'is_prime(7)', expected: 'true' },
          { input: 'is_prime(4)', expected: 'false' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'sqrt', message: 'Use math.sqrt' }],
      },
      {
        id: 'fizzbuzz',
        title: 'FizzBuzz',
        description: 'Classic FizzBuzz',
        level: 4,
        difficulty: 'easy',
        concepts: ['loop', 'modulo', 'String'],
        estimatedMinutes: 5,
        problem: 'Write a function `fizz_buzz(n)` that returns list 1..n: "Fizz" if div by 3, "Buzz" if div by 5, "FizzBuzz" if both.',
        starterCode: `def fizz_buzz(n):
    out = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            out.append("FizzBuzz")
        elif i % 3 == 0:
            out.append("Fizz")
        elif i % 5 == 0:
            out.append("Buzz")
        else:
            out.append(___)  # i
    return out

print(fizz_buzz(15))`,
        solution: `def fizz_buzz(n):
    out = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            out.append("FizzBuzz")
        elif i % 3 == 0:
            out.append("Fizz")
        elif i % 5 == 0:
            out.append("Buzz")
        else:
            out.append(i)
    return out

print(fizz_buzz(15))`,
        hints: ['Check 15 first, then 3, then 5'],
        tips: ['Classic interview question'],
        testCases: [
          { input: 'fizz_buzz(5)[2]', expected: '"Fizz"' },
          { input: 'fizz_buzz(15)[14]', expected: '"FizzBuzz"' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: '%', message: 'Use modulo' }],
      },
      {
        id: 'two-sum',
        title: 'Two Sum',
        description: 'Find two numbers that add to target',
        level: 4,
        difficulty: 'medium',
        concepts: ['Array', 'Map', 'hash'],
        estimatedMinutes: 8,
        problem: 'Write a function `two_sum(arr, target)` that returns [i, j] where arr[i] + arr[j] == target.',
        starterCode: `def two_sum(arr, target):
    seen = {}
    for i in range(len(arr)):
        need = target - arr[i]
        if need ___ seen:
            return [seen[need], i]  # in
        seen[arr[i]] = i
    return []

print(two_sum([2,7,11,15], 9))`,
        solution: `def two_sum(arr, target):
    seen = {}
    for i in range(len(arr)):
        need = target - arr[i]
        if need in seen:
            return [seen[need], i]
        seen[arr[i]] = i
    return []

print(two_sum([2,7,11,15], 9))`,
        hints: ['For each num, check if (target - num) was seen', 'Store num -> index in dict'],
        tips: ['One pass O(n) with hash map'],
        testCases: [
          { input: '",".join(map(str, two_sum([2,7,11,15],9)))', expected: '"0,1"' },
          { input: 'len(two_sum([1,2],4))', expected: '0' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'in', message: 'Use dict for lookup' }],
      },
      {
        id: 'clamp',
        title: 'Clamp',
        description: 'Clamp number to range',
        level: 4,
        difficulty: 'easy',
        concepts: ['Number', 'Math'],
        estimatedMinutes: 4,
        problem: 'Write a function `clamp(n, min_val, max_val)` that returns n clamped between min_val and max_val.',
        starterCode: `def clamp(n, min_val, max_val):
    return ___(max_val, ___(min_val, n))  # min, max

print(clamp(10, 0, 5))`,
        solution: `def clamp(n, min_val, max_val):
    return min(max_val, max(min_val, n))

print(clamp(10, 0, 5))`,
        hints: ['max(min_val, n) ensures >= min_val', 'min(max_val, ...) ensures <= max_val'],
        tips: ['Common in UI (scroll, drag bounds)'],
        testCases: [
          { input: 'clamp(10, 0, 5)', expected: '5' },
          { input: 'clamp(-5, 0, 5)', expected: '0' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'min', message: 'Use min/max' }],
      },
      {
        id: 'range',
        title: 'Range',
        description: 'Create array of numbers',
        level: 4,
        difficulty: 'easy',
        concepts: ['Array', 'loop'],
        estimatedMinutes: 4,
        problem: 'Write a function `range_list(start, end)` that returns [start, start+1, ..., end-1]. (Avoid name clash with built-in range)',
        starterCode: `def range_list(start, end):
    return list(___(start, end))  # range

print(range_list(1, 5))`,
        solution: `def range_list(start, end):
    return list(range(start, end))

print(range_list(1, 5))`,
        hints: ['Built-in range(start, end) gives start to end-1'],
        tips: ['list(range(...)) converts to list'],
        testCases: [
          { input: '",".join(map(str, range_list(1,5)))', expected: '"1,2,3,4"' },
          { input: 'len(range_list(0,3))', expected: '3' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'range', message: 'Use range' }],
      },
      {
        id: 'flatten-once',
        title: 'Flatten Once',
        description: 'Flatten one level of nested array',
        level: 4,
        difficulty: 'easy',
        concepts: ['Array', 'concat', 'spread'],
        estimatedMinutes: 4,
        problem: 'Write a function `flatten_once(arr)` that flattens one level: [[1,2],[3]] -> [1,2,3].',
        starterCode: `def flatten_once(arr):
    result = []
    for sub in arr:
        result.___(sub)  # extend
    return result

print(flatten_once([[1,2],[3]]))`,
        solution: `def flatten_once(arr):
    result = []
    for sub in arr:
        result.extend(sub)
    return result

print(flatten_once([[1,2],[3]]))`,
        hints: ['extend adds all elements of sub to result'],
        tips: ['sum(arr, []) also works'],
        testCases: [
          { input: '",".join(map(str, flatten_once([[1,2],[3]])))', expected: '"1,2,3"' },
          { input: 'len(flatten_once([[1]]))', expected: '1' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'extend', message: 'Use extend' }],
      },
      {
        id: 'zip',
        title: 'Zip',
        description: 'Combine two arrays into pairs',
        level: 4,
        difficulty: 'easy',
        concepts: ['Array', 'map'],
        estimatedMinutes: 4,
        problem: 'Write a function `zip_lists(a, b)` that returns [[a[0],b[0]], [a[1],b[1]], ...]. (Avoid name clash with built-in zip)',
        starterCode: `def zip_lists(a, b):
    return [[a[i], b[i]] for i in range(___(len(a), len(b)))]  # min

print(zip_lists([1,2], ["a","b"]))`,
        solution: `def zip_lists(a, b):
    return [[a[i], b[i]] for i in range(min(len(a), len(b)))]

print(zip_lists([1,2], ["a","b"]))`,
        hints: ['Use min(len(a), len(b)) for range'],
        tips: ['Built-in zip(a, b) does this'],
        testCases: [
          { input: '",".join(map(str, zip_lists([1,2],["a","b"])[0]))', expected: '"1,a"' },
          { input: 'len(zip_lists([1],["x","y"]))', expected: '1' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'min', message: 'Use min for length' }],
      },
      {
        id: 'partition',
        title: 'Partition',
        description: 'Split array by predicate',
        level: 4,
        difficulty: 'medium',
        concepts: ['Array', 'reduce'],
        estimatedMinutes: 6,
        problem: 'Write a function `partition(arr, fn)` that returns [pass, fail] where pass has fn true, fail has fn false.',
        starterCode: `def partition(arr, fn):
    pass_list, fail_list = [], []
    for x in arr:
        (pass_list if fn(x) else fail_list).___(x)  # append
    return [pass_list, fail_list]

print(partition([1,2,3,4], lambda x: x % 2 == 0))`,
        solution: `def partition(arr, fn):
    pass_list, fail_list = [], []
    for x in arr:
        (pass_list if fn(x) else fail_list).append(x)
    return [pass_list, fail_list]

print(partition([1,2,3,4], lambda x: x % 2 == 0))`,
        hints: ['Append to pass_list or fail_list based on fn(x)'],
        tips: ['Similar to filter but keeps both groups'],
        testCases: [
          { input: '",".join(map(str, partition([1,2,3,4],lambda x:x%2==0)[0]))', expected: '"2,4"' },
          { input: '",".join(map(str, partition([1,2,3,4],lambda x:x%2==0)[1]))', expected: '"1,3"' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'append', message: 'Use append' }],
      },
      {
        id: 'uniq-by',
        title: 'Uniq By',
        description: 'Unique by key function',
        level: 4,
        difficulty: 'medium',
        concepts: ['Array', 'Set', 'map'],
        estimatedMinutes: 6,
        problem: 'Write a function `uniq_by(arr, key_fn)` that returns unique elements by key_fn (first occurrence wins).',
        starterCode: `def uniq_by(arr, key_fn):
    seen = set()
    result = []
    for x in arr:
        k = key_fn(x)
        if k ___ in seen:  # not
            seen.___(k)  # add
            result.append(x)
    return result

print(uniq_by([{"a":1},{"a":2},{"a":1}], lambda x: x["a"]))`,
        solution: `def uniq_by(arr, key_fn):
    seen = set()
    result = []
    for x in arr:
        k = key_fn(x)
        if k not in seen:
            seen.add(k)
            result.append(x)
    return result

print(uniq_by([{"a":1},{"a":2},{"a":1}], lambda x: x["a"]))`,
        hints: ['Use set to track seen keys', 'Append only first occurrence'],
        tips: ['Similar to dict.fromkeys but with key function'],
        testCases: [
          { input: 'len(uniq_by([{"a":1},{"a":2},{"a":1}],lambda x:x["a"]))', expected: '2' },
          { input: '",".join(map(str, uniq_by([1,2,1],lambda x:x)))', expected: '"1,2"' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'set', message: 'Use set' }],
      },
      {
        id: 'sort-by',
        title: 'Sort By',
        description: 'Sort array by key function',
        level: 4,
        difficulty: 'easy',
        concepts: ['Array', 'sort'],
        estimatedMinutes: 4,
        problem: 'Write a function `sort_by(arr, key_fn)` that sorts by key_fn result ascending.',
        starterCode: `def sort_by(arr, key_fn):
    return sorted(arr, key=___)

print(sort_by([{"n":2},{"n":1}], lambda x: x["n"]))`,
        solution: `def sort_by(arr, key_fn):
    return sorted(arr, key=key_fn)

print(sort_by([{"n":2},{"n":1}], lambda x: x["n"]))`,
        hints: ['sorted(arr, key=fn) sorts by key function'],
        tips: ['sorted returns new list, does not mutate'],
        testCases: [
          { input: 'sort_by([{"n":2},{"n":1}],lambda x:x["n"])[0]["n"]', expected: '1' },
          { input: '",".join(map(str, sort_by([3,1,2],lambda x:x)))', expected: '"1,2,3"' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'sorted', message: 'Use sorted' }],
      },
      {
        id: 'take',
        title: 'Take',
        description: 'Take first n elements',
        level: 4,
        difficulty: 'easy',
        concepts: ['Array', 'slice'],
        estimatedMinutes: 3,
        problem: 'Write a function `take(arr, n)` that returns the first n elements.',
        starterCode: `def take(arr, n):
    return arr[:___]  # n

print(take([1,2,3,4], 2))`,
        solution: `def take(arr, n):
    return arr[:n]

print(take([1,2,3,4], 2))`,
        hints: ['arr[:n] gets first n'],
        tips: ['Slicing is non-destructive'],
        testCases: [
          { input: '",".join(map(str, take([1,2,3,4],2)))', expected: '"1,2"' },
          { input: 'len(take([1],5))', expected: '1' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: '[:', message: 'Use slice' }],
      },
    ],
  },
  {
    id: 'advanced-patterns',
    title: 'Advanced Patterns',
    description: 'Production-ready patterns and utilities',
    level: 5,
    lessons: [
      {
        id: 'compose',
        title: 'Compose',
        description: 'Compose functions right to left',
        level: 5,
        difficulty: 'medium',
        concepts: ['Function', 'reduce'],
        estimatedMinutes: 6,
        problem: 'Write a function `compose(...fns)` that returns a function: compose(f,g)(x) = f(g(x)).',
        starterCode: `function compose(...fns) {
  return (x) => fns.___(___((acc, fn) => fn(acc), x));  // reduceRight, (acc, fn) => fn(acc)
}

const add1 = x => x+1;
const double = x => x*2;
print(compose(add1, double)(5));`,
        solution: `function compose(...fns) {
  return (x) => fns.reduceRight((acc, fn) => fn(acc), x);
}

const add1 = x => x+1;
const double = x => x*2;
print(compose(add1, double)(5));`,
        hints: ['reduceRight applies rightmost first'],
        tips: ['pipe = reduce (left to right)'],
        testCases: [
          { input: 'compose(x=>x+1,x=>x*2)(5)', expected: '11' },
          { input: 'compose(x=>x)(1)', expected: '1' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'reduceRight', message: 'Use reduceRight' }],
      },
      {
        id: 'curry',
        title: 'Curry',
        description: 'Curry a function',
        level: 5,
        difficulty: 'hard',
        concepts: ['Function', 'closure'],
        estimatedMinutes: 10,
        problem: 'Write a function `curry(fn)` that curries a 2-arg function: curry(f)(a)(b) = f(a,b).',
        starterCode: `function curry(fn) {
  return (a) => (b) => ___(a, b);  // fn
}

const add = (a,b) => a+b;
print(curry(add)(1)(2));`,
        solution: `function curry(fn) {
  return (a) => (b) => fn(a, b);
}

const add = (a,b) => a+b;
print(curry(add)(1)(2));`,
        hints: ['Return function that returns function that calls fn'],
        tips: ['General curry needs to handle n args'],
        testCases: [
          { input: 'curry((a,b)=>a+b)(1)(2)', expected: '3' },
          { input: 'curry((a,b)=>a-b)(10)(3)', expected: '7' },
        ],
        validation: [{ type: 'contains', target: 'solution.py', value: 'return', message: 'Must return functions' }],
      },
      {
        id: 'lru-cache',
        title: 'LRU Cache',
        description: 'Simple LRU cache',
        level: 5,
        difficulty: 'hard',
        concepts: ['Map', 'Cache', 'LRU'],
        estimatedMinutes: 12,
        problem: 'Write a function `createLRU(max)` that returns {get, set} with max-size LRU eviction.',
        starterCode: `function createLRU(max) {
  const cache = new Map();
  return {
    get(k) { if (!cache.has(k)) return undefined; const v = cache.get(k); cache.delete(k); cache.set(k,v); return v; },
    set(k, v) { cache.delete(k); cache.set(k,v); if (cache.size > ___) cache.delete(cache.___().next().value); }  // max, keys
  };
}

const c = createLRU(2);
c.set("a",1); c.set("b",2); c.set("c",3);
print(c.get("a"));`,
        solution: `function createLRU(max) {
  const cache = new Map();
  return {
    get(k) { if (!cache.has(k)) return undefined; const v = cache.get(k); cache.delete(k); cache.set(k,v); return v; },
    set(k, v) { cache.delete(k); cache.set(k,v); if (cache.size > max) cache.delete(cache.keys().next().value); }
  };
}

const c = createLRU(2);
c.set("a",1); c.set("b",2); c.set("c",3);
print(c.get("a"));`,
        hints: ['Map maintains insertion order', 'Delete then set moves to end', 'Evict first key when over max'],
        tips: ['Map.keys().next().value is oldest'],
        testCases: [
          { input: 'const c=createLRU(2); c.set("a",1); c.set("b",2); c.get("a")', expected: '1' },
          { input: 'const c=createLRU(2); c.set("a",1); c.set("b",2); c.set("c",3); c.get("a")', expected: 'undefined' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'Map', message: 'Use Map' }],
      },
      {
        id: 'observable-simple',
        title: 'Observable Simple',
        description: 'Simple subscribe/emit pattern',
        level: 5,
        difficulty: 'medium',
        concepts: ['Array', 'closure'],
        estimatedMinutes: 8,
        problem: 'Write a function `createObservable()` that returns { subscribe(cb), emit(value) }.',
        starterCode: `function createObservable() {
  const listeners = [];
  return {
    subscribe(cb) { listeners.___(cb); return () => listeners.splice(listeners.indexOf(cb), 1); },  // push
    emit(v) { listeners.forEach(cb => cb(v)); }
  };
}

const o = createObservable();
o.subscribe(console.log);
o.emit(1);`,
        solution: `function createObservable() {
  const listeners = [];
  return {
    subscribe(cb) { listeners.push(cb); return () => listeners.splice(listeners.indexOf(cb), 1); },
    emit(v) { listeners.forEach(cb => cb(v)); }
  };
}

const o = createObservable();
o.subscribe(console.log);
o.emit(1);`,
        hints: ['Store callbacks in array', 'emit calls each callback'],
        tips: ['Return unsubscribe function from subscribe'],
        testCases: [
          { input: 'const o=createObservable(); let x; o.subscribe(v=>x=v); o.emit(5); x', expected: '5' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'subscribe', message: 'Implement subscribe' }],
      },
      {
        id: 'queue-simple',
        title: 'Queue Simple',
        description: 'FIFO queue',
        level: 5,
        difficulty: 'easy',
        concepts: ['Array', 'Queue'],
        estimatedMinutes: 5,
        problem: 'Write a function `create_queue()` that returns an object with enqueue, dequeue, size using a list.',
        starterCode: `def create_queue():
    arr = []
    def enqueue(x):
        arr.___(x)  # append
    def dequeue():
        return arr.___(0) if arr else None  # pop
    def size():
        return len(arr)
    return type('Q', (), {'enqueue': lambda s,x: enqueue(x), 'dequeue': dequeue, 'size': size})()

q = create_queue()
q.enqueue(1); q.enqueue(2)
print(q.dequeue())`,
        solution: `def create_queue():
    arr = []
    class Q:
        def enqueue(self, x): arr.append(x)
        def dequeue(self): return arr.pop(0) if arr else None
        def size(self): return len(arr)
    return Q()

q = create_queue()
q.enqueue(1); q.enqueue(2)
print(q.dequeue())`,
        hints: ['append for enqueue, pop(0) for dequeue'],
        tips: ['pop(0) is O(n) - use collections.deque for production'],
        testCases: [
          { input: 'q=create_queue(); q.enqueue(1); q.enqueue(2); q.dequeue()', expected: '1' },
          { input: 'q=create_queue(); q.enqueue(1); q.dequeue(); q.dequeue()', expected: 'null' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'append', message: 'Use append' }],
      },
      {
        id: 'stack-simple',
        title: 'Stack Simple',
        description: 'LIFO stack',
        level: 5,
        difficulty: 'easy',
        concepts: ['Array', 'Stack'],
        estimatedMinutes: 5,
        problem: 'Write a function `createStack()` that returns { push, pop, peek, size }.',
        starterCode: `function createStack() {
  const arr = [];
  return {
    push(x) { arr.___(x); },  // push
    pop() { return arr.___(); },  // pop
    peek() { return arr[arr.length - 1]; },
    get size() { return arr.length; }
  };
}

const s = createStack();
s.push(1); s.push(2);
print(s.pop());`,
        solution: `function createStack() {
  const arr = [];
  return {
    push(x) { arr.push(x); },
    pop() { return arr.pop(); },
    peek() { return arr[arr.length - 1]; },
    size: () => arr.length
  };
}

const s = createStack();
s.push(1); s.push(2);
print(s.pop());`,
        hints: ['push/pop from end of array'],
        tips: ['Array is a natural stack'],
        testCases: [
          { input: 'const s=createStack(); s.push(1); s.push(2); s.pop()', expected: '2' },
          { input: 'const s=createStack(); s.push(5); s.peek()', expected: '5' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'pop', message: 'Use pop' }],
      },
      {
        id: 'pipe',
        title: 'Pipe',
        description: 'Pipe functions left to right',
        level: 5,
        difficulty: 'medium',
        concepts: ['Function', 'reduce'],
        estimatedMinutes: 6,
        problem: 'Write a function `pipe(...fns)` that returns a function: pipe(f,g)(x) = g(f(x)).',
        starterCode: `function pipe(...fns) {
  return (x) => fns.___((acc, fn) => fn(acc), x);  // reduce
}

print(pipe(x=>x+1, x=>x*2)(5));`,
        solution: `function pipe(...fns) {
  return (x) => fns.reduce((acc, fn) => fn(acc), x);
}

print(pipe(x=>x+1, x=>x*2)(5));`,
        hints: ['reduce applies left to right'],
        tips: ['Opposite of compose'],
        testCases: [
          { input: 'pipe(x=>x+1,x=>x*2)(5)', expected: '12' },
          { input: 'pipe(x=>x)(7)', expected: '7' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'reduce', message: 'Use reduce' }],
      },
      {
        id: 'once',
        title: 'Once',
        description: 'Call function only once',
        level: 5,
        difficulty: 'easy',
        concepts: ['Closure', 'Function'],
        estimatedMinutes: 5,
        problem: 'Write a function `once(fn)` that returns a function calling fn only on first invocation.',
        starterCode: `function once(fn) {
  let called = false;
  let result;
  return function(...args) {
    if (!___) { called = true; result = fn.apply(this, args); }  // called
    return result;
  };
}

const o = once(() => 1);
print(o()); print(o());`,
        solution: `function once(fn) {
  let called = false;
  let result;
  return function(...args) {
    if (!called) { called = true; result = fn.apply(this, args); }
    return result;
  };
}

const o = once(() => 1);
print(o()); print(o());`,
        hints: ['Track called flag, cache result'],
        tips: ['Useful for lazy init'],
        testCases: [
          { input: 'const o=once(()=>1); o(); o()', expected: '1' },
          { input: 'const o=once(()=>2); o()', expected: '2' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'called', message: 'Track call state' }],
      },
      {
        id: 'bind-args',
        title: 'Bind Args',
        description: 'Bind arguments to function',
        level: 5,
        difficulty: 'easy',
        concepts: ['Function', 'apply'],
        estimatedMinutes: 4,
        problem: 'Write a function `bindArgs(fn, ...args)` that returns a function that calls fn with args prepended.',
        starterCode: `function bindArgs(fn, ...bound) {
  return (...args) => fn.___(null, ...bound, ...args);  // apply
}

const add = (a,b) => a+b;
print(bindArgs(add, 1)(2));`,
        solution: `function bindArgs(fn, ...bound) {
  return (...args) => fn.apply(null, [...bound, ...args]);
}

const add = (a,b) => a+b;
print(bindArgs(add, 1)(2));`,
        hints: ['Return function that applies bound + args to fn'],
        tips: ['fn.bind(null, ...args) does this natively'],
        testCases: [
          { input: 'bindArgs((a,b)=>a+b,1)(2)', expected: '3' },
          { input: 'bindArgs((a,b)=>a-b,10)(3)', expected: '7' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'apply', message: 'Use apply' }],
      },
      {
        id: 'tap',
        title: 'Tap',
        description: 'Run side effect and return value',
        level: 5,
        difficulty: 'easy',
        concepts: ['Function', 'closure'],
        estimatedMinutes: 4,
        problem: 'Write a function `tap(fn)` that returns a function: call fn(x), then return x.',
        starterCode: `def tap(fn):
    def wrapper(x):
        ___(x)  # fn
        return x
    return wrapper

tap(print)(5)`,
        solution: `def tap(fn):
    def wrapper(x):
        fn(x)
        return x
    return wrapper

tap(print)(5)`,
        hints: ['Call fn with x, then return x'],
        tips: ['Useful in pipelines for debugging'],
        testCases: [
          { input: 'tap(()=>{})(42)', expected: '42' },
          { input: 'tap(x=>x)(1)', expected: '1' },
        ],
        validation: [{ type: 'contains', target: 'solution.py', value: 'return x', message: 'Return original value' }],
      },
      {
        id: 'identity',
        title: 'Identity',
        description: 'Return argument unchanged',
        level: 5,
        difficulty: 'easy',
        concepts: ['Function'],
        estimatedMinutes: 3,
        problem: 'Write a function `identity(x)` that returns x unchanged.',
        starterCode: `def identity(x):
    return ___

print(identity(5))`,
        solution: `def identity(x):
    return x

print(identity(5))`,
        hints: ['Just return x'],
        tips: ['Useful as default in many utilities'],
        testCases: [
          { input: 'identity(5)', expected: '5' },
          { input: 'identity("hello")', expected: '"hello"' },
        ],
        validation: [{ type: 'contains', target: 'solution.py', value: 'return', message: 'Must return' }],
      },
      {
        id: 'noop',
        title: 'Noop',
        description: 'No-operation function',
        level: 5,
        difficulty: 'easy',
        concepts: ['Function'],
        estimatedMinutes: 3,
        problem: 'Write a function `noop()` that does nothing (returns None).',
        starterCode: `def noop():
    ___

print(noop())`,
        solution: `def noop():
    pass

print(noop())`,
        hints: ['Empty function body'],
        tips: ['Useful as default callback'],
        testCases: [
          { input: 'noop()', expected: 'null' },
          { input: 'callable(noop)', expected: 'true' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'def noop', message: 'Define noop' }],
      },
      {
        id: 'constant',
        title: 'Constant',
        description: 'Return a constant function',
        level: 5,
        difficulty: 'easy',
        concepts: ['Function', 'closure'],
        estimatedMinutes: 3,
        problem: 'Write a function `constant(c)` that returns a function that always returns c.',
        starterCode: `def constant(c):
    return lambda: ___

print(constant(5)())`,
        solution: `def constant(c):
    return lambda: c

print(constant(5)())`,
        hints: ['Return function that returns c'],
        tips: ['Useful for default values'],
        testCases: [
          { input: 'constant(5)()', expected: '5' },
          { input: 'constant("x")()', expected: '"x"' },
        ],
        validation: [{ type: 'contains', target: 'solution.py', value: 'return', message: 'Must return function' }],
      },
      {
        id: 'negate',
        title: 'Negate',
        description: 'Negate a predicate',
        level: 5,
        difficulty: 'easy',
        concepts: ['Function'],
        estimatedMinutes: 4,
        problem: 'Write a function `negate(fn)` that returns a function: (...args) => !fn(...args).',
        starterCode: `function negate(fn) {
  return (...args) => !___(...args);  // fn
}

print(negate(x => x > 0)(5));`,
        solution: `function negate(fn) {
  return (...args) => !fn(...args);
}

print(negate(x => x > 0)(5));`,
        hints: ['Return function that calls fn and negates result'],
        tips: ['Useful with filter: arr.filter(negate(pred))'],
        testCases: [
          { input: 'negate(x=>x>0)(5)', expected: 'false' },
          { input: 'negate(x=>x>0)(-1)', expected: 'true' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: '!', message: 'Negate result' }],
      },
      {
        id: 'partial',
        title: 'Partial',
        description: 'Partially apply arguments',
        level: 5,
        difficulty: 'medium',
        concepts: ['Function', 'closure'],
        estimatedMinutes: 6,
        problem: 'Write a function `partial(fn, ...args)` that returns a function calling fn with args + more args.',
        starterCode: `function partial(fn, ...bound) {
  return (...args) => fn.___(this, ...bound, ...args);  // apply
}

const add = (a,b) => a+b;
print(partial(add, 1)(2));`,
        solution: `function partial(fn, ...bound) {
  return (...args) => fn.apply(this, [...bound, ...args]);
}

const add = (a,b) => a+b;
print(partial(add, 1)(2));`,
        hints: ['Apply bound args then new args to fn'],
        tips: ['Similar to bind but returns function'],
        testCases: [
          { input: 'partial((a,b)=>a+b,1)(2)', expected: '3' },
          { input: 'partial((a,b,c)=>a+b+c,1,2)(3)', expected: '6' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'apply', message: 'Use apply' }],
      },
      {
        id: 'try-catch-wrapper',
        title: 'Try Catch Wrapper',
        description: 'Wrap function with try/catch',
        level: 5,
        difficulty: 'medium',
        concepts: ['Function', 'try/catch'],
        estimatedMinutes: 6,
        problem: 'Write a function `tryCatch(fn, fallback)` that returns a function: calls fn, returns fallback(err) on throw.',
        starterCode: `function tryCatch(fn, fallback) {
  return (...args) => {
    try {
      return ___(...args);  // fn
    } catch (e) {
      return fallback(e);
    }
  };
}

const safe = tryCatch(() => { throw new Error("x"); }, e => e.message);
print(safe());`,
        solution: `function tryCatch(fn, fallback) {
  return (...args) => {
    try {
      return fn(...args);
    } catch (e) {
      return fallback(e);
    }
  };
}

const safe = tryCatch(() => { throw new Error("x"); }, e => e.message);
print(safe());`,
        hints: ['try fn(...args), catch and return fallback(e)'],
        tips: ['Useful for resilient wrappers'],
        testCases: [
          { input: 'tryCatch(()=>1,()=>0)()', expected: '1' },
          { input: 'tryCatch(()=>{throw 1},e=>e)()', expected: '1' },
        ],
        validation: [{ type: 'pattern', target: 'solution.py', value: 'try', message: 'Use try/catch' }],
      },
    ],
  },
  // ===== LEVEL 4: PRACTICAL / REAL-WORLD =====
  {
    id: 'json-data',
    title: 'Working with JSON',
    description: 'Parse, create, and manipulate JSON data',
    level: 4,
    lessons: [
      {
        id: 'parse-json',
        title: 'Parse JSON String',
        description: 'Parse a JSON string into a Python object',
        level: 4,
        difficulty: 'easy',
        concepts: ['JSON', 'dict', 'parsing'],
        estimatedMinutes: 5,
        problem: `You receive JSON data from an API as a string. Write \`parse_user(json_str)\` that parses the JSON and returns the user's name.`,
        starterCode: `import json

def parse_user(json_str):
    data = json.___(json_str)  # loads
    return data[___]  # "name"

print(parse_user('{"name": "Alice", "age": 30}'))
print(parse_user('{"name": "Bob", "email": "bob@test.com"}'))`,
        solution: `import json

def parse_user(json_str):
    data = json.loads(json_str)
    return data["name"]

print(parse_user('{"name": "Alice", "age": 30}'))
print(parse_user('{"name": "Bob", "email": "bob@test.com"}'))`,
        hints: [
          'json.loads() converts a JSON string to a Python dict',
          'Access dict values with data["key"]',
        ],
        tips: [
          'json.loads() = Load String, json.load() = Load File',
          'Always handle KeyError for missing fields in production',
        ],
        testCases: [
          { input: 'parse_user(\'{"name": "Alice", "age": 30}\')', expected: '"Alice"' },
          { input: 'parse_user(\'{"name": "Bob", "email": "bob@test.com"}\')', expected: '"Bob"' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'json.loads', message: 'Use json.loads to parse' },
        ],
      },
      {
        id: 'create-json',
        title: 'Create JSON Response',
        description: 'Build a JSON response object',
        level: 4,
        difficulty: 'easy',
        concepts: ['JSON', 'dict', 'serialization'],
        estimatedMinutes: 5,
        problem: `Build an API-like response. Write \`make_response(data, status)\` that returns a JSON string with format: {"status": status, "data": data, "ok": true/false}.`,
        starterCode: `import json

def make_response(data, status=200):
    response = {
        "status": ___,  # status
        "data": ___,  # data
        "ok": status < ___,  # 400
    }
    return json.___(response, indent=2)  # dumps

print(make_response({"id": 1, "name": "Alice"}))
print(make_response("Not Found", 404))`,
        solution: `import json

def make_response(data, status=200):
    response = {
        "status": status,
        "data": data,
        "ok": status < 400,
    }
    return json.dumps(response, indent=2)

print(make_response({"id": 1, "name": "Alice"}))
print(make_response("Not Found", 404))`,
        hints: [
          'json.dumps() converts a Python object to a JSON string',
          'indent=2 makes the output human-readable',
        ],
        tips: [
          'json.dumps() = Dump String, json.dump() = Dump to File',
          'Use indent for readable output, omit for compact',
        ],
        testCases: [
          { input: '"ok" in make_response({"id":1})', expected: 'true' },
          { input: '"false" in make_response("err",500)', expected: 'true' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'json.dumps', message: 'Use json.dumps' },
        ],
      },
      {
        id: 'nested-json',
        title: 'Navigate Nested JSON',
        description: 'Access deeply nested JSON structures safely',
        level: 4,
        difficulty: 'medium',
        concepts: ['JSON', 'nested dict', 'safe access'],
        estimatedMinutes: 8,
        problem: `API responses are deeply nested. Write \`safe_get(data, path, default)\` that navigates nested dicts by a dot-separated path string like "user.address.city".`,
        starterCode: `def safe_get(data, path, default=None):
    keys = path.___(".")  # split
    current = data
    for key in keys:
        if isinstance(current, ___) and key in current:  # dict
            current = current[key]
        else:
            return ___  # default
    return current

data = {"user": {"address": {"city": "Hanoi", "zip": "100000"}}}
print(safe_get(data, "user.address.city"))
print(safe_get(data, "user.phone", "N/A"))`,
        solution: `def safe_get(data, path, default=None):
    keys = path.split(".")
    current = data
    for key in keys:
        if isinstance(current, dict) and key in current:
            current = current[key]
        else:
            return default
    return current

data = {"user": {"address": {"city": "Hanoi", "zip": "100000"}}}
print(safe_get(data, "user.address.city"))
print(safe_get(data, "user.phone", "N/A"))`,
        hints: [
          'Split the path by "." and walk down the dict',
          'Check isinstance(current, dict) before accessing',
        ],
        tips: [
          'This is like lodash _.get() in JavaScript',
          'Always provide a default for missing paths',
        ],
        testCases: [
          { input: 'safe_get({"a":{"b":1}}, "a.b")', expected: '1' },
          { input: 'safe_get({"a":1}, "a.b.c", "missing")', expected: '"missing"' },
          { input: 'safe_get({}, "x", 0)', expected: '0' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'split', message: 'Split the path' },
        ],
      },
    ],
  },
  {
    id: 'api-patterns',
    title: 'API & HTTP Patterns',
    description: 'Common patterns for working with APIs and HTTP',
    level: 4,
    lessons: [
      {
        id: 'query-string',
        title: 'Build Query String',
        description: 'Convert a dict to URL query string',
        level: 4,
        difficulty: 'easy',
        concepts: ['URL', 'encoding', 'dict'],
        estimatedMinutes: 5,
        problem: `Build URL query strings from dicts. Write \`build_query(params)\` that converts {"page": 1, "sort": "name"} to "page=1&sort=name".`,
        starterCode: `def build_query(params):
    parts = []
    for key, value in params.___():  # items
        parts.append(f"{key}={___}")  # value
    return "___".join(parts)  # &

print(build_query({"page": 1, "sort": "name"}))
print(build_query({"q": "python", "limit": 10}))`,
        solution: `def build_query(params):
    parts = []
    for key, value in params.items():
        parts.append(f"{key}={value}")
    return "&".join(parts)

print(build_query({"page": 1, "sort": "name"}))
print(build_query({"q": "python", "limit": 10}))`,
        hints: [
          'dict.items() gives (key, value) pairs',
          'Use f-string for key=value and "&".join() to combine',
        ],
        tips: [
          'For production, use urllib.parse.urlencode()',
          'Remember to URL-encode special characters',
        ],
        testCases: [
          { input: 'build_query({"a": 1, "b": 2})', expected: '"a=1&b=2"' },
          { input: 'build_query({"q": "hello"})', expected: '"q=hello"' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'items', message: 'Use dict.items()' },
        ],
      },
      {
        id: 'parse-url',
        title: 'Parse URL Components',
        description: 'Extract parts from a URL string',
        level: 4,
        difficulty: 'medium',
        concepts: ['URL', 'parsing', 'string'],
        estimatedMinutes: 8,
        problem: `Write \`parse_url(url)\` that extracts protocol, host, path, and query from a URL like "https://api.example.com/users?page=1".`,
        starterCode: `from urllib.parse import urlparse, parse_qs

def parse_url(url):
    parsed = ___(url)  # urlparse
    return {
        "protocol": parsed.___,  # scheme
        "host": parsed.___,  # netloc
        "path": parsed.___,  # path
        "query": dict(parse_qs(parsed.query)),
    }

print(parse_url("https://api.example.com/users?page=1&limit=10"))`,
        solution: `from urllib.parse import urlparse, parse_qs

def parse_url(url):
    parsed = urlparse(url)
    return {
        "protocol": parsed.scheme,
        "host": parsed.netloc,
        "path": parsed.path,
        "query": dict(parse_qs(parsed.query)),
    }

print(parse_url("https://api.example.com/users?page=1&limit=10"))`,
        hints: [
          'urlparse() breaks a URL into components',
          'parse_qs() parses the query string into a dict',
        ],
        tips: [
          'urlparse returns a named tuple with scheme, netloc, path, query',
          'parse_qs returns lists for values (to handle repeated params)',
        ],
        testCases: [
          { input: 'parse_url("https://x.com/a")["protocol"]', expected: '"https"' },
          { input: 'parse_url("https://x.com/a")["host"]', expected: '"x.com"' },
          { input: 'parse_url("https://x.com/a")["path"]', expected: '"/a"' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'urlparse', message: 'Use urlparse' },
        ],
      },
      {
        id: 'rest-endpoint',
        title: 'REST Endpoint Router',
        description: 'Build a simple REST-like route dispatcher',
        level: 4,
        difficulty: 'medium',
        concepts: ['REST', 'routing', 'dict dispatch'],
        estimatedMinutes: 10,
        problem: `Simulate a REST API router. Write a \`Router\` class with \`add_route(method, path, handler)\` and \`dispatch(method, path)\` methods.`,
        starterCode: `class Router:
    def __init__(self):
        self.routes = ___  # {}

    def add_route(self, method, path, handler):
        key = f"{method.upper()} {___}"  # path
        self.routes[key] = ___  # handler

    def dispatch(self, method, path):
        key = f"{___.upper()} {path}"  # method
        handler = self.routes.___(key)  # get
        if handler:
            return handler()
        return "404 Not Found"

router = Router()
router.add_route("GET", "/users", lambda: [{"id": 1}])
router.add_route("POST", "/users", lambda: {"created": True})
print(router.dispatch("GET", "/users"))
print(router.dispatch("DELETE", "/users"))`,
        solution: `class Router:
    def __init__(self):
        self.routes = {}

    def add_route(self, method, path, handler):
        key = f"{method.upper()} {path}"
        self.routes[key] = handler

    def dispatch(self, method, path):
        key = f"{method.upper()} {path}"
        handler = self.routes.get(key)
        if handler:
            return handler()
        return "404 Not Found"

router = Router()
router.add_route("GET", "/users", lambda: [{"id": 1}])
router.add_route("POST", "/users", lambda: {"created": True})
print(router.dispatch("GET", "/users"))
print(router.dispatch("DELETE", "/users"))`,
        hints: [
          'Use "METHOD /path" as dict key for routing',
          'dict.get(key) returns None if not found',
        ],
        tips: [
          'This is how Flask/Express routing works internally',
          'Real routers also handle path params like /users/:id',
        ],
        testCases: [
          { input: 'r=Router();r.add_route("GET","/",lambda:"ok");r.dispatch("GET","/")', expected: '"ok"' },
          { input: 'Router().dispatch("GET","/x")', expected: '"404 Not Found"' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'class Router', message: 'Define Router class' },
        ],
      },
      {
        id: 'http-headers',
        title: 'HTTP Headers Parser',
        description: 'Parse raw HTTP headers into a dictionary',
        level: 4,
        difficulty: 'medium',
        concepts: ['HTTP', 'parsing', 'string'],
        estimatedMinutes: 8,
        problem: `Write \`parse_headers(raw)\` that converts raw HTTP header text into a dict. Each line is "Key: Value".`,
        starterCode: `def parse_headers(raw):
    headers = {}
    for line in raw.strip().___("\\n"):  # split
        if ": " in line:
            key, value = line.___(": ", 1)  # split
            headers[key.lower()] = value.___()  # strip
    return headers

raw = """Content-Type: application/json
Authorization: Bearer abc123
X-Request-Id: 42"""
print(parse_headers(raw))`,
        solution: `def parse_headers(raw):
    headers = {}
    for line in raw.strip().split("\\n"):
        if ": " in line:
            key, value = line.split(": ", 1)
            headers[key.lower()] = value.strip()
    return headers

raw = """Content-Type: application/json
Authorization: Bearer abc123
X-Request-Id: 42"""
print(parse_headers(raw))`,
        hints: [
          'Split by newline, then split each line by ": "',
          'split(sep, 1) limits to 1 split — important if value contains ": "',
        ],
        tips: [
          'Lowercase keys for case-insensitive comparison',
          'HTTP headers can have values with colons (e.g. Bearer tokens)',
        ],
        testCases: [
          { input: 'parse_headers("A: 1\\nB: 2")["a"]', expected: '"1"' },
          { input: 'len(parse_headers("X: 1\\nY: 2\\nZ: 3"))', expected: '3' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'split', message: 'Use split' },
        ],
      },
    ],
  },
  {
    id: 'file-io',
    title: 'File I/O',
    description: 'Reading and writing files, CSV, and config',
    level: 4,
    lessons: [
      {
        id: 'csv-parser',
        title: 'Simple CSV Parser',
        description: 'Parse CSV text into a list of dicts',
        level: 4,
        difficulty: 'medium',
        concepts: ['CSV', 'parsing', 'file I/O'],
        estimatedMinutes: 10,
        problem: `Write \`parse_csv(text)\` that converts CSV text (first row = headers) into a list of dicts.`,
        starterCode: `def parse_csv(text):
    lines = text.strip().___("\\n")  # split
    headers = lines[0].___(",")  # split
    result = []
    for line in lines[___:]:  # 1
        values = line.split(",")
        row = {}
        for i, header in ___(headers):  # enumerate
            row[header.strip()] = values[i].strip() if i < len(values) else ""
        result.append(row)
    return result

csv = """name,age,city
Alice,30,Hanoi
Bob,25,HCM"""
print(parse_csv(csv))`,
        solution: `def parse_csv(text):
    lines = text.strip().split("\\n")
    headers = lines[0].split(",")
    result = []
    for line in lines[1:]:
        values = line.split(",")
        row = {}
        for i, header in enumerate(headers):
            row[header.strip()] = values[i].strip() if i < len(values) else ""
        result.append(row)
    return result

csv = """name,age,city
Alice,30,Hanoi
Bob,25,HCM"""
print(parse_csv(csv))`,
        hints: [
          'First line = headers, rest = data rows',
          'enumerate gives index + value for pairing headers with values',
        ],
        tips: [
          'For production CSV, use the built-in csv module',
          'This simple parser does not handle quoted fields',
        ],
        testCases: [
          { input: 'len(parse_csv("a,b\\n1,2\\n3,4"))', expected: '2' },
          { input: 'parse_csv("name\\nAlice")[0]["name"]', expected: '"Alice"' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'split', message: 'Use split' },
        ],
      },
      {
        id: 'config-parser',
        title: 'Config File Parser',
        description: 'Parse a key=value config file',
        level: 4,
        difficulty: 'easy',
        concepts: ['config', 'parsing', 'dict'],
        estimatedMinutes: 5,
        problem: `Write \`parse_config(text)\` that parses a config file with "key=value" lines (skip comments starting with #).`,
        starterCode: `def parse_config(text):
    config = {}
    for line in text.strip().split("\\n"):
        line = line.___()  # strip
        if not line or line.startswith(___):  # "#"
            continue
        key, value = line.split("=", ___)  # 1
        config[key.strip()] = value.strip()
    return config

cfg = """# Database config
host = localhost
port = 5432
db_name = myapp
# debug = true"""
print(parse_config(cfg))`,
        solution: `def parse_config(text):
    config = {}
    for line in text.strip().split("\\n"):
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        key, value = line.split("=", 1)
        config[key.strip()] = value.strip()
    return config

cfg = """# Database config
host = localhost
port = 5432
db_name = myapp
# debug = true"""
print(parse_config(cfg))`,
        hints: [
          'Skip lines that start with # or are empty',
          'split("=", 1) handles values that contain "="',
        ],
        tips: [
          'This is similar to .env file parsing',
          'For production, use configparser module',
        ],
        testCases: [
          { input: 'parse_config("a=1\\nb=2")["a"]', expected: '"1"' },
          { input: 'len(parse_config("# comment\\nk=v"))', expected: '1' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'startswith', message: 'Check for comments' },
        ],
      },
    ],
  },
  {
    id: 'error-handling',
    title: 'Error Handling',
    description: 'Try/except, custom exceptions, and defensive programming',
    level: 4,
    lessons: [
      {
        id: 'try-except',
        title: 'Try/Except Basics',
        description: 'Handle errors gracefully with try/except',
        level: 4,
        difficulty: 'easy',
        concepts: ['try', 'except', 'error handling'],
        estimatedMinutes: 5,
        problem: `Write \`safe_divide(a, b)\` that returns the result of a/b, or "Error: division by zero" if b is 0, using try/except.`,
        starterCode: `def safe_divide(a, b):
    ___:  # try
        return a / b
    ___ ZeroDivisionError:  # except
        return "Error: division by zero"

print(safe_divide(10, 2))
print(safe_divide(10, 0))
print(safe_divide(7, 3))`,
        solution: `def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return "Error: division by zero"

print(safe_divide(10, 2))
print(safe_divide(10, 0))
print(safe_divide(7, 3))`,
        hints: [
          'Wrap the division in try:, catch with except ZeroDivisionError:',
        ],
        tips: [
          'Always catch specific exceptions, not bare except:',
          'try/except is Python\'s way of handling runtime errors',
        ],
        testCases: [
          { input: 'safe_divide(10, 2)', expected: '5.0' },
          { input: 'safe_divide(10, 0)', expected: '"Error: division by zero"' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'try', message: 'Use try/except' },
        ],
      },
      {
        id: 'custom-validator',
        title: 'Input Validator',
        description: 'Validate and sanitize user input with error handling',
        level: 4,
        difficulty: 'medium',
        concepts: ['validation', 'try/except', 'type conversion'],
        estimatedMinutes: 8,
        problem: `Write \`validate_age(value)\` that converts string to int, returns it if 0-150, or raises ValueError with a message.`,
        starterCode: `def validate_age(value):
    ___:  # try
        age = ___(value)  # int
    except (ValueError, TypeError):
        raise ValueError(f"'{value}' is not a valid number")
    if age < ___ or age > 150:  # 0
        raise ValueError(f"Age {age} out of range (0-150)")
    return age

for v in ["25", "abc", "-5", "200", "30"]:
    try:
        print(f"{v} -> {validate_age(v)}")
    except ValueError as e:
        print(f"{v} -> ERROR: {e}")`,
        solution: `def validate_age(value):
    try:
        age = int(value)
    except (ValueError, TypeError):
        raise ValueError(f"'{value}' is not a valid number")
    if age < 0 or age > 150:
        raise ValueError(f"Age {age} out of range (0-150)")
    return age

for v in ["25", "abc", "-5", "200", "30"]:
    try:
        print(f"{v} -> {validate_age(v)}")
    except ValueError as e:
        print(f"{v} -> ERROR: {e}")`,
        hints: [
          'Use try/except to catch int() conversion errors',
          'Raise ValueError for out-of-range values',
        ],
        tips: [
          'Validation should be strict: fail fast with clear messages',
          'Catch specific exceptions like ValueError, not bare except',
        ],
        testCases: [
          { input: 'validate_age("25")', expected: '25' },
          { input: 'validate_age("30")', expected: '30' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'raise ValueError', message: 'Raise ValueError' },
        ],
      },
    ],
  },
  {
    id: 'oop-patterns',
    title: 'OOP Design Patterns',
    description: 'Object-oriented programming patterns in Python',
    level: 5,
    lessons: [
      {
        id: 'builder-pattern',
        title: 'Builder Pattern',
        description: 'Use method chaining to build complex objects',
        level: 5,
        difficulty: 'medium',
        concepts: ['OOP', 'builder', 'method chaining'],
        estimatedMinutes: 10,
        problem: `Build an HTTP request using the Builder pattern. Create a \`RequestBuilder\` class with chaining methods: \`method()\`, \`url()\`, \`header()\`, \`body()\`, and \`build()\`.`,
        starterCode: `class RequestBuilder:
    def __init__(self):
        self._method = "GET"
        self._url = ""
        self._headers = {}
        self._body = None

    def method(self, m):
        self._method = m
        return ___  # self

    def url(self, u):
        self._url = u
        return ___  # self

    def header(self, key, value):
        self.___[key] = value  # _headers
        return self

    def body(self, b):
        self._body = b
        return self

    def build(self):
        return {
            "method": self._method,
            "url": self.___,  # _url
            "headers": self._headers,
            "body": self._body,
        }

req = (RequestBuilder()
    .method("POST")
    .url("https://api.example.com/users")
    .header("Content-Type", "application/json")
    .body({"name": "Alice"})
    .build())
print(req)`,
        solution: `class RequestBuilder:
    def __init__(self):
        self._method = "GET"
        self._url = ""
        self._headers = {}
        self._body = None

    def method(self, m):
        self._method = m
        return self

    def url(self, u):
        self._url = u
        return self

    def header(self, key, value):
        self._headers[key] = value
        return self

    def body(self, b):
        self._body = b
        return self

    def build(self):
        return {
            "method": self._method,
            "url": self._url,
            "headers": self._headers,
            "body": self._body,
        }

req = (RequestBuilder()
    .method("POST")
    .url("https://api.example.com/users")
    .header("Content-Type", "application/json")
    .body({"name": "Alice"})
    .build())
print(req)`,
        hints: [
          'Return self from each setter method for chaining',
          'build() creates the final dict',
        ],
        tips: [
          'Builder pattern is used in many libraries (requests, SQLAlchemy)',
          'Return self enables fluent API: obj.a().b().c()',
        ],
        testCases: [
          { input: 'RequestBuilder().url("x").build()["url"]', expected: '"x"' },
          { input: 'RequestBuilder().method("POST").build()["method"]', expected: '"POST"' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'return self', message: 'Return self for chaining' },
        ],
      },
      {
        id: 'observer-pattern',
        title: 'Observer / Event System',
        description: 'Implement a simple event emitter',
        level: 5,
        difficulty: 'hard',
        concepts: ['OOP', 'observer', 'events', 'callbacks'],
        estimatedMinutes: 12,
        problem: `Create an \`EventEmitter\` class with \`on(event, callback)\`, \`emit(event, *args)\`, and \`off(event, callback)\` methods.`,
        starterCode: `class EventEmitter:
    def __init__(self):
        self._listeners = {}

    def on(self, event, callback):
        if event not in self.___:  # _listeners
            self._listeners[event] = []
        self._listeners[event].___(callback)  # append

    def emit(self, event, *args):
        for cb in self._listeners.___(event, []):  # get
            cb(*args)

    def off(self, event, callback):
        if event in self._listeners:
            self._listeners[event] = [
                cb for cb in self._listeners[event] if cb != ___  # callback
            ]

emitter = EventEmitter()
log = []
emitter.on("data", lambda x: log.append(f"got {x}"))
emitter.on("data", lambda x: log.append(f"also {x}"))
emitter.emit("data", 42)
print(log)`,
        solution: `class EventEmitter:
    def __init__(self):
        self._listeners = {}

    def on(self, event, callback):
        if event not in self._listeners:
            self._listeners[event] = []
        self._listeners[event].append(callback)

    def emit(self, event, *args):
        for cb in self._listeners.get(event, []):
            cb(*args)

    def off(self, event, callback):
        if event in self._listeners:
            self._listeners[event] = [
                cb for cb in self._listeners[event] if cb != callback
            ]

emitter = EventEmitter()
log = []
emitter.on("data", lambda x: log.append(f"got {x}"))
emitter.on("data", lambda x: log.append(f"also {x}"))
emitter.emit("data", 42)
print(log)`,
        hints: [
          'Store callbacks in a dict of lists',
          'emit loops through callbacks and calls each with *args',
        ],
        tips: [
          'This is the pattern behind Node.js EventEmitter',
          'Used in GUI frameworks, message queues, reactive systems',
        ],
        testCases: [
          { input: 'e=EventEmitter();r=[];e.on("x",lambda:r.append(1));e.emit("x");len(r)', expected: '1' },
        ],
        validation: [
          { type: 'pattern', target: 'solution.py', value: 'class EventEmitter', message: 'Define EventEmitter' },
        ],
      },
    ],
  },
]

export function getAllLessons(): Lesson[] {
  return modules.flatMap(m => m.lessons)
}

export function findLesson(id: string) {
  for (const mod of modules) {
    const lesson = mod.lessons.find(l => l.id === id)
    if (lesson) return { module: mod, lesson }
  }
  return null
}

export function getLessonsByModule(moduleId: string) {
  return modules.find(m => m.id === moduleId)?.lessons ?? []
}
