// src/App.jsx
import React, { useState, useEffect } from 'react';

// ==================== COMPOSANTS ====================

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
      <div style={modalStyles.overlay}>
        <div style={modalStyles.modal}>
          <div style={modalStyles.header}>
            <h3 style={modalStyles.title}>{title}</h3>
            <button onClick={onClose} style={modalStyles.closeButton}>
              ×
            </button>
          </div>
          <div style={modalStyles.body}>
            {children}
          </div>
        </div>
      </div>
  );
};

const parsePrice = (price) => {
  if (!price && price !== 0) return 0;
  if (typeof price === 'number') return price;
  if (typeof price === 'string') {
    const cleaned = price.replace(/\s/g, '').replace(',', '.').replace(/[^\d.-]/g, '');
    const result = parseFloat(cleaned);
    return isNaN(result) ? 0 : result;
  }
  return 0;
};

const Dashboard = ({ clients, lots }) => {
  const totalValue = lots.reduce((sum, lot) => sum + parsePrice(lot.price), 0);

  return (
      <div style={styles.pageContainer}>
        <h2 style={styles.pageTitle}>Панель управления</h2>
        <div style={styles.statsContainer}>
          <div style={styles.statCard}><div style={styles.statIcon}>👥</div><div><h3 style={styles.statTitle}>Всего клиентов</h3><p style={styles.statNumber}>{clients.length}</p></div></div>
          <div style={styles.statCard}><div style={styles.statIcon}>📦</div><div><h3 style={styles.statTitle}>Всего лотов</h3><p style={styles.statNumber}>{lots.length}</p></div></div>
          <div style={styles.statCard}><div style={styles.statIcon}>💰</div><div><h3 style={styles.statTitle}>Общая стоимость</h3><p style={styles.statNumber}>{totalValue.toLocaleString('ru-RU', {minimumFractionDigits: 2, maximumFractionDigits: 2})} ₽</p></div></div>
        </div>
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Последние лоты</h3>
          <div style={styles.tableContainer}>
            <table style={styles.table}>
              <thead><tr><th style={styles.tableHeader}>ID</th><th style={styles.tableHeader}>Название</th><th style={styles.tableHeader}>Клиент</th><th style={styles.tableHeader}>Стоимость</th></tr></thead>
              <tbody>
              {lots.slice(0, 5).map(lot => {
                const displayPrice = parsePrice(lot.price).toLocaleString('ru-RU');
                const client = clients.find(c => c.customer_code === lot.customer_code);
                return (
                    <tr key={lot.lot_id} style={styles.tableRow}>
                      <td style={styles.tableCell}>#{lot.lot_id}</td>
                      <td style={styles.tableCell}>{lot.lot_name}</td>
                      <td style={styles.tableCell}>{client ? client.customer_name : 'Неизвестно'}</td>
                      <td style={styles.tableCell}>{displayPrice} {lot.currency_code}</td>
                    </tr>
                );
              })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
  );
};

const generateCustomerCode = (existingCustomers) => {
  const existingCodes = existingCustomers.map(c => c.customer_code);
  let maxNumber = 0;
  existingCodes.forEach(code => {
    if (code && code.startsWith('CUST')) {
      const num = parseInt(code.replace('CUST', ''), 10);
      if (!isNaN(num) && num > maxNumber) maxNumber = num;
    }
  });
  return `CUST${(maxNumber + 1).toString().padStart(3, '0')}`;
};

const CustomersPage = ({ clients, onAddCustomer, onEditCustomer, onDeleteCustomer, loading }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    customer_code: '', customer_name: '', customer_inn: '', customer_kpp: '',
    customer_legal_address: '', customer_postal_address: '', customer_email: '',
    customer_code_main: '', is_organization: true, is_person: false
  });

  const filteredCustomers = clients.filter(client =>
      client.customer_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.customer_inn?.includes(searchTerm) ||
      client.customer_kpp?.includes(searchTerm)
  );

  const handleAddClick = () => {
    setEditingCustomer(null);
    const newCode = generateCustomerCode(clients);
    setFormData({
      customer_code: newCode, customer_name: '', customer_inn: '', customer_kpp: '',
      customer_legal_address: '', customer_postal_address: '', customer_email: '',
      customer_code_main: '', is_organization: true, is_person: false
    });
    setShowModal(true);
  };

  const handleEditClick = (client) => {
    setEditingCustomer(client);
    setFormData({
      customer_code: client.customer_code,
      customer_name: client.customer_name,
      customer_inn: client.customer_inn,
      customer_kpp: client.customer_kpp || '',
      customer_legal_address: client.customer_legal_address || '',
      customer_postal_address: client.customer_postal_address || '',
      customer_email: client.customer_email || '',
      customer_code_main: client.customer_code_main || '',
      is_organization: client.is_organization,
      is_person: client.is_person
    });
    setShowModal(true);
  };

  const handleDeleteClick = (customerCode) => {
    if (window.confirm('Подтвердите удаление этого клиента?')) {
      onDeleteCustomer(customerCode);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^\d{10,12}$/.test(formData.customer_inn)) {
      alert('ИНН должен содержать 10 или 12 цифр');
      return;
    }
    if (formData.customer_kpp && !/^\d{9}$/.test(formData.customer_kpp)) {
      alert('КПП должен содержать 9 цифр');
      return;
    }
    if (editingCustomer) {
      onEditCustomer(editingCustomer.customer_code, formData);
    } else {
      onAddCustomer(formData);
    }
    setShowModal(false);
  };

  const getParentCustomerName = (customerCode) => {
    if (!customerCode) return '-';
    const parentCustomer = clients.find(c => c.customer_code === customerCode);
    return parentCustomer ? parentCustomer.customer_name : 'Неизвестно';
  };

  if (loading) return (
      <div style={styles.pageContainer}>
        <div style={styles.pageHeader}><h2 style={styles.pageTitle}>Клиенты</h2></div>
        <div style={{ textAlign: 'center', padding: '40px' }}><p>Загрузка...</p></div>
      </div>
  );

  return (
      <div style={styles.pageContainer}>
        <div style={styles.pageHeader}>
          <h2 style={styles.pageTitle}>Управление клиентами</h2>
          <button onClick={handleAddClick} style={styles.addButton}>+ Добавить клиента</button>
        </div>
        <div style={styles.searchContainer}>
          <input type="text" placeholder="Поиск клиентов..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={styles.searchInput} />
          <span style={styles.searchCount}>Найдено: {filteredCustomers.length}</span>
        </div>
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
            <tr>
              <th style={styles.tableHeader}>Код</th><th style={styles.tableHeader}>Название</th><th style={styles.tableHeader}>ИНН</th>
              <th style={styles.tableHeader}>КПП</th><th style={styles.tableHeader}>Тип</th><th style={styles.tableHeader}>Email</th>
              <th style={styles.tableHeader}>Вышестоящий</th><th style={styles.tableHeader}>Действия</th>
            </tr>
            </thead>
            <tbody>
            {filteredCustomers.map(client => (
                <tr key={client.customer_code} style={styles.tableRow}>
                  <td style={styles.tableCell}><strong>{client.customer_code}</strong></td>
                  <td style={styles.tableCell}>{client.customer_name}</td>
                  <td style={styles.tableCell}>{client.customer_inn}</td>
                  <td style={styles.tableCell}>{client.customer_kpp || '-'}</td>
                  <td style={styles.tableCell}><span style={client.is_organization ? styles.badgeOrg : styles.badgePerson}>{client.is_organization ? 'Организация' : 'Физ. лицо'}</span></td>
                  <td style={styles.tableCell}>{client.customer_email || '-'}</td>
                  <td style={styles.tableCell}>{getParentCustomerName(client.customer_code_main) || '-'}</td>
                  <td style={styles.tableCell}>
                    <div style={styles.actionButtons}>
                      <button onClick={() => handleEditClick(client)} style={styles.editButton}>Изменить</button>
                      <button onClick={() => handleDeleteClick(client.customer_code)} style={styles.deleteButton}>Удалить</button>
                    </div>
                  </td>
                </tr>
            ))}
            </tbody>
          </table>
          {filteredCustomers.length === 0 && !loading && <div style={styles.emptyState}><p>Клиенты не найдены</p></div>}
        </div>
        <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editingCustomer ? 'Редактировать клиента' : 'Новый клиент'}>
          <form onSubmit={handleSubmit} style={modalStyles.form}>
            <div style={modalStyles.formGroup}>
              <label style={modalStyles.label}>Код клиента</label>
              <input type="text" value={formData.customer_code} readOnly style={{...modalStyles.input, backgroundColor: '#f3f4f6', cursor: 'not-allowed'}} />
              <small style={{color: '#6b7280', fontSize: '12px', marginTop: '4px'}}>{editingCustomer ? 'Код клиента нельзя изменить' : 'Код сгенерирован автоматически'}</small>
            </div>
            <div style={modalStyles.formGroup}><label style={modalStyles.label}>Название *</label><input type="text" required value={formData.customer_name} onChange={(e) => setFormData({...formData, customer_name: e.target.value})} style={modalStyles.input} placeholder="ООО Компания" /></div>
            <div style={modalStyles.formGrid}>
              <div style={modalStyles.formGroup}><label style={modalStyles.label}>ИНН *</label><input type="text" required pattern="\d{10,12}" value={formData.customer_inn} onChange={(e) => setFormData({...formData, customer_inn: e.target.value})} style={modalStyles.input} placeholder="1234567890 или 123456789012" /></div>
              <div style={modalStyles.formGroup}><label style={modalStyles.label}>КПП</label><input type="text" pattern="\d{9}" value={formData.customer_kpp || ''} onChange={(e) => setFormData({...formData, customer_kpp: e.target.value})} style={modalStyles.input} placeholder="123456789" /></div>
            </div>
            <div style={modalStyles.formGroup}>
              <label style={modalStyles.label}>Тип клиента</label>
              <div style={modalStyles.radioGroup}>
                <label style={modalStyles.radioLabel}><input type="radio" checked={formData.is_organization} onChange={(e) => setFormData({...formData, is_organization: true, is_person: false})} style={modalStyles.radio} />Организация</label>
                <label style={modalStyles.radioLabel}><input type="radio" checked={formData.is_person} onChange={(e) => setFormData({...formData, is_organization: false, is_person: true})} style={modalStyles.radio} />Физическое лицо</label>
              </div>
            </div>
            <div style={modalStyles.formGroup}><label style={modalStyles.label}>Юридический адрес</label><textarea value={formData.customer_legal_address || ''} onChange={(e) => setFormData({...formData, customer_legal_address: e.target.value})} style={modalStyles.input} placeholder="г. Москва, ул. Примерная, д. 1" rows="2" /></div>
            <div style={modalStyles.formGroup}><label style={modalStyles.label}>Почтовый адрес</label><textarea value={formData.customer_postal_address || ''} onChange={(e) => setFormData({...formData, customer_postal_address: e.target.value})} style={modalStyles.input} placeholder="г. Москва, ул. Примерная, д. 1" rows="2" /></div>
            <div style={modalStyles.formGrid}>
              <div style={modalStyles.formGroup}><label style={modalStyles.label}>Email</label><input type="email" value={formData.customer_email || ''} onChange={(e) => setFormData({...formData, customer_email: e.target.value})} style={modalStyles.input} placeholder="email@example.com" /></div>
              <div style={modalStyles.formGroup}>
                <label style={modalStyles.label}>Вышестоящий контрагент</label>
                <select value={formData.customer_code_main || ''} onChange={(e) => setFormData({...formData, customer_code_main: e.target.value})} style={modalStyles.input}>
                  <option value="">Не выбран</option>
                  {clients.filter(c => !editingCustomer || c.customer_code !== editingCustomer.customer_code).map(client => (
                      <option key={client.customer_code} value={client.customer_code}>{client.customer_name} ({client.customer_code})</option>
                  ))}
                </select>
              </div>
            </div>
            <div style={modalStyles.formActions}>
              <button type="button" onClick={() => setShowModal(false)} style={modalStyles.cancelButton}>Отмена</button>
              <button type="submit" style={modalStyles.submitButton}>{editingCustomer ? 'Сохранить' : 'Добавить'}</button>
            </div>
          </form>
        </Modal>
      </div>
  );
};

const LotsPage = ({ lots, clients, onAddLot, onEditLot, onDeleteLot, loading }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingLot, setEditingLot] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    lot_name: '', customer_code: '', price: '', currency_code: 'RUB',
    nds_rate: '20%', place_delivery: '', date_delivery: ''
  });

  const filteredLots = lots.filter(lot =>
      lot.lot_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lot.place_delivery?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddClick = () => {
    setEditingLot(null);
    setFormData({
      lot_name: '', customer_code: clients.length > 0 ? clients[0].customer_code : '', price: '',
      currency_code: 'RUB', nds_rate: '20%', place_delivery: '', date_delivery: ''
    });
    setShowModal(true);
  };

  const handleEditClick = (lot) => {
    setEditingLot(lot);
    setFormData({
      lot_name: lot.lot_name || '', customer_code: lot.customer_code || '',
      price: lot.price ? parsePrice(lot.price).toString() : '',
      currency_code: lot.currency_code || 'RUB', nds_rate: lot.nds_rate || '20%',
      place_delivery: lot.place_delivery || '',
      date_delivery: lot.date_delivery ? new Date(lot.date_delivery).toISOString().split('T')[0] : ''
    });
    setShowModal(true);
  };

  const handleDeleteClick = (lotId) => {
    if (window.confirm('Подтвердите удаление этого лота?')) {
      onDeleteLot(lotId);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // NE PAS inclure status
    const lotData = {
      lot_name: formData.lot_name.trim(),
      customer_code: formData.customer_code,
      price: parseFloat(formData.price) || 0,
      currency_code: formData.currency_code,
      nds_rate: formData.nds_rate,
      place_delivery: formData.place_delivery?.trim() || null,
      date_delivery: formData.date_delivery || null
    };

    console.log('Submitting lot data (NO STATUS):', lotData);

    if (editingLot) {
      onEditLot(editingLot.lot_id, lotData);
    } else {
      onAddLot(lotData);
    }
    setShowModal(false);
  };

  const getCustomerName = (customerCode) => {
    const client = clients.find(c => c.customer_code === customerCode);
    return client ? client.customer_name : 'Неизвестно';
  };

  if (loading) return (
      <div style={styles.pageContainer}>
        <div style={styles.pageHeader}><h2 style={styles.pageTitle}>Лоты</h2></div>
        <div style={{ textAlign: 'center', padding: '40px' }}><p>Загрузка...</p></div>
      </div>
  );

  return (
      <div style={styles.pageContainer}>
        <div style={styles.pageHeader}>
          <h2 style={styles.pageTitle}>Управление лотами</h2>
          <button onClick={handleAddClick} style={styles.addButton}>+ Добавить лот</button>
        </div>
        <div style={styles.searchContainer}>
          <input type="text" placeholder="Поиск лотов..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={styles.searchInput} />
          <span style={styles.searchCount}>Найдено: {filteredLots.length}</span>
        </div>
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
            <tr>
              <th style={styles.tableHeader}>ID</th><th style={styles.tableHeader}>Название</th><th style={styles.tableHeader}>Клиент</th>
              <th style={styles.tableHeader}>Стоимость</th><th style={styles.tableHeader}>Валюта</th><th style={styles.tableHeader}>НДС</th>
              <th style={styles.tableHeader}>Грузополучатель</th><th style={styles.tableHeader}>Дата доставки</th><th style={styles.tableHeader}>Действия</th>
            </tr>
            </thead>
            <tbody>
            {filteredLots.map(lot => (
                <tr key={lot.lot_id} style={styles.tableRow}>
                  <td style={styles.tableCell}><strong>{lot.lot_id}</strong></td>
                  <td style={styles.tableCell}>{lot.lot_name}</td>
                  <td style={styles.tableCell}>{getCustomerName(lot.customer_code)}</td>
                  <td style={styles.tableCell}>{parsePrice(lot.price).toLocaleString('ru-RU')} {lot.currency_code}</td>
                  <td style={styles.tableCell}>{lot.currency_code}</td>
                  <td style={styles.tableCell}>{lot.nds_rate}</td>
                  <td style={styles.tableCell}>{lot.place_delivery || '-'}</td>
                  <td style={styles.tableCell}>{lot.date_delivery ? new Date(lot.date_delivery).toLocaleDateString('ru-RU') : '-'}</td>
                  <td style={styles.tableCell}>
                    <div style={styles.actionButtons}>
                      <button onClick={() => handleEditClick(lot)} style={styles.editButton}>Изменить</button>
                      <button onClick={() => handleDeleteClick(lot.lot_id)} style={styles.deleteButton}>Удалить</button>
                    </div>
                  </td>
                </tr>
            ))}
            </tbody>
          </table>
          {filteredLots.length === 0 && !loading && <div style={styles.emptyState}><p>Лоты не найдены</p></div>}
        </div>
        <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editingLot ? 'Редактировать лот' : 'Новый лот'}>
          <form onSubmit={handleSubmit} style={modalStyles.form}>
            <div style={modalStyles.formGroup}><label style={modalStyles.label}>Название лота *</label><input type="text" required value={formData.lot_name} onChange={(e) => setFormData({...formData, lot_name: e.target.value})} style={modalStyles.input} placeholder="Ноутбук Lenovo" /></div>
            <div style={modalStyles.formGrid}>
              <div style={modalStyles.formGroup}>
                <label style={modalStyles.label}>Клиент *</label>
                <select required value={formData.customer_code} onChange={(e) => setFormData({...formData, customer_code: e.target.value})} style={modalStyles.input}>
                  <option value="">Выберите клиента</option>
                  {clients.map(client => <option key={client.customer_code} value={client.customer_code}>{client.customer_name} ({client.customer_code})</option>)}
                </select>
              </div>
              <div style={modalStyles.formGroup}><label style={modalStyles.label}>Грузополучатель</label><input type="text" value={formData.place_delivery || ''} onChange={(e) => setFormData({...formData, place_delivery: e.target.value})} style={modalStyles.input} placeholder="Полное наименование грузополучателя" /></div>
            </div>
            <div style={modalStyles.formGrid}>
              <div style={modalStyles.formGroup}><label style={modalStyles.label}>Стоимость *</label><input type="number" required min="0" step="0.01" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} style={modalStyles.input} placeholder="50000" /></div>
              <div style={modalStyles.formGroup}>
                <label style={modalStyles.label}>Валюта</label>
                <select value={formData.currency_code} onChange={(e) => setFormData({...formData, currency_code: e.target.value})} style={modalStyles.input}>
                  <option value="RUB">RUB</option><option value="USD">USD</option><option value="EUR">EUR</option>
                </select>
              </div>
              <div style={modalStyles.formGroup}>
                <label style={modalStyles.label}>НДС</label>
                <select value={formData.nds_rate} onChange={(e) => setFormData({...formData, nds_rate: e.target.value})} style={modalStyles.input}>
                  <option value="Без НДС">Без НДС</option><option value="18%">18%</option><option value="20%">20%</option>
                </select>
              </div>
            </div>
            <div style={modalStyles.formGroup}><label style={modalStyles.label}>Дата доставки</label><input type="date" value={formData.date_delivery} onChange={(e) => setFormData({...formData, date_delivery: e.target.value})} style={modalStyles.input} /></div>
            {formData.price && (
                <div style={modalStyles.calculation}>
                  <p style={modalStyles.calculationTitle}>Расчет:</p>
                  <div style={modalStyles.calculationRow}><span>Стоимость:</span><span>{parsePrice(formData.price).toLocaleString('ru-RU')} {formData.currency_code}</span></div>
                  <div style={modalStyles.calculationRow}><span>НДС ({formData.nds_rate}):</span><span>{formData.nds_rate === 'Без НДС' ? '0' : (parsePrice(formData.price) * parseFloat(formData.nds_rate.replace('%', '') || 0) / 100).toLocaleString('ru-RU')} {formData.currency_code}</span></div>
                  <div style={{...modalStyles.calculationRow, borderTop: '1px solid #e5e7eb', paddingTop: '8px'}}>
                    <strong>Итого:</strong>
                    <strong>{formData.nds_rate === 'Без НДС' ? parsePrice(formData.price).toLocaleString('ru-RU') : (parsePrice(formData.price) * (1 + parseFloat(formData.nds_rate.replace('%', '') || 0) / 100)).toLocaleString('ru-RU')} {formData.currency_code}</strong>
                  </div>
                </div>
            )}
            <div style={modalStyles.formActions}>
              <button type="button" onClick={() => setShowModal(false)} style={modalStyles.cancelButton}>Отмена</button>
              <button type="submit" style={modalStyles.submitButton}>{editingLot ? 'Сохранить' : 'Добавить'}</button>
            </div>
          </form>
        </Modal>
      </div>
  );
};

const styles = {
  appContainer: { display: 'flex', minHeight: '100vh', backgroundColor: '#f5f5f5', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" },
  sidebar: { width: '250px', backgroundColor: '#1f2937', color: 'white', padding: '20px 0', display: 'flex', flexDirection: 'column' },
  sidebarHeader: { padding: '0 20px 20px', borderBottom: '1px solid #374151' },
  sidebarTitle: { margin: 0, fontSize: '1.5rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '10px' },
  menu: { listStyle: 'none', padding: '20px 0', margin: 0, flexGrow: 1 },
  menuItem: { padding: '12px 20px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', transition: 'background-color 0.2s', fontSize: '15px' },
  menuItemActive: { backgroundColor: '#374151', borderRight: '3px solid #3b82f6' },
  menuIcon: { fontSize: '18px', width: '24px', textAlign: 'center' },
  mainContent: { flex: 1, padding: '20px', overflow: 'auto' },
  pageContainer: { backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', minHeight: 'calc(100vh - 40px)' },
  pageHeader: { padding: '20px', borderBottom: '1px solid #e5e7eb', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  pageTitle: { margin: 0, fontSize: '1.75rem', fontWeight: '600', color: '#111827' },
  addButton: { backgroundColor: '#3b82f6', color: 'white', border: 'none', padding: '10px 16px', borderRadius: '6px', cursor: 'pointer', fontSize: '14px', fontWeight: '500', transition: 'background-color 0.2s' },
  searchContainer: { padding: '15px 20px', borderBottom: '1px solid #e5e7eb', display: 'flex', alignItems: 'center', gap: '15px' },
  searchInput: { flex: 1, padding: '10px 15px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', outline: 'none', transition: 'border-color 0.2s' },
  searchCount: { fontSize: '14px', color: '#6b7280', minWidth: '100px' },
  tableContainer: { padding: '20px', overflowX: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '14px' },
  tableHeader: { textAlign: 'left', padding: '12px 16px', backgroundColor: '#f9fafb', borderBottom: '2px solid #e5e7eb', fontWeight: '600', color: '#374151', whiteSpace: 'nowrap' },
  tableRow: { borderBottom: '1px solid #e5e7eb', transition: 'background-color 0.2s' },
  tableCell: { padding: '16px', color: '#4b5563', whiteSpace: 'nowrap' },
  actionButtons: { display: 'flex', gap: '8px' },
  editButton: { backgroundColor: '#f3f4f6', color: '#374151', border: '1px solid #d1d5db', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '13px', transition: 'all 0.2s' },
  deleteButton: { backgroundColor: '#fee2e2', color: '#dc2626', border: '1px solid #fca5a5', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '13px', transition: 'all 0.2s' },
  badgeOrg: { backgroundColor: '#dbeafe', color: '#1e40af' },
  badgePerson: { backgroundColor: '#f3e8ff', color: '#7c3aed' },
  emptyState: { textAlign: 'center', padding: '40px', color: '#9ca3af' },
  statsContainer: { padding: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' },
  statCard: { backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '20px', display: 'flex', alignItems: 'center', gap: '20px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' },
  statIcon: { fontSize: '2rem', width: '60px', height: '60px', backgroundColor: '#f3f4f6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  statTitle: { margin: '0 0 8px 0', fontSize: '14px', color: '#6b7280', fontWeight: '500' },
  statNumber: { margin: 0, fontSize: '1.75rem', fontWeight: '600', color: '#111827' },
  section: { padding: '20px' },
  sectionTitle: { margin: '0 0 16px 0', fontSize: '1.125rem', fontWeight: '600', color: '#374151' }
};

const modalStyles = {
  overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modal: { backgroundColor: 'white', borderRadius: '8px', width: '90%', maxWidth: '800px', maxHeight: '90vh', overflow: 'auto' },
  header: { padding: '20px', borderBottom: '1px solid #e5e7eb', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  title: { margin: 0, fontSize: '1.25rem', fontWeight: '600', color: '#111827' },
  closeButton: { background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#6b7280', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px', transition: 'background-color 0.2s' },
  body: { padding: '20px' },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  formGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' },
  formGroup: { display: 'flex', flexDirection: 'column', gap: '8px' },
  label: { fontSize: '14px', fontWeight: '500', color: '#374151' },
  input: { padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', outline: 'none', transition: 'border-color 0.2s' },
  radioGroup: { display: 'flex', gap: '20px', marginTop: '4px' },
  radioLabel: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', cursor: 'pointer' },
  radio: { margin: 0 },
  formActions: { display: 'flex', justifyContent: 'flex-end', gap: '12px', paddingTop: '20px', borderTop: '1px solid #e5e7eb' },
  cancelButton: { backgroundColor: 'white', color: '#374151', border: '1px solid #d1d5db', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontSize: '14px', fontWeight: '500', transition: 'all 0.2s' },
  submitButton: { backgroundColor: '#3b82f6', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontSize: '14px', fontWeight: '500', transition: 'background-color 0.2s' },
  calculation: { backgroundColor: '#f9fafb', padding: '16px', borderRadius: '6px', marginTop: '10px' },
  calculationTitle: { margin: '0 0 12px 0', fontWeight: '600', color: '#374151' },
  calculationRow: { display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px', color: '#4b5563' }
};

const App = () => {
  const [clients, setClients] = useState([]);
  const [lots, setLots] = useState([]);
  const [clientsLoading, setClientsLoading] = useState(true);
  const [lotsLoading, setLotsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState('dashboard');

  useEffect(() => {
    fetchClients();
    fetchLots();
  }, []);

  const fetchClients = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/customers');
      if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
      const data = await response.json();
      setClients(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error loading clients:', error);
      setClients([]);
    } finally {
      setClientsLoading(false);
    }
  };

  const fetchLots = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/lots');
      if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
      const data = await response.json();
      setLots(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error loading lots:', error);
      setLots([]);
    } finally {
      setLotsLoading(false);
    }
  };

  const cleanCustomerData = (customerData) => {
    return {
      customer_code: customerData.customer_code,
      customer_name: customerData.customer_name.trim(),
      customer_inn: customerData.customer_inn,
      customer_kpp: customerData.customer_kpp || null,
      customer_legal_address: customerData.customer_legal_address?.trim() || null,
      customer_postal_address: customerData.customer_postal_address?.trim() || null,
      customer_email: customerData.customer_email?.trim() || null,
      customer_code_main: customerData.customer_code_main || null,
      is_organization: customerData.is_organization,
      is_person: customerData.is_person
    };
  };

  const handleAddCustomer = async (customerData) => {
    try {
      const cleanData = cleanCustomerData(customerData);
      console.log('Sending clean customer data:', cleanData);
      const response = await fetch('http://localhost:5000/api/customers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanData)
      });
      if (response.ok) {
        const newCustomer = await response.json();
        setClients([...clients, newCustomer]);
        alert('Клиент успешно добавлен');
      } else {
        const errorText = await response.text();
        console.error('API error:', errorText);
        alert(`Ошибка: ${errorText || 'Unable to add customer'}`);
      }
    } catch (error) {
      console.error('Error adding customer:', error);
      alert('Ошибка сети при добавлении клиента');
    }
  };

  const handleEditCustomer = async (customerCode, customerData) => {
    try {
      const cleanData = cleanCustomerData(customerData);
      console.log('Editing customer:', customerCode, cleanData);
      const response = await fetch(`http://localhost:5000/api/customers/${customerCode}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanData)
      });
      if (response.ok) {
        const updatedCustomer = await response.json();
        setClients(clients.map(c => c.customer_code === customerCode ? updatedCustomer : c));
        alert('Клиент успешно обновлен');
      } else {
        const errorText = await response.text();
        console.error('API error:', errorText);
        alert(`Ошибка: ${errorText || 'Failed to update customer'}`);
      }
    } catch (error) {
      console.error('Error editing customer:', error);
      alert('Ошибка сети при обновлении клиента');
    }
  };

  const handleDeleteCustomer = async (customerCode) => {
    if (!window.confirm('Вы уверены, что хотите удалить этого клиента?')) return;
    try {
      const response = await fetch(`http://localhost:5000/api/customers/${customerCode}`, { method: 'DELETE' });
      if (response.ok) {
        setClients(clients.filter(c => c.customer_code !== customerCode));
        alert('Клиент успешно удален');
      } else {
        const errorText = await response.text();
        alert(`Ошибка: ${errorText || 'Не удалось удалить клиента'}`);
      }
    } catch (error) {
      console.error('Error deleting customer:', error);
      alert('Ошибка сети при удалении клиента');
    }
  };

  const handleAddLot = async (lotData) => {
    try {
      // IMPORTANT: No status field
      const cleanLotData = {
        lot_name: lotData.lot_name.trim(),
        customer_code: lotData.customer_code,
        price: parseFloat(lotData.price) || 0,
        currency_code: lotData.currency_code,
        nds_rate: lotData.nds_rate,
        place_delivery: lotData.place_delivery?.trim() || null,
        date_delivery: lotData.date_delivery || null
      };
      console.log('Sending lot data (NO STATUS):', cleanLotData);
      const response = await fetch('http://localhost:5000/api/lots', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanLotData)
      });
      if (response.ok) {
        const newLot = await response.json();
        setLots([...lots, newLot]);
        alert('Лот успешно добавлен');
      } else {
        const errorText = await response.text();
        console.error('API error:', errorText);
        alert(`Ошибка: ${errorText || 'Unable to add lot'}`);
      }
    } catch (error) {
      console.error('Error adding lot:', error);
      alert('Ошибка сети при добавлении лота');
    }
  };

  const handleEditLot = async (lotId, lotData) => {
    try {
      // IMPORTANT: No status field
      const cleanLotData = {
        lot_name: lotData.lot_name.trim(),
        customer_code: lotData.customer_code,
        price: parseFloat(lotData.price) || 0,
        currency_code: lotData.currency_code,
        nds_rate: lotData.nds_rate,
        place_delivery: lotData.place_delivery?.trim() || null,
        date_delivery: lotData.date_delivery || null
      };
      console.log('Editing lot (NO STATUS):', lotId, cleanLotData);
      const response = await fetch(`http://localhost:5000/api/lots/${lotId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanLotData)
      });
      if (response.ok) {
        const updatedLot = await response.json();
        setLots(lots.map(l => l.lot_id === lotId ? updatedLot : l));
        alert('Лот успешно обновлен');
      } else {
        const errorText = await response.text();
        console.error('API error:', errorText);
        alert(`Ошибка: ${errorText || 'Failed to update lot'}`);
      }
    } catch (error) {
      console.error('Error editing lot:', error);
      alert('Ошибка сети при обновлении лота');
    }
  };

  const handleDeleteLot = async (lotId) => {
    if (!window.confirm('Вы уверены, что хотите удалить этот лот?')) return;
    try {
      const response = await fetch(`http://localhost:5000/api/lots/${lotId}`, { method: 'DELETE' });
      if (response.ok) {
        setLots(lots.filter(l => l.lot_id !== lotId));
        alert('Лот успешно удален');
      } else {
        const errorText = await response.text();
        alert(`Ошибка: ${errorText || 'Не удалось удалить лот'}`);
      }
    } catch (error) {
      console.error('Error deleting lot:', error);
      alert('Ошибка сети при удалении лота');
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard clients={clients} lots={lots} />;
      case 'customers': return <CustomersPage clients={clients} onAddCustomer={handleAddCustomer} onEditCustomer={handleEditCustomer} onDeleteCustomer={handleDeleteCustomer} loading={clientsLoading} />;
      case 'lots': return <LotsPage lots={lots} clients={clients} onAddLot={handleAddLot} onEditLot={handleEditLot} onDeleteLot={handleDeleteLot} loading={lotsLoading} />;
      default: return <Dashboard clients={clients} lots={lots} />;
    }
  };

  return (
      <div style={styles.appContainer}>
        <div style={styles.sidebar}>
          <div style={styles.sidebarHeader}><h1 style={styles.sidebarTitle}><span>📦</span>Добро пожаловать в систему MEITE!</h1></div>
          <ul style={styles.menu}>
            <li style={{...styles.menuItem, ...(currentPage === 'dashboard' ? styles.menuItemActive : {})}} onClick={() => setCurrentPage('dashboard')}><span style={styles.menuIcon}>📊</span>Дашборд</li>
            <li style={{...styles.menuItem, ...(currentPage === 'customers' ? styles.menuItemActive : {})}} onClick={() => setCurrentPage('customers')}><span style={styles.menuIcon}>👥</span>Клиенты</li>
            <li style={{...styles.menuItem, ...(currentPage === 'lots' ? styles.menuItemActive : {})}} onClick={() => setCurrentPage('lots')}><span style={styles.menuIcon}>📦</span>Лоты</li>
          </ul>
          <div style={{ padding: '20px', fontSize: '12px', color: '#9ca3af' }}>Версия 1.0.0</div>
        </div>
        <div style={styles.mainContent}>{renderPage()}</div>
      </div>
  );
};

export default App;