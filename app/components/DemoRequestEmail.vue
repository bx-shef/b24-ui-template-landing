<script setup lang="ts">
const email = defineModel<string>({ required: true })
const error = ref('')

function validationMessage(input: HTMLInputElement) {
  if (input.validity.valueMissing) return 'Введите адрес электронной почты.'
  if (input.validity.typeMismatch) return 'Введите адрес в формате name@example.org.'
  return ''
}

function onInvalid(event: Event) {
  const input = event.target
  if (!(input instanceof HTMLInputElement)) return
  event.preventDefault()
  error.value = validationMessage(input)
  input.focus()
}

function onInput(event: Event) {
  if (error.value && event.target instanceof HTMLInputElement) {
    error.value = validationMessage(event.target)
  }
}
</script>

<template>
  <B24FormField
    label="Email для подтверждения"
    name="email"
    :error="error || undefined"
    class="w-full text-start"
    @invalid.capture="onInvalid"
    @input="onInput"
  >
    <B24Input
      v-model="email"
      class="w-full"
      type="email"
      autocomplete="email"
      required
      :b24ui="{ base: 'min-h-11 outline-1 -outline-offset-1 outline-slate-500 dark:outline-slate-400 focus:outline-2' }"
      @focus.once="trackAction('form_start')"
    />
    <template v-if="error" #error><span role="alert">{{ error }}</span></template>
  </B24FormField>
</template>
