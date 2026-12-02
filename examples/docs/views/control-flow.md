---
title: "Variables and control flow"
description: "Use typed variables, conditionals, each loops, while loops, and loop metadata."
group: "Guides"
url: "/docs/control-flow"
order: 50
layout: site.lay
block: body
md: false
---

# Variables and control flow

Use a variable assignment to set a quoted string, number, boolean, null, undefined, JSON value, or payload reference for the current render. Conditionals support comparisons, alternate branches, and logical expressions.

[docSample: 'branches']

## Iterate over a collection

An each loop can iterate over arrays or object entries. Its loop metadata includes zero-based index, one-based count, length, first, and last. A named iterator makes nested templates easier to read.

[docSample: 'each']

## Repeat while a condition is true

A while loop evaluates its condition before each iteration. Update the condition in the body. Index, count, and first are available while it renders. The default limit is 1,000 iterations.

By default, Mote removes one line ending immediately after each tag. Set
`trimTagReturns: false` when creating your Mote engine if those line endings
belong in the output, such as in a plain-text email.

[docSample: 'while']

## MoteScript

Start a MoteScript block with percent delimiters to write tags one per line or separate several on one
line with semicolons. The block ignores formatting whitespace between
statements and concatenates their output. Semicolons and spaces inside quoted
values remain part of the value.

[docSample: 'compact']
