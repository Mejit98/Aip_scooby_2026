<template>
  <div class="page-wrapper">
    <DataTable
      title="Управление контентом"
      subtitle="Добавление, редактирование и управление контентом"
      icon="bi-film"
      :columns="columns"
      :data="items"
      @add="openAddModal"
      @edit="editItem"
      @delete="remove"
    />
    
    <!-- Модальное окно -->
    <div class="modal fade" id="contentModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title">
              <i :class="isEditing ? 'bi-pencil-square' : 'bi-plus-circle'" class="me-2"></i>
              {{ isEditing ? 'Редактировать контент' : 'Добавить контент' }}
            </h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label fw-bold">Название</label>
              <input type="text" class="form-control" v-model="form.name" required />
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">Жанр</label>
              <select class="form-select" v-model="form.genre_id">
                <option v-for="genre in genres" :key="genre.id" :value="genre.id">
                  {{ genre.name }}
                </option>
              </select>
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">Описание</label>
              <textarea class="form-control" rows="3" v-model="form.description"></textarea>
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">Длительность (мин)</label>
              <input type="number" class="form-control" v-model="form.duration" />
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
  components: { DataTable },
  
  data() {
    return {
      items: [],
      genres: [],
      form: { id: null, name: '', genre_id: null, description: '', duration: null },
      isEditing: false,
      modal: null
    }
  },
  
  computed: {
    columns() {
      return [
        { key: 'id', label: 'ID', width: '70px' },
        { key: 'name', label: 'Название', icon: 'bi-film' },
        { key: 'genre_name', label: 'Жанр' },
        { key: 'description', label: 'Описание' },
        { key: 'duration', label: 'Длительность (мин)', width: '120px' }
      ]
    }
  },
  
  mounted() {
    this.load()
    this.loadGenres()
    const modalEl = document.getElementById('contentModal')
    if (modalEl) this.modal = new Modal(modalEl)
  },
  
  methods: {
    async load() {
      try {
        const res = await axios.get("http://localhost:6868/api/contents")
        this.items = res.data
      } catch (error) {
        console.error(error)
      }
    },
    
    async loadGenres() {
      try {
        const res = await axios.get("http://localhost:6868/api/genres")
        this.genres = res.data
      } catch (error) {
        console.error(error)
      }
    },
    
    openAddModal() {
      this.isEditing = false
      this.form = { id: null, name: '', genre_id: null, description: '', duration: null }
      this.modal.show()
    },
    
    editItem(item) {
      this.isEditing = true
      this.form = { ...item }
      this.modal.show()
    },
    
    async save() {
      try {
        if (this.isEditing) {
          await axios.put(`http://localhost:6868/api/contents/${this.form.id}`, this.form)
        } else {
          await axios.post("http://localhost:6868/api/contents", this.form)
        }
        await this.load()
        this.modal.hide()
      } catch (error) {
        console.error(error)
      }
    },
    
    async remove(id) {
      if (confirm('Удалить?')) {
        await axios.delete(`http://localhost:6868/api/contents/${id}`)
        await this.load()
      }
    }
  }
}
</script>