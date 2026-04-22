<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" lg="10">
        <v-card>
          <v-card-title class="bg-primary text-white">
            <h2 class="mb-0">Оперативная справка</h2>
            <p class="mb-0 mt-2">Руководство пользователя интернет-кинотеатра</p>
          </v-card-title>
          
          <v-card-text class="pa-6">
            <!-- Оглавление -->
            <v-card class="mb-6" variant="outlined">
              <v-card-title>Содержание</v-card-title>
              <v-card-text>
                <v-list dense>
                  <v-list-item v-for="section in tableOfContents" :key="section.id" @click="scrollTo(section.id)">
                    <v-list-item-title>{{ section.title }}</v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-card-text>
            </v-card>

            <!-- Раздел 1: О программе -->
            <div id="about" class="section mb-6">
              <h3 class="text-primary mb-3">1. О программе</h3>
              <p><strong>Internet Cinema</strong> — это веб-приложение для онлайн-просмотра фильмов. Проект разработан в рамках учебной дисциплины «База данных» и демонстрирует возможности интеграции веб-интерфейса с реляционной базой данных PostgreSQL.</p>
              <p>Основные возможности системы:</p>
              <ul>
                <li>Просмотр каталога фильмов с фильтрацией по жанрам</li>
                <li>Регистрация и авторизация пользователей</li>
                <li>Оформление заказов на просмотр контента</li>
                <li>Администрирование: управление пользователями, контентом, ценами</li>
                <li>Формирование отчётов по продажам</li>
              </ul>
            </div>

            <!-- Раздел 2: Регистрация и вход -->
            <div id="auth" class="section mb-6">
              <h3 class="text-primary mb-3">2. Регистрация и вход в систему</h3>
              <p>Для использования всех функций интернет-кинотеатра необходимо пройти регистрацию:</p>
              <ol>
                <li>Нажмите кнопку <strong>Registration</strong> в верхнем меню</li>
                <li>Заполните поля: email, пароль</li>
                <li>После регистрации войдите в систему через <strong>Login</strong></li>
              </ol>
              <v-alert type="info" class="mt-3">
                <strong>Тестовые учётные записи:</strong><br>
                Администратор: login "admin", пароль "admin123"<br>
                Пользователь: login "user1", пароль "user123"
              </v-alert>
            </div>

            <!-- Раздел 3: Просмотр фильмов -->
            <div id="viewing" class="section mb-6">
              <h3 class="text-primary mb-3">3. Просмотр фильмов</h3>
              <p>Каталог фильмов доступен на главной странице.Предусмотрены:</p>
              <ul>
                <li>Покупка</li>
                <li>Просмотр</li>
              </ul>
              <p>Чтобы получить доступ к просмотру фильма, необходимо оформить заказ на соответствующий контент.</p>
            </div>

            <!-- Раздел 4: Оформление заказа -->
            <div id="ordering" class="section mb-6">
              <h3 class="text-primary mb-3">4. Как оформить заказ</h3>
              <ol>
                <li>Перейдите в раздел <strong>Home</strong> в верхнем меню</li>
                <li>Выберите фильм из выпадающего списка</li>
                <li>Нажмите <strong>Оформить заказ</strong></li>
                <li>Укажите свое имя и номер телефона для дальнейшей связи</li>
                
              </ol>
              <p>Все ваши заказы отображаются в разделе <strong>Orders</strong>.</p>
            </div>

            <!-- Раздел 5: Администрирование -->
            <div id="admin" class="section mb-6">
              <h3 class="text-primary mb-3">5. Панель администратора</h3>
              <p>При входе под учётной записью администратора становятся доступны следующие разделы в боковом меню:</p>
              <v-table class="mt-3">
                <thead>
                  <tr>
                    <th>Раздел</th>
                    <th>Назначение</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><strong>Genre</strong></td><td>Управление жанрами (добавление, редактирование, удаление)</td></tr>
                  <tr><td><strong>Content</strong></td><td>Управление фильмами и контентом</td></tr>
                  <tr><td><strong>Price list</strong></td><td>Управление прайс-листами</td></tr>
                  <tr><td><strong>Price item</strong></td><td>Назначение цен на конкретные фильмы</td></tr>
                  <tr><td><strong>Users</strong></td><td>Управление пользователями</td></tr>
                  <tr><td><strong>Orders (admin)</strong></td><td>Просмотр и обработка всех заказов</td></tr>
                  <tr><td><strong>Order items</strong></td><td>Детализация товаров в заказах</td></tr>
                  <tr><td><strong>Payment</strong></td><td>Управление статусами платежей</td></tr>
                  <tr><td><strong>Access</strong></td><td>Управление доступом к контенту</td></tr>
                </tbody>
              </v-table>
            </div>

            <!-- Раздел 6: Структура базы данных -->
            <div id="database" class="section mb-6">
              <h3 class="text-primary mb-3">6. Структура базы данных</h3>
              <p>Проект использует реляционную базу данных PostgreSQL со следующей структурой:</p>
              <ul>
                <li><strong>Genres</strong> — справочник жанров</li>
                <li><strong>Contents</strong> — фильмы и контент</li>
                <li><strong>Pricelists</strong> — прайс-листы</li>
                <li><strong>Priceitems</strong> — связь контента с ценами</li>
                <li><strong>Users</strong> — пользователи системы</li>
                <li><strong>Orders</strong> — заказы</li>
                <li><strong>Orderitems</strong> — детали заказов</li>
                <li><strong>Payments</strong> — платежи</li>
                <li><strong>Accesses</strong> — доступ к контенту</li>
              </ul>
              <p>Все таблицы связаны через внешние ключи, обеспечивая целостность данных.</p>
            </div>
          </v-card-text>
          
          <v-card-actions class="bg-grey-lighten-3">
            <v-spacer></v-spacer>
            <v-btn color="primary" @click="scrollToTop">
              <v-icon left>mdi-arrow-up</v-icon>
              Наверх
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: 'HelpView',
  data() {
    return {
      tableOfContents: [
        { id: 'about', title: '1. О программе' },
        { id: 'auth', title: '2. Регистрация и вход' },
        { id: 'viewing', title: '3. Просмотр фильмов' },
        { id: 'ordering', title: '4. Оформление заказа' },
        { id: 'admin', title: '5. Панель администратора' },
        { id: 'database', title: '6. Структура базы данных' },
        { id: 'tech', title: '7. Технические требования' }
      ]
    }
  },
  methods: {
    scrollTo(sectionId) {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    },
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
}
</script>

<style scoped>
.section {
  scroll-margin-top: 80px;
}
pre {
  overflow-x: auto;
  font-size: 14px;
}
</style>