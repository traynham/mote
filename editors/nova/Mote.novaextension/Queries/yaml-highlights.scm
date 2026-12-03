(comment) @comment
(block_mapping_pair
  key: (_) @tag.attribute.name
  (#set! priority 10))
(flow_pair
  key: (_) @tag.attribute.name
  (#set! priority 10))
(directive_name) @keyword
(yaml_version) @value.number
(tag) @type
(tag_handle) @type
(tag_prefix) @tag.attribute.value
(anchor) @label
(anchor_name) @label
(alias) @label
(alias_name) @label
(boolean_scalar) @value.boolean
(null_scalar) @value.null
(integer_scalar) @value.number
(float_scalar) @value.number.float
(double_quote_scalar) @tag.attribute.value
(single_quote_scalar) @tag.attribute.value
(string_scalar) @tag.attribute.value
(plain_scalar) @tag.attribute.value
(block_scalar) @tag.attribute.value
