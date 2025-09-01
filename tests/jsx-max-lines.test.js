"use strict";

const { RuleTester } = require("eslint");
const rule = require("../index.js").rules["jsx-max-lines"];

// ESLint 9+ uses flat config format with languageOptions
// ESLint 8 uses the old format with parserOptions
const eslintVersion = require("eslint/package.json").version;
const isEslint9 = parseInt(eslintVersion.split(".")[0]) >= 9;

const ruleTester = new RuleTester(
  isEslint9
    ? {
        languageOptions: {
          ecmaVersion: 2020,
          sourceType: "module",
          parserOptions: {
            ecmaFeatures: {
              jsx: true,
            },
          },
        },
      }
    : {
        parserOptions: {
          ecmaVersion: 2020,
          sourceType: "module",
          ecmaFeatures: {
            jsx: true,
          },
        },
      }
);

ruleTester.run("jsx-max-lines", rule, {
  valid: [
    // Simple JSX - should pass
    {
      code: `
        function Component() {
          return (
            <div>
              <h1>Title</h1>
              <p>Content</p>
            </div>
          );
        }
      `,
    },
    // JSX Fragment - should pass
    {
      code: `
        function Component() {
          return (
            <>
              <h1>Title</h1>
              <p>Content</p>
            </>
          );
        }
      `,
    },
    // Return statement without JSX - should be ignored
    {
      code: `
        function Component() {
          return "Hello World";
        }
      `,
    },
    // Return statement without argument - should be ignored
    {
      code: `
        function Component() {
          return;
        }
      `,
    },
    // JSX not in return statement - should be ignored
    {
      code: `
        function Component() {
          const element = (
            <div>
              <h1>Title</h1>
              <p>Content</p>
            </div>
          );
          return element;
        }
      `,
    },
    // Arrow function with JSX return
    {
      code: `
        const Component = () => (
          <div>
            <h1>Title</h1>
            <p>Content</p>
          </div>
        );
      `,
    },
    // Custom max (5 lines) - valid case
    {
      code: `
        function Component() {
          return (
            <div>
              <h1>Title</h1>
              <p>Content</p>
            </div>
          );
        }
      `,
      options: [{ max: 5 }],
    },
  ],

  invalid: [
    // Default max (40 lines) - invalid case
    {
      code: `
        function Component() {
          return (
            <div>
              <p>Line 1</p>
              <p>Line 2</p>
              <p>Line 3</p>
              <p>Line 4</p>
              <p>Line 5</p>
              <p>Line 6</p>
              <p>Line 7</p>
              <p>Line 8</p>
              <p>Line 9</p>
              <p>Line 10</p>
              <p>Line 11</p>
              <p>Line 12</p>
              <p>Line 13</p>
              <p>Line 14</p>
              <p>Line 15</p>
              <p>Line 16</p>
              <p>Line 17</p>
              <p>Line 18</p>
              <p>Line 19</p>
              <p>Line 20</p>
              <p>Line 21</p>
              <p>Line 22</p>
              <p>Line 23</p>
              <p>Line 24</p>
              <p>Line 25</p>
              <p>Line 26</p>
              <p>Line 27</p>
              <p>Line 28</p>
              <p>Line 29</p>
              <p>Line 30</p>
              <p>Line 31</p>
              <p>Line 32</p>
              <p>Line 33</p>
              <p>Line 34</p>
              <p>Line 35</p>
              <p>Line 36</p>
              <p>Line 37</p>
              <p>Line 38</p>
              <p>Line 39</p>
              <p>Line 40</p>
              <p>Line 41</p>
            </div>
          );
        }
      `,
      errors: [
        {
          message: "JSX block has 43 lines (max allowed is 40).",
          type: "JSXElement",
        },
      ],
    },
    // Custom max (3 lines) - invalid case
    {
      code: `
        function Component() {
          return (
            <div>
              <h1>Title</h1>
              <p>Content</p>
              <p>More content</p>
              <p>Even more content</p>
            </div>
          );
        }
      `,
      options: [{ max: 3 }],
      errors: [
        {
          message: "JSX block has 6 lines (max allowed is 3).",
          type: "JSXElement",
        },
      ],
    },
    // JSX Fragment - invalid case
    {
      code: `
        function Component() {
          return (
            <>
              <h1>Title</h1>
              <p>Content</p>
              <p>More content</p>
              <p>Even more content</p>
              <p>Lots of content</p>
              <p>So much content</p>
              <p>Content everywhere</p>
              <p>Never ending content</p>
              <p>Content galore</p>
              <p>Content overload</p>
              <p>Content explosion</p>
              <p>Content party</p>
              <p>Content festival</p>
              <p>Content celebration</p>
              <p>Content extravaganza</p>
              <p>Content bonanza</p>
              <p>Content fiesta</p>
              <p>Content carnival</p>
              <p>Content gala</p>
              <p>Content soiree</p>
              <p>Content gathering</p>
              <p>Content assembly</p>
              <p>Content congregation</p>
              <p>Content meeting</p>
              <p>Content conference</p>
              <p>Content summit</p>
              <p>Content convention</p>
              <p>Content symposium</p>
              <p>Content workshop</p>
              <p>Content seminar</p>
              <p>Content lecture</p>
              <p>Content presentation</p>
              <p>Content demonstration</p>
              <p>Content exhibition</p>
              <p>Content showcase</p>
              <p>Content display</p>
              <p>Content reveal</p>
              <p>Content unveiling</p>
              <p>Content disclosure</p>
              <p>Content announcement</p>
              <p>Content proclamation</p>
              <p>Content declaration</p>
              <p>Content statement</p>
              <p>Content utterance</p>
            </>
          );
        }
      `,
      errors: [
        {
          message: "JSX block has 46 lines (max allowed is 40).",
          type: "JSXFragment",
        },
      ],
    },
    // Arrow function with JSX return - invalid case
    {
      code: `
        const Component = () => {
          return (
            <div>
              <h1>Title</h1>
              <p>Content</p>
              <p>More content</p>
              <p>Even more content</p>
              <p>Lots of content</p>
              <p>So much content</p>
              <p>Content everywhere</p>
              <p>Never ending content</p>
              <p>Content galore</p>
              <p>Content overload</p>
              <p>Content explosion</p>
              <p>Content party</p>
              <p>Content festival</p>
              <p>Content celebration</p>
              <p>Content extravaganza</p>
              <p>Content bonanza</p>
              <p>Content fiesta</p>
              <p>Content carnival</p>
              <p>Content gala</p>
              <p>Content soiree</p>
              <p>Content gathering</p>
              <p>Content assembly</p>
              <p>Content congregation</p>
              <p>Content meeting</p>
              <p>Content conference</p>
              <p>Content summit</p>
              <p>Content convention</p>
              <p>Content symposium</p>
              <p>Content workshop</p>
              <p>Content seminar</p>
              <p>Content lecture</p>
              <p>Content presentation</p>
              <p>Content demonstration</p>
              <p>Content exhibition</p>
              <p>Content showcase</p>
              <p>Content display</p>
              <p>Content reveal</p>
              <p>Content unveiling</p>
              <p>Content disclosure</p>
              <p>Content announcement</p>
              <p>Content proclamation</p>
              <p>Content declaration</p>
              <p>Content statement</p>
              <p>Content utterance</p>
              <p>Content expression</p>
            </div>
          );
        };
      `,
      errors: [
        {
          message: "JSX block has 47 lines (max allowed is 40).",
          type: "JSXElement",
        },
      ],
    },
  ],
});
