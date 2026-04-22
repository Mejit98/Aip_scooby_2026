<template>
  <div class="page-wrapper">
    <DataTable
      title="Товарные позиции"
      subtitle="Управление товарными позициями и запасами"
      icon="bi-receipt"
      :columns="columns"
      :data="items"
      @add="openAddModal"
      @edit="editItem"
      @delete="remove"
    />
    
    <div class="modal fade" id="priceItemModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title">
              <i :class="isEditing ? 'bi-pencil-square' : 'bi-plus-circle'" class="me-2"></i>
              {{ isEditing ? 'Редактировать цену' : 'Добавить цену' }}
            </h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label fw-bold">ID прайс-листа</label>
              <input type="number" class="form-control" v-model="form.price_list_id" required />
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">ID контента</label>
              <input type="number" class="form-control" v-model="form.content_id" required />
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">Цена</label>
              <input type="text" class="form-control" v-model="form.price" required />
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
  name: "PriceItem",
  components: { DataTable },
  
  data() {
    return {
      items: [],
      form: {
        id: null,
        price_list_id: null,
        content_id: null,
        price: ''
      },
      isEditing: false,
      modal: null
    }
  },
  
  computed: {
    columns() {
      return [
        { key: 'id', label: 'ID', width: '70px' },
        { key: 'price_list_id', label: 'ID прайс-листа', width: '120px' },
        { key: 'content_id', label: 'ID контента', width: '120px' },
        { key: 'price', label: 'Цена', width: '120px' }
      ]
    }
  },
  
  mounted() {
    this.load()
    const modalEl = document.getElementById('priceItemModal')
    if (modalEl) this.modal = new Modal(modalEl)
  },
  
  methods: {
    async load() {
      try {
        const response = await axios.get("http://localhost:6868/api/priceitems")
        this.items = response.data
      } catch (error) {
        console.error("Ошибка загрузки:", error)
      }
    },
    
    openAddModal() {
      this.isEditing = false
      this.form = {
        id: null,
        price_list_id: null,
        content_id: null,
        price: ''
      }
      this.modal.show()
    },
    
    editItem(item) {
      this.isEditing = true
      this.form = { ...item }
      this.modal.show()
    },
    
    async save() {
      if (!this.form.price_list_id || !this.form.content_id || !this.form.price) {
        alert('Заполните все поля')
        return
      }
      
      try {
        if (this.isEditing) {
          await axios.put(`http://localhost:6868/api/priceitems/${this.form.id}`, this.form)
        } else {
          await axios.post("http://localhost:6868/api/priceitems", this.form)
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
          await axios.delete(`http://localhost:6868/api/priceitems/${id}`)
          await this.load()
        } catch (error) {
          console.error("Ошибка удаления:", error)
        }
      }
    }
  }
}
</script>