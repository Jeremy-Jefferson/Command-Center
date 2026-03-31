/**
 * Documentation Utilities
 * Provides auto-generated documentation, API documentation, component docs,
 * usage guides, examples, tutorials, and FAQ generation.
 */

/**
 * Documentation Generator
 */
export const generator = {
  /**
   * Generate component documentation
   * @param {Object} component - Component definition
   * @returns {string} Markdown documentation
   */
  generateComponentDocs(component) {
    const { name, description, props, examples, usage } = component;

    let docs = `# ${name}\n\n`;

    if (description) {
      docs += `${description}\n\n`;
    }

    if (props && props.length > 0) {
      docs += `## Props\n\n`;
      docs += `| Prop | Type | Default | Description |\n`;
      docs += `|------|------|---------|-------------|\n`;
      props.forEach((prop) => {
        docs += `| ${prop.name} | ${prop.type} | ${prop.default || '-'} | ${prop.description || '-'} |\n`;
      });
      docs += '\n';
    }

    if (examples && examples.length > 0) {
      docs += `## Examples\n\n`;
      examples.forEach((example, index) => {
        docs += `### Example ${index + 1}: ${example.title || 'Usage'}\n\n`;
        docs += `\`\`\`jsx\n${example.code}\n\`\`\`\n\n`;
        if (example.description) {
          docs += `${example.description}\n\n`;
        }
      });
    }

    if (usage) {
      docs += `## Usage\n\n`;
      docs += `\`\`\`jsx\n${usage}\n\`\`\`\n\n`;
    }

    return docs;
  },

  /**
   * Generate API documentation
   * @param {Object} api - API definition
   * @returns {string} Markdown documentation
   */
  generateAPIDocs(api) {
    const { name, description, endpoints } = api;

    let docs = `# ${name} API\n\n`;

    if (description) {
      docs += `${description}\n\n`;
    }

    if (endpoints && endpoints.length > 0) {
      endpoints.forEach((endpoint) => {
        docs += `## ${endpoint.method} ${endpoint.path}\n\n`;

        if (endpoint.description) {
          docs += `${endpoint.description}\n\n`;
        }

        if (endpoint.parameters && endpoint.parameters.length > 0) {
          docs += `### Parameters\n\n`;
          docs += `| Name | Type | Required | Description |\n`;
          docs += `|------|------|----------|-------------|\n`;
          endpoint.parameters.forEach((param) => {
            docs += `| ${param.name} | ${param.type} | ${param.required ? 'Yes' : 'No'} | ${param.description || '-'} |\n`;
          });
          docs += '\n';
        }

        if (endpoint.requestBody) {
          docs += `### Request Body\n\n`;
          docs += `\`\`\`json\n${JSON.stringify(endpoint.requestBody, null, 2)}\n\`\`\`\n\n`;
        }

        if (endpoint.response) {
          docs += `### Response\n\n`;
          docs += `\`\`\`json\n${JSON.stringify(endpoint.response, null, 2)}\n\`\`\`\n\n`;
        }

        if (endpoint.example) {
          docs += `### Example\n\n`;
          docs += `\`\`\`bash\ncurl -X ${endpoint.method} ${endpoint.path}\n\`\`\`\n\n`;
        }
      });
    }

    return docs;
  },

  /**
   * Generate hook documentation
   * @param {Object} hook - Hook definition
   * @returns {string} Markdown documentation
   */
  generateHookDocs(hook) {
    const { name, description, parameters, returns, examples } = hook;

    let docs = `# ${name}\n\n`;

    if (description) {
      docs += `${description}\n\n`;
    }

    if (parameters && parameters.length > 0) {
      docs += `## Parameters\n\n`;
      parameters.forEach((param) => {
        docs += `### ${param.name}\n\n`;
        docs += `- **Type**: ${param.type}\n`;
        docs += `- **Required**: ${param.required ? 'Yes' : 'No'}\n`;
        if (param.description) {
          docs += `- **Description**: ${param.description}\n`;
        }
        docs += '\n';
      });
    }

    if (returns) {
      docs += `## Returns\n\n`;
      docs += `- **Type**: ${returns.type}\n`;
      if (returns.description) {
        docs += `- **Description**: ${returns.description}\n`;
      }
      docs += '\n';
    }

    if (examples && examples.length > 0) {
      docs += `## Examples\n\n`;
      examples.forEach((example, index) => {
        docs += `### Example ${index + 1}\n\n`;
        docs += `\`\`\`jsx\n${example.code}\n\`\`\`\n\n`;
        if (example.description) {
          docs += `${example.description}\n\n`;
        }
      });
    }

    return docs;
  },
};

/**
 * Usage Guides
 */
export const guides = {
  /**
   * Generate getting started guide
   * @param {Object} config - Configuration
   * @returns {string} Markdown guide
   */
  gettingStarted(config) {
    const { projectName, installation, quickStart } = config;

    let guide = `# Getting Started with ${projectName}\n\n`;

    if (installation) {
      guide += `## Installation\n\n`;
      guide += `\`\`\`bash\n${installation}\n\`\`\`\n\n`;
    }

    if (quickStart) {
      guide += `## Quick Start\n\n`;
      guide += `${quickStart}\n\n`;
    }

    return guide;
  },

  /**
   * Generate troubleshooting guide
   * @param {Array} issues - Common issues
   * @returns {string} Markdown guide
   */
  troubleshooting(issues) {
    let guide = `# Troubleshooting\n\n`;

    issues.forEach((issue, index) => {
      guide += `## ${index + 1}. ${issue.problem}\n\n`;
      guide += `${issue.description}\n\n`;
      guide += `**Solution:**\n\n`;
      guide += `${issue.solution}\n\n`;
      if (issue.code) {
        guide += `\`\`\`\n${issue.code}\n\`\`\`\n\n`;
      }
    });

    return guide;
  },

  /**
   * Generate best practices guide
   * @param {Array} practices - Best practices
   * @returns {string} Markdown guide
   */
  bestPractices(practices) {
    let guide = `# Best Practices\n\n`;

    practices.forEach((practice, index) => {
      guide += `## ${index + 1}. ${practice.title}\n\n`;
      guide += `${practice.description}\n\n`;
      if (practice.example) {
        guide += `**Example:**\n\n`;
        guide += `\`\`\`jsx\n${practice.example}\n\`\`\`\n\n`;
      }
    });

    return guide;
  },
};

/**
 * Examples
 */
export const examples = {
  /**
   * Generate code example
   * @param {Object} config - Example configuration
   * @returns {string} Formatted example
   */
  generate(config) {
    const { title, description, code, language = 'jsx' } = config;

    let example = `## ${title}\n\n`;

    if (description) {
      example += `${description}\n\n`;
    }

    example += `\`\`\`${language}\n${code}\n\`\`\`\n\n`;

    return example;
  },

  /**
   * Generate interactive example
   * @param {Object} config - Example configuration
   * @returns {Object} Interactive example data
   */
  generateInteractive(config) {
    const { title, description, code, props, state } = config;

    return {
      title,
      description,
      code,
      props: props || {},
      state: state || {},
      editable: true,
    };
  },
};

/**
 * Tutorials
 */
export const tutorials = {
  /**
   * Generate tutorial
   * @param {Object} config - Tutorial configuration
   * @returns {string} Markdown tutorial
   */
  generate(config) {
    const { title, description, steps } = config;

    let tutorial = `# ${title}\n\n`;

    if (description) {
      tutorial += `${description}\n\n`;
    }

    tutorial += `## Table of Contents\n\n`;
    steps.forEach((step, index) => {
      tutorial += `${index + 1}. [${step.title}](#step-${index + 1}-${step.title.toLowerCase().replace(/\s+/g, '-')})\n`;
    });
    tutorial += '\n';

    steps.forEach((step, index) => {
      tutorial += `## Step ${index + 1}: ${step.title}\n\n`;
      tutorial += `${step.description}\n\n`;

      if (step.code) {
        tutorial += `\`\`\`jsx\n${step.code}\n\`\`\`\n\n`;
      }

      if (step.notes) {
        tutorial += `> **Note:** ${step.notes}\n\n`;
      }
    });

    return tutorial;
  },

  /**
   * Generate video tutorial placeholder
   * @param {Object} config - Video configuration
   * @returns {string} Markdown placeholder
   */
  videoPlaceholder(config) {
    const { title, duration, description } = config;

    return `## ${title}\n\n` +
      `**Duration:** ${duration}\n\n` +
      `${description}\n\n` +
      `[Watch Video](#)\n\n`;
  },
};

/**
 * FAQ Generation
 */
export const faq = {
  /**
   * Generate FAQ
   * @param {Array} questions - FAQ items
   * @returns {string} Markdown FAQ
   */
  generate(questions) {
    let faqDoc = `# Frequently Asked Questions\n\n`;

    questions.forEach((item, index) => {
      faqDoc += `## ${index + 1}. ${item.question}\n\n`;
      faqDoc += `${item.answer}\n\n`;

      if (item.related && item.related.length > 0) {
        faqDoc += `**Related:** ${item.related.join(', ')}\n\n`;
      }
    });

    return faqDoc;
  },

  /**
   * Search FAQ
   * @param {Array} questions - FAQ items
   * @param {string} query - Search query
   * @returns {Array} Matching questions
   */
  search(questions, query) {
    const lowerQuery = query.toLowerCase();
    return questions.filter((item) => {
      return (
        item.question.toLowerCase().includes(lowerQuery) ||
        item.answer.toLowerCase().includes(lowerQuery)
      );
    });
  },
};

/**
 * Changelog Generation
 */
export const changelog = {
  /**
   * Generate changelog
   * @param {Array} versions - Version entries
   * @returns {string} Markdown changelog
   */
  generate(versions) {
    let changelogDoc = `# Changelog\n\n`;

    versions.forEach((version) => {
      changelogDoc += `## [${version.version}] - ${version.date}\n\n`;

      if (version.added && version.added.length > 0) {
        changelogDoc += `### Added\n\n`;
        version.added.forEach((item) => {
          changelogDoc += `- ${item}\n`;
        });
        changelogDoc += '\n';
      }

      if (version.changed && version.changed.length > 0) {
        changelogDoc += `### Changed\n\n`;
        version.changed.forEach((item) => {
          changelogDoc += `- ${item}\n`;
        });
        changelogDoc += '\n';
      }

      if (version.fixed && version.fixed.length > 0) {
        changelogDoc += `### Fixed\n\n`;
        version.fixed.forEach((item) => {
          changelogDoc += `- ${item}\n`;
        });
        changelogDoc += '\n';
      }

      if (version.removed && version.removed.length > 0) {
        changelogDoc += `### Removed\n\n`;
        version.removed.forEach((item) => {
          changelogDoc += `- ${item}\n`;
        });
        changelogDoc += '\n';
      }
    });

    return changelogDoc;
  },

  /**
   * Generate release notes
   * @param {Object} version - Version data
   * @returns {string} Markdown release notes
   */
  releaseNotes(version) {
    let notes = `# Release Notes - v${version.version}\n\n`;

    notes += `**Release Date:** ${version.date}\n\n`;

    if (version.highlights && version.highlights.length > 0) {
      notes += `## Highlights\n\n`;
      version.highlights.forEach((highlight) => {
        notes += `- ${highlight}\n`;
      });
      notes += '\n';
    }

    if (version.breaking && version.breaking.length > 0) {
      notes += `## Breaking Changes\n\n`;
      version.breaking.forEach((change) => {
        notes += `- ${change}\n`;
      });
      notes += '\n';
    }

    return notes;
  },
};

/**
 * README Generation
 */
export const readme = {
  /**
   * Generate README
   * @param {Object} config - README configuration
   * @returns {string} Markdown README
   */
  generate(config) {
    const { name, description, installation, usage, features, license } = config;

    let readmeDoc = `# ${name}\n\n`;

    if (description) {
      readmeDoc += `${description}\n\n`;
    }

    if (features && features.length > 0) {
      readmeDoc += `## Features\n\n`;
      features.forEach((feature) => {
        readmeDoc += `- ${feature}\n`;
      });
      readmeDoc += '\n';
    }

    if (installation) {
      readmeDoc += `## Installation\n\n`;
      readmeDoc += `\`\`\`bash\n${installation}\n\`\`\`\n\n`;
    }

    if (usage) {
      readmeDoc += `## Usage\n\n`;
      readmeDoc += `${usage}\n\n`;
    }

    if (license) {
      readmeDoc += `## License\n\n`;
      readmeDoc += `${license}\n\n`;
    }

    return readmeDoc;
  },
};

export default {
  generator,
  guides,
  examples,
  tutorials,
  faq,
  changelog,
  readme,
};
