<script setup lang="ts">
import { computed, nextTick, reactive, ref, useTemplateRef, watch } from "vue";
import { contactDraft, profiles, projectTypes } from "@/composables/contactDraft";
import { ContactError, sendContactRequest } from "@/services/contact";
import { formText as t } from "@/content/contact";
import { site } from "@/content/site";

type Field = "name" | "email" | "message";
type Status = "idle" | "sending" | "success" | "error";

const form = reactive({
  name: "",
  company: "",
  email: "",
  phone: "",
  profile: contactDraft.profile as string,
  project: projectTypes[0] as string,
  message: "",
  /** Champ piège : invisible pour les humains, rempli par les robots */
  website: "",
});

const errors = reactive<Partial<Record<Field, string>>>({});
const status = ref<Status>("idle");
const errorMessage = ref("");
const formEl = useTemplateRef<HTMLFormElement>("formEl");
const doneEl = useTemplateRef<HTMLElement>("doneEl");

// Type de bâtiment pré-sélectionné ailleurs sur la page
watch(
  () => contactDraft.profile,
  (p) => (form.profile = p),
);

function validate(): boolean {
  errors.name = form.name.trim() ? undefined : t.errors.name;
  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) ? undefined : t.errors.email;
  errors.message = form.message.trim().length >= 10 ? undefined : t.errors.message;
  return !errors.name && !errors.email && !errors.message;
}

async function submit() {
  if (status.value === "sending") return;
  if (!validate()) {
    await nextTick();
    formEl.value?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
    return;
  }

  status.value = "sending";
  try {
    if (!form.website) {
      const profileLabel = profiles.find((p) => p.value === form.profile)?.label ?? form.profile;
      await sendContactRequest({
        name: form.name.trim(),
        company: form.company.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        profile: profileLabel,
        project: form.project,
        message: form.message.trim(),
      });
    }
    status.value = "success";
    await nextTick();
    doneEl.value?.focus();
  } catch (e) {
    status.value = "error";
    errorMessage.value = e instanceof ContactError ? e.message : "Une erreur inattendue s'est produite.";
  }
}

function reset() {
  Object.assign(form, { name: "", company: "", email: "", phone: "", message: "", website: "" });
  status.value = "idle";
}

const mailtoFallback = computed(
  () => `mailto:${site.email}?subject=${encodeURIComponent(t.mailSubject)}&body=${encodeURIComponent(form.message)}`,
);
const describedBy = (f: Field) => (errors[f] ? `err-${f}` : undefined);

/** Champs : hauteur confortable, bordure contrastée (3:1), survol encre */
const field = "h-13 w-full border-field bg-base-100 px-4 text-body hover:border-base-content";
</script>

<template>
  <div class="rounded-box bg-base-200 p-5 sm:p-10">
    <div v-if="status === 'success'" ref="doneEl" tabindex="-1" role="status" class="outline-none">
      <h3 class="text-title">{{ t.success.title }}</h3>
      <p class="mt-3 text-ink-2">{{ t.success.text }}</p>
      <button type="button" class="btn mt-6 rounded-full border-base-content bg-transparent px-6" @click="reset">
        {{ t.success.again }}
      </button>
    </div>

    <form v-else ref="formEl" class="grid grid-cols-[minmax(0,1fr)] gap-5" novalidate @submit.prevent="submit">
      <div class="grid gap-5 sm:grid-cols-2">
        <label class="grid min-w-0 gap-2">
          <span class="text-sm font-medium text-ink-2">{{ t.labels.name }}</span>
          <input
            v-model="form.name"
            type="text"
            name="name"
            autocomplete="name"
            enterkeyhint="next"
            required
            class="input"
            :class="[field, { 'input-error': errors.name }]"
            :aria-invalid="!!errors.name"
            :aria-describedby="describedBy('name')"
          />
          <span v-if="errors.name" id="err-name" class="text-sm text-error">{{ errors.name }}</span>
        </label>
        <label class="grid min-w-0 gap-2">
          <span class="text-sm font-medium text-ink-2">{{ t.labels.email }}</span>
          <input
            v-model="form.email"
            type="email"
            name="email"
            inputmode="email"
            autocomplete="email"
            autocapitalize="off"
            enterkeyhint="next"
            required
            class="input"
            :class="[field, { 'input-error': errors.email }]"
            :aria-invalid="!!errors.email"
            :aria-describedby="describedBy('email')"
          />
          <span v-if="errors.email" id="err-email" class="text-sm text-error">{{ errors.email }}</span>
        </label>
        <label class="grid min-w-0 gap-2">
          <span class="text-sm font-medium text-ink-2">
            {{ t.labels.phone }} <span class="font-normal text-muted">{{ t.optional }}</span>
          </span>
          <input
            v-model="form.phone"
            type="tel"
            name="phone"
            inputmode="tel"
            autocomplete="tel"
            enterkeyhint="next"
            class="input"
            :class="field"
          />
        </label>
        <label class="grid min-w-0 gap-2">
          <span class="text-sm font-medium text-ink-2">
            {{ t.labels.company }} <span class="font-normal text-muted">{{ t.optional }}</span>
          </span>
          <input
            v-model="form.company"
            type="text"
            name="company"
            autocomplete="organization"
            enterkeyhint="next"
            class="input"
            :class="field"
          />
        </label>
        <label class="grid min-w-0 gap-2">
          <span class="text-sm font-medium text-ink-2">{{ t.labels.building }}</span>
          <select v-model="form.profile" name="profile" class="select" :class="field">
            <option v-for="p in profiles" :key="p.value" :value="p.value">{{ p.label }}</option>
          </select>
        </label>
        <label class="grid min-w-0 gap-2">
          <span class="text-sm font-medium text-ink-2">{{ t.labels.project }}</span>
          <select v-model="form.project" name="project" class="select" :class="field">
            <option v-for="p in projectTypes" :key="p">{{ p }}</option>
          </select>
        </label>
      </div>

      <label class="grid min-w-0 gap-2">
        <span class="text-sm font-medium text-ink-2">{{ t.labels.message }}</span>
        <textarea
          v-model="form.message"
          name="message"
          rows="4"
          required
          class="textarea min-h-30 w-full border-field bg-base-100 px-4 py-3 text-body hover:border-base-content"
          :class="{ 'textarea-error': errors.message }"
          :placeholder="t.placeholder"
          :aria-invalid="!!errors.message"
          :aria-describedby="describedBy('message')"
        />
        <span v-if="errors.message" id="err-message" class="text-sm text-error">{{ errors.message }}</span>
      </label>

      <!-- Piège à robots -->
      <div class="absolute -left-[9999px]" aria-hidden="true">
        <label
          >Site web <input v-model="form.website" type="text" name="website" tabindex="-1" autocomplete="off"
        /></label>
      </div>

      <div v-if="status === 'error'" role="alert" class="rounded-field border border-error/40 bg-base-100 p-4 text-sm">
        <p class="font-medium text-error">{{ errorMessage }}</p>
        <p class="mt-1 text-ink-2">
          {{ t.fallback }}
          <a :href="mailtoFallback" class="underline underline-offset-4">{{ site.email }}</a
          >.
        </p>
      </div>

      <div class="mt-1 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <button
          type="submit"
          class="btn h-13 rounded-full px-8 text-body btn-primary max-sm:w-full"
          :disabled="status === 'sending'"
        >
          <span v-if="status === 'sending'" class="loading loading-sm loading-spinner" aria-hidden="true" />
          {{ status === "sending" ? t.sending : t.submit }}
        </button>
        <p class="max-w-[38ch] flex-[1_1_15rem] text-sm text-ink-2">
          {{ t.privacy }}
          <RouterLink :to="t.privacyLink.to" class="underline underline-offset-4 hover:text-amber-deep">
            {{ t.privacyLink.label }}
          </RouterLink>
        </p>
      </div>
    </form>
  </div>
</template>
