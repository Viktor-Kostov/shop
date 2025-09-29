<template>
  <form @submit.prevent="onSubmit" class="auth">
    <slot />

    <div v-if="error" class="err">{{ error }}</div>

    <button :disabled="loading" type="submit">{{ submitLabel }}</button>
  </form>
</template>

<script>
export default {
  props: {
    submitLabel: { type: String, default: 'Submit' },

    error: String,

    loading: Boolean,

    onSubmit: Function,
  },
}
</script>

<style scoped>
.auth {
  display: flex;

  flex-direction: column;

  gap: 0.75rem;

  max-width: 340px;
}

.err {
  color: #d9534f;
  font-size: 0.9rem;
}

button {
  background: #42b883;

  color: #fff;

  border: none;

  padding: 0.6rem;

  cursor: pointer;

  border-radius: 4px;
}

input {
  padding: 0.5rem;

  border: 1px solid #ccc;

  border-radius: 4px;
}
</style>
