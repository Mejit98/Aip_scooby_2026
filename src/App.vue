<template>
	<v-navigation-drawer app>
		<v-list-item>
			<v-list-item-content>
				<v-list-item-title class="title">
					КИПУ
				</v-list-item-title>
				<v-list-item-subtitle>
					Учебный проект
				</v-list-item-subtitle>
			</v-list-item-content>
		</v-list-item>
		
		<v-divider></v-divider>
		
		<p>Это навигационный список</p>
		
		<v-list dense>
			<v-list-item>
				<template v-slot:prepend>
					<v-icon icon="mdi-cake-variant"></v-icon>
				</template>
				<v-list-item-title>Link One</v-list-item-title>
			</v-list-item>
			<v-list-item>
				<template v-slot:prepend>
					<v-icon icon="mdi-cake-variant"></v-icon>
				</template>
				<v-list-item-title>Link Two</v-list-item-title>
			</v-list-item>
			<v-list-item>
				<template v-slot:prepend>
					<v-icon icon="mdi-cake-variant"></v-icon>
				</template>
				<v-list-item-title>Link Three</v-list-item-title>
			</v-list-item>
		</v-list>
	</v-navigation-drawer>
</template>

<script>
	export default {
		data() {
			return {
				drawer: false
			}
		}
	}
</script>


