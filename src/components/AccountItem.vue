<template>
  <div class="account-item">
    <!-- Метки -->
    <div class="field">
      <input
        v-model="localTagsString"
        type="text"
        placeholder="Введите метки через ;"
        maxlength="50"
        class="input tags-input"
        :class="{ error: validationErrors.tags }"
        @blur="handleTagsBlur"
      />
      <div v-if="validationErrors.tags" class="error-text">
        {{ validationErrors.tags }}
      </div>
    </div>

    <!-- Тип записи -->
    <div class="field">
      <select
        v-model="localAccount.type"
        class="select"
        @change="handleTypeChange"
      >
        <option value="Локальная">Локальная</option>
        <option value="LDAP">LDAP</option>
      </select>
    </div>

    <!-- Логин -->
    <div class="field">
      <input
        v-model="localAccount.login"
        type="text"
        placeholder="Логин"
        maxlength="100"
        class="input"
        :class="{ error: validationErrors.login }"
        @blur="handleLoginBlur"
      />
      <div v-if="validationErrors.login" class="error-text">
        {{ validationErrors.login }}
      </div>
    </div>

    <!-- Пароль -->
    <div class="field">
      <div v-if="localAccount.type === 'Локальная'" class="password-field">
        <input
          v-model="localAccount.password"
          :type="showPassword ? 'text' : 'password'"
          placeholder="Пароль"
          maxlength="100"
          class="input password-input"
          :class="{ error: validationErrors.password }"
          @blur="handlePasswordBlur"
        />
        <button
          type="button"
          class="password-toggle"
          @click="togglePasswordVisibility"
        >
          {{ showPassword ? "👁️" : "👁️‍🗨️" }}
        </button>
      </div>
      <div v-else class="password-placeholder">
        <!-- Пустое место для LDAP записей -->
      </div>
      <div v-if="validationErrors.password" class="error-text">
        {{ validationErrors.password }}
      </div>
    </div>

    <!-- Кнопка удаления -->
    <div class="field">
      <button
        type="button"
        class="delete-button"
        @click="$emit('delete')"
        title="Удалить учетную запись"
      >
        🗑️
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { useAccountsStore } from "@/stores/accounts";
import type { Account } from "@/types";

interface Props {
  account: Account;
}

interface Emits {
  (e: "delete"): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const accountsStore = useAccountsStore();

// Локальные копии данных для двустороннего связывания
const localAccount = ref<Account>({ ...props.account });
const localTagsString = ref(accountsStore.tagsToString(props.account.tags));
const showPassword = ref(false);
const validationErrors = ref<{
  login?: string;
  password?: string;
  tags?: string;
}>({});

// Отслеживание изменений в пропсах
watch(
  () => props.account,
  (newAccount) => {
    localAccount.value = { ...newAccount };
    localTagsString.value = accountsStore.tagsToString(newAccount.tags);
  },
  { deep: true },
);

// Обработка изменения тегов
const handleTagsBlur = () => {
  const tags = accountsStore.parseTagsFromString(localTagsString.value);
  localAccount.value.tags = tags;
  updateAccount();
};

// Обработка изменения типа записи
const handleTypeChange = () => {
  if (localAccount.value.type === "LDAP") {
    localAccount.value.password = null;
  } else if (localAccount.value.password === null) {
    localAccount.value.password = "";
  }
  updateAccount();
};

// Обработка изменения логина
const handleLoginBlur = () => {
  updateAccount();
};

// Обработка изменения пароля
const handlePasswordBlur = () => {
  updateAccount();
};

// Переключение видимости пароля
const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value;
};

// Обновление учетной записи в store
const updateAccount = () => {
  const errors = accountsStore.validateAccount(
    localAccount.value,
    localTagsString.value,
  );
  validationErrors.value = errors;

  // Обновляем в store только если нет ошибок валидации
  if (Object.keys(errors).length === 0) {
    accountsStore.updateAccount(localAccount.value.id, localAccount.value);
  }
};
</script>

<style scoped>
.account-item {
  display: grid;
  grid-template-columns: 3fr 200px 3fr 3fr 80px;
  gap: 30px;
  align-items: center;
  padding: 25px 30px;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  background: white;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition:
    box-shadow 0.2s,
    transform 0.1s;
}

.account-item:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  transform: translateY(-1px);
}

.field {
  display: flex;
  flex-direction: column;
  align-items: stretch;
}

.error-text {
  color: #dc3545;
  font-size: 12px;
  margin-top: 4px;
}

.input {
  width: 100%;
  padding: 14px 18px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 16px;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}

.input:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
}

.input.error {
  border-color: #dc3545;
}

.select {
  width: 100%;
  padding: 14px 18px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 16px;
  background: white;
  cursor: pointer;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}

.select:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
}

.password-field {
  position: relative;
  width: 100%;
}

.password-input {
  padding-right: 55px;
}

.password-toggle {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  font-size: 18px;
  padding: 6px;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.password-toggle:hover {
  background-color: #f8f9fa;
}

.password-placeholder {
  height: 52px;
  width: 100%;
}

.delete-button {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 20px;
  padding: 12px;
  border-radius: 6px;
  transition:
    background-color 0.2s,
    transform 0.1s;
  color: #dc3545;
}

.delete-button:hover {
  background-color: #f8f9fa;
  transform: scale(1.1);
}

.delete-button:active {
  transform: scale(0.95);
}

.tags-input {
  font-size: 13px;
}

@media (max-width: 768px) {
  .account-item {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 16px;
  }

  .field {
    width: 100%;
  }

  .input,
  .select {
    font-size: 16px; /* Предотвращает зум на iOS */
  }
}
</style>
