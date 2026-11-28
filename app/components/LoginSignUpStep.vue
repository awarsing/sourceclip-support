<script setup lang="ts">
defineProps<{ loading: boolean }>()

const name = defineModel<string>('name', { required: true })

const emit = defineEmits<{ submit: []; signIn: [] }>()
</script>

<template>
  <LoginStepHeader :title="$t('auth.signUp.title')" />
  <form class="space-y-4 pt-2" @submit.prevent="emit('submit')">
    <div class="space-y-2">
      <label class="text-sm font-medium" for="signup-name">{{ $t('common.name') }}</label>
      <Input
        id="signup-name"
        v-model="name"
        type="text"
        :placeholder="$t('auth.signUp.namePlaceholder')"
        required
      />
    </div>
    <!-- LoginCredentialFields, bound by the modal that owns the form state -->
    <slot />
    <FormSubmitButton :loading="loading">{{ $t('common.signUp') }}</FormSubmitButton>
  </form>

  <LoginSwitchPrompt :text="$t('auth.signUp.haveAccount')" :action="$t('common.signIn')" @switch="emit('signIn')" />
</template>
