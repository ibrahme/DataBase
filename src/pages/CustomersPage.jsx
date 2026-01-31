// src/pages/CustomersPage.jsx
import React, { useState } from 'react';

// Fonction pour créer automatiquement le customer_code
const createCustomerCode = (customersList) => {
  // Obtenir tous les codes existants
  const currentCodes = customersList.map(c => c.customer_code);

  // Identifier le numéro le plus élevé
  let highestNumber = 0;
  currentCodes.forEach(code => {
    if (code && code.startsWith('CUST')) {
      const numberValue = parseInt(code.replace('CUST', ''), 10);
      if (!isNaN(numberValue) && numberValue > highestNumber) {
        highestNumber = numberValue;
      }
    }
  });

  // Produire le nouveau code
  const nextNumberValue = highestNumber + 1;
  return `CUST${nextNumberValue.toString().padStart(3, '0')}`;
};

const CustomersPage = () => {
  const [clientList, setClientList] = useState([
    {
      customer_code: "CUST001",
      customer_name: "ООО \"Солнце\"",
      customer_inn: "1112223334",
      customer_kpp: "123456001",
      customer_legal_address: "г. Москва, ул. Тверская, д. 15",
      customer_postal_address: "г. Москва, ул. Тверская, д. 15",
      customer_email: "info@solntse.ru",
      customer_code_main: null,
      is_organization: true,
      is_person: false
    },
    {
      customer_code: "CUST002",
      customer_name: "Петров Алексей Сергеевич",
      customer_inn: "2223334445",
      customer_kpp: "",
      customer_legal_address: "г. Санкт-Петербург, пр. Ветеранов, д. 45, кв. 12",
      customer_postal_address: "г. Санкт-Петербург, пр. Ветеранов, д. 45, кв. 12",
      customer_email: "petrov.alex@mail.com",
      customer_code_main: "CUST001",
      is_organization: false,
      is_person: true
    },
    {
      customer_code: "CUST003",
      customer_name: "АО \"МеталлПрогресс\"",
      customer_inn: "3334445556",
      customer_kpp: "987654002",
      customer_legal_address: "г. Екатеринбург, ул. Ленина, д. 89",
      customer_postal_address: "г. Екатеринбург, ул. Ленина, д. 89",
      customer_email: "office@metalprogress.ru",
      customer_code_main: null,
      is_organization: true,
      is_person: false
    },
    {
      customer_code: "CUST004",
      customer_name: "Сидорова Марина Викторовна",
      customer_inn: "4445556667",
      customer_kpp: "",
      customer_legal_address: "г. Казань, ул. Баумана, д. 32, кв. 7",
      customer_postal_address: "г. Казань, ул. Баумана, д. 32, кв. 7",
      customer_email: "sidorova.m@yandex.ru",
      customer_code_main: null,
      is_organization: false,
      is_person: true
    }
  ]);

  const [displayForm, setDisplayForm] = useState(false);
  const [modifyingClient, setModifyingClient] = useState(null);
  const [freshClient, setFreshClient] = useState({
    customer_code: '',
    customer_name: '',
    customer_inn: '',
    customer_kpp: '',
    customer_legal_address: '',
    customer_postal_address: '',
    customer_email: '',
    customer_code_main: '',
    is_organization: true,
    is_person: false
  });
  const [queryText, setQueryText] = useState('');
  const [selectedClientType, setSelectedClientType] = useState('all');

  const processClientAddition = (e) => {
    e.preventDefault();
    if (freshClient.customer_code && freshClient.customer_name && freshClient.customer_inn) {
      if (modifyingClient) {
        // Modifier un client existant
        setClientList(clientList.map(item =>
          item.customer_code === modifyingClient.customer_code ? freshClient : item
        ));
        setModifyingClient(null);
      } else {
        // Ajouter un nouveau client
        setClientList([...clientList, freshClient]);
      }

      setFreshClient({
        customer_code: '',
        customer_name: '',
        customer_inn: '',
        customer_kpp: '',
        customer_legal_address: '',
        customer_postal_address: '',
        customer_email: '',
        customer_code_main: '',
        is_organization: true,
        is_person: false
      });
      setDisplayForm(false);
    }
  };

  const initiateClientModification = (clientData) => {
    setModifyingClient(clientData);
    setFreshClient({
      ...clientData,
      customer_kpp: clientData.customer_kpp || '',
      customer_legal_address: clientData.customer_legal_address || '',
      customer_postal_address: clientData.customer_postal_address || '',
      customer_email: clientData.customer_email || '',
      customer_code_main: clientData.customer_code_main || ''
    });
    setDisplayForm(true);
  };

  const removeClient = (clientIdentifier) => {
    if (window.confirm('Подтвердите удаление этого клиента?')) {
      setClientList(clientList.filter(item => item.customer_code !== clientIdentifier));
    }
  };

  const retrieveParentClientName = (parentCode) => {
    if (!parentCode) return '-';
    const parentEntity = clientList.find(item => item.customer_code === parentCode);
    return parentEntity ? parentEntity.customer_name : 'Не определено';
  };

  const screenedClients = clientList.filter(clientItem => {
    const matchesQuery =
      clientItem.customer_name.toLowerCase().includes(queryText.toLowerCase()) ||
      clientItem.customer_code.toLowerCase().includes(queryText.toLowerCase()) ||
      clientItem.customer_inn.includes(queryText) ||
      clientItem.customer_kpp.includes(queryText);

    const matchesClientType = selectedClientType === 'all' ||
      (selectedClientType === 'organization' && clientItem.is_organization) ||
      (selectedClientType === 'person' && clientItem.is_person);

    return matchesQuery && matchesClientType;
  });

  const cancelOperation = () => {
    setDisplayForm(false);
    setModifyingClient(null);
    setFreshClient({
      customer_code: '',
      customer_name: '',
      customer_inn: '',
      customer_kpp: '',
      customer_legal_address: '',
      customer_postal_address: '',
      customer_email: '',
      customer_code_main: '',
      is_organization: true,
      is_person: false
    });
  };

  const activateAddMode = () => {
    setModifyingClient(null);
    // Générer automatiquement le customer_code
    const generatedCode = createCustomerCode(clientList);
    setFreshClient({
      customer_code: generatedCode,
      customer_name: '',
      customer_inn: '',
      customer_kpp: '',
      customer_legal_address: '',
      customer_postal_address: '',
      customer_email: '',
      customer_code_main: '',
      is_organization: true,
      is_person: false
    });
    setDisplayForm(true);
  };

  const triggerEditMode = () => {
    if (modifyingClient) {
      setFreshClient({
        customer_code: modifyingClient.customer_code,
        customer_name: modifyingClient.customer_name,
        customer_inn: modifyingClient.customer_inn,
        customer_kpp: modifyingClient.customer_kpp || '',
        customer_legal_address: modifyingClient.customer_legal_address || '',
        customer_postal_address: modifyingClient.customer_postal_address || '',
        customer_email: modifyingClient.customer_email || '',
        customer_code_main: modifyingClient.customer_code_main || '',
        is_organization: modifyingClient.is_organization,
        is_person: modifyingClient.is_person
      });
      setDisplayForm(true);
    }
  };

  return (
    <div>
      <div style={pageStyles.titleSection}>
        <h1 style={pageStyles.mainTitle}>Управление клиентами</h1>
        <button
          onClick={activateAddMode}
          style={pageStyles.primaryAction}
        >
          {displayForm ? '✕ Отмена' : '+ Новый клиент'}
        </button>
      </div>

      {/* Filtres */}
      <div style={pageStyles.filterSection}>
        <div style={pageStyles.filterLayout}>
          <div style={pageStyles.filterElement}>
            <label style={pageStyles.filterCaption}>Поиск</label>
            <input
              type="text"
              placeholder="Искать по названию, коду, ИНН или КПП..."
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              style={pageStyles.filterField}
            />
          </div>

          <div style={pageStyles.filterElement}>
            <label style={pageStyles.filterCaption}>Категория клиента</label>
            <select
              value={selectedClientType}
              onChange={(e) => setSelectedClientType(e.target.value)}
              style={pageStyles.filterDropdown}
            >
              <option value="all">Все категории</option>
              <option value="organization">Юридические лица</option>
              <option value="person">Физические лица</option>
            </select>
          </div>
        </div>

        <div style={pageStyles.filterStatus}>
          <span style={pageStyles.resultCount}>
            Найдено записей: {screenedClients.length}
          </span>
          <button
            onClick={() => {
              setQueryText('');
              setSelectedClientType('all');
            }}
            style={pageStyles.clearFilters}
          >
            Очистить фильтры
          </button>
        </div>
      </div>

      {/* Форма добавления/редактирования */}
      {displayForm && (
        <div style={pageStyles.formSection}>
          <h3 style={pageStyles.formHeading}>
            {modifyingClient ? 'Изменение данных клиента' : 'Регистрация нового клиента'}
          </h3>
          <form onSubmit={processClientAddition}>
            <div style={pageStyles.formLayout}>
              {/* Champ customer_code - généré automatiquement */}
              <div style={pageStyles.formElement}>
                <label style={pageStyles.fieldCaption}>Идентификатор клиента</label>
                <input
                  type="text"
                  value={freshClient.customer_code}
                  readOnly
                  style={{
                    ...pageStyles.inputField,
                    backgroundColor: '#f3f4f6',
                    cursor: 'not-allowed'
                  }}
                />
                <small style={{color: '#6b7280', fontSize: '12px', marginTop: '4px'}}>
                  {modifyingClient ? 'Идентификатор не подлежит изменению' : 'Идентификатор формируется автоматически'}
                </small>
              </div>

              <div style={pageStyles.formElement}>
                <label style={pageStyles.fieldCaption}>Наименование *</label>
                <input
                  type="text"
                  required
                  value={freshClient.customer_name}
                  onChange={(e) => setFreshClient({...freshClient, customer_name: e.target.value})}
                  style={pageStyles.inputField}
                  placeholder="Введите полное наименование"
                />
              </div>

              <div style={pageStyles.formElement}>
                <label style={pageStyles.fieldCaption}>ИНН *</label>
                <input
                  type="text"
                  required
                  value={freshClient.customer_inn}
                  onChange={(e) => setFreshClient({...freshClient, customer_inn: e.target.value})}
                  style={pageStyles.inputField}
                  placeholder="12-значный номер ИНН"
                />
              </div>

              <div style={pageStyles.formElement}>
                <label style={pageStyles.fieldCaption}>КПП</label>
                <input
                  type="text"
                  value={freshClient.customer_kpp}
                  onChange={(e) => setFreshClient({...freshClient, customer_kpp: e.target.value})}
                  style={pageStyles.inputField}
                  placeholder="9-значный код КПП"
                />
              </div>

              <div style={pageStyles.formElement}>
                <label style={pageStyles.fieldCaption}>Электронная почта</label>
                <input
                  type="email"
                  value={freshClient.customer_email}
                  onChange={(e) => setFreshClient({...freshClient, customer_email: e.target.value})}
                  style={pageStyles.inputField}
                  placeholder="адрес@домен.ру"
                />
              </div>

              <div style={pageStyles.formElement}>
                <label style={pageStyles.fieldCaption}>Головная организация</label>
                <select
                  value={freshClient.customer_code_main || ''}
                  onChange={(e) => setFreshClient({...freshClient, customer_code_main: e.target.value})}
                  style={pageStyles.inputField}
                >
                  <option value="">Не указана</option>
                  {clientList
                    .filter(item => !modifyingClient || item.customer_code !== modifyingClient.customer_code)
                    .map(clientItem => (
                      <option key={clientItem.customer_code} value={clientItem.customer_code}>
                        {clientItem.customer_name} ({clientItem.customer_code})
                      </option>
                    ))}
                </select>
              </div>

              <div style={pageStyles.formElement}>
                <label style={pageStyles.fieldCaption}>Правовой статус *</label>
                <div style={pageStyles.selectionGroup}>
                  <label style={pageStyles.selectionLabel}>
                    <input
                      type="radio"
                      checked={freshClient.is_organization}
                      onChange={() => setFreshClient({...freshClient, is_organization: true, is_person: false})}
                      style={pageStyles.selectionButton}
                    />
                    Юридическое лицо
                  </label>
                  <label style={pageStyles.selectionLabel}>
                    <input
                      type="radio"
                      checked={freshClient.is_person}
                      onChange={() => setFreshClient({...freshClient, is_organization: false, is_person: true})}
                      style={pageStyles.selectionButton}
                    />
                    Физическое лицо
                  </label>
                </div>
              </div>
            </div>

            <div style={pageStyles.formLayout}>
              <div style={pageStyles.formElement}>
                <label style={pageStyles.fieldCaption}>Юридический адрес</label>
                <textarea
                  value={freshClient.customer_legal_address}
                  onChange={(e) => setFreshClient({...freshClient, customer_legal_address: e.target.value})}
                  style={{...pageStyles.inputField, minHeight: '80px'}}
                  placeholder="Полный юридический адрес"
                  rows="3"
                />
              </div>

              <div style={pageStyles.formElement}>
                <label style={pageStyles.fieldCaption}>Почтовый адрес</label>
                <textarea
                  value={freshClient.customer_postal_address}
                  onChange={(e) => setFreshClient({...freshClient, customer_postal_address: e.target.value})}
                  style={{...pageStyles.inputField, minHeight: '80px'}}
                  placeholder="Адрес для почтовой корреспонденции"
                  rows="3"
                />
              </div>
            </div>

            <div style={pageStyles.formControls}>
              <button
                type="button"
                onClick={cancelOperation}
                style={pageStyles.secondaryAction}
              >
                Отменить
              </button>
              <button type="submit" style={pageStyles.confirmAction}>
                {modifyingClient ? 'Применить изменения' : 'Зарегистрировать клиента'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Statistiques */}
      <div style={pageStyles.metricsSection}>
        <div style={pageStyles.metricItem}>
          <span style={pageStyles.metricLabel}>Всего клиентов:</span>
          <span style={pageStyles.metricValue}>{clientList.length}</span>
        </div>
        <div style={pageStyles.metricItem}>
          <span style={pageStyles.metricLabel}>Юридические лица:</span>
          <span style={pageStyles.metricValue}>
            {clientList.filter(c => c.is_organization).length}
          </span>
        </div>
        <div style={pageStyles.metricItem}>
          <span style={pageStyles.metricLabel}>Физические лица:</span>
          <span style={pageStyles.metricValue}>
            {clientList.filter(c => c.is_person).length}
          </span>
        </div>
        <div style={pageStyles.metricItem}>
          <span style={pageStyles.metricLabel}>Имеют головную компанию:</span>
          <span style={pageStyles.metricValue}>
            {clientList.filter(c => c.customer_code_main).length}
          </span>
        </div>
      </div>

      {/* Tableau des clients */}
      <div style={pageStyles.dataSection}>
        <table style={pageStyles.dataTable}>
          <thead>
            <tr>
              <th style={pageStyles.tableHeader}>Код</th>
              <th style={pageStyles.tableHeader}>Наименование</th>
              <th style={pageStyles.tableHeader}>ИНН</th>
              <th style={pageStyles.tableHeader}>КПП</th>
              <th style={pageStyles.tableHeader}>Категория</th>
              <th style={pageStyles.tableHeader}>Головная организация</th>
              <th style={pageStyles.tableHeader}>Email</th>
              <th style={pageStyles.tableHeader}>Юридический адрес</th>
              <th style={pageStyles.tableHeader}>Операции</th>
            </tr>
          </thead>
          <tbody>
            {screenedClients.map((clientItem) => (
              <tr key={clientItem.customer_code} style={pageStyles.tableRow}>
                <td style={pageStyles.tableCell}>
                  <strong style={pageStyles.codeDisplay}>{clientItem.customer_code}</strong>
                </td>
                <td style={pageStyles.tableCell}>
                  <div style={pageStyles.clientNameArea}>
                    <strong>{clientItem.customer_name}</strong>
                    {clientItem.customer_email && (
                      <div style={pageStyles.emailSecondary}>{clientItem.customer_email}</div>
                    )}
                  </div>
                </td>
                <td style={pageStyles.tableCell}>{clientItem.customer_inn}</td>
                <td style={pageStyles.tableCell}>{clientItem.customer_kpp || '-'}</td>
                <td style={pageStyles.tableCell}>
                  <span style={clientItem.is_organization ? pageStyles.entityBadge : pageStyles.individualBadge}>
                    {clientItem.is_organization ? 'Юр. лицо' : 'Физ. лицо'}
                  </span>
                </td>
                <td style={pageStyles.tableCell}>
                  <span style={pageStyles.parentEntity}>
                    {retrieveParentClientName(clientItem.customer_code_main) || '-'}
                  </span>
                </td>
                <td style={pageStyles.tableCell}>
                  {clientItem.customer_email ? (
                    <a href={`mailto:${clientItem.customer_email}`} style={pageStyles.emailLink}>
                      {clientItem.customer_email}
                    </a>
                  ) : '-'}
                </td>
                <td style={pageStyles.tableCell}>
                  <div style={pageStyles.addressArea}>
                    {clientItem.customer_legal_address || 'Адрес не указан'}
                  </div>
                </td>
                <td style={pageStyles.tableCell}>
                  <div style={pageStyles.operationButtons}>
                    <button
                      onClick={() => initiateClientModification(clientItem)}
                      style={pageStyles.modifyButton}
                    >
                      ✏️ Редактировать
                    </button>
                    <button
                      onClick={() => removeClient(clientItem.customer_code)}
                      style={pageStyles.removeButton}
                    >
                      🗑️ Удалить
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {screenedClients.length === 0 && (
          <div style={pageStyles.noDataMessage}>
            <div style={pageStyles.noDataIcon}>👥</div>
            <h3 style={pageStyles.noDataTitle}>Клиенты не обнаружены</h3>
            <p style={pageStyles.noDataText}>
              Измените параметры поиска или зарегистрируйте нового клиента
            </p>
            <button
              onClick={activateAddMode}
              style={pageStyles.noDataAction}
            >
              + Зарегистрировать первого клиента
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const pageStyles = {
  titleSection: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
  },
  mainTitle: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#1f2937',
    margin: 0,
  },
  primaryAction: {
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  filterSection: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    marginBottom: '24px',
  },
  filterLayout: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '20px',
  },
  filterElement: {
    display: 'flex',
    flexDirection: 'column',
  },
  filterCaption: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#374151',
    marginBottom: '6px',
  },
  filterField: {
    padding: '10px 12px',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    fontSize: '14px',
  },
  filterDropdown: {
    padding: '10px 12px',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    fontSize: '14px',
    backgroundColor: 'white',
  },
  filterStatus: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '20px',
    borderTop: '1px solid #e5e7eb',
  },
  resultCount: {
    color: '#6b7280',
    fontSize: '14px',
    fontWeight: '500',
  },
  clearFilters: {
    backgroundColor: 'transparent',
    color: '#dc2626',
    border: '1px solid #dc2626',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
  },
  formSection: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '32px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    marginBottom: '32px',
  },
  formHeading: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '24px',
  },
  formLayout: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '24px',
  },
  formElement: {
    display: 'flex',
    flexDirection: 'column',
  },
  fieldCaption: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#374151',
    marginBottom: '6px',
  },
  inputField: {
    padding: '10px 12px',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    fontSize: '14px',
    resize: 'vertical',
  },
  selectionGroup: {
    display: 'flex',
    gap: '20px',
    marginTop: '8px',
  },
  selectionLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '14px',
    color: '#374151',
    cursor: 'pointer',
  },
  selectionButton: {
    margin: 0,
    cursor: 'pointer',
  },
  formControls: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '12px',
    paddingTop: '24px',
    borderTop: '1px solid #e5e7eb',
  },
  secondaryAction: {
    backgroundColor: 'white',
    color: '#374151',
    border: '1px solid #d1d5db',
    padding: '12px 24px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
  },
  confirmAction: {
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
  },
  metricsSection: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
    marginBottom: '24px',
  },
  metricItem: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '16px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: '14px',
    color: '#6b7280',
    marginBottom: '8px',
  },
  metricValue: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#2563eb',
  },
  dataSection: {
    backgroundColor: 'white',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  },
  dataTable: {
    width: '100%',
    borderCollapse: 'collapse',
    tableLayout: 'fixed',
  },
  tableHeader: {
    backgroundColor: '#f8fafc',
    padding: '16px 12px',
    textAlign: 'left',
    fontWeight: '600',
    color: '#475569',
    fontSize: '13px',
    borderBottom: '1px solid #e2e8f0',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  tableRow: {
    borderBottom: '1px solid #f1f5f9',
    transition: 'background-color 0.2s ease',
  },
  tableCell: {
    padding: '16px 12px',
    color: '#334155',
    fontSize: '13px',
    verticalAlign: 'top',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  codeDisplay: {
    color: '#6b7280',
    fontSize: '13px',
  },
  clientNameArea: {
    display: 'flex',
    flexDirection: 'column',
  },
  emailSecondary: {
    fontSize: '11px',
    color: '#9ca3af',
    marginTop: '2px',
  },
  entityBadge: {
    backgroundColor: '#dbeafe',
    color: '#1e40af',
    padding: '4px 10px',
    borderRadius: '12px',
    fontSize: '11px',
    fontWeight: '500',
    display: 'inline-block',
    textAlign: 'center',
  },
  individualBadge: {
    backgroundColor: '#f0f9ff',
    color: '#0369a1',
    padding: '4px 10px',
    borderRadius: '12px',
    fontSize: '11px',
    fontWeight: '500',
    display: 'inline-block',
    textAlign: 'center',
  },
  parentEntity: {
    fontSize: '12px',
    color: '#6b7280',
    fontStyle: 'italic',
  },
  emailLink: {
    color: '#2563eb',
    textDecoration: 'none',
    fontSize: '12px',
  },
  addressArea: {
    fontSize: '12px',
    color: '#4b5563',
    whiteSpace: 'normal',
    wordBreak: 'break-word',
  },
  operationButtons: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    minWidth: '120px',
  },
  modifyButton: {
    backgroundColor: '#f3f4f6',
    color: '#374151',
    border: 'none',
    padding: '6px 10px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '11px',
    textAlign: 'left',
    whiteSpace: 'nowrap',
  },
  removeButton: {
    backgroundColor: '#fee2e2',
    color: '#dc2626',
    border: 'none',
    padding: '6px 10px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '11px',
    textAlign: 'left',
    whiteSpace: 'nowrap',
  },
  noDataMessage: {
    padding: '60px 20px',
    textAlign: 'center',
  },
  noDataIcon: {
    fontSize: '48px',
    marginBottom: '16px',
  },
  noDataTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '8px',
  },
  noDataText: {
    color: '#6b7280',
    marginBottom: '24px',
    maxWidth: '400px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  noDataAction: {
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500',
  },
};

// Ajouter les effets de hover
const applyHoverEffects = () => {
  const styleElement = document.createElement('style');
  styleElement.textContent = `
    tr:hover {
      background-color: #f8fafc !important;
    }
    button:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }
    .email-link:hover {
      text-decoration: underline;
    }
    input:focus, select:focus, textarea:focus {
      outline: none;
      border-color: #2563eb;
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
    }
  `;
  document.head.appendChild(styleElement);
};

if (typeof window !== 'undefined') {
  applyHoverEffects();
}

export default CustomersPage;