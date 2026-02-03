<template>
  <div class="accounts-manager">
    <div class="accounts-content">
      <!-- Заголовок и кнопка добавления -->
      <div class="header">
        <h1 class="title">Учетные записи</h1>
        <button
          type="button"
          class="add-button"
          @click="addNewAccount"
          title="Добавить учетную запись"
        >
          +
        </button>
      </div>

      <!-- Подсказка -->
      <div class="hint">
        <span class="hint-icon">💡</span>
        Для указания нескольких меток для одной пары логин/пароль используйте
        разделитель ;
      </div>

      <!-- Заголовки колонок -->
      <div class="column-headers">
        <div class="header-item">Метки</div>
        <div class="header-item">Тип записи</div>
        <div class="header-item">Логин</div>
        <div class="header-item">Пароль</div>
        <div class="header-item"></div>
      </div>

      <!-- Список учетных записей -->
      <div class="accounts-list">
        <AccountItem
          v-for="account in accountsStore.accounts"
          :key="account.id"
          :account="account"
          @delete="removeAccount(account.id)"
        />

        <!-- Сообщение если нет записей -->
        <div v-if="accountsStore.accounts.length === 0" class="empty-state">
          <div class="empty-icon">📝</div>
          <p>Нет учетных записей</p>
          <p class="empty-hint">
            Нажмите кнопку "+" чтобы добавить первую запись
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAccountsStore } from "@/stores/accounts";
import AccountItem from "./AccountItem.vue";

const accountsStore = useAccountsStore();

const addNewAccount = () => {
  accountsStore.addAccount();
};

const removeAccount = (id: string) => {
  if (confirm("Вы уверены, что хотите удалить эту учетную запись?")) {
    accountsStore.removeAccount(id);
  }
};
</script>

<style scoped>
.accounts-manager {
  width: 100%;
  margin: 0;
  padding: 40px 20px;
  font-family:
    -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  background-color: #f5f5f5;
}

.accounts-content {
  width: 100%;
  max-width: 95%;
  min-width: 1200px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.title {
  font-size: 32px;
  font-weight: 700;
  color: #2c3e50;
  margin: 0;
  letter-spacing: -0.5px;
}

.add-button {
  width: 50px;
  height: 50px;
  border: 2px solid #007bff;
  background: white;
  color: #007bff;
  border-radius: 12px;
  font-size: 24px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0, 123, 255, 0.2);
}

.add-button:hover {
  background: #007bff;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);
}

.add-button:active {
  transform: translateY(0);
}

.hint {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border: 1px solid #dee2e6;
  border-radius: 12px;
  margin-bottom: 24px;
  font-size: 15px;
  color: #495057;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.hint-icon {
  font-size: 20px;
}

.column-headers {
  display: grid;
  grid-template-columns: 3fr 200px 3fr 3fr 80px;
  gap: 30px;
  padding: 20px 30px;
  background: #f8f9fa;
  border-radius: 12px;
  margin-bottom: 20px;
  font-weight: 600;
  color: #495057;
  font-size: 16px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.header-item {
  padding: 0 12px;
}

.accounts-list {
  min-height: 100px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #6c757d;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.empty-state p {
  margin: 8px 0;
  font-size: 16px;
}

.empty-hint {
  font-size: 14px;
  font-style: italic;
  opacity: 0.8;
}

@media (max-width: 1400px) {
  .accounts-content {
    min-width: auto;
    max-width: 98%;
  }
}

@media (max-width: 768px) {
  .accounts-manager {
    padding: 20px 16px;
  }

  .accounts-content {
    min-width: auto;
  }

  .column-headers {
    display: none;
  }

  .title {
    font-size: 24px;
  }

  .add-button {
    width: 44px;
    height: 44px;
    font-size: 20px;
  }

  .hint {
    padding: 12px 16px;
    font-size: 14px;
  }
}
</style>
