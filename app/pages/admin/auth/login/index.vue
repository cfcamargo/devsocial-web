<script setup lang="ts">
import { definePageMeta, useI18n } from '#imports'
import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import { z } from 'zod'
import { computed } from 'vue'

definePageMeta({
  layout: 'admin', // assuming the admin layout is used, based on the URL /admin/auth/login
})

const { t } = useI18n()

// Define Zod validation schema
// Define Zod validation schema
const schema = computed(() => z.object({
  email: z.string().min(1, t('admin.login.emailRequired')).email(t('admin.login.emailInvalid')),
  password: z.string().min(6, t('admin.login.passwordMin')),
}))
const validationSchema = computed(() => toTypedSchema(schema.value))
type FormValues = z.infer<typeof schema.value>

// Setup Vee Validate Form
const { handleSubmit, defineField, errors, isSubmitting } = useForm<FormValues>({
  validationSchema,
})

// Define fields to bind with v-model and v-bind
const [email, emailAttrs] = defineField('email')
const [password, passwordAttrs] = defineField('password')

// Form Submit Handler
const onSubmit = handleSubmit(async (values: FormValues) => {
  console.log('Login credentials:', values)
  // TODO: Integrate better-auth or custom login logic here
})
</script>

<template>
  <div class="flex items-center justify-center min-h-[80vh]">
    <UCard class="w-full max-w-md" :ui="{ body: 'p-6 sm:p-8' }">
      <div class="text-center mb-8">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">{{ $t('admin.login.title') }}</h1>
        <p class="text-sm text-gray-500 dark:text-gray-400 mt-2">
          {{ $t('admin.login.description') }}
        </p>
      </div>

      <form @submit.prevent="onSubmit" class="flex flex-col gap-2 space-y-6">
        <UFormField
          v-model="email" 
          v-bind="emailAttrs" 
          type="email" 
          icon="i-lucide-mail"
          size="lg"
          class="w-full"
          :error="errors.email"
          :help="errors.email"
        >
          <UInput :placeholder="$t('admin.login.emailPlaceholder')" class="w-full" />
        </UFormField>

        <UFormField
          v-model="password" 
          v-bind="passwordAttrs" 
          type="password" 
          icon="i-lucide-lock"
          :label="$t('admin.login.password')"
          size="lg"
          class="w-full"
          :error="errors.password"
          :help="errors.password"
        >
          <UInput placeholder="••••••••" class="w-full" />
        </UFormField>

        <!-- Rodapé do Form (Lembrar / Esqueceu senha) -->
        <div class="flex items-center justify-between">
          <label class="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 cursor-pointer">
            <UCheckbox name="remember" /> 
            <span>{{ $t('admin.login.remember') }}</span>
          </label>
          <NuxtLink to="/admin/auth/forgot-password" class="text-sm font-medium text-primary hover:underline">
            {{ $t('admin.login.forgotPassword') }}
          </NuxtLink>
        </div>

        <!-- Botão de Login -->
        <UButton 
          type="submit" 
          block 
          size="lg" 
          class="w-full mt-2" 
          :loading="isSubmitting"
        >
          {{ $t('admin.login.submit') }}
        </UButton>
      </form>
    </UCard>
  </div>
</template>
