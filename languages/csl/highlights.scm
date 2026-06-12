; Highlight captures mirror the bundled Cerebras VS Code TextMate grammar.

(comment) @comment

(string) @string
(char_literal) @string
(escape_sequence) @string.escape

(number) @number
(builtin) @function.builtin
(keyword) @keyword
(type) @type.builtin
(constant) @constant.builtin
(identifier) @variable
(operator) @operator

[
  "{"
  "}"
  "["
  "]"
  "("
  ")"
] @punctuation.bracket

(punctuation) @punctuation.delimiter
