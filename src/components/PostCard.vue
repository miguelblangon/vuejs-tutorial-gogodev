	<template> 
    <div class="post-card">
        <h3>Titulo</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quas asperiores cumque reiciendis. Officiis pariatur molestiae voluptates, rem aut deleniti. Repellat, distinctio odio. Labore laborum, sequi quis corporis inventore fuga facere!</p>
        <PostBtn />
    </div>
	</template>
	<script lang="ts" setup>
        import PostBtn from './PostBtn.vue'; 
	</script>
	<style scoped>   
    .post-card{
        border-radius: 15px;
        padding: 10px;
        margin: 5px;
        border: 1px solid red;
    }
	</style>
	