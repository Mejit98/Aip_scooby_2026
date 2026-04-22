<template>
  <div class="page-wrapper">
    <DataTable
      title="Прайс-лист"
      subtitle="Управление ценами на услуги и товары"
      icon="bi-cash-stack"
      :columns="columns"
      :data="items"
      @add="openAddModal"
      @edit="editItem"
      @delete="remove"
    />
    
    <!-- Модальное окно -->
    <div class="modal fade" id="pricelistModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title">
              <i :class="isEditing ? 'bi-pencil-square' : 'bi-plus-circle'" class="me-2"></i>
              {{ isEditing ? 'Редактировать прайс' : 'Добавить прайс' }}
            </h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label fw-bold">Название</label>
              <input type="text" class="form-control" v-model="form.name" required />
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">Дата начала</label>
              <input type="datetime-local" class="form-control" v-model="form.start_date" />
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">Дата окончания</label>
              <input type="datetime-local" class="form-control" v-model="form.end_date" />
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
  name: 'PriceListView',
  components: { DataTable },
  
  data() {
    return {
      items: [],
      form: {
        id: null,
        name: '',
        start_date: '',
        end_date: ''
      },
      isEditing: false,
      modal: null
    }
  },
  
  computed: {
    columns() {
      return [
        { key: 'id', label: 'ID', width: '70px' },
        { key: 'name', label: 'Название', icon: 'bi-tag' },
        { key: 'start_date', label: 'Дата начала', type: 'date' },
        { key: 'end_date', label: 'Дата окончания', type: 'date' }
      ]
    }
  },
  
  mounted() {
    this.load()
    const modalEl = document.getElementById('pricelistModal')
    if (modalEl) this.modal = new Modal(modalEl)
  },
  
  methods: {
    async load() {
      try {
        const response = await axios.get("http://localhost:6868/api/pricelists")
        this.items = response.data
      } catch (error) {
        console.error("Ошибка загрузки:", error)
      }
    },
    
    openAddModal() {
      this.isEditing = false
      this.form = {
        id: null,
        name: '',
        start_date: '',
        end_date: ''
      }
      this.modal.show()
    },
    
    editItem(item) {
      this.isEditing = true
      this.form = { 
        ...item,
        start_date: item.start_date ? item.start_date.slice(0, 16) : '',
        end_date: item.end_date ? item.end_date.slice(0, 16) : ''
      }
      this.modal.show()
    },
    
    async save() {
      if (!this.form.name) {
        alert('Введите название')
        return
      }
      
      try {
        if (this.isEditing) {
          await axios.put(`http://localhost:6868/api/pricelists/${this.form.id}`, this.form)
        } else {
          await axios.post("http://localhost:6868/api/pricelists", this.form)
        }
        await this.load()
        this.modal.hide()
      } catch (error) {
        console.error("Ошибка сохранения:", error)
      }
    },
    
    async remove(id) {
      if (confirm('Удалить позицию?')) {
        try {
          await axios.delete(`http://localhost:6868/api/pricelists/${id}`)
          await this.load()
        } catch (error) {
          console.error("Ошибка удаления:", error)
        }
      }
    }
  }
}
</script>