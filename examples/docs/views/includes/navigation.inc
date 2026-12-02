<aside class="sidebar">
	<details class="mobile-nav" open>
		<summary>Documentation navigation</summary>
		<nav aria-label="Documentation">
			[each: group using navigation]
				<div class="nav-group">
					<h2>[group.title]</h2>
					[each: entry using group.items]
						[if: entry.url == currentPath]
							<a class="current" aria-current="page" href="[entry.url]">[entry.title]</a>
						[else]
							<a href="[entry.url]">[entry.title]</a>
						[/if]
					[/each]
				</div>
			[/each]
		</nav>
	</details>
</aside>
