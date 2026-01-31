// src/components/Customer/CustomerList.jsx
import React from 'react';

const CustomerList = ({ listeClients, surModification, surSuppression }) => {
  return (
    <div style={stylesConteneur.conteneur}>
      <div style={stylesConteneur.enTete}>
        <h3 style={stylesConteneur.titre}>📋 Список клиентов</h3>
        <div style={stylesConteneur.statistiques}>
          <span style={stylesConteneur.statistique}>
            Всего: <strong>{listeClients.length}</strong>
          </span>
          <span style={stylesConteneur.separateur}>•</span>
          <span style={stylesConteneur.statistique}>
            Организации: <strong>{listeClients.filter(c => c.is_organization).length}</strong>
          </span>
          <span style={stylesConteneur.separateur}>•</span>
          <span style={stylesConteneur.statistique}>
            Физ. лица: <strong>{listeClients.filter(c => c.is_person).length}</strong>
          </span>
        </div>
      </div>

      <div style={stylesConteneur.conteneurTableau}>
        <table style={stylesConteneur.tableau}>
          <thead>
            <tr>
              <th style={stylesConteneur.entete}>Код</th>
              <th style={stylesConteneur.entete}>Наименование</th>
              <th style={stylesConteneur.entete}>ИНН</th>
              <th style={stylesConteneur.entete}>Контактная информация</th>
              <th style={stylesConteneur.entete}>Тип</th>
              <th style={stylesConteneur.entete}>Статус</th>
              <th style={stylesConteneur.entete}>Операции</th>
            </tr>
          </thead>
          <tbody>
            {listeClients.length > 0 ? (
              listeClients.map(client => (
                <tr
                  key={client.customer_code}
                  style={stylesConteneur.ligne}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <td style={stylesConteneur.cellule}>
                    <strong style={stylesConteneur.codeClient}>{client.customer_code}</strong>
                  </td>
                  <td style={stylesConteneur.cellule}>
                    <div style={stylesConteneur.nomClient}>
                      <strong>{client.customer_name}</strong>
                      {client.customer_legal_address && (
                        <div style={stylesConteneur.adresse}>
                          📍 {client.customer_legal_address}
                        </div>
                      )}
                    </div>
                  </td>
                  <td style={stylesConteneur.cellule}>
                    <div>{client.customer_inn}</div>
                    {client.customer_kpp && (
                      <div style={stylesConteneur.kpp}>КПП: {client.customer_kpp}</div>
                    )}
                  </td>
                  <td style={stylesConteneur.cellule}>
                    <div style={stylesConteneur.contacts}>
                      {client.customer_email && (
                        <div style={stylesConteneur.email}>
                          ✉️ {client.customer_email}
                        </div>
                      )}
                      {client.customer_phone && (
                        <div style={stylesConteneur.telephone}>
                          📞 {client.customer_phone}
                        </div>
                      )}
                    </div>
                  </td>
                  <td style={stylesConteneur.cellule}>
                    <span style={{
                      ...stylesConteneur.badgeType,
                      backgroundColor: client.is_organization ? '#dbeafe' : '#f0f9ff',
                      color: client.is_organization ? '#1e40af' : '#0369a1'
                    }}>
                      {client.is_organization ? '🏢 Организация' : '👤 Физ. лицо'}
                    </span>
                  </td>
                  <td style={stylesConteneur.cellule}>
                    <span style={{
                      ...stylesConteneur.badgeStatut,
                      backgroundColor: client.status === 'actif' ? '#d1fae5' :
                                     client.status === 'inactif' ? '#f3f4f6' :
                                     client.status === 'en_attente' ? '#fef3c7' : '#fce7f3',
                      color: client.status === 'actif' ? '#065f46' :
                            client.status === 'inactif' ? '#6b7280' :
                            client.status === 'en_attente' ? '#92400e' : '#9d174d'
                    }}>
                      {client.status === 'actif' && '✅ Активный'}
                      {client.status === 'inactif' && '⏸️ Неактивный'}
                      {client.status === 'en_attente' && '⏳ На проверке'}
                      {client.status === 'archive' && '📁 Архивный'}
                      {!client.status && '❓ Не указан'}
                    </span>
                  </td>
                  <td style={stylesConteneur.cellule}>
                    <div style={stylesConteneur.boutonsAction}>
                      <button
                        onClick={() => surModification(client)}
                        style={stylesConteneur.boutonModifier}
                        title="Редактировать"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => window.confirm(`Удалить клиента ${client.customer_name}?`) && surSuppression(client.customer_code)}
                        style={stylesConteneur.boutonSupprimer}
                        title="Удалить"
                      >
                        🗑️
                      </button>
                      <button
                        onClick={() => console.log('Просмотр клиента:', client.customer_code)}
                        style={stylesConteneur.boutonVoir}
                        title="Просмотр"
                      >
                        👁️
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={stylesConteneur.celluleVide}>
                  <div style={stylesConteneur.etatVide}>
                    <div style={stylesConteneur.iconeVide}>👥</div>
                    <div style={stylesConteneur.texteVide}>Клиенты не найдены</div>
                    <div style={stylesConteneur.sousTexteVide}>
                      Добавьте первого клиента или измените параметры поиска
                    </div>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div style={stylesConteneur.pied}>
        <div style={stylesConteneur.infoPagination}>
          Показано: <strong>{listeClients.length}</strong> клиентов
        </div>
        <div style={stylesConteneur.boutonsExport}>
          <button style={stylesConteneur.boutonExport}>
            📥 Экспорт в Excel
          </button>
          <button style={stylesConteneur.boutonImprimer}>
            🖨️ Печать списка
          </button>
        </div>
      </div>
    </div>
  );
};

const stylesConteneur = {
  conteneur: {
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    overflow: 'hidden',
    border: '1px solid #e5e7eb'
  },
  enTete: {
    padding: '20px 24px',
    borderBottom: '1px solid #e5e7eb',
    backgroundColor: '#f8fafc'
  },
  titre: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#111827',
    margin: '0 0 12px 0',
    display: 'flex',
    alignItems: 'center'
  },
  statistiques: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '14px',
    color: '#6b7280'
  },
  statistique: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px'
  },
  separateur: {
    color: '#d1d5db'
  },
  conteneurTableau: {
    overflowX: 'auto'
  },
  tableau: {
    width: '100%',
    borderCollapse: 'collapse',
    minWidth: '1000px'
  },
  entete: {
    backgroundColor: '#f9fafb',
    padding: '16px 20px',
    textAlign: 'left',
    fontWeight: '600',
    color: '#374151',
    fontSize: '13px',
    borderBottom: '1px solid #e5e7eb',
    whiteSpace: 'nowrap'
  },
  ligne: {
    borderBottom: '1px solid #f3f4f6',
    transition: 'background-color 0.2s ease'
  },
  cellule: {
    padding: '20px',
    color: '#374151',
    fontSize: '14px',
    verticalAlign: 'top'
  },
  codeClient: {
    color: '#3b82f6',
    fontSize: '13px',
    fontFamily: 'monospace',
    backgroundColor: '#eff6ff',
    padding: '4px 8px',
    borderRadius: '6px',
    display: 'inline-block'
  },
  nomClient: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  adresse: {
    fontSize: '12px',
    color: '#9ca3af',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '4px',
    maxWidth: '300px',
    lineHeight: '1.4'
  },
  kpp: {
    fontSize: '12px',
    color: '#9ca3af',
    marginTop: '2px'
  },
  contacts: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  email: {
    fontSize: '13px',
    color: '#3b82f6',
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  telephone: {
    fontSize: '13px',
    color: '#6b7280',
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  badgeType: {
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '500',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    minWidth: '120px',
    justifyContent: 'center'
  },
  badgeStatut: {
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '500',
    display: 'inline-block',
    minWidth: '110px',
    textAlign: 'center'
  },
  boutonsAction: {
    display: 'flex',
    gap: '8px'
  },
  boutonModifier: {
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    padding: '8px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '36px',
    height: '36px',
    transition: 'all 0.2s ease'
  },
  boutonSupprimer: {
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    padding: '8px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '36px',
    height: '36px',
    transition: 'all 0.2s ease'
  },
  boutonVoir: {
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    padding: '8px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '36px',
    height: '36px',
    transition: 'all 0.2s ease'
  },
  celluleVide: {
    padding: '60px 20px'
  },
  etatVide: {
    textAlign: 'center',
    maxWidth: '400px',
    margin: '0 auto'
  },
  iconeVide: {
    fontSize: '48px',
    marginBottom: '16px',
    opacity: '0.5'
  },
  texteVide: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '8px'
  },
  sousTexteVide: {
    fontSize: '14px',
    color: '#6b7280'
  },
  pied: {
    padding: '16px 24px',
    borderTop: '1px solid #e5e7eb',
    backgroundColor: '#f8fafc',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  infoPagination: {
    fontSize: '14px',
    color: '#6b7280'
  },
  boutonsExport: {
    display: 'flex',
    gap: '12px'
  },
  boutonExport: {
    backgroundColor: '#f3f4f6',
    color: '#374151',
    border: '1px solid #d1d5db',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'all 0.2s ease'
  },
  boutonImprimer: {
    backgroundColor: '#f3f4f6',
    color: '#374151',
    border: '1px solid #d1d5db',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'all 0.2s ease'
  }
};

// Ajouter les effets de survol dynamiques
const appliquerStylesInteractifs = () => {
  const styleElement = document.createElement('style');
  styleElement.textContent = `
    button:hover {
      transform: translateY(-1px);
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .bouton-modifier:hover {
      background-color: #2563eb;
    }

    .bouton-supprimer:hover {
      background-color: #dc2626;
    }

    .bouton-voir:hover {
      background-color: #059669;
    }

    .bouton-export:hover, .bouton-imprimer:hover {
      background-color: #e5e7eb;
    }

    .email:hover {
      text-decoration: underline;
      cursor: pointer;
    }

    .tableau::-webkit-scrollbar {
      height: 8px;
    }

    .tableau::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 4px;
    }

    .tableau::-webkit-scrollbar-thumb {
      background: #c1c1c1;
      border-radius: 4px;
    }

    .tableau::-webkit-scrollbar-thumb:hover {
      background: #a1a1a1;
    }
  `;
  document.head.appendChild(styleElement);
};

if (typeof window !== 'undefined') {
  appliquerStylesInteractifs();
}

export default CustomerList;