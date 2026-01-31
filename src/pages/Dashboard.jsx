// src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';

const Dashboard = () => {
  const [statistiques, setStatistiques] = useState({
    nombreClients: 0,
    nombreLots: 0,
    montantTotal: 0,
    lotsRecents: []
  });

  // Données de démonstration
  const donneesExemple = {
    clients: [
      {
        customer_code: "CUST001",
        customer_name: "ООО \"Солнце\"",
        customer_inn: "1112223334",
        customer_email: "info@solntse.ru",
        is_organization: true,
        is_person: false
      },
      {
        customer_code: "CUST002",
        customer_name: "Петров Алексей Сергеевич",
        customer_inn: "2223334445",
        customer_email: "petrov.alex@mail.com",
        is_organization: false,
        is_person: true
      },
      {
        customer_code: "CUST003",
        customer_name: "АО \"МеталлПрогресс\"",
        customer_inn: "3334445556",
        customer_email: "office@metalprogress.ru",
        is_organization: true,
        is_person: false
      }
    ],
    articles: [
      {
        lot_id: 1,
        lot_name: "Ноутбук Lenovo ThinkPad",
        customer_code: "CUST001",
        customer_name: "ООО \"Солнце\"",
        price: 85000.00,
        currency_code: "RUB",
        nds_rate: "20%",
        place_delivery: "Москва, ул. Тверская, 15",
        date_delivery: "2024-12-31T18:00:00.000Z",
        status: "confirmed"
      },
      {
        lot_id: 2,
        lot_name: "Офисное кресло эргономичное",
        customer_code: "CUST002",
        customer_name: "Петров Алексей Сергеевич",
        price: 25000.00,
        currency_code: "RUB",
        nds_rate: "20%",
        place_delivery: "Санкт-Петербург, пр. Ветеранов, 45",
        date_delivery: "2024-12-25T12:00:00.000Z",
        status: "pending"
      },
      {
        lot_id: 3,
        lot_name: "Проектор Epson EB-X50",
        customer_code: "CUST003",
        customer_name: "АО \"МеталлПрогресс\"",
        price: 45000.00,
        currency_code: "RUB",
        nds_rate: "20%",
        place_delivery: "Екатеринбург, ул. Ленина, 89",
        date_delivery: "2024-12-28T15:30:00.000Z",
        status: "delivered"
      },
      {
        lot_id: 4,
        lot_name: "МФУ Canon MAXIFY",
        customer_code: "CUST001",
        customer_name: "ООО \"Солнце\"",
        price: 32000.00,
        currency_code: "RUB",
        nds_rate: "20%",
        place_delivery: "Москва, ул. Тверская, 15",
        date_delivery: "2024-12-20T10:00:00.000Z",
        status: "completed"
      }
    ]
  };

  useEffect(() => {
    // Simuler le chargement des données
    const delaiChargement = setTimeout(() => {
      const valeurTotale = donneesExemple.articles.reduce((accumulateur, article) =>
        accumulateur + article.price, 0);
      setStatistiques({
        nombreClients: donneesExemple.clients.length,
        nombreLots: donneesExemple.articles.length,
        montantTotal: valeurTotale,
        lotsRecents: donneesExemple.articles.slice(0, 5)
      });
    }, 300);

    return () => clearTimeout(delaiChargement);
  }, []);

  const formaterDate = (chaineDate) => {
    const dateObj = new Date(chaineDate);
    return dateObj.toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formaterMontant = (somme) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(somme);
  };

  const obtenirCouleurStatut = (statut) => {
    const correspondancesCouleur = {
      confirmed: { backgroundColor: '#d1fae5', color: '#059669' },
      pending: { backgroundColor: '#fef3c7', color: '#d97706' },
      delivered: { backgroundColor: '#dbeafe', color: '#2563eb' },
      completed: { backgroundColor: '#f3f4f6', color: '#6b7280' }
    };
    return correspondancesCouleur[statut] || correspondancesCouleur.pending;
  };

  return (
    <div style={stylesGlobal.conteneur}>
      <div style={stylesGlobal.enTete}>
        <h1 style={stylesGlobal.titrePrincipal}>Панель управления</h1>
        <p style={stylesGlobal.sousTitre}>Обзор статистики и последних операций</p>
      </div>

      {/* Cartes de statistiques */}
      <div style={stylesGlobal.grilleStatistiques}>
        <div style={stylesGlobal.carteStat}>
          <div style={{...stylesGlobal.iconeStat, backgroundColor: '#3b82f620', color: '#3b82f6'}}>
            👥
          </div>
          <div>
            <h3 style={stylesGlobal.libelleStat}>Всего клиентов</h3>
            <p style={stylesGlobal.valeurStat}>{statistiques.nombreClients}</p>
            <p style={stylesGlobal.tendanceStat}>+2 за месяц</p>
          </div>
        </div>

        <div style={stylesGlobal.carteStat}>
          <div style={{...stylesGlobal.iconeStat, backgroundColor: '#10b98120', color: '#10b981'}}>
            📦
          </div>
          <div>
            <h3 style={stylesGlobal.libelleStat}>Активные лоты</h3>
            <p style={stylesGlobal.valeurStat}>{statistiques.nombreLots}</p>
            <p style={stylesGlobal.tendanceStat}>+3 новых</p>
          </div>
        </div>

        <div style={stylesGlobal.carteStat}>
          <div style={{...stylesGlobal.iconeStat, backgroundColor: '#8b5cf620', color: '#8b5cf6'}}>
            💰
          </div>
          <div>
            <h3 style={stylesGlobal.libelleStat}>Общий оборот</h3>
            <p style={stylesGlobal.valeurStat}>{formaterMontant(statistiques.montantTotal)}</p>
            <p style={stylesGlobal.tendanceStat}>↗️ +15%</p>
          </div>
        </div>

        <div style={stylesGlobal.carteStat}>
          <div style={{...stylesGlobal.iconeStat, backgroundColor: '#f59e0b20', color: '#f59e0b'}}>
            📊
          </div>
          <div>
            <h3 style={stylesGlobal.libelleStat}>Средний чек</h3>
            <p style={stylesGlobal.valeurStat}>
              {formaterMontant(statistiques.nombreLots > 0 ?
                statistiques.montantTotal / statistiques.nombreLots : 0)}
            </p>
            <p style={stylesGlobal.tendanceStat}>↗️ +8%</p>
          </div>
        </div>
      </div>

      {/* Graphique de performance */}
      <div style={stylesGlobal.section}>
        <div style={stylesGlobal.enTeteSection}>
          <h2 style={stylesGlobal.titreSection}>Динамика заказов</h2>
          <select style={stylesGlobal.selectPeriode} defaultValue="month">
            <option value="week">За неделю</option>
            <option value="month">За месяц</option>
            <option value="quarter">За квартал</option>
            <option value="year">За год</option>
          </select>
        </div>

        <div style={stylesGlobal.carteGraphique}>
          <div style={stylesGlobal.graphiqueConteneur}>
            {/* Simulation de graphique */}
            <div style={stylesGlobal.graphiqueSimulation}>
              <div style={stylesGlobal.barreGraphique}></div>
              <div style={{...stylesGlobal.barreGraphique, height: '90%'}}></div>
              <div style={{...stylesGlobal.barreGraphique, height: '70%'}}></div>
              <div style={{...stylesGlobal.barreGraphique, height: '85%'}}></div>
              <div style={{...stylesGlobal.barreGraphique, height: '60%'}}></div>
              <div style={{...stylesGlobal.barreGraphique, height: '95%'}}></div>
              <div style={{...stylesGlobal.barreGraphique, height: '75%'}}></div>
            </div>
          </div>
          <div style={stylesGlobal.legendeGraphique}>
            <div style={stylesGlobal.elementLegende}>
              <div style={{...stylesGlobal.couleurLegende, backgroundColor: '#3b82f6'}}></div>
              <span>Новые заказы</span>
            </div>
            <div style={stylesGlobal.elementLegende}>
              <div style={{...stylesGlobal.couleurLegende, backgroundColor: '#10b981'}}></div>
              <span>Завершённые</span>
            </div>
          </div>
        </div>
      </div>

      <div style={stylesGlobal.dispositionHorizontale}>
        {/* Derniers lots */}
        <div style={stylesGlobal.colonnePrincipale}>
          <div style={stylesGlobal.section}>
            <div style={stylesGlobal.enTeteSection}>
              <h2 style={stylesGlobal.titreSection}>Последние лоты</h2>
              <button style={stylesGlobal.boutonVoirTout}>
                Показать все
              </button>
            </div>

            <div style={stylesGlobal.tableauConteneur}>
              <table style={stylesGlobal.tableau}>
                <thead>
                  <tr>
                    <th style={stylesGlobal.enTeteTableau}>ID</th>
                    <th style={stylesGlobal.enTeteTableau}>Название</th>
                    <th style={stylesGlobal.enTeteTableau}>Клиент</th>
                    <th style={stylesGlobal.enTeteTableau}>Сумма</th>
                    <th style={stylesGlobal.enTeteTableau}>Статус</th>
                    <th style={stylesGlobal.enTeteTableau}>Дата</th>
                  </tr>
                </thead>
                <tbody>
                  {statistiques.lotsRecents.map(article => {
                    const couleursStatut = obtenirCouleurStatut(article.status);
                    return (
                      <tr key={article.lot_id} style={stylesGlobal.ligneTableau}>
                        <td style={stylesGlobal.celluleTableau}>
                          <span style={stylesGlobal.identifiantLot}>#{article.lot_id}</span>
                        </td>
                        <td style={stylesGlobal.celluleTableau}>
                          <div style={stylesGlobal.nomLot}>
                            <strong>{article.lot_name}</strong>
                            <div style={stylesGlobal.lieuLivraison}>
                              🚚 {article.place_delivery}
                            </div>
                          </div>
                        </td>
                        <td style={stylesGlobal.celluleTableau}>
                          <div style={stylesGlobal.nomClient}>
                            {article.customer_name}
                            <div style={stylesGlobal.codeClient}>
                              {article.customer_code}
                            </div>
                          </div>
                        </td>
                        <td style={stylesGlobal.celluleTableau}>
                          <span style={stylesGlobal.montant}>
                            {formaterMontant(article.price)}
                          </span>
                        </td>
                        <td style={stylesGlobal.celluleTableau}>
                          <span style={{
                            ...stylesGlobal.badgeStatut,
                            backgroundColor: couleursStatut.backgroundColor,
                            color: couleursStatut.color
                          }}>
                            {article.status === 'confirmed' && 'Подтверждён'}
                            {article.status === 'pending' && 'В ожидании'}
                            {article.status === 'delivered' && 'Доставлен'}
                            {article.status === 'completed' && 'Завершён'}
                          </span>
                        </td>
                        <td style={stylesGlobal.celluleTableau}>
                          <div style={stylesGlobal.dateLivraison}>
                            {formaterDate(article.date_delivery)}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Colonne latérale */}
        <div style={stylesGlobal.colonneLaterale}>
          {/* Meilleurs clients */}
          <div style={stylesGlobal.carteLaterale}>
            <h3 style={stylesGlobal.titreCarteLaterale}>
              <span style={stylesGlobal.iconeTitre}>🏆</span>
              Топ клиентов
            </h3>
            <div style={stylesGlobal.listeClients}>
              {donneesExemple.clients.map((client, index) => (
                <div key={client.customer_code} style={stylesGlobal.elementClient}>
                  <div style={stylesGlobal.positionClient}>
                    <span style={stylesGlobal.numeroPosition}>{index + 1}</span>
                  </div>
                  <div style={stylesGlobal.infoClient}>
                    <div style={stylesGlobal.nomClientTop}>{client.customer_name}</div>
                    <div style={stylesGlobal.detailsClient}>
                      {client.is_organization ? '🏢 Организация' : '👤 Физ. лицо'}
                    </div>
                  </div>
                  <div style={stylesGlobal.montantClient}>
                    {formaterMontant(index === 0 ? 187000 : index === 1 ? 125000 : 85000)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Informations système */}
          <div style={stylesGlobal.carteInfo}>
            <h3 style={stylesGlobal.titreInfo}>📋 Информация о системе</h3>
            <p style={stylesGlobal.texteInfo}>
              Система управления закупками DHD предоставляет полный контроль над клиентами, лотами и финансовыми операциями.
            </p>
            <div style={stylesGlobal.conseils}>
              <div style={stylesGlobal.conseil}>
                <span style={stylesGlobal.iconeConseil}>👥</span>
                <div>
                  <strong>База клиентов</strong>
                  <p style={stylesGlobal.descriptionConseil}>Управляйте информацией о контрагентах</p>
                </div>
              </div>
              <div style={stylesGlobal.conseil}>
                <span style={stylesGlobal.iconeConseil}>📦</span>
                <div>
                  <strong>Каталог лотов</strong>
                  <p style={stylesGlobal.descriptionConseil}>Контролируйте товары и закупки</p>
                </div>
              </div>
              <div style={stylesGlobal.conseil}>
                <span style={stylesGlobal.iconeConseil}>📊</span>
                <div>
                  <strong>Аналитика</strong>
                  <p style={stylesGlobal.descriptionConseil}>Отслеживайте ключевые показатели</p>
                </div>
              </div>
            </div>

            <div style={stylesGlobal.metriqueSysteme}>
              <div style={stylesGlobal.elementMetrique}>
                <span style={stylesGlobal.libelleMetrique}>Загруженность</span>
                <div style={stylesGlobal.barreProgression}>
                  <div style={{...stylesGlobal.progression, width: '65%'}}></div>
                </div>
                <span style={stylesGlobal.valeurMetrique}>65%</span>
              </div>
              <div style={stylesGlobal.elementMetrique}>
                <span style={stylesGlobal.libelleMetrique}>Стабильность</span>
                <div style={stylesGlobal.barreProgression}>
                  <div style={{...stylesGlobal.progression, width: '98%', backgroundColor: '#10b981'}}></div>
                </div>
                <span style={{...stylesGlobal.valeurMetrique, color: '#10b981'}}>98%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const stylesGlobal = {
  conteneur: {
    padding: '24px',
    backgroundColor: '#f9fafb',
    minHeight: '100vh'
  },
  enTete: {
    marginBottom: '32px'
  },
  titrePrincipal: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#111827',
    margin: '0 0 8px 0'
  },
  sousTitre: {
    fontSize: '16px',
    color: '#6b7280',
    margin: '0'
  },
  grilleStatistiques: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '20px',
    marginBottom: '32px'
  },
  carteStat: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    border: '1px solid #e5e7eb',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    transition: 'all 0.3s ease'
  },
  iconeStat: {
    width: '60px',
    height: '60px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '28px'
  },
  libelleStat: {
    fontSize: '14px',
    color: '#6b7280',
    margin: '0 0 8px 0',
    fontWeight: '500'
  },
  valeurStat: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#111827',
    margin: '0 0 4px 0',
    lineHeight: '1.2'
  },
  tendanceStat: {
    fontSize: '12px',
    color: '#10b981',
    margin: '0',
    fontWeight: '500'
  },
  section: {
    marginBottom: '32px'
  },
  enTeteSection: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px'
  },
  titreSection: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#111827',
    margin: '0'
  },
  selectPeriode: {
    padding: '8px 16px',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    fontSize: '14px',
    backgroundColor: 'white',
    cursor: 'pointer'
  },
  carteGraphique: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    border: '1px solid #e5e7eb'
  },
  graphiqueConteneur: {
    height: '200px',
    marginBottom: '20px'
  },
  graphiqueSimulation: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    height: '100%',
    padding: '20px 0'
  },
  barreGraphique: {
    width: '40px',
    height: '60%',
    backgroundColor: '#3b82f6',
    borderRadius: '4px',
    transition: 'height 0.3s ease'
  },
  legendeGraphique: {
    display: 'flex',
    gap: '20px',
    justifyContent: 'center'
  },
  elementLegende: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    color: '#6b7280'
  },
  couleurLegende: {
    width: '12px',
    height: '12px',
    borderRadius: '3px'
  },
  dispositionHorizontale: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '32px'
  },
  colonnePrincipale: {
    display: 'flex',
    flexDirection: 'column'
  },
  colonneLaterale: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  boutonVoirTout: {
    backgroundColor: 'transparent',
    color: '#3b82f6',
    border: '1px solid #3b82f6',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500'
  },
  tableauConteneur: {
    backgroundColor: 'white',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    border: '1px solid #e5e7eb'
  },
  tableau: {
    width: '100%',
    borderCollapse: 'collapse'
  },
  enTeteTableau: {
    backgroundColor: '#f8fafc',
    padding: '16px 20px',
    textAlign: 'left',
    fontWeight: '600',
    color: '#374151',
    fontSize: '13px',
    borderBottom: '1px solid #e5e7eb',
    whiteSpace: 'nowrap'
  },
  ligneTableau: {
    borderBottom: '1px solid #f3f4f6',
    transition: 'background-color 0.2s'
  },
  celluleTableau: {
    padding: '16px 20px',
    color: '#374151',
    fontSize: '14px',
    verticalAlign: 'middle'
  },
  identifiantLot: {
    backgroundColor: '#f3f4f6',
    color: '#6b7280',
    padding: '4px 10px',
    borderRadius: '6px',
    fontSize: '13px',
    fontWeight: '500',
    fontFamily: 'monospace'
  },
  nomLot: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  lieuLivraison: {
    fontSize: '12px',
    color: '#9ca3af',
    display: 'flex',
    alignItems: 'center',
    gap: '4px'
  },
  nomClient: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px'
  },
  codeClient: {
    fontSize: '11px',
    color: '#9ca3af',
    fontFamily: 'monospace'
  },
  montant: {
    color: '#059669',
    fontWeight: '600',
    fontSize: '15px'
  },
  badgeStatut: {
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '500',
    display: 'inline-block',
    textAlign: 'center',
    minWidth: '100px'
  },
  dateLivraison: {
    fontSize: '13px',
    color: '#6b7280'
  },
  carteLaterale: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    border: '1px solid #e5e7eb'
  },
  titreCarteLaterale: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#111827',
    margin: '0 0 20px 0',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  iconeTitre: {
    fontSize: '20px'
  },
  listeClients: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  elementClient: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px',
    borderRadius: '8px',
    backgroundColor: '#f9fafb',
    transition: 'background-color 0.2s'
  },
  positionClient: {
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    backgroundColor: '#3b82f6',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '600',
    fontSize: '14px'
  },
  infoClient: {
    flex: 1
  },
  nomClientTop: {
    fontWeight: '600',
    color: '#111827',
    fontSize: '14px',
    marginBottom: '2px'
  },
  detailsClient: {
    fontSize: '12px',
    color: '#9ca3af'
  },
  montantClient: {
    fontWeight: '600',
    color: '#059669',
    fontSize: '15px'
  },
  carteInfo: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    border: '1px solid #e5e7eb',
    borderLeft: '4px solid #3b82f6'
  },
  titreInfo: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#111827',
    margin: '0 0 16px 0',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  texteInfo: {
    color: '#4b5563',
    fontSize: '15px',
    lineHeight: '1.6',
    marginBottom: '24px'
  },
  conseils: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    marginBottom: '24px'
  },
  conseil: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px'
  },
  iconeConseil: {
    fontSize: '20px',
    marginTop: '2px'
  },
  descriptionConseil: {
    fontSize: '13px',
    color: '#6b7280',
    marginTop: '4px'
  },
  metriqueSysteme: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  elementMetrique: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  libelleMetrique: {
    fontSize: '14px',
    color: '#374151',
    width: '100px'
  },
  barreProgression: {
    flex: 1,
    height: '8px',
    backgroundColor: '#e5e7eb',
    borderRadius: '4px',
    overflow: 'hidden'
  },
  progression: {
    height: '100%',
    backgroundColor: '#3b82f6',
    borderRadius: '4px',
    transition: 'width 0.3s ease'
  },
  valeurMetrique: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#3b82f6',
    width: '40px',
    textAlign: 'right'
  }
};

// Ajouter les effets de survol
const appliquerStylesSurvol = () => {
  const elementStyle = document.createElement('style');
  elementStyle.textContent = `
    .carte-stat:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 16px rgba(0,0,0,0.1);
    }

    .ligne-tableau:hover {
      background-color: #f8fafc;
    }

    .element-client:hover {
      background-color: #f3f4f6;
    }

    .barre-graphique:hover {
      opacity: 0.8;
    }

    button:hover {
      transform: translateY(-1px);
    }

    .bouton-voir-tout:hover {
      background-color: #3b82f6;
      color: white;
    }
  `;
  document.head.appendChild(elementStyle);
};

if (typeof window !== 'undefined') {
  appliquerStylesSurvol();
}

export default Dashboard;