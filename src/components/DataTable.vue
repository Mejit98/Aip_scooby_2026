<template>
  <div class="data-table-wrapper">
    <!-- Заголовок и действия -->
    <div class="card-header-modern mb-4">
      <div>
        <h3 class="mb-1">
          <i :class="icon" class="me-2 text-primary"></i>
          {{ title }}
        </h3>
        <p class="text-muted mb-0">{{ subtitle }}</p>
      </div>
      <div class="d-flex gap-2">
        <button v-if="showAdd" class="btn btn-primary btn-sm" @click="$emit('add')">
          <i class="bi bi-plus-lg me-1"></i> Добавить
        </button>
      </div>
    </div>

    <!-- Таблица -->
    <div class="card border-0 shadow-sm">
      <div class="table-responsive">
        <table class="table table-hover modern-table mb-0">
          <thead>
            <tr>
              <th v-for="col in columns" :key="col.key" :style="{ width: col.width }">
                <i v-if="col.icon" :class="col.icon" class="me-1"></i>
                {{ col.label }}
              </th>
              <th v-if="showActions" style="width: 100px">Действия</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in paginatedData" :key="item.id">
              <td v-for="col in columns" :key="col.key" :data-label="col.label">
                <template v-if="col.type === 'badge'">
                  <span :class="`badge bg-${getBadgeColor(item[col.key])}`">
                    {{ item[col.key] }}
                  </span>
                </template>
                <template v-else-if="col.type === 'image'">
                  <img :src="item[col.key]" class="table-img" :alt="item[col.key]" />
                </template>
                <template v-else-if="col.type === 'date'">
                  {{ formatDate(item[col.key]) }}
                </template>
                <template v-else>
                  {{ item[col.key] }}
                </template>
              </td>
              <td v-if="showActions" class="actions-cell">
                <button class="btn-action edit" @click="$emit('edit', item)" title="Редактировать">
                  <i class="bi bi-pencil-square"></i>
                </button>
                <button class="btn-action delete" @click="$emit('delete', item.id)" title="Удалить">
                  <i class="bi bi-trash3"></i>
                </button>
              </td>
            </tr>
            <tr v-if="paginatedData.length === 0">
              <td :colspan="columns.length + (showActions ? 1 : 0)" class="text-center py-5">
                <i class="bi bi-inbox fs-1 text-muted d-block mb-2"></i>
                <p class="text-muted mb-0">Нет данных</p>
                <small class="text-muted">Добавьте первый элемент</small>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Пагинация -->
      <div class="card-footer bg-white border-0" v-if="totalPages > 1">
        <div class="d-flex justify-content-between align-items-center">
          <div class="text-muted small">
            Показано {{ (currentPage - 1) * pageSize + 1 }} - 
            {{ Math.min(currentPage * pageSize, data.length) }} 
            из {{ data.length }}
          </div>
          <nav>
            <ul class="pagination mb-0">
              <li class="page-item" :class="{ disabled: currentPage === 1 }">
                <button class="page-link" @click="prevPage">Назад</button>
              </li>
              <li class="page-item" v-for="page in displayedPages" :key="page" :class="{ active: page === currentPage }">
                <button class="page-link" @click="goToPage(page)">{{ page }}</button>
              </li>
              <li class="page-item" :class="{ disabled: currentPage === totalPages }">
                <button class="page-link" @click="nextPage">Вперед</button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
    icon: { type: String, default: 'bi-table' },
    columns: { type: Array, required: true },
    data: { type: Array, required: true },
    showActions: { type: Boolean, default: true },
    showAdd: { type: Boolean, default: true },
    pageSize: { type: Number, default: 10 }
  },

  data() {
    return {
      currentPage: 1
    }
  },

  computed: {
    totalPages() {
      return Math.ceil(this.data.length / this.pageSize)
    },

    paginatedData() {
      const start = (this.currentPage - 1) * this.pageSize
      const end = start + this.pageSize
      return this.data.slice(start, end)
    },

    displayedPages() {
      const pages = []
      const maxVisible = 5
      let start = Math.max(1, this.currentPage - Math.floor(maxVisible / 2))
      let end = Math.min(this.totalPages, start + maxVisible - 1)
      
      if (end - start + 1 < maxVisible) {
        start = Math.max(1, end - maxVisible + 1)
      }
      
      for (let i = start; i <= end; i++) {
        pages.push(i)
      }
      return pages
    }
  },

  methods: {
    getBadgeColor(value) {
      const colors = {
        'активен': 'success',
        'неактивен': 'danger',
        'pending': 'warning',
        'completed': 'success',
        'cancelled': 'danger'
      }
      return colors[value] || 'secondary'
    },

    formatDate(date) {
      if (!date) return '-'
      return new Date(date).toLocaleDateString('ru-RU')
    },

    prevPage() {
      if (this.currentPage > 1) this.currentPage--
    },

    nextPage() {
      if (this.currentPage < this.totalPages) this.currentPage++
    },

    goToPage(page) {
      this.currentPage = page
    }
  },

  watch: {
    data() {
      this.currentPage = 1
    }
  }
}
</script>

<style scoped>
.data-table-wrapper {
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.card-header-modern {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  padding: 1.5rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.modern-table {
  margin-bottom: 0;
}

.modern-table thead th {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-weight: 600;
  padding: 12px 16px;
  border: none;
}

.modern-table tbody td {
  padding: 12px 16px;
  vertical-align: middle;
  border-bottom: 1px solid #f0f0f0;
}

.modern-table tbody tr {
  transition: all 0.3s ease;
}

.modern-table tbody tr:hover {
  background: rgba(102, 126, 234, 0.05);
  transform: translateX(4px);
}

.actions-cell {
  white-space: nowrap;
}

.btn-action {
  background: none;
  border: none;
  padding: 6px 8px;
  margin: 0 2px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-action.edit {
  color: #667eea;
}

.btn-action.edit:hover {
  background: rgba(102, 126, 234, 0.1);
  transform: scale(1.1);
}

.btn-action.delete {
  color: #ff5252;
}

.btn-action.delete:hover {
  background: rgba(255, 82, 82, 0.1);
  transform: scale(1.1);
}

.table-img {
  width: 40px;
  height: 40px;
  object-fit: cover;
  border-radius: 8px;
}

.pagination {
  gap: 4px;
}

.page-link {
  border-radius: 8px !important;
  border: none;
  color: #667eea;
  cursor: pointer;
  transition: all 0.3s ease;
}

.page-link:hover {
  background: #667eea;
  color: white;
  transform: translateY(-2px);
}

.page-item.active .page-link {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
}

@media (max-width: 768px) {
  .card-header-modern {
    flex-direction: column;
    gap: 15px;
    align-items: stretch;
  }
  
  .modern-table thead {
    display: none;
  }
  
  .modern-table tbody td {
    display: block;
    padding: 8px 12px;
    text-align: right;
    position: relative;
    padding-left: 50%;
  }
  
  .modern-table tbody td::before {
    content: attr(data-label);
    position: absolute;
    left: 12px;
    width: 45%;
    text-align: left;
    font-weight: 600;
    color: #667eea;
  }
}
</style>