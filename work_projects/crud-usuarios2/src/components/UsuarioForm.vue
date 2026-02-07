<script setup>
import { ref, watch } from 'vue'

const props = defineProps(['isOpen', 'userToEdit'])
const emit = defineEmits(['close', 'save'])

const user = ref({ name: '', username: '', email: '', phone: '' })
const error = ref('')

watch(
  () => props.userToEdit,
  (newVal) => {
    if (newVal) user.value = { ...newVal }
    else user.value = { name: '', username: '', email: '', phone: '' }
  },
  { immediate: true },
)

const handleSubmit = () => {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.value.email)) {
    error.value = 'El email no parece ser válido.'
    return
  }
  emit('save', { ...user.value })
  error.value = ''
}
</script>

<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 backdrop-blur-md p-4"
  >
    <div
      class="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl p-8 transform transition-all scale-100 animate-in zoom-in duration-200"
    >
      <h3 class="text-2xl font-black text-gray-800 text-center">
        {{ user.id ? 'Editar Perfil' : 'Nuevo Usuario' }}
      </h3>

      <form @submit.prevent="handleSubmit" class="space-y-4 mt-6">
        <div>
          <label
            class="text-xs font-black hover:text-blue-500 uppercase tracking-widest text-gray-400 ml-2"
            >Nombre</label
          >
          <input
            v-model="user.name"
            type="text"
            required
            class="w-full mt-1 p-4 bg-gray-50 hover:bg-blue-100 border-none rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none font-medium"
          />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label
              class="text-xs font-black hover:text-green-500 uppercase tracking-widest text-gray-400 ml-2"
              >Usuario</label
            >
            <input
              v-model="user.username"
              type="text"
              required
              class="w-full mt-1 p-4 bg-gray-50 hover:bg-green-100 border-none rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none font-medium"
            />
          </div>
          <div>
            <label
              class="text-xs font-black hover:text-red-500 uppercase tracking-widest text-gray-400 ml-2"
              >Teléfono</label
            >
            <input
              v-model="user.phone"
              type="text"
              required
              class="w-full mt-1 p-4 bg-gray-50 hover:bg-red-100 border-none rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none font-medium"
            />
          </div>
        </div>

        <div>
          <label
            class="text-xs font-black hover:text-yellow-500 uppercase tracking-widest text-gray-400 ml-2"
            >Email</label
          >
          <input
            v-model="user.email"
            type="email"
            required
            class="w-full mt-1 p-4 bg-gray-50 hover:bg-yellow-100 border-none rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none font-medium"
          />
        </div>

        <p
          v-if="error"
          class="text-red-500 text-xs font-bold text-center bg-red-50 py-2 rounded-lg italic"
        >
          {{ error }}
        </p>

        <div class="flex gap-4 pt-6">
          <button
            type="button"
            @click="$emit('close')"
            class="flex-1 py-4 text-gray-400 font-bold hover:text-gray-600 transition-colors"
          >
            Cerrar
          </button>
          <button
            type="submit"
            class="flex-1 py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl shadow-lg shadow-blue-200 transition-all"
          >
            {{ user.id ? 'Actualizar' : 'Crear' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
