import type { Track } from './types'

export const fullstackNodeTrack: Track = {
  id: 'fullstack-node',
  title: 'Fullstack Web with Node.js',
  description: 'Learn to build web apps from frontend to backend with HTML, CSS, JavaScript and Node.js',
  icon: '',
  stages: [
    {
      id: 'frontend-basics',
      title: 'Frontend Basics',
      description: 'HTML, CSS and JavaScript basics for building web interfaces',
      icon: '',
      steps: [
        {
          id: 'html-structure',
          title: 'Basic HTML structure',
          description: 'Create your first web page with semantic HTML tags',
          objectives: [
            'Understand HTML5 file structure',
            'Use semantic tags: header, main, footer',
            'Create navigation with a list of links'
          ],
          checklist: [
            'Create index.html',
            'Have DOCTYPE and html tag with lang attribute',
            'Have header containing nav',
            'Have main with at least 1 section',
            'Have footer'
          ],
          hints: [
            'Start with <!DOCTYPE html> on the first line',
            '<nav> usually contains <ul> with <li> and <a>',
            'Use <section> to divide content in <main>'
          ],
          files: ['index.html'],
          validation: [
            { type: 'file-exists', target: 'index.html', message: 'Create index.html' },
            { type: 'contains', target: 'index.html', value: '<!DOCTYPE html>', message: 'Need DOCTYPE HTML5' },
            { type: 'tag-exists', target: 'index.html', value: 'header', message: 'Need <header> tag' },
            { type: 'tag-exists', target: 'index.html', value: 'nav', message: 'Need <nav> tag' },
            { type: 'tag-exists', target: 'index.html', value: 'main', message: 'Need <main> tag' },
            { type: 'tag-exists', target: 'index.html', value: 'footer', message: 'Need <footer> tag' }
          ],
          starterCode: {
            'index.html': `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My first page</title>
</head>
<body>
  <!-- Write your code here -->
  
</body>
</html>`
          }
        },
        {
          id: 'css-styling',
          title: 'Styling with CSS',
          description: 'Add styles to your web page with CSS',
          objectives: [
            'Link CSS file to HTML',
            'Use basic selectors',
            'Apply colors, fonts, spacing'
          ],
          checklist: [
            'Create styles.css',
            'Link CSS in HTML',
            'Style body (font, background)',
            'Style header and nav',
            'Style sections'
          ],
          hints: [
            'Use <link rel="stylesheet" href="styles.css"> in <head>',
            'Start with body { font-family: ...; }',
            'Use flexbox for nav: display: flex; gap: 1rem;'
          ],
          files: ['index.html', 'styles.css'],
          validation: [
            { type: 'file-exists', target: 'styles.css', message: 'Create styles.css' },
            { type: 'contains', target: 'index.html', value: 'styles.css', message: 'Link CSS in HTML' },
            { type: 'contains', target: 'styles.css', value: 'body', message: 'Style body' },
            { type: 'contains', target: 'styles.css', value: 'header', message: 'Style header' }
          ]
        },
        {
          id: 'js-interaction',
          title: 'Interaction with JavaScript',
          description: 'Add interactive features with JavaScript',
          objectives: [
            'Link JS file to HTML',
            'Select elements with querySelector',
            'Handle click events'
          ],
          checklist: [
            'Create app.js',
            'Link JS in HTML (defer)',
            'Select a button with querySelector',
            'Add click event listener',
            'Change content on click'
          ],
          hints: [
            'Use <script src="app.js" defer></script> before </body>',
            'querySelector returns first matching element',
            'element.addEventListener("click", function() { ... })'
          ],
          files: ['index.html', 'app.js'],
          validation: [
            { type: 'file-exists', target: 'app.js', message: 'Create app.js' },
            { type: 'contains', target: 'index.html', value: 'app.js', message: 'Link JS in HTML' },
            { type: 'contains', target: 'app.js', value: 'querySelector', message: 'Use querySelector' },
            { type: 'contains', target: 'app.js', value: 'addEventListener', message: 'Use addEventListener' }
          ]
        },
        {
          id: 'form-handling',
          title: 'Form handling',
          description: 'Create and handle input forms',
          objectives: [
            'Create form with inputs',
            'Validate form with JavaScript',
            'Show error/success messages'
          ],
          checklist: [
            'Create form with at least 2 inputs',
            'Add submit button',
            'Prevent default form submit',
            'Validate data before processing',
            'Show result/error to user'
          ],
          hints: [
            'Use event.preventDefault() to prevent default submit',
            'Check input.value.trim() !== "" to validate',
            'Create div.message for feedback'
          ],
          files: ['index.html', 'app.js'],
          validation: [
            { type: 'tag-exists', target: 'index.html', value: 'form', message: 'Need <form> tag' },
            { type: 'tag-exists', target: 'index.html', value: 'input', message: 'Need <input> tag' },
            { type: 'contains', target: 'app.js', value: 'preventDefault', message: 'Handle preventDefault' },
            { type: 'contains', target: 'app.js', value: 'submit', message: 'Handle submit event' }
          ]
        }
      ]
    },
    {
      id: 'node-api-basics',
      title: 'Node.js API',
      description: 'Build REST API with Node.js and Express',
      icon: '',
      steps: [
        {
          id: 'node-setup',
          title: 'Node.js project setup',
          description: 'Initialize Node.js project with npm',
          objectives: [
            'Initialize package.json with npm init',
            'Install Express',
            'Create basic server file'
          ],
          checklist: [
            'Have package.json',
            'Express in dependencies',
            'Create server.js',
            'Server listens on port 3000'
          ],
          hints: [
            'Run npm init -y to create package.json',
            'Run npm install express',
            'Use app.listen(3000) to start server'
          ],
          files: ['package.json', 'server.js'],
          validation: [
            { type: 'file-exists', target: 'package.json', message: 'Create package.json' },
            { type: 'file-exists', target: 'server.js', message: 'Create server.js' },
            { type: 'contains', target: 'package.json', value: 'express', message: 'Install Express' },
            { type: 'contains', target: 'server.js', value: 'express', message: 'Import Express' },
            { type: 'contains', target: 'server.js', value: 'listen', message: 'Call app.listen()' }
          ],
          starterCode: {
            'server.js': `// Import express
const express = require('express')
const app = express()

// Write your code here

`
          }
        },
        {
          id: 'first-route',
          title: 'First route',
          description: 'Create basic GET routes',
          objectives: [
            'Create GET / route',
            'Return JSON response',
            'Create route with parameter'
          ],
          checklist: [
            'GET / returns welcome message',
            'GET /api/status returns JSON',
            'GET /api/users/:id with parameter',
            'Handle 404 for unknown routes'
          ],
          hints: [
            'app.get("/", (req, res) => { res.send("Hello") })',
            'Use res.json({ key: value }) for JSON',
            'Access parameter via req.params.id'
          ],
          files: ['server.js'],
          validation: [
            { type: 'contains', target: 'server.js', value: 'app.get', message: 'Create GET route' },
            { type: 'contains', target: 'server.js', value: 'res.json', message: 'Return JSON response' },
            { type: 'contains', target: 'server.js', value: 'req.params', message: 'Use route parameter' }
          ]
        },
        {
          id: 'post-route',
          title: 'Receive data with POST',
          description: 'Create POST route to receive data from client',
          objectives: [
            'Configure JSON parse middleware',
            'Create POST route',
            'Validate input data',
            'Return appropriate response'
          ],
          checklist: [
            'Add express.json() middleware',
            'POST /api/users route',
            'Read data from req.body',
            'Validate required data',
            'Return 201 on success, 400 on error'
          ],
          hints: [
            'app.use(express.json()) to parse JSON body',
            'Check if (!req.body.name) to validate',
            'Use res.status(201).json(...) for status'
          ],
          files: ['server.js'],
          validation: [
            { type: 'contains', target: 'server.js', value: 'express.json', message: 'Configure express.json middleware' },
            { type: 'contains', target: 'server.js', value: 'app.post', message: 'Create POST route' },
            { type: 'contains', target: 'server.js', value: 'req.body', message: 'Read data from req.body' }
          ]
        },
        {
          id: 'data-storage',
          title: 'Data storage',
          description: 'Save and manage data with JSON file',
          objectives: [
            'Read/write files with fs module',
            'Save data to JSON file',
            'Load data when server starts'
          ],
          checklist: [
            'Import fs module',
            'Create data.json',
            'Function to read from file',
            'Function to write to file',
            'Update POST route to save data'
          ],
          hints: [
            'const fs = require("fs")',
            'JSON.parse(fs.readFileSync(...)) to read',
            'fs.writeFileSync(..., JSON.stringify(data, null, 2))'
          ],
          files: ['server.js', 'data.json'],
          validation: [
            { type: 'file-exists', target: 'data.json', message: 'Create data.json' },
            { type: 'contains', target: 'server.js', value: 'require(\'fs\')', message: 'Import fs module' },
            { type: 'contains', target: 'server.js', value: 'readFileSync', message: 'Read file' },
            { type: 'contains', target: 'server.js', value: 'writeFileSync', message: 'Write file' }
          ]
        }
      ]
    },
    {
      id: 'integration',
      title: 'Frontend - Backend integration',
      description: 'Connect UI with API server',
      icon: '',
      steps: [
        {
          id: 'serve-static',
          title: 'Serve static files',
          description: 'Serve HTML/CSS/JS from Express',
          objectives: [
            'Configure Express to serve static files',
            'Move frontend to public folder',
            'Access frontend via server'
          ],
          checklist: [
            'Create public folder',
            'Move index.html, styles.css, app.js to public',
            'Add express.static middleware',
            'http://localhost:3000 shows frontend'
          ],
          hints: [
            'app.use(express.static("public"))',
            'Static middleware before API routes',
            'Express auto-serves index.html for /'
          ],
          files: ['server.js', 'public/index.html'],
          validation: [
            { type: 'file-exists', target: 'public/index.html', message: 'Move index.html to public folder' },
            { type: 'contains', target: 'server.js', value: 'express.static', message: 'Configure express.static' }
          ]
        },
        {
          id: 'fetch-api',
          title: 'Call API from frontend',
          description: 'Use fetch to call API',
          objectives: [
            'Use fetch() for GET',
            'Handle JSON response',
            'Display data on page'
          ],
          checklist: [
            'Call fetch() to /api/users',
            'Parse response with .json()',
            'Render data into DOM',
            'Handle errors with try/catch'
          ],
          hints: [
            'fetch("/api/users").then(res => res.json())',
            'Use async/await for cleaner code',
            'Create renderUsers(users) to display'
          ],
          files: ['public/app.js'],
          validation: [
            { type: 'contains', target: 'public/app.js', value: 'fetch', message: 'Use fetch()' },
            { type: 'contains', target: 'public/app.js', value: '.json()', message: 'Parse JSON response' }
          ]
        },
        {
          id: 'post-from-frontend',
          title: 'Send data to server',
          description: 'Use fetch POST to send data',
          objectives: [
            'Call fetch with POST method',
            'Send JSON in request body',
            'Handle response and update UI'
          ],
          checklist: [
            'Handle form submit',
            'Collect data from form',
            'Call fetch POST with headers and body',
            'Show result/error',
            'Reset form after success'
          ],
          hints: [
            'fetch(url, { method: "POST", headers: {...}, body: JSON.stringify(data) })',
            'Headers: { "Content-Type": "application/json" }',
            'form.reset() to clear form after submit'
          ],
          files: ['public/app.js'],
          validation: [
            { type: 'contains', target: 'public/app.js', value: 'method', message: 'Specify method in fetch options' },
            { type: 'contains', target: 'public/app.js', value: 'POST', message: 'Use POST method' },
            { type: 'contains', target: 'public/app.js', value: 'JSON.stringify', message: 'Stringify body to JSON' }
          ]
        },
        {
          id: 'error-handling',
          title: 'Error handling',
          description: 'Handle errors on frontend and backend',
          objectives: [
            'Add error middleware in Express',
            'Handle network errors on frontend',
            'Show user-friendly error messages'
          ],
          checklist: [
            'Add error handling middleware at end of server.js',
            'Wrap async routes with try/catch',
            'Frontend shows loading state',
            'Frontend shows error message',
            'Retry for network errors'
          ],
          hints: [
            'app.use((err, req, res, next) => {...}) for error middleware',
            'Add .error and .loading classes in CSS',
            'Check response.ok before parsing JSON'
          ],
          files: ['server.js', 'public/app.js', 'public/styles.css'],
          validation: [
            { type: 'contains', target: 'server.js', value: 'err, req, res, next', message: 'Add error middleware' },
            { type: 'contains', target: 'public/app.js', value: 'catch', message: 'Handle errors with catch' },
            { type: 'contains', target: 'public/styles.css', value: '.error', message: 'Style error state' }
          ]
        }
      ]
    }
  ]
}
