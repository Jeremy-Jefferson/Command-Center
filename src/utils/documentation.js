// Documentation utilities

// Generate component documentation
export function generateComponentDocs(component) {
  const docs = {
    name: component.displayName || component.name,
    description: component.description || '',
    props: {},
    examples: [],
    usage: '',
  }

  // Extract prop types if available
  if (component.propTypes) {
    Object.keys(component.propTypes).forEach((propName) => {
      docs.props[propName] = {
        type: component.propTypes[propName].name || 'unknown',
        required: component.propTypes[propName].isRequired || false,
        defaultValue: component.defaultProps?.[propName],
        description: component.propTypes[propName].description || '',
      }
    })
  }

  return docs
}

// Generate API documentation
export function generateAPIDocs(endpoints) {
  return endpoints.map((endpoint) => ({
    method: endpoint.method,
    path: endpoint.path,
    description: endpoint.description,
    parameters: endpoint.parameters || [],
    response: endpoint.response,
    examples: endpoint.examples || [],
  }))
}

// Generate markdown documentation
export function generateMarkdown(docs) {
  let markdown = ''

  // Title
  markdown += `# ${docs.title}\n\n`

  // Description
  if (docs.description) {
    markdown += `${docs.description}\n\n`
  }

  // Table of contents
  if (docs.sections && docs.sections.length > 0) {
    markdown += '## Table of Contents\n\n'
    docs.sections.forEach((section) => {
      markdown += `- [${section.title}](#${section.id})\n`
    })
    markdown += '\n'
  }

  // Sections
  if (docs.sections) {
    docs.sections.forEach((section) => {
      markdown += `## ${section.title}\n\n`
      markdown += `${section.content}\n\n`

      if (section.code) {
        markdown += '```javascript\n'
        markdown += section.code
        markdown += '\n```\n\n'
      }
    })
  }

  return markdown
}

// Generate changelog
export function generateChangelog(versions) {
  let changelog = '# Changelog\n\n'

  versions.forEach((version) => {
    changelog += `## [${version.version}] - ${version.date}\n\n`

    if (version.added && version.added.length > 0) {
      changelog += '### Added\n'
      version.added.forEach((item) => {
        changelog += `- ${item}\n`
      })
      changelog += '\n'
    }

    if (version.changed && version.changed.length > 0) {
      changelog += '### Changed\n'
      version.changed.forEach((item) => {
        changelog += `- ${item}\n`
      })
      changelog += '\n'
    }

    if (version.fixed && version.fixed.length > 0) {
      changelog += '### Fixed\n'
      version.fixed.forEach((item) => {
        changelog += `- ${item}\n`
      })
      changelog += '\n'
    }

    if (version.removed && version.removed.length > 0) {
      changelog += '### Removed\n'
      version.removed.forEach((item) => {
        changelog += `- ${item}\n`
      })
      changelog += '\n'
    }
  })

  return changelog
}

// Generate README
export function generateREADME(config) {
  let readme = ''

  // Title
  readme += `# ${config.name}\n\n`

  // Badges
  if (config.badges && config.badges.length > 0) {
    config.badges.forEach((badge) => {
      readme += `![${badge.label}](${badge.url}) `
    })
    readme += '\n\n'
  }

  // Description
  if (config.description) {
    readme += `${config.description}\n\n`
  }

  // Installation
  if (config.installation) {
    readme += '## Installation\n\n'
    readme += '```bash\n'
    readme += config.installation
    readme += '\n```\n\n'
  }

  // Usage
  if (config.usage) {
    readme += '## Usage\n\n'
    readme += '```javascript\n'
    readme += config.usage
    readme += '\n```\n\n'
  }

  // Features
  if (config.features && config.features.length > 0) {
    readme += '## Features\n\n'
    config.features.forEach((feature) => {
      readme += `- ${feature}\n`
    })
    readme += '\n'
  }

  // API Reference
  if (config.api) {
    readme += '## API Reference\n\n'
    readme += config.api
    readme += '\n\n'
  }

  // Contributing
  if (config.contributing) {
    readme += '## Contributing\n\n'
    readme += config.contributing
    readme += '\n\n'
  }

  // License
  if (config.license) {
    readme += '## License\n\n'
    readme += `${config.license}\n`
  }

  return readme
}

// Generate JSDoc comments
export function generateJSDoc(functionInfo) {
  let jsdoc = '/**\n'

  if (functionInfo.description) {
    jsdoc += ` * ${functionInfo.description}\n`
  }

  if (functionInfo.params && functionInfo.params.length > 0) {
    functionInfo.params.forEach((param) => {
      jsdoc += ` * @param {${param.type}} ${param.name} - ${param.description}\n`
    })
  }

  if (functionInfo.returns) {
    jsdoc += ` * @returns {${functionInfo.returns.type}} ${functionInfo.returns.description}\n`
  }

  if (functionInfo.example) {
    jsdoc += ` * @example\n`
    jsdoc += ` * ${functionInfo.example}\n`
  }

  jsdoc += ' */'

  return jsdoc
}

// Generate TypeScript definitions
export function generateTypeDefinitions(components) {
  let definitions = ''

  components.forEach((component) => {
    definitions += `export interface ${component.name}Props {\n`

    if (component.props) {
      Object.entries(component.props).forEach(([propName, propInfo]) => {
        const optional = propInfo.required ? '' : '?'
        definitions += `  ${propName}${optional}: ${propInfo.type};\n`
      })
    }

    definitions += '}\n\n'
    definitions += `export declare const ${component.name}: React.FC<${component.name}Props>;\n\n`
  })

  return definitions
}

// Generate Storybook stories
export function generateStorybookStory(component) {
  const story = `
import React from 'react';
import { ${component.name} } from './${component.name}';

export default {
  title: '${component.category}/${component.name}',
  component: ${component.name},
  argTypes: {
    ${Object.keys(component.props || {}).map((prop) => `${prop}: { control: 'text' }`).join(',\n    ')}
  },
};

const Template = (args) => <${component.name} {...args} />;

export const Default = Template.bind({});
Default.args = {
  ${Object.entries(component.props || {})
    .filter(([, info]) => info.defaultValue)
    .map(([prop, info]) => `${prop}: ${JSON.stringify(info.defaultValue)}`)
    .join(',\n  ')}
};

export const Variant1 = Template.bind({});
Variant1.args = {
  ...Default.args,
  // Add variant-specific props here
};
`

  return story
}

// Generate test documentation
export function generateTestDocs(tests) {
  let docs = '# Test Documentation\n\n'

  tests.forEach((test) => {
    docs += `## ${test.name}\n\n`
    docs += `**Description:** ${test.description}\n\n`
    docs += `**Type:** ${test.type}\n\n`

    if (test.steps && test.steps.length > 0) {
      docs += '**Steps:**\n'
      test.steps.forEach((step, index) => {
        docs += `${index + 1}. ${step}\n`
      })
      docs += '\n'
    }

    if (test.expected) {
      docs += `**Expected Result:** ${test.expected}\n\n`
    }
  })

  return docs
}
