<template>
  <div class="page-wrapper">
    <DataTable
      title="Управление доступом"
      subtitle="Права доступа к контенту"
      icon="bi-shield-lock"
      :columns="columns"
      :data="items"
      @edit="editAccess"
      :showAdd="false"
    />
    
    <div class="modal fade" id="accessModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title">Редактирование доступа</h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="mb-2"><strong>ID пользователя:</strong> {{ currentAccess.user_id }}</div>
            <div class="mb-2"><strong>ID контента:</strong> {{ currentAccess.content_id }}</div>
            <div class="mb-2"><strong>ID заказа:</strong> {{ currentAccess.order_id }}</div>
            <div class="mb-3">
              <label class="form-label fw-bold">Дата начала</label>
              <input type="datetime-local" class="form-control" v-model="currentAccess.start_date" />
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">Дата окончания</label>
              <input type="datetime-local" class="form-control" v-model="currentAccess.end_date" />
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Отмена</button>
            <button type="button" class="btn btn-primary" @click="saveAccess">Сохранить</button>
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
  name: 'AccessView',
  components: { DataTable },
  
  data() {
    return {
      items: [],
      currentAccess: {
        id: null,
        user_id: null,
        content_id: null,
        start_date: '',
        end_date: '',
        order_id: null
      },
      modal: null
    }
  },
  
  computed: {
    columns() {
      return [
        { key: 'id', label: 'ID', width: '70px' },
        { key: 'user_id', label: 'ID пользователя', width: '120px' },
        { key: 'content_id', label: 'ID контента', width: '100px' },
        { key: 'order_id', label: 'ID заказа', width: '100px' },
        { key: 'start_date', label: 'Дата начала', type: 'date' },
        { key: 'end_date', label: 'Дата окончания', type: 'date' }
      ]
    }
  },
  
  mounted() {
    this.load()
    const modalEl = document.getElementById('accessModal')
    if (modalEl) this.modal = new Modal(modalEl)
  },
  
  methods: {
    async load() {
      try {
        const response = await axios.get("http://localhost:6868/api/accesses")
        this.items = response.data
      } catch (error) {
        console.error("Ошибка загрузки:", error)
      }
    },
    
    editAccess(access) {
      this.currentAccess = { 
        ...access,
        start_date: access.start_date ? access.start_date.slice(0, 16) : '',
        end_date: access.end_date ? access.end_date.slice(0, 16) : ''
      }
      this.modal.show()
    },
    
    async saveAccess() {
      try {
        await axios.put(`http://localhost:6868/api/accesses/${this.currentAccess.id}`, this.currentAccess)
        await this.load()
        this.modal.hide()
      } catch (error) {
        console.error("Ошибка обновления:", error)
      }
    }
  }
}
</script>