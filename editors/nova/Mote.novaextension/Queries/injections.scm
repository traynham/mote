; Yaml frontmatter
((minus_metadata) @injection.content
 (#set! injection.language "mote_yaml")
)

; Inline Markdown
(
(inline) @injection.content
(#set! injection.language "markdown_inline")
)

; HTML blocks (use Mote so tags inside HTML can be parsed)
((html_block) @injection.content
 (#set! injection.language "mote"))

; Fenced code blocks
(fenced_code_block
  (info_string (language) @injection.language)
  (code_fence_content) @injection.content
)
