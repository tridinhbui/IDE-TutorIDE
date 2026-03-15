import type { ValidationRule, ValidationResult, StepValidationState, Step } from './types'

export async function validateRule(
  rule: ValidationRule,
  projectRoot: string | null,
  fileContents: Record<string, string>
): Promise<ValidationResult> {
  const targetPath = projectRoot ? `${projectRoot}/${rule.target}` : rule.target
  const content = fileContents[rule.target] ?? fileContents[targetPath] ?? ''

  switch (rule.type) {
    case 'file-exists': {
      const exists = !!fileContents[rule.target] || !!fileContents[targetPath]
      return {
        ruleIndex: 0,
        rule,
        passed: exists,
        message: exists ? `File ${rule.target} exists` : rule.message,
      }
    }

    case 'contains': {
      if (!content) {
        return {
          ruleIndex: 0,
          rule,
          passed: false,
          message: `File ${rule.target} not found`,
        }
      }
      const found = rule.value ? content.includes(rule.value as string) : false
      return {
        ruleIndex: 0,
        rule,
        passed: found,
        message: found ? `Found "${rule.value}" in ${rule.target}` : rule.message,
      }
    }

    case 'pattern': {
      if (!content) {
        return {
          ruleIndex: 0,
          rule,
          passed: false,
          message: `File ${rule.target} not found`,
        }
      }
      try {
        const regex = new RegExp(rule.value as string, 'gm')
        const matches = regex.test(content)
        return {
          ruleIndex: 0,
          rule,
          passed: matches,
          message: matches ? `Pattern matches in ${rule.target}` : rule.message,
        }
      } catch {
        return {
          ruleIndex: 0,
          rule,
          passed: false,
          message: `Invalid pattern: ${rule.value}`,
        }
      }
    }

    case 'tag-exists': {
      if (!content) {
        return {
          ruleIndex: 0,
          rule,
          passed: false,
          message: `File ${rule.target} not found`,
        }
      }
      const tagName = rule.value as string
      const tagRegex = new RegExp(`<${tagName}[\\s>]`, 'i')
      const found = tagRegex.test(content)
      return {
        ruleIndex: 0,
        rule,
        passed: found,
        message: found ? `Found tag <${tagName}>` : rule.message,
      }
    }

    case 'element-count': {
      if (!content) {
        return {
          ruleIndex: 0,
          rule,
          passed: false,
          message: `File ${rule.target} not found`,
        }
      }
      const [tagName, minCountStr] = (rule.value as string).split(':')
      const minCount = parseInt(minCountStr, 10) || 1
      const tagRegex = new RegExp(`<${tagName}[\\s>]`, 'gi')
      const matches = content.match(tagRegex)
      const count = matches?.length ?? 0
      const passed = count >= minCount
      return {
        ruleIndex: 0,
        rule,
        passed,
        message: passed
          ? `Found ${count} <${tagName}> tags (required >= ${minCount})`
          : `Only ${count} <${tagName}> tags, need at least ${minCount}`,
      }
    }

    default:
      return {
        ruleIndex: 0,
        rule,
        passed: false,
        message: `Unsupported validation type: ${(rule as any).type}`,
      }
  }
}

export async function validateStep(
  step: Step,
  projectRoot: string | null,
  fileContents: Record<string, string>
): Promise<StepValidationState> {
  const results: ValidationResult[] = []

  for (let i = 0; i < step.validation.length; i++) {
    const rule = step.validation[i]
    const result = await validateRule(rule, projectRoot, fileContents)
    results.push({ ...result, ruleIndex: i })
  }

  return {
    stepId: step.id,
    results,
    allPassed: results.every((r) => r.passed),
    checkedAt: new Date(),
  }
}

export async function loadProjectFiles(
  projectRoot: string,
  filePaths: string[]
): Promise<Record<string, string>> {
  const contents: Record<string, string> = {}

  for (const filePath of filePaths) {
    try {
      const fullPath = `${projectRoot}/${filePath}`
      const content = await window.electronAPI.readFile(fullPath)
      contents[filePath] = content
      contents[fullPath] = content
    } catch {
      // File doesn't exist, leave it out
    }
  }

  return contents
}

export function getFilesToCheck(step: Step): string[] {
  const files = new Set<string>()

  step.files.forEach((f) => files.add(f))

  step.validation.forEach((rule) => {
    files.add(rule.target)
  })

  return Array.from(files)
}
