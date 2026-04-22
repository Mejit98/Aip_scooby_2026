<template>
  <div class="page-wrapper">
    <DataTable
      title="Платежи и транзакции"
      subtitle="Управление платежами"
      icon="bi-credit-card"
      :columns="columns"
      :data="items"
      @edit="viewPayment"
      :showAdd="false"
      :showExport="false"
    />
    
    <div class="modal fade" id="paymentModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title">Детали платежа #{{ currentPayment.id }}</h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="mb-2"><strong>Заказ №:</strong> {{ currentPayment.order_id }}</div>
            <div class="mb-2"><strong>Сумма:</strong> {{ currentPayment.amount }} ₽</div>
            <div class="mb-2"><strong>Статус:</strong>
              <select v-model="currentPayment.status" class="form-select form-select-sm mt-1">
                <option value="PENDING">Ожидает</option>
                <option value="PAID">Оплачен</option>
                <option value="FAILED">Ошибка</option>
                <option value="REFUNDED">Возврат</option>
              </select>
            </div>
            <div class="mb-2"><strong>Дата платежа:</strong> {{ formatDate(currentPayment.payment_date) }}</div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Закрыть</button>
            <button type="button" class="btn btn-primary" @click="updatePayment">Сохранить</button>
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
  name: 'PaymentView',
  components: { DataTable },
  
  data() {
    return {
      items: [],
      currentPayment: {
        id: null,
        order_id: null,
        amount: '',
        payment_date: '',
        status: ''
      },
      modal: null
    }
  },
  
  computed: {
    columns() {
      return [
        { key: 'id', label: 'ID', width: '70px' },
        { key: 'order_id', label: 'Заказ №', width: '100px' },
        { key: 'amount', label: 'Сумма', width: '120px' },
        { key: 'status', label: 'Статус', type: 'badge', width: '120px' },
        { key: 'payment_date', label: 'Дата платежа', type: 'date' }
      ]
    }
  },
  
  mounted() {
    this.load()
    const modalEl = document.getElementById('paymentModal')
    if (modalEl) this.modal = new Modal(modalEl)
  },
  
  methods: {
    async load() {
      try {
        const response = await axios.get("http://localhost:6868/api/payments")
        this.items = response.data
      } catch (error) {
        console.error("Ошибка загрузки:", error)
      }
    },
    
    viewPayment(payment) {
      this.currentPayment = { ...payment }
      this.modal.show()
    },
    
    async updatePayment() {
      try {
        await axios.patch(`http://localhost:6868/api/payments/${this.currentPayment.id}`, {
          status: this.currentPayment.status
        })
        await this.load()
        this.modal.hide()
      } catch (error) {
        console.error("Ошибка обновления статуса:", error)
      }
    },
    
    formatDate(date) {
      if (!date) return '-'
      return new Date(date).toLocaleDateString('ru-RU')
    }
  }
}
</script>