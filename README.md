# eslint-plugin-jsx-max-lines

An ESLint plugin that enforces a maximum line limit for JSX blocks to improve code readability and maintainability.

## Development

This plugin was developed using:

- Node.js v20.12.0

### Testing with npm link

To test this plugin in another repository before publishing:

1. In this plugin directory, create the link:

   ```bash
   npm link
   ```

2. In your target repository, link to the plugin:

   ```bash
   npm link eslint-plugin-jsx-max-lines
   ```

3. Add the plugin to your ESLint configuration:

   ```json
   {
     "plugins": ["jsx-max-lines"],
     "rules": {
       "jsx-max-lines/jsx-max-lines": "error"
     }
   }
   ```

   **Note:** The rule name format is `plugin-name/rule-name`. Since your plugin is named `eslint-plugin-jsx-max-lines`, the rule is accessed as `jsx-max-lines/jsx-max-lines`.

4. Test your code with ESLint:

   ```bash
   npx eslint your-file.jsx
   ```

5. When done testing, unlink from the target repository:

   ```bash
   npm unlink eslint-plugin-jsx-max-lines
   ```

6. Remove the link from this plugin directory:
   ```bash
   npm unlink
   ```

## Installation

```bash
npm install eslint-plugin-jsx-max-lines --save-dev
```

## Usage

Add `jsx-max-lines` to the plugins section of your `.eslintrc` configuration file:

```json
{
  "plugins": ["jsx-max-lines"]
}
```

Then configure the rule under the rules section:

```json
{
  "rules": {
    "jsx-max-lines/jsx-max-lines": "error"
  }
}
```

## Configuration

The rule accepts an optional configuration object with the following properties:

- `max` (number): Maximum number of lines allowed for JSX blocks (default: 40)

### Examples

```json
{
  "rules": {
    "jsx-max-lines/jsx-max-lines": ["error", { "max": 30 }]
  }
}
```

## What it does

This plugin checks JSX elements and fragments returned from functions and reports an error if they exceed the specified line limit. It helps maintain readable and maintainable JSX code by encouraging developers to break down large JSX blocks into smaller, more manageable components.

### Example

```jsx
// ❌ This will trigger an error if it exceeds the max line limit
function MyComponent() {
  return (
    <div>
      <h1>Title</h1>
      <p>Very long content...</p>
      {/* ... many more lines ... */}
    </div>
  );
}

// ✅ This is better - break it into smaller components
function MyComponent() {
  return (
    <div>
      <Header />
      <Content />
    </div>
  );
}
```

## Testing

The plugin includes comprehensive tests using ESLint's RuleTester utility. To run the tests:

```bash
npm test
```

## License

MIT
