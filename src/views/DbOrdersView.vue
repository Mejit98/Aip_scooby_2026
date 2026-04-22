<template>
  <div class="page-wrapper">
    <DataTable
      title="Управление заказами"
      subtitle="Просмотр и обработка заказов"
      icon="bi-cart"
      :columns="columns"
      :data="items"
      @edit="viewOrder"
      @delete="updateStatus"
      :showAdd="false"
    />
    
    <!-- Детали заказа -->
    <div class="modal fade" id="orderModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title">
              <i class="bi bi-info-circle me-2"></i>
              Детали заказа #{{ currentOrder.id }}
            </h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="mb-3">
              <strong>ID пользователя:</strong> {{ currentOrder.user_id }}
            </div>
            <div class="mb-3">
              <strong>Дата создания:</strong> {{ formatDate(currentOrder.created_at) }}
            </div>
            <div class="mb-3">
              <strong>Статус:</strong>
              <span :class="`badge bg-${getStatusColor(currentOrder.status)}`" class="ms-2">
                {{ currentOrder.status }}
              </span>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Закрыть</button>
            <button 
              v-if="currentOrder.status === 'PENDING'" 
              type="button" 
              class="btn btn-success" 
              @click="updateOrderStatus('PAID')"
            >
              Подтвердить
            </button>
            <button 
              v-if="currentOrder.status === 'PENDING'" 
              type="button" 
              class="btn btn-danger" 
              @click="updateOrderStatus('CANCELLED')"
            >
              Отменить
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
  name: 'OrdersView',
  components: { DataTable },
  
  data() {
    return {
      items: [],
      currentOrder: {
        id: null,
        user_id: null,
        created_at: '',
        status: ''
      },
      modal: null
    }
  },
  
  computed: {
    columns() {
      return [
        { key: 'id', label: '№ заказа', width: '100px' },
        { key: 'user_id', label: 'ID пользователя', width: '120px' },
        { key: 'created_at', label: 'Дата', type: 'date' },
        { key: 'status', label: 'Статус', type: 'badge', width: '120px' }
      ]
    }
  },
  
  mounted() {
    this.load()
    const modalEl = document.getElementById('orderModal')
    if (modalEl) this.modal = new Modal(modalEl)
  },
  
  methods: {
    async load() {
      try {
        const response = await axios.get("http://localhost:6868/api/orders")
        this.items = response.data
      } catch (error) {
        console.error("Ошибка загрузки:", error)
      }
    },
    
    async viewOrder(order) {
      try {
        const response = await axios.get(`http://localhost:6868/api/orders/${order.id}`)
        this.currentOrder = response.data
        this.modal.show()
      } catch (error) {
        console.error("Ошибка загрузки деталей:", error)
      }
    },
    
    async updateStatus(order) {
      if (confirm('Отменить заказ?')) {
        await this.updateOrderStatusById(order.id, 'CANCELLED')
      }
    },
    
    async updateOrderStatus(status) {
      try {
        await axios.patch(`http://localhost:6868/api/orders/${this.currentOrder.id}`, { status })
        await this.load()
        this.modal.hide()
      } catch (error) {
        console.error("Ошибка обновления статуса:", error)
      }
    },
    
    async updateOrderStatusById(id, status) {
      try {
        await axios.patch(`http://localhost:6868/api/orders/${id}`, { status })
        await this.load()
      } catch (error) {
        console.error("Ошибка обновления статуса:", error)
      }
    },
    
    getStatusColor(status) {
      const colors = {
        'PENDING': 'warning',
        'PAID': 'success',
        'CANCELLED': 'danger'
      }
      return colors[status] || 'secondary'
    },
    
    formatDate(date) {
      if (!date) return '-'
      return new Date(date).toLocaleDateString('ru-RU')
    }
  }
}
</script>