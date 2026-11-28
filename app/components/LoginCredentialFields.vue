<script setup lang="ts">
defineProps<{
  idPrefix: 'signin' | 'signup'
  passwordPlaceholder: string
  minlength?: number
}>()

const email = defineModel<string>('email', { required: true })
const password = defineModel<string>('password', { required: true })
const showPassword = defineModel<boolean>('showPassword', { required: true })
</script>

<template>
  <LoginEmailField :id="`${idPrefix}-email`" v-model="email" />
  <div class="space-y-2">
    <div v-if="$slots['password-action']" class="flex items-center justify-between">
      <label class="text-sm font-medium" :for="`${idPrefix}-password`">{{ $t('common.password') }}</label>
      <slot name="password-action" />
    </div>
    <label v-else class="text-sm font-medium" :for="`${idPrefix}-password`">{{ $t('common.password') }}</label>
    <PasswordInput
      :id="`${idPrefix}-password`"
      v-model="password"
      v-model:visible="showPassword"
      :placeholder="passwordPlaceholder"
      :minlength="minlength"
    />
  </div>
</template>
