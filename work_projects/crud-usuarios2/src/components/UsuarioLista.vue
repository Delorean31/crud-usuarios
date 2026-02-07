<script setup>
import { ref, onMounted, watch } from 'vue'
import axios from 'axios'
import UsuarioForm from './UsuarioForm.vue'

const users = ref([])
const isLoading = ref(true)
const isModalOpen = ref(false)
const usuarioSeleccionado = ref(null)

const fetchUsers = async () => {
  const savedUsers = localStorage.getItem('mis_usuarios')

  if (savedUsers) {
    users.value = JSON.parse(savedUsers)
    isLoading.value = false
  } else {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/users')
      users.value = response.data
      localStorage.setItem('mis_usuarios', JSON.stringify(users.value))
    } catch (error) {
      console.error('Error al cargar usuarios', error)
    } finally {
      isLoading.value = false
    }
  }
}

onMounted(fetchUsers)

const prepararEdicion = (user) => {
  usuarioSeleccionado.value = { ...user }
  isModalOpen.value = true
}

const guardarUsuario = (userData) => {
  if (userData.id) {
    const index = users.value.findIndex((u) => u.id === userData.id)
    if (index !== -1) users.value[index] = userData
  } else {
    const maxId = users.value.length > 0 ? Math.max(...users.value.map((u) => u.id)) : 0
    users.value.push({ ...userData, id: maxId + 1 })
  }
  cerrarModal()
}

const eliminarUsuario = (id) => {
  if (window.confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
    users.value = users.value.filter((user) => user.id !== id)
  }
}

const cerrarModal = () => {
  isModalOpen.value = false
  usuarioSeleccionado.value = null
}

watch(
  users,
  (newUsers) => {
    localStorage.setItem('mis_usuarios', JSON.stringify(newUsers))
  },
  { deep: true },
)
</script>

<template>
  <div>
    <div>
      <h1 class="text-4xl text-center font-black text-gray-800 tracking-tight italic">
        <span class="text-green-400">CRUD</span> <span class="text-blue-500">Usuarios</span>
      </h1>
      <button
        @click="isModalOpen = true"
        class="mt-6 bg-violet-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-2xl shadow-lg transition-all hover:-translate-y-1 active:scale-95"
      >
        Nuevo Usuario
      </button>
    </div>

    <div v-if="isLoading" class="flex flex-col items-center justify-center py-20">
      <div
        class="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"
      ></div>
      <p class="mt-4 text-gray-500 font-medium">Obteniendo datos de la API...</p>
    </div>

    <div v-else class="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 mt-10">
      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead>
            <tr
              class="bg-gray-50/50 border-b border-gray-100 text-gray-400 text-xs uppercase tracking-widest font-bold"
            >
              <th class="px-4 py-4">ID</th>
              <th class="px-4 py-4">Nombre</th>
              <th class="px-4 py-4">Usuario</th>
              <th class="px-4 py-4">Email</th>
              <th class="px-4 py-4">Teléfono</th>
              <th class="px-4 py-4 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            <tr
              v-for="user in users"
              :key="user.id"
              class="group hover:bg-violet-50 transition-colors"
            >
              <td class="px-4 py-4 font-mono text-sm text-gray-400">#{{ user.id }}</td>
              <td class="px-4 py-4">
                <div class="font-bold text-gray-800">{{ user.name }}</div>
              </td>
              <td class="px-4 py-4">
                <div class="text-xs text-gray-400 font-medium italic">@{{ user.username }}</div>
              </td>
              <td class="px-4 py-4 text-sm text-gray-600">{{ user.email }}</td>
              <td class="px-4 py-4 text-sm text-gray-600">{{ user.phone }}</td>
              <td class="px-4 py-4">
                <div class="flex justify-center gap-4">
                  <button
                    @click="prepararEdicion(user)"
                    class="text-blue-600 hover:text-violet-800 font-bold text-sm rounded-xl border-1 border-green-200 py-2 px-4 bg-blue-50"
                  >
                    Editar
                  </button>
                  <button
                    @click="eliminarUsuario(user.id)"
                    class="text-red-600 hover:text-orange-500 font-bold text-sm rounded-xl border-1 border-green-200 py-2 px-3 bg-orange-50"
                  >
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <UsuarioForm
      :isOpen="isModalOpen"
      :userToEdit="usuarioSeleccionado"
      @close="cerrarModal"
      @save="guardarUsuario"
    />
  </div>
</template>
