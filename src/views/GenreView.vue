<template>
  <div class="page-wrapper">
    <DataTable
      title="Управление жанрами"
      subtitle="Добавление, редактирование и удаление жанров"
      icon="bi-tags"
      :columns="columns"
      :data="items"
      @add="openAddModal"
      @edit="editItem"
      @delete="remove"
      @refresh="load"
    />
    
    <!-- Модальное окно добавления/редактирования -->
    <div class="modal fade" id="genreModal" tabindex="-1" ref="modal">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title">
              <i :class="isEditing ? 'bi-pencil-square' : 'bi-plus-circle'" class="me-2"></i>
              {{ isEditing ? 'Редактировать жанр' : 'Добавить жанр' }}
            </h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label fw-bold">Название жанра</label>
              <input 
                type="text" 
                class="form-control" 
                v-model="form.name"
                placeholder="Введите название..."
                @keyup.enter="save"
              />
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Отмена</button>
            <button type="button" class="btn btn-primary" @click="save">
              <i class="bi bi-check-lg me-1"></i> Сохранить
            </button>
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
  components: { DataTable },
  
  data() {
    return {
      items: [],
      form: { id: null, name: '' },
      isEditing: false,
      modal: null
    }
  },
  
  computed: {
    columns() {
      return [
        { key: 'id', label: 'ID', width: '80px' },
        { key: 'name', label: 'Название жанра', icon: 'bi-tag' }
      ]
    }
  },
  
  mounted() {
    this.load()
    this.modal = new Modal(document.getElementById('genreModal'))
  },
  
  methods: {
    async load() {
      try {
        const res = await axios.get("http://localhost:6868/api/genres")
        this.items = res.data
        this.showToast('success', 'Загружено', `${this.items.length} жанров`)
      } catch (error) {
        console.error(error)
        this.showToast('danger', 'Ошибка', 'Не удалось загрузить жанры')
      }
    },
    
    openAddModal() {
      this.isEditing = false
      this.form = { id: null, name: '' }
      this.modal.show()
    },
    
    editItem(item) {
      this.isEditing = true
      this.form = { ...item }
      this.modal.show()
    },
    
    async save() {
      if (!this.form.name.trim()) {
        this.showToast('warning', 'Внимание', 'Введите название жанра')
        return
      }
      
      try {
        if (this.isEditing) {
          await axios.put(`http://localhost:6868/api/genres/${this.form.id}`, this.form)
          this.showToast('success', 'Успех', 'Жанр обновлен')
        } else {
          await axios.post("http://localhost:6868/api/genres", { name: this.form.name })
          this.showToast('success', 'Успех', 'Жанр добавлен')
        }
        await this.load()
        this.modal.hide()
      } catch (error) {
        this.showToast('danger', 'Ошибка', 'Операция не выполнена')
      }
    },
    
    async remove(id) {
      if (confirm('Удалить этот жанр?')) {
        try {
          await axios.delete(`http://localhost:6868/api/genres/${id}`)
          await this.load()
          this.showToast('success', 'Успех', 'Жанр удален')
        } catch (error) {
          this.showToast('danger', 'Ошибка', 'Не удалось удалить')
        }
      }
    },
    
    showToast(type, title, message) {
      // Эмитим событие для App.vue
      this.$root.$emit('show-toast', { type, title, message })
    }
  }
}
</script>

<style scoped>
.page-wrapper {
  animation: slideUp 0.4s ease;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>