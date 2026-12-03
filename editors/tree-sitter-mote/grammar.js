/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

const html = require('tree-sitter-html/grammar')

module.exports = grammar(html, {
	name: 'mote',
	conflicts: $ => [
		[$.mote_path_chain, $.mote_tag_body],
		[$.mote_container_open_tag, $.mote_bare_lookup]
	],

	rules: {
		document: $ => seq(
			optional($.frontmatter),
			repeat($._node)
		),

		_node: $ => choice(
			$.mote_script,
			$.mote_container,
			$.mote_tag,
			$.doctype,
			$.entity,
			$.text,
			$.element,
			$.script_element,
			$.style_element,
			$.erroneous_end_tag
		),

		text: _ => /[^<>&\s\[]([^<>&\[]*[^<>&\s\[])?/,

		attribute_value: _ => /[^<>'"=\s\[]+/,

		quoted_attribute_value: $ => choice(
			seq('"', repeat(choice($.mote_tag, $.attribute_value)), '"'),
			seq("'", repeat(choice($.mote_tag, $.attribute_value)), "'")
		),

		frontmatter: $ => seq(
			field('delimiter', $.frontmatter_delimiter),
			optional(field('content', $.frontmatter_body)),
			field('delimiter', $.frontmatter_delimiter)
		),

		frontmatter_delimiter: _ => token(prec(1, '---')),

		frontmatter_body: $ => repeat1(choice($.frontmatter_line, $.frontmatter_newline)),

		frontmatter_line: _ => token(prec(-1, /[^\r\n]+/)),

		frontmatter_newline: _ => /\r?\n/,

		mote_container: $ => prec.right(1, seq(
			field('open', $.mote_container_open_tag),
			repeat($.mote_container_content),
			field('close', $.mote_close_tag)
		)),

		mote_container_open_tag: $ => seq(
			field('open', '['),
			field('name', $.mote_tag_name),
			field('close', ']')
		),

		mote_container_content: $ => choice(
			$.mote_script,
			$.mote_container,
			$.mote_lookup,
			$.mote_bare_lookup,
			$.mote_open_tag_function,
			$.mote_open_tag_name,
			$.doctype,
			$.entity,
			$.text,
			$.element,
			$.script_element,
			$.style_element,
			$.erroneous_end_tag
		),

		mote_tag: $ => choice(
			$.mote_open_tag,
			$.mote_close_tag
		),

		mote_open_tag: $ => choice(
			$.mote_lookup,
			$.mote_bare_lookup,
			$.mote_open_tag_function,
			$.mote_open_tag_name
		),

		mote_lookup: $ => seq('[', '$', choice($.mote_path_chain, $.mote_identifier), ']'),

		mote_bare_lookup: $ => seq('[', field('name', $.mote_tag_name), ']'),

		mote_script: $ => seq(
			token(prec(2, '[%')),
			repeat($.mote_script_end),
			repeat(seq($.mote_script_statement, repeat1($.mote_script_end))),
			optional($.mote_script_statement),
			'%]'
		),

		mote_script_end: _ => token(prec(2, /[;\r\n]+/)),

		mote_script_statement: $ => choice(
			$.mote_script_close,
			seq($.mote_script_head, repeat($._mote_script_value)),
			repeat1($._mote_script_value)
		),

		mote_script_head: _ => token(prec(2, /[A-Za-z_]\w*[ \t]*:/)),

		mote_script_close: $ => seq('/', $.mote_tag_name),

		_mote_script_value: $ => choice(
			$.mote_script_path, $.mote_identifier, $.mote_string, $.mote_number,
			$.mote_boolean, $.mote_null, $.mote_flag, $.mote_id,
			$.mote_ternary, $.mote_operator, $.mote_script_group, ',', '$'
		),

		mote_script_path: _ => token(/[A-Za-z_]\w*(\.[A-Za-z0-9_]+)+/),

		mote_script_group: $ => choice(
			seq('[', repeat($._mote_script_nested), ']'),
			seq('{', repeat($._mote_script_nested), '}'),
			seq('(', repeat($._mote_script_nested), ')')
		),

		_mote_script_nested: $ => choice($._mote_script_value, $.mote_script_end),

		mote_open_tag_function: $ => seq(
			field('open', '['),
			field('function', $.mote_tag_name),
			field('separator', ':'),
			field('body', optional($.mote_tag_body)),
			field('close', ']')
		),

		mote_open_tag_name: $ => seq(
			field('open', '['),
			choice(
				prec(1, seq(
					field('name', $.mote_path_chain),
					field('body', optional($.mote_tag_body))
				)),
				seq(
					field('name', $.mote_tag_name),
					field('body', $.mote_tag_body)
				)
			),
			field('close', ']')
		),
		mote_close_tag: $ => seq(
			field('open', '['),
			field('closing', '/'),
			field('name', choice($.mote_path_chain, $.mote_tag_name)),
			field('close', ']')
		),

		mote_tag_name: _ => /[A-Za-z_][A-Za-z0-9_-]*/,

		mote_path_name: _ => /[A-Za-z_][A-Za-z0-9_-]*(\.[A-Za-z_][A-Za-z0-9_-]*)+/,

		mote_path_chain: $ => prec.left(seq(
			field('head', $.mote_identifier),
			repeat1($.mote_path_tail)
		)),

		mote_path_tail: $ => seq(
			field('separator', '.'),
			field('segment', $.mote_path_segment)
		),

		mote_path_segment: $ => choice(
			prec(1, $.mote_path_call),
			$.mote_identifier
		),

		mote_path_call: $ => seq(
			field('name', $.mote_tag_name),
			field('open', '('),
			optional($.mote_call_arguments),
			field('close', ')')
		),

		mote_call_arguments: $ => seq(
			field('argument', $.mote_call_argument),
			repeat(seq(
				field('separator', ','),
				field('argument', $.mote_call_argument)
			))
		),

		mote_call_argument: $ => choice(
			$.mote_path_chain,
			$.mote_identifier,
			$.mote_string,
			$.mote_number,
			$.mote_boolean,
			$.mote_null
		),

		mote_tag_body: $ => repeat1(choice(
			prec(1, $.mote_path_chain),
			$.mote_string,
			$.mote_number,
			$.mote_boolean,
			$.mote_null,
			prec(2, $.mote_param),
			prec(2, $.mote_call_suffix_with_args),
			prec(1, $.mote_call_suffix),
			$.mote_class,
			$.mote_id,
			$.mote_flag,
			$.mote_identifier,
			$.mote_ternary,
			$.mote_operator,
			$.mote_punctuation,
			$.mote_index
		)),

		mote_string: _ => token(choice(
			/"([^"\\]|\\.)*"/,
			/'([^'\\]|\\.)*'/
		)),

		mote_number: _ => token(/-?[0-9]+(\.[0-9]+)?/),

		mote_boolean: _ => token(/(true|false)/),

		mote_null: _ => token(/(null|undefined)/),

		mote_class: $ => seq(
			'.',
			field('name', $.mote_class_name)
		),

		mote_class_name: _ => token(/[A-Za-z0-9_-]+/),

		mote_id: _ => token(/#[A-Za-z0-9_-]+/),

		mote_flag: _ => token(/-[A-Za-z0-9_-]+/),

		mote_identifier: _ => token(/[A-Za-z_][A-Za-z0-9_]*/),

		mote_param: $ => prec(2, seq(
			field('name', $.mote_identifier),
			field('operator', '='),
			field('value', choice(
				$.mote_string,
				$.mote_number,
				$.mote_boolean,
				$.mote_null,
				$.mote_path_chain,
				$.mote_identifier
			))
		)),

		mote_call_suffix: $ => seq(
			field('name', $.mote_class),
			field('open', '('),
			field('close', ')')
		),

		mote_call_suffix_with_args: $ => seq(
			field('name', $.mote_class),
			field('open', '('),
			field('arguments', $.mote_call_arguments),
			field('close', ')')
		),

		mote_ternary: _ => token(/[?:]/),

		mote_operator: _ => token(
			/\|\||&&|===|==|!==|!=|<=|>=|<|>|!|=/
		),

		mote_punctuation: _ => token(/[(),.]/),

		mote_index: $ => seq(
			'[',
			optional(choice($.mote_string, $.mote_number, $.mote_identifier)),
			']'
		)
	}
})
