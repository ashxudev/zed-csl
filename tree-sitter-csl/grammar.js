const KEYWORDS = [
  "align",
  "and",
  "asm",
  "break",
  "comptime",
  "const",
  "continue",
  "else",
  "export",
  "extern",
  "fn",
  "for",
  "handler",
  "if",
  "inline",
  "layout",
  "linkname",
  "linksection",
  "noinline",
  "or",
  "param",
  "return",
  "struct",
  "task",
  "var",
  "volatile",
  "while",
];

const TYPES = [
  "anytype",
  "bf16",
  "bool",
  "cb16",
  "color",
  "comptime_float",
  "comptime_int",
  "comptime_string",
  "comptime_struct",
  "control_task_id",
  "data_task_id",
  "direction",
  "dsd",
  "dsr_dest",
  "dsr_src0",
  "dsr_src1",
  "f16",
  "f32",
  "f64",
  "i8",
  "i16",
  "i32",
  "i64",
  "input_queue",
  "local_task_id",
  "output_queue",
  "sr",
  "type",
  "u8",
  "u16",
  "u32",
  "u64",
  "ut_id",
  "void",
  "xdsr",
];

const CONSTANTS = ["false", "true", "EAST", "WEST", "NORTH", "SOUTH", "RAMP"];

module.exports = grammar({
  name: "csl",

  extras: ($) => [/\s/, $.comment],

  rules: {
    source_file: ($) => repeat($._item),

    _item: ($) =>
      choice(
        $.block,
        $.bracketed,
        $.parenthesized,
        $.string,
        $.char_literal,
        $.number,
        $.builtin,
        $.keyword,
        $.type,
        $.constant,
        $.identifier,
        $.operator,
        $.punctuation,
      ),

    block: ($) => seq("{", repeat($._item), "}"),
    bracketed: ($) => seq("[", repeat($._item), "]"),
    parenthesized: ($) => seq("(", repeat($._item), ")"),

    comment: () => token(seq("//", /.*/)),

    string: ($) =>
      seq(
        '"',
        repeat(choice($.escape_sequence, token.immediate(/[^"\\\n]+/))),
        '"',
      ),

    char_literal: ($) =>
      seq(
        "'",
        repeat(choice($.escape_sequence, token.immediate(/[^'\\\n]+/))),
        "'",
      ),

    escape_sequence: () => token.immediate(seq("\\", /./)),

    number: () =>
      token(
        choice(
          /0x[0-9a-fA-F_]+/,
          /0o[0-7_]+/,
          /0b[01_]+/,
          /[0-9][0-9_]*\.[0-9_]+([eE][+-]?[0-9_]+)?/,
          /[0-9][0-9_]*[eE][+-]?[0-9_]+/,
          /[0-9][0-9_]*/,
        ),
      ),

    builtin: () => token(prec(4, /@[A-Za-z_][A-Za-z0-9_]*/)),

    keyword: () => token(prec(3, choice(...KEYWORDS))),
    type: () => token(prec(3, choice(...TYPES))),
    constant: () => token(prec(3, choice(...CONSTANTS))),

    identifier: () => token(prec(1, /[A-Za-z_][A-Za-z0-9_]*/)),

    operator: () =>
      token(
        choice(
          "->",
          "==",
          "!=",
          "<=",
          ">=",
          "&&",
          "||",
          "+=",
          "-=",
          "*=",
          "/=",
          "%=",
          "&=",
          "|=",
          "^=",
          "<<",
          ">>",
          "..",
          "+",
          "-",
          "*",
          "/",
          "%",
          "=",
          "^",
          "&",
          "|",
          "!",
          ">",
          "<",
          "~",
        ),
      ),

    punctuation: () => token(choice(".", ",", ";", ":")),
  },
});
