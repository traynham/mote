(emphasis
  (emphasis_delimiter) @markup.italic.delimiter) @markup.italic
(strong_emphasis
  (emphasis_delimiter) @markup.bold.delimiter) @markup.bold
(strikethrough
  (emphasis_delimiter) @markup.strikethrough.delimiter) @markup.strikethrough
(code_span
  (code_span_delimiter) @markup.code.delimiter) @markup.code

(backslash_escape) @markup.string.escape
(hard_line_break) @markup.string.escape

(link_title) @markup.string
(link_destination) @markup.link

(link_label
  "[" @markup.link-label.bracket @punctuation.delimiter
  "]" @markup.link-label.bracket @punctuation.delimiter
  ) @markup.link-label
((link_label
  "[" @markup.link-label.bracket @punctuation.delimiter
  "]" @markup.link-label.bracket @punctuation.delimiter
  ) @markup.link-label.value.number
  (#match? @markup.link-label.value.number "^\[\d+\]$")
)

(uri_autolink) @markup.link
(email_autolink) @markup.link

(inline_link [ "[" "]" "(" ")" ] @markup.link-label.bracket @punctuation.delimiter)
(shortcut_link [ "[" "]" ] @markup.link-label.bracket @punctuation.delimiter)
(full_reference_link [ "[" "]" ] @markup.link-label.bracket @punctuation.delimiter)

(image "!" @operator)
(image_description) @markup.link-label
(image [ "[" "]" "(" ")" ] @markup.link-label.bracket @punctuation.delimiter)

(entity_reference) @value.entity

((mote_identifier) @keyword
 (#eq? @keyword "using")
 (#set! priority 10))
((mote_open_tag_function
  function: (mote_tag_name) @type
  body: (mote_tag_body
    (mote_identifier) @identifier.variable
    (mote_identifier) @keyword
    (mote_identifier) @tag.attribute.value))
 (#eq? @type "each")
 (#eq? @keyword "using")
 (#set! priority 20))
((mote_open_tag_function
  function: (mote_tag_name) @type
  body: (mote_tag_body
    (mote_identifier) @identifier.variable
    (mote_identifier) @keyword
    (mote_path_chain) @tag.attribute.value))
 (#eq? @type "each")
 (#eq? @keyword "using")
 (#set! priority 20))
((mote_open_tag_function
  function: (mote_tag_name) @type
  body: (mote_tag_body
    (mote_identifier) @identifier.variable))
 (#match? @type "^(if|unless)$")
 (#set! priority 20))
((mote_call_suffix
  name: (mote_class) @tag.framework
  open: "(" @tag.framework.open
  close: ")" @tag.framework.close)
 (#set! priority 40))
((mote_call_suffix_with_args
  name: (mote_class) @tag.framework
  open: "(" @tag.framework.open
  close: ")" @tag.framework.close)
 (#set! priority 40))
(mote_container open: (mote_container_open_tag
  name: (mote_tag_name) @tag.framework))
(mote_open_tag_function function: (mote_tag_name) @tag.framework)
(mote_close_tag name: (mote_tag_name) @tag.framework)
(mote_close_tag name: (mote_path_chain) @tag.framework)
((mote_path_call name: (mote_tag_name) @tag.framework)
 (#set! priority 40))
((mote_path_call open: "(" @tag.framework.open close: ")" @tag.framework.close)
 (#set! priority 40))
((mote_path_tail
  separator: "." @tag.framework
  segment: (mote_path_segment (mote_path_call)))
 (#set! priority 20))
(mote_path_tail separator: "." @punctuation.delimiter)
((mote_path_chain
  (mote_identifier) @identifier.variable)
 (#set! priority 15))
(mote_open_tag_name name: (mote_tag_name) @identifier.variable)
(mote_open_tag_name name: (mote_path_chain) @identifier.variable)
(mote_open_tag_function separator: ":" @punctuation.special)
(mote_string) @tag.attribute.value
(mote_number) @value.number
(mote_boolean) @value.boolean
(mote_null) @value.null
(mote_param
  name: (mote_identifier) @tag.attribute.name
  operator: "=" @tag.attribute.operator)
(mote_param value: (mote_string) @tag.attribute.value)
(mote_param value: (mote_number) @tag.attribute.value)
(mote_param value: (mote_boolean) @tag.attribute.value)
(mote_param value: (mote_null) @tag.attribute.value)
(mote_param value: (mote_identifier) @tag.attribute.value)
(mote_param value: (mote_path_chain) @tag.attribute.value)
(mote_class) @tag.attribute.value
(mote_id) @tag.attribute.value
(mote_flag) @tag.attribute.name
(mote_identifier) @identifier.variable
(mote_ternary) @punctuation.special
(mote_operator) @operator
(mote_punctuation) @punctuation.delimiter
(mote_tag "[" @punctuation.special)
(mote_tag "]" @punctuation.special)
(mote_tag "/" @punctuation.special)
