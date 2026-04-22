<template>
  <div class="page-wrapper">
    <DataTable
      title="Управление пользователями"
      subtitle="Регистрация, редактирование и управление пользователями"
      icon="bi-people"
      :columns="columns"
      :data="items"
      @add="openAddModal"
      @edit="editItem"
      @delete="remove"
    />
    
    <div class="modal fade" id="userModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title">
              <i :class="isEditing ? 'bi-pencil-square' : 'bi-person-plus'" class="me-2"></i>
              {{ isEditing ? 'Редактировать пользователя' : 'Добавить пользователя' }}
            </h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label fw-bold">Логин</label>
              <input type="text" class="form-control" v-model="form.login" required />
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">Email</label>
              <input type="email" class="form-control" v-model="form.email" required />
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">Пароль</label>
              <input type="password" class="form-control" v-model="form.password" required />
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">Роль</label>
              <select class="form-select" v-model="form.role">
                <option value="USER">USER</option>
                <option value="ADMIN">ADMIN</option>
              </select>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Отмена</button>
            <button type="button" class="btn btn-primary" @click="save">Сохранить</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios"
import DataTable from "@/components/DataTable.vue"
import { Modal } from 'bootstrap'

export default {
  name: 'UsersView',
  components: { DataTable },
  
  data() {
    return {
      items: [],
      form: {
        id: null,
        login: '',
        email: '',
        password: '',
        role: 'USER'
      },
      isEditing: false,
      modal: null
    }
  },
  
  computed: {
    columns() {
      return [
        { key: 'id', label: 'ID', width: '70px' },
        { key: 'login', label: 'Логин', icon: 'bi-person' },
        { key: 'email', label: 'Email' },
        { key: 'role', label: 'Роль', type: 'badge', width: '100px' }
      ]
    }
  },
  
  mounted() {
    this.load()
    const modalEl = document.getElementById('userModal')
    if (modalEl) this.modal = new Modal(modalEl)
  },
  
  methods: {
    async load() {
      try {
        const response = await axios.get("http://localhost:6868/api/users")
        this.items = response.data
      } catch (error) {
        console.error("Ошибка загрузки:", error)
      }
    },
    
    openAddModal() {
      this.isEditing = false
      this.form = {
        id: null,
        login: '',
        email: '',
        password: '',
        role: 'USER'
      }
      this.modal.show()
    },
    
    editItem(item) {
      this.isEditing = true
      this.form = { 
        id: item.id,
        login: item.login,
        email: item.email,
        password: '',
        role: item.role
      }
      this.modal.show()
    },
    
    async save() {
      if (!this.form.login || !this.form.email || !this.form.password) {
        alert('Заполните все поля')
        return
      }
      
      try {
        if (this.isEditing) {
          await axios.put(`http://localhost:6868/api/users/${this.form.id}`, this.form)
        } else {
          await axios.post("http://localhost:6868/api/users", this.form)
        }
        await this.load()
        this.modal.hide()
      } catch (error) {
        console.error("Ошибка сохранения:", error)
      }
    },
    
    async remove(id) {
      if (confirm('Удалить пользователя?')) {
        try {
          await axios.delete(`http://localhost:6868/api/users/${id}`)
          await this.load()
        } catch (error) {
          console.error("Ошибка удаления:", error)
        }
      }
    }
  }
}
</script>