<template>
  <nav>
      <router-link to="/">Home</router-link>
      |
      <router-link to="/about">About</router-link>
      |
      <router-link to="/projects">Projects</router-link>
  </nav>
    <RouterView></RouterView>
</template>

<script setup>

</script>

<style scoped>
body {
    margin: 0;
    font-family: Arial, Helvetica, sans-serif;
    background-color: #f4f6f9;
}

nav {
    background-color: #2563eb;
    padding: 15px 30px;
    display: flex;
    gap: 20px;
}

nav a {
    color: white;
    text-decoration: none;
    padding: 8px 15px;
    border-radius: 5px;
    transition: 0.3s;
}

nav a:hover {
    background-color: rgba(255,255,255,0.2);
}

.router-link-active {
    background-color: white;
    color: #2563eb;
    font-weight: bold;
}

.page {
    max-width: 800px;
    margin: 30px auto;
    background: white;
    padding: 25px;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}
</style>
