---
title: A Mote sample
---

# Hello, [name]

[Guide](/guide) and ![Cover](/cover.png)
[[Support|Get help]]

[callout]
  [note]Hello [$title].[/note]
  [include: 'card.inc', cardProps -scoped]
[/callout]

[callout: -markdown, title="Table of Contents"]
	# Table of Contents
	* Butterfly Effect
	1. Last Stop
   > Quoted **story title** and *author name*
   **Likes**: 6
   ~~Old title~~ and `inline code`
   ---
[/callout]

[%
  var: items = ["one", "two"]
  each: item using items
    item.upper(); loop.count
  /each
%]

<div class="[page.className]" data-kind="card">[page.title.upper()]</div>
<style>
  a[title] { color: green; }
</style>
<script>
  const first = rows[0]
</script>

```text
[var: this is a literal example]
```

## Read the handler request

| Field | Use |
| --- | :---: |
| `payload` | Active render data |
| **Content** | [page.title] |

```js
// JavaScript fence
export default {
  onProcess({ content }) {
    return Number(content) ** 2
  }
}
```

After the JavaScript fence.

~~~mote
[name]
~~~
