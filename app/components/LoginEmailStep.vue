<script setup lang="ts">
import type { LoginModalState } from '~/lib/auth-forms'

defineProps<{
  title: string
  description: string
  hasOAuth: boolean
  loading: boolean
}>()

const emit = defineEmits<{
  submit: []
  switch: [target: LoginModalState]
}>()
</script>

<template>
  <LoginStepHeader :title="title" :description="description" />
  <form class="space-y-4 pt-2" @submit.prevent="emit('submit')">
    <!-- LoginCredentialFields, bound by the modal that owns the form state -->
    <slot />
    <FormSubmitButton :loading="loading">{{ $t('common.signIn') }}</FormSubmitButton>
  </form>

  <button
    v-if="hasOAuth"
    class="w-full text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center justify-center gap-1"
    @click="emit('switch', 'sign-in')"
  >
    <Icon name="lucide:arrow-left" size="14" />
    {{ $t('auth.signIn.otherOptions') }}
  </button>

  <LoginSwitchPrompt :text="$t('auth.signIn.noAccount')" :action="$t('common.signUp')" @switch="emit('switch', 'sign-up-email')" />
</template>
