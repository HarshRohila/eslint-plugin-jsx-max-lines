"use strict";

module.exports = {
  rules: {
    "jsx-max-lines": {
      meta: {
        type: "suggestion",
        docs: {
          description: "Limit JSX block length to 40 lines",
          recommended: false,
        },
        schema: [
          {
            type: "object",
            properties: {
              max: { type: "number", default: 40 },
            },
            additionalProperties: false,
          },
        ],
        messages: {
          tooManyLines:
            "JSX block has {{count}} lines (max allowed is {{max}}).",
        },
      },
      create(context) {
        const maxLines = (context.options[0] && context.options[0].max) || 40;

        return {
          ReturnStatement(node) {
            if (!node.argument) return;
            if (
              node.argument.type === "JSXElement" ||
              node.argument.type === "JSXFragment"
            ) {
              const startLine = node.argument.loc.start.line;
              const endLine = node.argument.loc.end.line;
              const lineCount = endLine - startLine + 1;

              if (lineCount > maxLines) {
                context.report({
                  node: node.argument,
                  messageId: "tooManyLines",
                  data: { count: lineCount, max: maxLines },
                });
              }
            }
          },
        };
      },
    },
  },
};
