<dialog class="search-palette" id="search-palette" aria-label="Search documentation">
	<form action="/search" method="get" role="search">
		<label class="sr-only" for="palette-query">Search documentation</label>
		<div class="palette-input">
			<input id="palette-query" name="q" type="search" placeholder="Search documentation…" maxlength="120" autocomplete="off" autofocus>
			<button type="button" data-close-search aria-label="Close search">Esc</button>
		</div>
		<p class="palette-status" role="status"></p>
		<ul class="palette-results" aria-label="Search results"></ul>
		<footer class="palette-footer">
			<span>↑ ↓ to navigate · Enter to open</span>
			<button type="submit">All results</button>
		</footer>
	</form>
</dialog>
