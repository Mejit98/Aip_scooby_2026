<template>
  <div class="page-wrapper">
    <DataTable
      title="Товары в заказах"
      subtitle="Детализация товаров по заказам"
      icon="bi-box-seam"
      :columns="columns"
      :data="items"
      @edit="editItem"
      @delete="remove"
      :showAdd="false"
    />
    
    <div class="modal fade" id="orderItemModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title">Редактировать позицию</h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label fw-bold">Количество</label>
              <input type="number" class="form-control" v-model="form.quantity" />
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">Итого</label>
              <input type="text" class="form-control" v-model="form.total" />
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
  name: "OrderItems",
  components: { DataTable },
  
  data() {
    return {
      items: [],
      form: { id: null, quantity: null, total: '' },
      isEditing: false,
      modal: null
    }
  },
  
  computed: {
    columns() {
      return [
        { key: 'id', label: 'ID', width: '70px' },
        { key: 'order_id', label: '№ заказа', width: '100px' },
        { key: 'content_id', label: 'ID контента', width: '100px' },
        { key: 'quantity', label: 'Кол-во', width: '100px' },
        { key: 'total', label: 'Сумма', width: '120px' }
      ]
    }
  },
  
  mounted() {
    this.load()
    const modalEl = document.getElementById('orderItemModal')
    if (modalEl) this.modal = new Modal(modalEl)
  },
  
  methods: {
    async load() {
      try {
        const response = await axios.get("http://localhost:6868/api/orderitems")
        this.items = response.data
      } catch (error) {
        console.error("Ошибка загрузки:", error)
      }
    },
    
    editItem(item) {
      this.isEditing = true
      this.form = { 
        id: item.id, 
        quantity: item.quantity, 
        total: item.total 
      }
      this.modal.show()
    },
    
    async save() {
      try {
        await axios.put(`http://localhost:6868/api/orderitems/${this.form.id}`, this.form)
        await this.load()
        this.modal.hide()
      } catch (error) {
        console.error("Ошибка обновления:", error)
      }
    },
    
    async remove(id) {
      if (confirm('Удалить позицию?')) {
        try {
          await axios.delete(`http://localhost:6868/api/orderitems/${id}`)
          await this.load()
        } catch (error) {
          console.error("Ошибка удаления:", error)
        }
      }
    }
  }
}
</script>