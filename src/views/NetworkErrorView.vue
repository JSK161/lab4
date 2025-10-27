<template>
  <div class="network-error">
    <h1>Uh-Oh!</h1>

    <h3>
      It looks like you're experiencing some network issues, please take a breath and
      <a href="#" @click="$router.go(-1)">click here</a> to try again.
    </h3>
  </div>
</template>

<style scoped>
.network-error {
  max-width: 600px;
  margin: 50px auto;
  text-align: center;
  padding: 20px;
}

h1 {
  color: #f39c12;
  font-size: 36px;
}

h3 {
  color: #34495e;
  margin: 20px 0;
  line-height: 1.6;
}

a {
  color: #3498db;
  text-decoration: none;
  font-weight: bold;
}

a:hover {
  text-decoration: underline;
}
</style>