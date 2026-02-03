import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Account, Tag } from '@/types';

export const useAccountsStore = defineStore('accounts', () => {
  const accounts = ref<Account[]>([]);

  // Загрузка данных из localStorage при инициализации
  const loadFromStorage = () => {
    const stored = localStorage.getItem('accounts');
    if (stored) {
      try {
        accounts.value = JSON.parse(stored);
      } catch (error) {
        console.error('Error loading accounts from storage:', error);
        accounts.value = [];
      }
    }
  };

  // Сохранение в localStorage
  const saveToStorage = () => {
    localStorage.setItem('accounts', JSON.stringify(accounts.value));
  };

  // Создание новой учетной записи
  const createAccount = (): Account => {
    return {
      id: Date.now().toString(),
      tags: [],
      type: 'Локальная',
      login: '',
      password: ''
    };
  };

  // Добавление новой учетной записи
  const addAccount = () => {
    const newAccount = createAccount();
    accounts.value.push(newAccount);
    saveToStorage();
    return newAccount;
  };

  // Удаление учетной записи
  const removeAccount = (id: string) => {
    const index = accounts.value.findIndex(account => account.id === id);
    if (index !== -1) {
      accounts.value.splice(index, 1);
      saveToStorage();
    }
  };

  // Обновление учетной записи
  const updateAccount = (id: string, updates: Partial<Account>) => {
    const account = accounts.value.find(acc => acc.id === id);
    if (account) {
      Object.assign(account, updates);
      saveToStorage();
    }
  };

  // Парсинг тегов из строки
  const parseTagsFromString = (tagsString: string): Tag[] => {
    if (!tagsString.trim()) return [];
    
    return tagsString
      .split(';')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0)
      .map(tag => ({ text: tag }));
  };

  // Преобразование тегов в строку
  const tagsToString = (tags: Tag[]): string => {
    return tags.map(tag => tag.text).join('; ');
  };

  // Валидация учетной записи
  const validateAccount = (account: Account, tagsString?: string) => {
    const errors: { login?: string; password?: string; tags?: string } = {};

    // Валидация логина
    if (!account.login.trim()) {
      errors.login = 'Логин обязателен для заполнения';
    } else if (account.login.length > 100) {
      errors.login = 'Логин не должен превышать 100 символов';
    }

    // Валидация пароля для локальных записей
    if (account.type === 'Локальная') {
      if (!account.password || !account.password.trim()) {
        errors.password = 'Пароль обязателен для локальной учетной записи';
      } else if (account.password.length > 100) {
        errors.password = 'Пароль не должен превышать 100 символов';
      }
    }

    // Валидация меток
    if (tagsString && tagsString.length > 50) {
      errors.tags = 'Метки не должны превышать 50 символов';
    }

    return errors;
  };

  const accountsCount = computed(() => accounts.value.length);

  // Инициализация при создании store
  loadFromStorage();

  return {
    accounts,
    accountsCount,
    addAccount,
    removeAccount,
    updateAccount,
    parseTagsFromString,
    tagsToString,
    validateAccount,
    loadFromStorage
  };
});