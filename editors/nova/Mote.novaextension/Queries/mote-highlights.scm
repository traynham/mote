(tag_name) @tag.name
(erroneous_end_tag_name) @tag.name.error
(doctype) @processing.doctype

; Attribute names and values
((attribute
    (attribute_name) @tag.attribute.name
    ["="]? @tag.attribute.operator
    [
      (attribute_value) @tag.attribute.value
      (quoted_attribute_value
        ["\"" "'"] @tag.attribute.value.delimiter.left
        (_)? @tag.attribute.value
        ["\"" "'"] @tag.attribute.value.delimiter.right
      )
    ]?
  )
  (#not-match? @tag.attribute.name "(?i)^(src|href)$")
)

; Link attribute names and values
((attribute
    (attribute_name) @tag.attribute.name
    ["="]? @tag.attribute.operator
    [
      (attribute_value) @tag.attribute.value.link
      (quoted_attribute_value
        ["\"" "'"] @tag.attribute.value.delimiter.left
        (_)? @tag.attribute.value.link
        ["\"" "'"] @tag.attribute.value.delimiter.right
      )
    ]?
  )
  (#match? @tag.attribute.name "(?i)^(src|href)$")
)

(start_tag ["<" ">"] @tag.bracket)
(end_tag ["</" ">"] @tag.bracket)
(self_closing_tag ["<" "/>" ] @tag.bracket)

(entity) @value.entity
(comment) @comment

(frontmatter_delimiter) @punctuation.special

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
((mote_container
  open: (mote_container_open_tag name: (mote_tag_name) @tag.framework)
  close: (mote_close_tag name: (mote_tag_name) @_closing))
 (#eq? @tag.framework @_closing)
 (#set! priority 20))
(mote_container_open_tag name: (mote_tag_name) @identifier.variable)
(mote_bare_lookup name: (mote_tag_name) @identifier.variable)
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
"[" @punctuation.special
"]" @punctuation.special
"/" @punctuation.special

(mote_script ["[%" "%]"] @punctuation.special)
(mote_script_head) @type
(mote_script_path) @identifier.variable
(mote_script_close "/" @punctuation.special (mote_tag_name) @type)
(mote_lookup "$" @operator)
(mote_script_end) @punctuation.delimiter
(mote_script_group ["[" "]" "{" "}" "(" ")"] @punctuation.delimiter)
