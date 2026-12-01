const { validate } = require('@jsonresume/schema')
const resume = require('../src/resume.json')

validate(resume, (errors) => {
  if (errors) {
    for (const { property, message } of errors) {
      console.error(`${property} ${message}`)
    }
    process.exitCode = 1
    return
  }

  console.log('resume.json is valid')
})
