export default {
  source: ['src/styles/tokens/json/References.json', 'src/styles/tokens/json/Semantics.json', 'src/styles/tokens/json/Components.json'],
  preprocessors: ['tokens-studio'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'src/styles/tokens/css/',
      files: [
        {
          filter: (token) => token.path[0] === 'color',
          destination: '_colors.css',
          format: 'css/variables',
          options: {
            outputReferences: true,
          }
        },
        {
          filter: (token) => token.path[0] === 'font',
          destination: '_typography.css',
          format: 'css/variables',
          options: {
            outputReferences: true,
          }
        },
        {
          filter: (token) => ['spacing', 'padding', 'gap'].includes(token.path[0]),
          destination: '_spacing.css',
          format: 'css/variables',
          options: {
            outputReferences: true,
          }
        },
        {
          filter: (token) => token.path[0] === 'radius',
          destination: '_radius.css',
          format: 'css/variables',
          options: {
            outputReferences: true,
          }
        },
        {
          filter: (token) => ['base', 'linear', 'width'].includes(token.path[0]),
          destination: '_dimensions.css',
          format: 'css/variables',
          options: {
            outputReferences: true,
          }
        }
      ]
    }
  }
};

