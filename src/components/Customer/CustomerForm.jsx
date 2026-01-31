// src/components/Customer/CustomerForm.jsx
import React, { useState } from 'react';

const CustomerForm = ({ surSoumission, surAnnulation, donneesInitiales = {} }) => {
  const [donneesFormulaire, setDonneesFormulaire] = useState({
    customer_code: donneesInitiales.customer_code || '',
    customer_name: donneesInitiales.customer_name || '',
    customer_inn: donneesInitiales.customer_inn || '',
    customer_kpp: donneesInitiales.customer_kpp || '',
    customer_legal_address: donneesInitiales.customer_legal_address || '',
    customer_postal_address: donneesInitiales.customer_postal_address || '',
    customer_email: donneesInitiales.customer_email || '',
    customer_phone: donneesInitiales.customer_phone || '',
    customer_code_main: donneesInitiales.customer_code_main || '',
    is_organization: donneesInitiales.is_organization ?? true,
    is_person: donneesInitiales.is_person ?? false,
    status: donneesInitiales.status || 'actif',
    category: donneesInitiales.category || 'standard'
  });

  const gererSoumission = (e) => {
    e.preventDefault();

    // Validation de base
    if (!donneesFormulaire.customer_name || !donneesFormulaire.customer_inn) {
      alert('Пожалуйста, заполните обязательные поля');
      return;
    }

    surSoumission(donneesFormulaire);
  };

  const gererModification = (e) => {
    const { nom, valeur, type, coché } = e.target;

    if (nom === 'is_organization' || nom === 'is_person') {
      // Gérer le changement de type de client (mutuellement exclusif)
      setDonneesFormulaire(prev => ({
        ...prev,
        is_organization: nom === 'is_organization',
        is_person: nom === 'is_person'
      }));
    } else {
      setDonneesFormulaire(prev => ({
        ...prev,
        [nom]: type === 'checkbox' ? coché : valeur
      }));
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-60 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* En-tête de la modal */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6 rounded-t-xl z-10">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 flex items-center">
                {donneesInitiales.customer_name ? '✏️ Редактирование клиента' : '➕ Регистрация нового клиента'}
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                {donneesInitiales.customer_name
                  ? 'Внесите изменения в данные клиента'
                  : 'Заполните информацию для регистрации нового клиента'}
              </p>
            </div>
            <button
              onClick={surAnnulation}
              className="text-gray-500 hover:text-gray-700 text-2xl w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition"
              title="Закрыть"
            >
              ×
            </button>
          </div>
        </div>

        <form onSubmit={gererSoumission} className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Colonne gauche - Informations de base */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Код клиента
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <input
                  type="text"
                  name="customer_code"
                  value={donneesFormulaire.customer_code}
                  onChange={gererModification}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  placeholder="Например: CUST001"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Уникальный идентификатор клиента
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Наименование / ФИО
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <input
                  type="text"
                  name="customer_name"
                  value={donneesFormulaire.customer_name}
                  onChange={gererModification}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  placeholder="Полное наименование организации или ФИО"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  ИНН
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <input
                  type="text"
                  name="customer_inn"
                  value={donneesFormulaire.customer_inn}
                  onChange={gererModification}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  placeholder="12-значный номер ИНН"
                  maxLength="12"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  КПП
                </label>
                <input
                  type="text"
                  name="customer_kpp"
                  value={donneesFormulaire.customer_kpp}
                  onChange={gererModification}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  placeholder="9-значный код КПП"
                  maxLength="9"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Электронная почта
                </label>
                <input
                  type="email"
                  name="customer_email"
                  value={donneesFormulaire.customer_email}
                  onChange={gererModification}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Телефон
                </label>
                <input
                  type="tel"
                  name="customer_phone"
                  value={donneesFormulaire.customer_phone}
                  onChange={gererModification}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  placeholder="+7 (XXX) XXX-XX-XX"
                />
              </div>
            </div>

            {/* Colonne droite - Informations supplémentaires */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Правовой статус
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <div className="space-y-3">
                  <label className="flex items-center p-4 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer transition">
                    <input
                      type="radio"
                      name="is_organization"
                      checked={donneesFormulaire.is_organization}
                      onChange={gererModification}
                      className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <div className="ml-3 flex items-center">
                      <span className="mr-2 text-lg">🏢</span>
                      <div>
                        <span className="font-medium text-gray-900">Юридическое лицо</span>
                        <p className="text-sm text-gray-500">Организация, компания, предприятие</p>
                      </div>
                    </div>
                  </label>

                  <label className="flex items-center p-4 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer transition">
                    <input
                      type="radio"
                      name="is_person"
                      checked={donneesFormulaire.is_person}
                      onChange={gererModification}
                      className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <div className="ml-3 flex items-center">
                      <span className="mr-2 text-lg">👤</span>
                      <div>
                        <span className="font-medium text-gray-900">Физическое лицо</span>
                        <p className="text-sm text-gray-500">Индивидуальный предприниматель, частное лицо</p>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Статус клиента
                </label>
                <select
                  name="status"
                  value={donneesFormulaire.status}
                  onChange={gererModification}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                >
                  <option value="actif">✅ Активный</option>
                  <option value="inactif">⏸️ Неактивный</option>
                  <option value="en_attente">⏳ На проверке</option>
                  <option value="archive">📁 Архивный</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Категория клиента
                </label>
                <select
                  name="category"
                  value={donneesFormulaire.category}
                  onChange={gererModification}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                >
                  <option value="premium">⭐ Премиум</option>
                  <option value="vip">👑 VIP</option>
                  <option value="standard">📋 Стандарт</option>
                  <option value="nouveau">🆕 Новый</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Вышестоящая организация
                </label>
                <select
                  name="customer_code_main"
                  value={donneesFormulaire.customer_code_main}
                  onChange={gererModification}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                >
                  <option value="">Не выбрана</option>
                  <option value="CUST001">ООО "Солнце" (CUST001)</option>
                  <option value="CUST002">АО "МеталлПрогресс" (CUST002)</option>
                  <option value="CUST003">ЗАО "Весна" (CUST003)</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">
                  Укажите головную компанию, если клиент является филиалом
                </p>
              </div>
            </div>
          </div>

          {/* Adresses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                Юридический адрес
              </label>
              <textarea
                name="customer_legal_address"
                value={donneesFormulaire.customer_legal_address}
                onChange={gererModification}
                rows="4"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                placeholder="Полный юридический адрес согласно учредительным документам"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                Почтовый адрес
              </label>
              <textarea
                name="customer_postal_address"
                value={donneesFormulaire.customer_postal_address}
                onChange={gererModification}
                rows="4"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                placeholder="Адрес для почтовой корреспонденции"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="sticky bottom-0 bg-white border-t border-gray-200 px-8 py-6 rounded-b-xl">
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={surAnnulation}
                className="px-6 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm"
              >
                {donneesInitiales.customer_name ? '💾 Сохранить изменения' : '➕ Зарегистрировать клиента'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomerForm;