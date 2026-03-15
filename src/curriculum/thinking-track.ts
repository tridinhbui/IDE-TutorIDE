import type { Track } from './types'

const SOLUTION_FILE = 'solution.py'

export const thinkingTrack: Track = {
  id: 'thinking',
  title: 'Real-world Coding',
  description: 'Practice with practical scenarios you\'ll meet in real projects',
  icon: '',
  stages: [
    {
      id: 'basics',
      title: 'Basics',
      description: 'Formatting, validation, parsing — everyday tasks',
      icon: '',
      steps: [
        {
          id: 'format-currency',
          title: 'Format currency',
          description: 'Display price in user locale',
          problem: `**Situation:** Your e-commerce app shows product prices. You need to format a number as currency (e.g. 1234.5 → "1,234.50" or "$1,234.50").

**Task:** Write \`formatCurrency(amount, decimals = 2)\` that returns a formatted string. Use comma as thousands separator, dot as decimal separator.`,
          objectives: ['Convert number to string', 'Add thousands separator', 'Handle decimal places'],
          checklist: ['Function accepts amount and optional decimals', 'Split integer and decimal parts', 'Add commas to integer part', 'Return formatted string'],
          hints: [
            'toFixed(decimals) for decimal part',
            'For thousands: split, reverse, chunk by 3, join with comma'
          ],
          tips: ['toFixed() returns string. Regex /\\B(?=(\\d{3})+(?!\\d))/g adds commas every 3 digits.'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(formatCurrency|format_currency)', message: 'Need formatCurrency function' },
            { type: 'contains', target: SOLUTION_FILE, value: 'return', message: 'Need to return string' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function formatCurrency(amount, decimals = 2) {
  const fixed = amount.___(decimals);  // fill in: toFixed
  const [intPart, decPart] = fixed.___( '.' );  // fill in: split
  const withCommas = intPart.replace(/\\B(?=(\\d{3})+(?!\\d))/g, ___);  // fill in: ','
  return withCommas + '.' + decPart;
}
`
          }
        },
        {
          id: 'validate-email',
          title: 'Validate email',
          description: 'Check if user input is valid email',
          problem: `**Situation:** On your signup form, you need to validate the email before submitting.

**Task:** Write \`isValidEmail(str)\` that returns true if the string looks like a valid email. Basic rules: has one @, has text before and after @, domain has a dot.`,
          objectives: ['Check for @', 'Check structure', 'Return boolean'],
          checklist: ['Has exactly one @', 'Text before @ not empty', 'Text after @ contains a dot', 'Return true/false'],
          hints: [
            'str.includes("@")',
            'const [local, domain] = str.split("@"); check both exist and domain.includes(".")'
          ],
          tips: ['Basic validation: one @, non-empty local and domain, domain has dot. For production use a proper regex or library.'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(isValidEmail|validateEmail)', message: 'Need email validation function' },
            { type: 'contains', target: SOLUTION_FILE, value: '@', message: 'Need to check for @' },
            { type: 'contains', target: SOLUTION_FILE, value: 'return', message: 'Need to return boolean' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function isValidEmail(str) {
  if (!str.___('@')) return false;  // fill in: includes
  const parts = str.___('@');  // fill in: split
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  return local.length > 0 && domain.___('.') && domain.length > 1;  // fill in: includes
}
`
          }
        },
        {
          id: 'parse-query-string',
          title: 'Parse URL query string',
          description: 'Extract params from ?key=value&foo=bar',
          problem: `**Situation:** You're building a filter UI. The URL is \`/products?category=shoes&sort=price\`. You need to get the params as an object.

**Task:** Write \`parseQueryString(queryStr)\` that parses \`"key=value&foo=bar"\` into \`{ key: "value", foo: "bar" }\`. Handle empty string.`,
          objectives: ['Split by &', 'Split each by =', 'Build object'],
          checklist: ['Split query by &', 'For each pair split by =', 'Add to result object', 'Return object'],
          hints: [
            'queryStr.split("&").map(p => p.split("="))',
            'Reduce or for-loop to build object'
          ],
          tips: ['URLSearchParams can also parse query strings. split + loop is good for learning.'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(parseQuery|parseQueryString)', message: 'Need parse function' },
            { type: 'pattern', target: SOLUTION_FILE, value: '(split|forEach|reduce)', message: 'Need to iterate' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function parseQueryString(queryStr) {
  if (!queryStr) return {};
  const result = {};
  const pairs = queryStr.___('&');  // fill in: split
  for (const pair of pairs) {
    const [key, value] = pair.___('=');  // fill in: split
    result[key] = value;
  }
  return ___;  // fill in: result
}
`
          }
        },
        {
          id: 'calculate-discount',
          title: 'Calculate price after discount',
          description: 'Apply discount and optional tax',
          problem: `**Situation:** Your cart needs to show final price. Given original price, discount percent (0-100), and tax percent (0-100), compute the final price.

**Task:** Write \`calculateFinalPrice(price, discountPercent, taxPercent)\` that applies discount first, then tax. Round to 2 decimals.`,
          objectives: ['Apply discount', 'Apply tax', 'Round result'],
          checklist: ['Subtract discount from price', 'Add tax to discounted price', 'Round to 2 decimals', 'Return number'],
          hints: [
            'discounted = price * (1 - discountPercent/100)',
            'final = discounted * (1 + taxPercent/100)',
            'Math.round(x * 100) / 100'
          ],
          tips: ['Order matters: discount first, then tax. Use Math.round for currency to avoid float errors.'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(calculateFinalPrice|finalPrice)', message: 'Need calculation function' },
            { type: 'pattern', target: SOLUTION_FILE, value: '(\\*|/|100)', message: 'Need percent math' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function calculateFinalPrice(price, discountPercent, taxPercent) {
  const discounted = price * (1 - discountPercent ___ 100);  // fill in: /
  const withTax = discounted * (1 + taxPercent ___ 100);  // fill in: /
  return Math.___(withTax * 100) / 100;  // fill in: round
}
`
          }
        }
      ]
    },
    {
      id: 'data-handling',
      title: 'Data handling',
      description: 'Arrays and objects from APIs',
      icon: '',
      steps: [
        {
          id: 'flatten-array',
          title: 'Flatten nested array',
          description: 'Convert [[1,2],[3]] to [1,2,3]',
          problem: `**Situation:** API returns categories with nested items: \`[[{id:1},{id:2}],[{id:3}]]\`. You need a flat list for rendering.

**Task:** Write \`flatten(arr)\` that flattens one level of nesting. \`[[1,2],[3]]\` → \`[1,2,3]\`. Don't use .flat() — use loop or reduce.`,
          objectives: ['Iterate nested arrays', 'Concat into result', 'Return flat array'],
          checklist: ['Create empty result', 'Loop outer array', 'Loop or spread inner', 'Push to result'],
          hints: [
            'for (const sub of arr) result.push(...sub)',
            'arr.reduce((acc, sub) => acc.concat(sub), [])'
          ],
          tips: ['arr.flat() does one level. Spread ...sub pushes each element. reduce + concat is another pattern.'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(flatten|flat)', message: 'Need flatten function' },
            { type: 'pattern', target: SOLUTION_FILE, value: '(push|concat|reduce)', message: 'Need to build result' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function flatten(arr) {
  const result = [];
  for (const sub of arr) {
    result.___(...sub);  // fill in: push
  }
  return ___;  // fill in: result
}
`
          }
        },
        {
          id: 'group-by',
          title: 'Group items by key',
          description: 'Group users by role, products by category',
          problem: `**Situation:** You have \`[{name:"Alice",role:"admin"},{name:"Bob",role:"user"}]\` and need to group by role for a dropdown.

**Task:** Write \`groupBy(items, key)\` that returns \`{ admin: [...], user: [...] }\`. Key is a string like "role".`,
          objectives: ['Iterate items', 'Get value at key', 'Push to grouped object'],
          checklist: ['Create empty object', 'For each item get item[key]', 'If key not in result, init []', 'Push item to result[groupKey]'],
          hints: [
            'const groupKey = item[key]; if (!result[groupKey]) result[groupKey]=[]; result[groupKey].push(item)'
          ],
          tips: ['Object keys from dynamic values: result[key] = []. Lazy-init pattern: check before push.'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(groupBy|group_by)', message: 'Need groupBy function' },
            { type: 'pattern', target: SOLUTION_FILE, value: '(push|\\[\\])', message: 'Need to build groups' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function groupBy(items, key) {
  const result = {};
  for (const item of items) {
    const groupKey = item[___];  // fill in: key
    if (!result[groupKey]) result[groupKey] = ___;  // fill in: []
    result[groupKey].___(item);  // fill in: push
  }
  return ___;  // fill in: result
}
`
          }
        },
        {
          id: 'remove-duplicates',
          title: 'Remove duplicate items',
          description: 'Unique list from array',
          problem: `**Situation:** User selects multiple tags, some get duplicated. You need a unique list for the API.

**Task:** Write \`unique(arr)\` that returns array with duplicates removed. \`[1,2,2,3,1]\` → \`[1,2,3]\`. Preserve order of first occurrence. Don't use Set — use loop.`,
          objectives: ['Check if seen', 'Build result without duplicates'],
          checklist: ['Create result array', 'For each item check if already in result', 'If not, push to result', 'Return result'],
          hints: [
            'if (!result.includes(item)) result.push(item)',
            'Or use indexOf to check'
          ],
          tips: ['Set is faster for large arrays: [...new Set(arr)]. includes preserves order for small lists.'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(unique|dedupe|removeDuplicates)', message: 'Need unique function' },
            { type: 'pattern', target: SOLUTION_FILE, value: '(includes|indexOf|push)', message: 'Need to check and add' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function unique(arr) {
  const result = [];
  for (const item of arr) {
    if (!result.___(item)) result.push(item);  // fill in: includes
  }
  return ___;  // fill in: result
}
`
          }
        },
        {
          id: 'sort-by-date',
          title: 'Sort by date',
          description: 'Order items by date string',
          problem: `**Situation:** Blog posts have \`createdAt: "2024-03-15"\`. You need to show newest first.

**Task:** Write \`sortByDate(items, dateKey)\` that sorts items by the date at \`items[i][dateKey]\`. Newest first (descending). Use .sort() with comparator.`,
          objectives: ['Use sort with comparator', 'Compare dates', 'Return sorted array'],
          checklist: ['Use items.sort()', 'Compare a[dateKey] and b[dateKey]', 'Return b - a for newest first', 'Return sorted items'],
          hints: [
            'items.sort((a,b) => new Date(b[dateKey]) - new Date(a[dateKey]))',
            'Or compare strings if ISO format'
          ],
          tips: ['sort mutates. Use [...items].sort() to avoid. Date subtraction gives milliseconds. b - a = descending.'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(sortByDate|sort)', message: 'Need sort function' },
            { type: 'pattern', target: SOLUTION_FILE, value: '(Date|sort)', message: 'Need date handling' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function sortByDate(items, dateKey) {
  return [...items].sort((a, b) => {
    const dateA = new Date(a[___]).getTime();  // fill in: dateKey
    const dateB = new Date(b[___]).getTime();  // fill in: dateKey
    return ___ - ___;  // fill in: dateB, dateA (newest first)
  });
}
`
          }
        }
      ]
    },
    {
      id: 'strings',
      title: 'Strings & text',
      description: 'Slugify, truncate, parse',
      icon: '',
      steps: [
        {
          id: 'slugify',
          title: 'Slugify title for URL',
          description: 'Hello World! → hello-world',
          problem: `**Situation:** Blog titles like "How to Build APIs" need URL slugs: "how-to-build-apis". Used in routing and SEO.

**Task:** Write \`slugify(text)\` that: lowercase, replace spaces with hyphens, remove non-alphanumeric. "Hello World!" → "hello-world".`,
          objectives: ['Lowercase', 'Replace spaces', 'Remove special chars'],
          checklist: ['Convert to lowercase', 'Replace spaces with -', 'Remove non a-z 0-9 -', 'Trim extra hyphens'],
          hints: [
            'text.toLowerCase().replace(/\\s+/g, "-")',
            'replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-")'
          ],
          tips: ['Lowercase first. [^a-z0-9-] removes special chars. Trim leading/trailing hyphens.'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(slugify|slug)', message: 'Need slugify function' },
            { type: 'contains', target: SOLUTION_FILE, value: 'toLowerCase', message: 'Need toLowerCase' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function slugify(text) {
  return text
    .___( )  // fill in: toLowerCase
    .replace(/\\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
}
`
          }
        },
        {
          id: 'truncate',
          title: 'Truncate text with ellipsis',
          description: 'Long text → "Short..."',
          problem: `**Situation:** Product descriptions can be long. In the card view you show max 50 chars + "...".

**Task:** Write \`truncate(text, maxLength)\` that returns text cut at maxLength with "..." appended. If text is shorter, return as-is.`,
          objectives: ['Check length', 'Slice string', 'Add ellipsis'],
          checklist: ['If length <= maxLength return text', 'Slice to maxLength', 'Append "..."', 'Return result'],
          hints: [
            'if (text.length <= maxLength) return text',
            'return text.slice(0, maxLength) + "..."'
          ],
          tips: ['Check length first to avoid cutting short strings. slice is safe for out-of-range.'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(truncate)', message: 'Need truncate function' },
            { type: 'pattern', target: SOLUTION_FILE, value: '(slice|substring|length)', message: 'Need to cut string' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function truncate(text, maxLength) {
  if (text.___ <= maxLength) return text;  // fill in: length
  return text.___(0, maxLength) + '...';  // fill in: slice
}
`
          }
        },
        {
          id: 'capitalize-words',
          title: 'Capitalize each word',
          description: 'hello world → Hello World',
          problem: `**Situation:** User names or titles come in lowercase. You need to display "John Doe" style.

**Task:** Write \`capitalizeWords(str)\` that capitalizes first letter of each word. "hello world" → "Hello World". Words separated by spaces.`,
          objectives: ['Split by spaces', 'Capitalize first char', 'Join back'],
          checklist: ['Split string by space', 'For each word: first char uppercase, rest lowercase', 'Join with space', 'Return result'],
          hints: [
            'str.split(" ").map(w => w[0].toUpperCase() + w.slice(1).toLowerCase()).join(" ")'
          ],
          tips: ['Split, map, join pattern. w[0] for first char. slice(1) for the rest.'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(capitalize|capitalizeWords)', message: 'Need capitalize function' },
            { type: 'pattern', target: SOLUTION_FILE, value: '(toUpperCase|split|map)', message: 'Need to transform words' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function capitalizeWords(str) {
  return str
    .___( ' ' )  // fill in: split
    .map(word => word[0].___( ) + word.slice(1).toLowerCase())  // fill in: toUpperCase
    .___( ' ' );  // fill in: join
}
`
          }
        },
        {
          id: 'parse-csv-line',
          title: 'Parse CSV line',
          description: 'Handle quoted fields',
          problem: `**Situation:** You're reading a CSV file line by line. A line might be \`"Alice","Developer","NYC"\`. Need to get \`["Alice","Developer","NYC"]\`.

**Task:** Write \`parseCSVLine(line)\` that splits by comma but respects double-quoted fields. Simple case: no commas inside quotes.`,
          objectives: ['Handle quoted strings', 'Split correctly', 'Return array'],
          checklist: ['Match quoted "..." or unquoted segments', 'Remove surrounding quotes', 'Return array of values'],
          hints: [
            'Match "([^"]*)" or ([^,]+) with regex',
            'Simpler: split by "," then trim quotes from each'
          ],
          tips: ['Regex exec in loop for repeated matches. Capture groups: match[1] or match[2].'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(parseCSV|parseCsvLine)', message: 'Need parse function' },
            { type: 'pattern', target: SOLUTION_FILE, value: '(split|match|replace)', message: 'Need to parse' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function parseCSVLine(line) {
  const result = [];
  const regex = /"([^"]*)"|([^,]+)/g;
  let match;
  while ((match = regex.___(line)) !== null) {  // fill in: exec
    result.push((match[1] || match[2]).trim());
  }
  return ___;  // fill in: result
}
`
          }
        }
      ]
    },
    {
      id: 'advanced',
      title: 'Advanced',
      description: 'Debounce, throttle, deep merge',
      icon: '',
      steps: [
        {
          id: 'debounce',
          title: 'Debounce function',
          description: 'Delay execution until user stops typing',
          problem: `**Situation:** Search input fires on every keystroke. You want to call the API only after user stops typing for 300ms.

**Task:** Write \`debounce(fn, delay)\` that returns a new function. When called, it waits \`delay\` ms. If called again before delay ends, reset the timer. Execute \`fn\` only after no calls for \`delay\` ms.`,
          objectives: ['Store timeout', 'Clear previous timeout', 'Set new timeout'],
          checklist: ['Return function that wraps fn', 'Use setTimeout', 'Clear timeout on new call', 'Call fn after delay'],
          hints: [
            'let timeoutId; return function(...args) { clearTimeout(timeoutId); timeoutId = setTimeout(() => fn(...args), delay); }'
          ],
          tips: ['Clear previous timeout before setting new one. Use for search, resize, scroll.'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(debounce)', message: 'Need debounce function' },
            { type: 'pattern', target: SOLUTION_FILE, value: '(setTimeout|clearTimeout)', message: 'Need timer' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function debounce(fn, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(___);  // fill in: timeoutId
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}
`
          }
        },
        {
          id: 'deep-clone',
          title: 'Deep clone object',
          description: 'Copy nested objects',
          problem: `**Situation:** You need to copy form state before editing so "Cancel" can restore. Object may have nested objects and arrays.

**Task:** Write \`deepClone(obj)\` that returns a deep copy. Handle: primitives, plain objects, arrays. Don't use JSON.parse(JSON.stringify) — use recursion.`,
          objectives: ['Handle primitives', 'Handle arrays', 'Handle objects', 'Recurse'],
          checklist: ['If null or not object, return as-is', 'If Array, map and recurse', 'If Object, loop keys and recurse', 'Return new object/array'],
          hints: [
            'if (obj === null || typeof obj !== "object") return obj',
            'if (Array.isArray(obj)) return obj.map(deepClone)',
            'const copy = {}; for (const k in obj) copy[k] = deepClone(obj[k]); return copy'
          ],
          tips: ['typeof null is "object" — check explicitly. Recursion for nested structures.'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(deepClone|deep_clone)', message: 'Need deepClone function' },
            { type: 'pattern', target: SOLUTION_FILE, value: '(typeof|Array\\.isArray|for)', message: 'Need type check and iteration' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return ___;  // fill in: obj
  if (Array.___(obj)) return obj.map(deepClone);  // fill in: isArray
  const copy = {};
  for (const key in obj) {
    copy[key] = deepClone(obj[___]);  // fill in: key
  }
  return ___;  // fill in: copy
}
`
          }
        },
        {
          id: 'merge-config',
          title: 'Merge config objects',
          description: 'Deep merge defaults with overrides',
          problem: `**Situation:** App config has defaults. User can override some keys. You need to merge: \`{ a: 1, b: { x: 1 } }\` + \`{ b: { y: 2 } }\` → \`{ a: 1, b: { x: 1, y: 2 } }\`.

**Task:** Write \`mergeConfig(defaults, overrides)\` that deep-merges overrides into defaults. Override values replace defaults. Nested objects merge recursively.`,
          objectives: ['Loop override keys', 'Recurse for nested objects', 'Copy primitives'],
          checklist: ['Create result from defaults', 'For each key in overrides', 'If both objects, recurse', 'Else assign overrides[key]'],
          hints: [
            'const result = { ...defaults }; for (const k in overrides) { if (both objects) result[k]=mergeConfig(defaults[k], overrides[k]); else result[k]=overrides[k]; }'
          ],
          tips: ['Recurse only when both values are objects. Primitives and arrays get replaced.'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(mergeConfig|merge_config)', message: 'Need merge function' },
            { type: 'pattern', target: SOLUTION_FILE, value: '(for|in|typeof)', message: 'Need to iterate and merge' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function mergeConfig(defaults, overrides) {
  const result = { ...defaults };
  for (const key in overrides) {
    const defVal = defaults[key];
    const overVal = overrides[key];
    if (typeof defVal === 'object' && defVal !== null && typeof overVal === 'object' && overVal !== null) {
      result[key] = mergeConfig(defVal, ___);  // fill in: overVal
    } else {
      result[key] = ___;  // fill in: overVal
    }
  }
  return ___;  // fill in: result
}
`
          }
        },
        {
          id: 'throttle',
          title: 'Throttle function',
          description: 'Limit scroll handler frequency',
          problem: `**Situation:** Scroll event fires very often. You want to run a handler at most once every 200ms (e.g. for "load more" when near bottom).

**Task:** Write \`throttle(fn, limit)\` that returns a function. When called, run \`fn\` immediately if enough time passed since last run. Otherwise ignore (or queue for next).`,
          objectives: ['Track last run time', 'Check if limit passed', 'Call or skip'],
          checklist: ['Store lastCall timestamp', 'If now - lastCall >= limit, call fn and update lastCall', 'Else do nothing (or schedule)'],
          hints: [
            'let last = 0; return function(...args) { const now = Date.now(); if (now - last >= limit) { last = now; fn(...args); } }'
          ],
          tips: ['Throttle: run at most every N ms. Debounce: run after N ms of no calls. Use throttle for scroll.'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(throttle)', message: 'Need throttle function' },
            { type: 'pattern', target: SOLUTION_FILE, value: '(Date\\.now|lastCall)', message: 'Need time check' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function throttle(fn, limit) {
  let lastCall = 0;
  return function (...args) {
    const now = Date.___();  // fill in: now
    if (now - lastCall >= ___) {  // fill in: limit
      lastCall = now;
      fn(...args);
    }
  };
}
`
          }
        }
      ]
    },
    {
      id: 'practice',
      title: 'Practice',
      description: 'More real-world scenarios',
      icon: '',
      steps: [
        {
          id: 'format-file-size',
          title: 'Format file size',
          description: 'Bytes to human-readable (1.5 MB)',
          problem: `**Situation:** File manager shows sizes. 1536000 bytes should display as "1.5 MB".

**Task:** Write \`formatFileSize(bytes)\` that returns "X B", "X KB", "X MB", "X GB" etc. Use 1024 for KB. Round to 1 decimal.`,
          objectives: ['Divide by 1024', 'Pick unit', 'Round and format'],
          checklist: ['Handle 0', 'Loop or if-chain for units', 'Divide by 1024 each step', 'Return value + unit'],
          hints: ['const units = ["B","KB","MB","GB"]; while (bytes >= 1024 && i < units.length) bytes /= 1024, i++'],
          tips: ['1024 not 1000 for binary. toFixed(1) for one decimal.'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(formatFileSize|formatSize)', message: 'Need format function' },
            { type: 'pattern', target: SOLUTION_FILE, value: '(1024|KB|MB)', message: 'Need size logic' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function formatFileSize(bytes) {
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  let i = 0;
  while (bytes >= 1024 && i < units.length - 1) {
    bytes ___ 1024;  // fill in: /=
    i++;
  }
  return bytes.___(1) + ' ' + units[i];  // fill in: toFixed
}
`
          }
        },
        {
          id: 'pick-random',
          title: 'Pick random item',
          description: 'Random element from array',
          problem: `**Situation:** Quiz app needs to pick a random question. You have an array of items.

**Task:** Write \`pickRandom(arr)\` that returns a random element. Each element should have equal chance. Use Math.random().`,
          objectives: ['Use Math.random', 'Scale to array length', 'Return element'],
          checklist: ['Get random 0-1', 'Multiply by length', 'Floor to index', 'Return arr[index]'],
          hints: ['Math.floor(Math.random() * arr.length) gives valid index'],
          tips: ['Math.random() is [0, 1). Floor gives 0 to length-1.'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(pickRandom|random)', message: 'Need random function' },
            { type: 'contains', target: SOLUTION_FILE, value: 'Math.random', message: 'Use Math.random' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function pickRandom(arr) {
  if (arr.length === 0) return undefined;
  const index = Math.___(Math.random() * arr.length);  // fill in: floor
  return arr[___];  // fill in: index
}
`
          }
        },
        {
          id: 'chunk-array',
          title: 'Chunk array',
          description: 'Split into groups of N',
          problem: `**Situation:** Pagination: you have 25 items, show 10 per page. Need [[1..10], [11..20], [21..25]].

**Task:** Write \`chunk(arr, size)\` that splits array into sub-arrays of length \`size\`. Last chunk may be smaller.`,
          objectives: ['Loop with step', 'Slice subarray', 'Push to result'],
          checklist: ['Create result []', 'Loop i = 0; i < arr.length; i += size', 'Push arr.slice(i, i+size)', 'Return result'],
          hints: ['for (let i = 0; i < arr.length; i += size) result.push(arr.slice(i, i + size))'],
          tips: ['slice(i, i+size) is safe — returns what exists. i += size for next chunk.'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(chunk)', message: 'Need chunk function' },
            { type: 'pattern', target: SOLUTION_FILE, value: '(slice|push)', message: 'Need to build chunks' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function chunk(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += ___) {  // fill in: size
    result.push(arr.___(i, i + size));  // fill in: slice
  }
  return ___;  // fill in: result
}
`
          }
        },
        {
          id: 'pad-left',
          title: 'Pad string left',
          description: 'Pad with spaces or zeros',
          problem: `**Situation:** Logs need aligned columns. "42" should become "  42" (width 5) or "0042" (pad with zeros).

**Task:** Write \`padLeft(str, length, char = ' ')\` that pads str on the left to reach length. padLeft("42", 5) → "  42". padLeft("42", 4, "0") → "0042".`,
          objectives: ['Check current length', 'Repeat char', 'Prepend to str'],
          checklist: ['If str.length >= length return str', 'Repeat char (length - str.length) times', 'Return pad + str'],
          hints: ['char.repeat(n) or Array(n+1).join(char). repeat is simpler.'],
          tips: ['String.repeat(n) for n copies. Pad only when str.length < length.'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(padLeft|pad)', message: 'Need pad function' },
            { type: 'pattern', target: SOLUTION_FILE, value: '(repeat|length)', message: 'Need string logic' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function padLeft(str, length, char = ' ') {
  if (str.___ >= length) return str;  // fill in: length
  const padCount = length - str.length;
  return char.___(padCount) + str;  // fill in: repeat
}
`
          }
        },
        {
          id: 'default-value',
          title: 'Default value for null/undefined',
          description: 'Fallback when value is empty',
          problem: `**Situation:** API may return null. You need a fallback: \`config.theme || "light"\`.

**Task:** Write \`defaults(value, fallback)\` that returns value if it's not null and not undefined, else fallback. Handle 0 and "" — should they use fallback? Typically no: only null/undefined.`,
          objectives: ['Check null/undefined', 'Return value or fallback'],
          checklist: ['If value === null or value === undefined return fallback', 'Else return value', '0 and "" stay as-is'],
          hints: ['value != null checks both null and undefined. Or: value === null || value === undefined'],
          tips: ['Use value != null to exclude both null and undefined. 0 and "" are valid.'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(defaults|default)', message: 'Need default function' },
            { type: 'contains', target: SOLUTION_FILE, value: 'return', message: 'Need return' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function defaults(value, fallback) {
  if (value === null || value === undefined) return ___;  // fill in: fallback
  return value;
}
`
          }
        },
        {
          id: 'pick-by-keys',
          title: 'Pick object keys',
          description: 'Extract only certain keys',
          problem: `**Situation:** User object has 20 fields. You only need { id, name, email } for the API.

**Task:** Write \`pick(obj, keys)\` that returns new object with only the given keys. pick({a:1,b:2,c:3}, ["a","c"]) → {a:1,c:3}.`,
          objectives: ['Loop keys array', 'Copy if exists', 'Return new object'],
          checklist: ['Create {}', 'For each key in keys', 'If key in obj, result[key]=obj[key]', 'Return result'],
          hints: ['for (const k of keys) if (k in obj) result[k] = obj[k]'],
          tips: ['Use "key in obj" to check. Creates new object, original unchanged.'],
          files: [SOLUTION_FILE],
          validation: [
            { type: 'pattern', target: SOLUTION_FILE, value: '(pick)', message: 'Need pick function' },
            { type: 'pattern', target: SOLUTION_FILE, value: '(for|in)', message: 'Need iteration' }
          ],
          starterCode: {
            [SOLUTION_FILE]: `function pick(obj, keys) {
  const result = {};
  for (const key of ___) {  // fill in: keys
    if (key ___ obj) result[key] = obj[key];  // fill in: in
  }
  return ___;  // fill in: result
}
`
          }
        }
      ]
    }
  ]
}
