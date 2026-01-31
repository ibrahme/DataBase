// src/pages/LotsPage.jsx
import React, { useState, useEffect } from 'react';

// Fonction pour créer automatiquement le code lot
const creerCodeLot = (listeLots) => {
  // Extraire tous les codes existants
  const codesExistants = listeLots.map(l => l.lot_code);

  // Trouver le numéro le plus élevé
  let numeroMax = 0;
  codesExistants.forEach(code => {
    if (code && code.startsWith('LOT')) {
      const valeurNumero = parseInt(code.replace('LOT', ''), 10);
      if (!isNaN(valeurNumero) && valeurNumero > numeroMax) {
        numeroMax = valeurNumero;
      }
    }
  });

  // Générer le prochain code
  const numeroSuivant = numeroMax + 1;
  return `LOT${numeroSuivant.toString().padStart(3, '0')}`;
};

const LotsPage = () => {
  // Données de démonstration pour les clients
  const clientsDemonstration = [
    {
      customer_code: "CUST001",
      customer_name: "ООО \"Солнце\"",
      customer_inn: "1112223334"
    },
    {
      customer_code: "CUST002",
      customer_name: "Петров Алексей Сергеевич",
      customer_inn: "2223334445"
    },
    {
      customer_code: "CUST003",
      customer_name: "АО \"МеталлПрогресс\"",
      customer_inn: "3334445556"
    },
    {
      customer_code: "CUST004",
      customer_name: "Сидорова Марина Викторовна",
      customer_inn: "4445556667"
    }
  ];

  // État pour les données des lots
  const [collectionLots, setCollectionLots] = useState([
    {
      lot_id: 1,
      lot_code: "LOT001",
      lot_name: "Ноутбук Lenovo ThinkPad X1 Carbon",
      customer_code: "CUST001",
      customer_name: "ООО \"Солнце\"",
      price: 125000.00,
      currency_code: "RUB",
      nds_rate: "20%",
      place_delivery: "Москва, ул. Тверская, д. 15, офис 305",
      date_delivery: "2024-12-31T18:00:00.000Z",
      status: "active",
      quantity: 1,
      description: "Ноутбук для руководителя отдела"
    },
    {
      lot_id: 2,
      lot_code: "LOT002",
      lot_name: "Офисное кресло эргономичное Herman Miller",
      customer_code: "CUST002",
      customer_name: "Петров Алексей Сергеевич",
      price: 45000.00,
      currency_code: "RUB",
      nds_rate: "20%",
      place_delivery: "Санкт-Петербург, пр. Ветеранов, д. 45, кв. 12",
      date_delivery: "2024-12-25T12:00:00.000Z",
      status: "delivered",
      quantity: 2,
      description: "Эргономичные кресла для домашнего офиса"
    },
    {
      lot_id: 3,
      lot_code: "LOT003",
      lot_name: "Проектор Epson EB-X50 3LCD 4000 люмен",
      customer_code: "CUST003",
      customer_name: "АО \"МеталлПрогресс\"",
      price: 68000.00,
      currency_code: "RUB",
      nds_rate: "20%",
      place_delivery: "Екатеринбург, ул. Ленина, д. 89, конференц-зал",
      date_delivery: "2024-11-15T10:00:00.000Z",
      status: "completed",
      quantity: 1,
      description: "Проектор для презентаций"
    },
    {
      lot_id: 4,
      lot_code: "LOT004",
      lot_name: "МФУ Canon MAXIFY MB5450",
      customer_code: "CUST001",
      customer_name: "ООО \"Солнце\"",
      price: 38000.00,
      currency_code: "RUB",
      nds_rate: "20%",
      place_delivery: "Москва, ул. Тверская, д. 15, бухгалтерия",
      date_delivery: "2025-01-20T14:00:00.000Z",
      status: "pending",
      quantity: 1,
      description: "МФУ для офиса"
    },
    {
      lot_id: 5,
      lot_code: "LOT005",
      lot_name: "Сервер HP ProLiant DL380 Gen10",
      customer_code: "CUST003",
      customer_name: "АО \"МеталлПрогресс\"",
      price: 320000.00,
      currency_code: "RUB",
      nds_rate: "20%",
      place_delivery: "Екатеринбург, ул. Ленина, д. 89, серверная",
      date_delivery: "2025-02-15T09:00:00.000Z",
      status: "active",
      quantity: 1,
      description: "Серверное оборудование"
    }
  ]);

  // État du composant
  const [affichageFormulaire, setAffichageFormulaire] = useState(false);
  const [lotEnModification, setLotEnModification] = useState(null);
  const [texteRecherche, setTexteRecherche] = useState('');
  const [clientSelectionne, setClientSelectionne] = useState('all');
  const [filtreStatut, setFiltreStatut] = useState('all');
  const [filtreDevise, setFiltreDevise] = useState('all');
  const [filtreTVA, setFiltreTVA] = useState('all');
  const [critereTri, setCritereTri] = useState('date_desc');

  // État du formulaire
  const [nouveauLot, setNouveauLot] = useState({
    lot_code: '',
    lot_name: '',
    customer_code: '',
    price: '',
    currency_code: 'RUB',
    nds_rate: '20%',
    place_delivery: '',
    date_delivery: '',
    status: 'pending',
    quantity: '1',
    description: ''
  });

  // Trier les lots lorsque le critère de tri change
  useEffect(() => {
    const lotsTries = [...collectionLots];
    switch (critereTri) {
      case 'price_asc':
        lotsTries.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        lotsTries.sort((a, b) => b.price - a.price);
        break;
      case 'date_asc':
        lotsTries.sort((a, b) => new Date(a.date_delivery) - new Date(b.date_delivery));
        break;
      case 'date_desc':
        lotsTries.sort((a, b) => new Date(b.date_delivery) - new Date(a.date_delivery));
        break;
      case 'name_asc':
        lotsTries.sort((a, b) => a.lot_name.localeCompare(b.lot_name));
        break;
      case 'name_desc':
        lotsTries.sort((a, b) => b.lot_name.localeCompare(a.lot_name));
        break;
      case 'client_asc':
        lotsTries.sort((a, b) => a.customer_name.localeCompare(b.customer_name));
        break;
      default:
        break;
    }
    setCollectionLots(lotsTries);
  }, [critereTri]);

  // Gérer la soumission du formulaire (ajouter/modifier un lot)
  const traiterAjoutLot = (e) => {
    e.preventDefault();
    if (nouveauLot.lot_name && nouveauLot.customer_code && nouveauLot.price) {
      const client = clientsDemonstration.find(c => c.customer_code === nouveauLot.customer_code);

      const donneesLot = {
        ...nouveauLot,
        price: parseFloat(nouveauLot.price),
        quantity: parseInt(nouveauLot.quantity) || 1
      };

      if (lotEnModification) {
        // Modifier un lot existant
        setCollectionLots(collectionLots.map(l =>
          l.lot_id === lotEnModification.lot_id ? {
            ...donneesLot,
            lot_id: lotEnModification.lot_id,
            lot_code: lotEnModification.lot_code, // Conserver le code existant
            customer_name: client ? client.customer_name : ''
          } : l
        ));
        setLotEnModification(null);
      } else {
        // Ajouter un nouveau lot
        const nouveauLotAvecId = {
          ...donneesLot,
          lot_id: collectionLots.length + 1,
          lot_code: nouveauLot.lot_code || creerCodeLot(collectionLots),
          customer_name: client ? client.customer_name : ''
        };
        setCollectionLots([...collectionLots, nouveauLotAvecId]);
      }

      // Réinitialiser le formulaire
      setNouveauLot({
        lot_code: '',
        lot_name: '',
        customer_code: '',
        price: '',
        currency_code: 'RUB',
        nds_rate: '20%',
        place_delivery: '',
        date_delivery: '',
        status: 'pending',
        quantity: '1',
        description: ''
      });
      setAffichageFormulaire(false);
    }
  };

  // Gérer le clic sur le bouton modifier
  const initierModificationLot = (lot) => {
    setLotEnModification(lot);
    setNouveauLot({
      lot_code: lot.lot_code || '',
      lot_name: lot.lot_name,
      customer_code: lot.customer_code,
      price: lot.price.toString(),
      currency_code: lot.currency_code,
      nds_rate: lot.nds_rate,
      place_delivery: lot.place_delivery || '',
      date_delivery: lot.date_delivery ?
        new Date(lot.date_delivery).toISOString().split('T')[0] + 'T' +
        new Date(lot.date_delivery).toISOString().split('T')[1].substring(0, 5) : '',
      status: lot.status,
      quantity: lot.quantity?.toString() || '1',
      description: lot.description || ''
    });
    setAffichageFormulaire(true);
  };

  // Gérer le clic sur le bouton supprimer
  const supprimerLot = (identifiantLot) => {
    if (window.confirm('Подтвердите удаление этого лота?')) {
      setCollectionLots(collectionLots.filter(l => l.lot_id !== identifiantLot));
    }
  };

  // Gérer le clic sur le bouton ajouter
  const activerModeAjout = () => {
    setLotEnModification(null);
    // Générer le code lot automatiquement
    const codeGenere = creerCodeLot(collectionLots);
    setNouveauLot({
      lot_code: codeGenere,
      lot_name: '',
      customer_code: clientsDemonstration.length > 0 ? clientsDemonstration[0].customer_code : '',
      price: '',
      currency_code: 'RUB',
      nds_rate: '20%',
      place_delivery: '',
      date_delivery: '',
      status: 'pending',
      quantity: '1',
      description: ''
    });
    setAffichageFormulaire(true);
  };

  // Filtrer les lots en fonction des critères de recherche
  const lotsFiltres = collectionLots.filter(lot => {
    const correspondRecherche =
      lot.lot_name.toLowerCase().includes(texteRecherche.toLowerCase()) ||
      lot.customer_name.toLowerCase().includes(texteRecherche.toLowerCase()) ||
      lot.place_delivery?.toLowerCase().includes(texteRecherche.toLowerCase()) ||
      lot.lot_code?.toLowerCase().includes(texteRecherche.toLowerCase()) ||
      lot.description?.toLowerCase().includes(texteRecherche.toLowerCase());

    const correspondClient = clientSelectionne === 'all' || lot.customer_code === clientSelectionne;
    const correspondStatut = filtreStatut === 'all' || lot.status === filtreStatut;
    const correspondDevise = filtreDevise === 'all' || lot.currency_code === filtreDevise;
    const correspondTVA = filtreTVA === 'all' || lot.nds_rate === filtreTVA;

    return correspondRecherche && correspondClient && correspondStatut && correspondDevise && correspondTVA;
  });

  // Obtenir les styles du badge de statut
  const obtenirBadgeStatut = (statut) => {
    const configurationStatut = {
      pending: { color: '#f59e0b', bg: '#fef3c7', texte: '⏳ Ожидание' },
      active: { color: '#2563eb', bg: '#dbeafe', texte: '✅ Активный' },
      delivered: { color: '#059669', bg: '#d1fae5', texte: '🚚 Доставлен' },
      completed: { color: '#7c3aed', bg: '#ede9fe', texte: '🏁 Завершен' }
    };

    const config = configurationStatut[statut] || { color: '#6b7280', bg: '#f3f4f6', texte: '❓ Неизвестно' };

    return (
      <span style={{
        backgroundColor: config.bg,
        color: config.color,
        padding: '6px 12px',
        borderRadius: '12px',
        fontSize: '12px',
        fontWeight: '500',
        display: 'inline-block',
        minWidth: '110px',
        textAlign: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '4px'
      }}>
        {config.texte}
      </span>
    );
  };

  // Formater la date pour l'affichage
  const formaterDate = (chaineDate) => {
    if (!chaineDate) return '-';
    try {
      const dateObj = new Date(chaineDate);
      return dateObj.toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return chaineDate;
    }
  };

  // Formater la devise pour l'affichage
  const formaterMontant = (somme, devise = 'RUB') => {
    const symbolesDevise = {
      RUB: '₽',
      USD: '$',
      EUR: '€'
    };

    return `${new Intl.NumberFormat('ru-RU', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(somme)} ${symbolesDevise[devise] || devise}`;
  };

  // Calculer le prix avec TVA
  const calculerAvecTVA = (prix, tauxTVA) => {
    const taux = parseFloat(tauxTVA) || 0;
    return prix * (1 + taux / 100);
  };

  // Calculer le montant de la TVA
  const calculerTVA = (prix, tauxTVA) => {
    const taux = parseFloat(tauxTVA) || 0;
    return prix * (taux / 100);
  };

  // Obtenir le symbole de la devise
  const obtenirSymboleDevise = (devise) => {
    const symboles = {
      RUB: '₽',
      USD: '$',
      EUR: '€'
    };
    return symboles[devise] || devise;
  };

  // Gérer l'annulation du formulaire
  const annulerOperation = () => {
    setAffichageFormulaire(false);
    setLotEnModification(null);
    setNouveauLot({
      lot_code: '',
      lot_name: '',
      customer_code: '',
      price: '',
      currency_code: 'RUB',
      nds_rate: '20%',
      place_delivery: '',
      date_delivery: '',
      status: 'pending',
      quantity: '1',
      description: ''
    });
  };

  // Calculer les statistiques
  const montantTotal = lotsFiltres.reduce((accumulateur, lot) => accumulateur + (lot.price * (lot.quantity || 1)), 0);
  const montantMoyen = lotsFiltres.length > 0 ? montantTotal / lotsFiltres.length : 0;
  const nombreTotalArticles = lotsFiltres.reduce((total, lot) => total + (lot.quantity || 1), 0);

  return (
    <div style={stylesPage.conteneurPrincipal}>
      {/* En-tête avec titre et bouton d'ajout */}
      <div style={stylesPage.enTeteSection}>
        <div>
          <h1 style={stylesPage.titrePrincipal}>Управление лотами</h1>
          <p style={stylesPage.sousTitre}>Всего лотов: {collectionLots.length} • Общая стоимость: {formaterMontant(montantTotal)}</p>
        </div>
        <button
          onClick={activerModeAjout}
          style={stylesPage.boutonAjout}
        >
          <span style={stylesPage.iconeBouton}>+</span>
          {affichageFormulaire ? '✕ Отмена' : 'Новый лот'}
        </button>
      </div>

      {/* Filtres améliorés */}
      <div style={stylesPage.carteFiltres}>
        <div style={stylesPage.grilleFiltres}>
          <div style={stylesPage.groupeFiltre}>
            <label style={stylesPage.libelleFiltre}>
              <span style={stylesPage.iconeFiltre}>🔍</span>
              Поиск лотов
            </label>
            <input
              type="text"
              placeholder="По коду, названию, клиенту или описанию..."
              value={texteRecherche}
              onChange={(e) => setTexteRecherche(e.target.value)}
              style={stylesPage.champFiltre}
            />
          </div>

          <div style={stylesPage.groupeFiltre}>
            <label style={stylesPage.libelleFiltre}>
              <span style={stylesPage.iconeFiltre}>👥</span>
              Клиент
            </label>
            <select
              value={clientSelectionne}
              onChange={(e) => setClientSelectionne(e.target.value)}
              style={stylesPage.selecteurFiltre}
            >
              <option value="all">Все клиенты</option>
              {clientsDemonstration.map(client => (
                <option key={client.customer_code} value={client.customer_code}>
                  {client.customer_name}
                </option>
              ))}
            </select>
          </div>

          <div style={stylesPage.groupeFiltre}>
            <label style={stylesPage.libelleFiltre}>
              <span style={stylesPage.iconeFiltre}>📊</span>
              Статус
            </label>
            <select
              value={filtreStatut}
              onChange={(e) => setFiltreStatut(e.target.value)}
              style={stylesPage.selecteurFiltre}
            >
              <option value="all">Все статусы</option>
              <option value="pending">⏳ Ожидание</option>
              <option value="active">✅ Активный</option>
              <option value="delivered">🚚 Доставлен</option>
              <option value="completed">🏁 Завершен</option>
            </select>
          </div>

          <div style={stylesPage.groupeFiltre}>
            <label style={stylesPage.libelleFiltre}>
              <span style={stylesPage.iconeFiltre}>💰</span>
              Валюта
            </label>
            <select
              value={filtreDevise}
              onChange={(e) => setFiltreDevise(e.target.value)}
              style={stylesPage.selecteurFiltre}
            >
              <option value="all">Все валюты</option>
              <option value="RUB">🇷🇺 RUB</option>
              <option value="USD">🇺🇸 USD</option>
              <option value="EUR">🇪🇺 EUR</option>
            </select>
          </div>

          <div style={stylesPage.groupeFiltre}>
            <label style={stylesPage.libelleFiltre}>
              <span style={stylesPage.iconeFiltre}>🧾</span>
              Ставка НДС
            </label>
            <select
              value={filtreTVA}
              onChange={(e) => setFiltreTVA(e.target.value)}
              style={stylesPage.selecteurFiltre}
            >
              <option value="all">Все ставки НДС</option>
              <option value="20%">20%</option>
              <option value="10%">10%</option>
              <option value="0%">0%</option>
            </select>
          </div>

          <div style={stylesPage.groupeFiltre}>
            <label style={stylesPage.libelleFiltre}>
              <span style={stylesPage.iconeFiltre}>📈</span>
              Сортировка
            </label>
            <select
              value={critereTri}
              onChange={(e) => setCritereTri(e.target.value)}
              style={stylesPage.selecteurFiltre}
            >
              <option value="date_desc">📅 Дата (новые)</option>
              <option value="date_asc">📅 Дата (старые)</option>
              <option value="price_desc">💰 Цена (высокая)</option>
              <option value="price_asc">💰 Цена (низкая)</option>
              <option value="name_asc">📝 Название (А-Я)</option>
              <option value="name_desc">📝 Название (Я-А)</option>
              <option value="client_asc">👥 Клиент (А-Я)</option>
            </select>
          </div>
        </div>

        <div style={stylesPage.infoFiltres}>
          <div style={stylesPage.resultatsFiltres}>
            <span style={stylesPage.compteurFiltres}>
              Найдено: <strong>{lotsFiltres.length}</strong> лотов
            </span>
            <span style={stylesPage.statistiquesFiltres}>
              • Общая стоимость: <strong>{formaterMontant(montantTotal)}</strong>
            </span>
            <span style={stylesPage.statistiquesFiltres}>
              • Общее количество: <strong>{nombreTotalArticles}</strong> шт.
            </span>
          </div>
          <button
            onClick={() => {
              setTexteRecherche('');
              setClientSelectionne('all');
              setFiltreStatut('all');
              setFiltreDevise('all');
              setFiltreTVA('all');
              setCritereTri('date_desc');
            }}
            style={stylesPage.boutonReinitialiser}
          >
            <span style={stylesPage.iconeReinitialiser}>🔄</span>
            Сбросить фильтры
          </button>
        </div>
      </div>

      {/* Statistiques */}
      <div style={stylesPage.grilleStatistiques}>
        <div style={stylesPage.carteStatistique}>
          <div style={{...stylesPage.iconeStatistique, backgroundColor: '#3b82f620', color: '#3b82f6'}}>
            📦
          </div>
          <div>
            <div style={stylesPage.valeurStatistique}>{lotsFiltres.length}</div>
            <div style={stylesPage.libelleStatistique}>Всего лотов</div>
          </div>
        </div>

        <div style={stylesPage.carteStatistique}>
          <div style={{...stylesPage.iconeStatistique, backgroundColor: '#10b98120', color: '#10b981'}}>
            💰
          </div>
          <div>
            <div style={stylesPage.valeurStatistique}>{formaterMontant(montantTotal)}</div>
            <div style={stylesPage.libelleStatistique}>Общая стоимость</div>
          </div>
        </div>

        <div style={stylesPage.carteStatistique}>
          <div style={{...stylesPage.iconeStatistique, backgroundColor: '#8b5cf620', color: '#8b5cf6'}}>
            📊
          </div>
          <div>
            <div style={stylesPage.valeurStatistique}>{formaterMontant(montantMoyen)}</div>
            <div style={stylesPage.libelleStatistique}>Средний чек</div>
          </div>
        </div>

        <div style={stylesPage.carteStatistique}>
          <div style={{...stylesPage.iconeStatistique, backgroundColor: '#f59e0b20', color: '#f59e0b'}}>
            📝
          </div>
          <div>
            <div style={stylesPage.valeurStatistique}>{nombreTotalArticles}</div>
            <div style={stylesPage.libelleStatistique}>Общее количество</div>
          </div>
        </div>
      </div>

      {/* Formulaire d'ajout/modification */}
      {affichageFormulaire && (
        <div style={stylesPage.carteFormulaire}>
          <div style={stylesPage.enTeteFormulaire}>
            <h3 style={stylesPage.titreFormulaire}>
              {lotEnModification ? 'Редактирование лота' : 'Создание нового лота'}
            </h3>
            <button onClick={annulerOperation} style={stylesPage.boutonFermer}>×</button>
          </div>

          <form onSubmit={traiterAjoutLot}>
            <div style={stylesPage.grilleFormulaire}>
              {/* Champ code lot - généré automatiquement */}
              <div style={stylesPage.groupeFormulaire}>
                <label style={stylesPage.libelleChamp}>
                  Код лота
                  <span style={stylesPage.obligatoire}> *</span>
                </label>
                <input
                  type="text"
                  value={nouveauLot.lot_code}
                  readOnly
                  style={stylesPage.champLectureSeule}
                  placeholder="Сгенерируется автоматически"
                />
                <small style={stylesPage.texteAide}>
                  {lotEnModification ? 'Код лота нельзя изменить' : 'Код сгенерирован автоматически'}
                </small>
              </div>

              <div style={stylesPage.groupeFormulaire}>
                <label style={stylesPage.libelleChamp}>
                  Название лота
                  <span style={stylesPage.obligatoire}> *</span>
                </label>
                <input
                  type="text"
                  required
                  value={nouveauLot.lot_name}
                  onChange={(e) => setNouveauLot({...nouveauLot, lot_name: e.target.value})}
                  style={stylesPage.champSaisie}
                  placeholder="Введите полное название товара или услуги"
                />
              </div>

              <div style={stylesPage.groupeFormulaire}>
                <label style={stylesPage.libelleChamp}>
                  Клиент
                  <span style={stylesPage.obligatoire}> *</span>
                </label>
                <select
                  required
                  value={nouveauLot.customer_code}
                  onChange={(e) => setNouveauLot({...nouveauLot, customer_code: e.target.value})}
                  style={stylesPage.champSaisie}
                >
                  <option value="">Выберите клиента</option>
                  {clientsDemonstration.map(client => (
                    <option key={client.customer_code} value={client.customer_code}>
                      {client.customer_name} (ИНН: {client.customer_inn})
                    </option>
                  ))}
                </select>
              </div>

              <div style={stylesPage.groupeFormulaire}>
                <label style={stylesPage.libelleChamp}>
                  Количество
                </label>
                <input
                  type="number"
                  min="1"
                  value={nouveauLot.quantity}
                  onChange={(e) => setNouveauLot({...nouveauLot, quantity: e.target.value})}
                  style={stylesPage.champSaisie}
                  placeholder="1"
                />
              </div>

              <div style={stylesPage.groupeFormulaire}>
                <label style={stylesPage.libelleChamp}>
                  Стоимость (без НДС)
                  <span style={stylesPage.obligatoire}> *</span>
                </label>
                <div style={stylesPage.conteneurPrix}>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={nouveauLot.price}
                    onChange={(e) => setNouveauLot({...nouveauLot, price: e.target.value})}
                    style={{...stylesPage.champSaisie, flex: 1}}
                    placeholder="50000.00"
                  />
                  <select
                    value={nouveauLot.currency_code}
                    onChange={(e) => setNouveauLot({...nouveauLot, currency_code: e.target.value})}
                    style={{...stylesPage.champSaisie, width: '120px', marginLeft: '12px'}}
                  >
                    <option value="RUB">RUB (₽)</option>
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                  </select>
                </div>
              </div>

              <div style={stylesPage.groupeFormulaire}>
                <label style={stylesPage.libelleChamp}>Ставка НДС</label>
                <select
                  value={nouveauLot.nds_rate}
                  onChange={(e) => setNouveauLot({...nouveauLot, nds_rate: e.target.value})}
                  style={stylesPage.champSaisie}
                >
                  <option value="20%">20% (стандартная)</option>
                  <option value="10%">10% (льготная)</option>
                  <option value="0%">0% (без НДС)</option>
                </select>
              </div>

              <div style={stylesPage.groupeFormulaire}>
                <label style={stylesPage.libelleChamp}>Место доставки</label>
                <input
                  type="text"
                  value={nouveauLot.place_delivery}
                  onChange={(e) => setNouveauLot({...nouveauLot, place_delivery: e.target.value})}
                  style={stylesPage.champSaisie}
                  placeholder="Введите полный адрес доставки"
                />
              </div>

              <div style={stylesPage.groupeFormulaire}>
                <label style={stylesPage.libelleChamp}>Дата доставки</label>
                <input
                  type="datetime-local"
                  value={nouveauLot.date_delivery}
                  onChange={(e) => setNouveauLot({...nouveauLot, date_delivery: e.target.value})}
                  style={stylesPage.champSaisie}
                />
              </div>

              <div style={stylesPage.groupeFormulaire}>
                <label style={stylesPage.libelleChamp}>Статус</label>
                <select
                  value={nouveauLot.status}
                  onChange={(e) => setNouveauLot({...nouveauLot, status: e.target.value})}
                  style={stylesPage.champSaisie}
                >
                  <option value="pending">⏳ Ожидание</option>
                  <option value="active">✅ Активный</option>
                  <option value="delivered">🚚 Доставлен</option>
                  <option value="completed">🏁 Завершен</option>
                </select>
              </div>
            </div>

            {/* Description */}
            <div style={stylesPage.ligneFormulaire}>
              <div style={{...stylesPage.groupeFormulaire, gridColumn: '1 / -1'}}>
                <label style={stylesPage.libelleChamp}>Описание лота</label>
                <textarea
                  value={nouveauLot.description}
                  onChange={(e) => setNouveauLot({...nouveauLot, description: e.target.value})}
                  style={stylesPage.zoneTexte}
                  placeholder="Дополнительная информация о лоте, спецификации, требования и т.д."
                  rows="4"
                />
              </div>
            </div>

            {/* Calcul des prix */}
            {nouveauLot.price && (
              <div style={stylesPage.carteCalcul}>
                <h4 style={stylesPage.titreCalcul}>💰 Расчет стоимости</h4>
                <div style={stylesPage.grilleCalcul}>
                  <div style={stylesPage.elementCalcul}>
                    <span>Количество:</span>
                    <strong>{nouveauLot.quantity} шт.</strong>
                  </div>
                  <div style={stylesPage.elementCalcul}>
                    <span>Цена за единицу:</span>
                    <strong>
                      {formaterMontant(parseFloat(nouveauLot.price) || 0, nouveauLot.currency_code)}
                    </strong>
                  </div>
                  <div style={stylesPage.elementCalcul}>
                    <span>Итого без НДС:</span>
                    <strong>
                      {formaterMontant(
                        (parseFloat(nouveauLot.price) || 0) * (parseInt(nouveauLot.quantity) || 1),
                        nouveauLot.currency_code
                      )}
                    </strong>
                  </div>
                  <div style={stylesPage.elementCalcul}>
                    <span>НДС ({nouveauLot.nds_rate}):</span>
                    <strong>
                      {formaterMontant(
                        calculerTVA(
                          (parseFloat(nouveauLot.price) || 0) * (parseInt(nouveauLot.quantity) || 1),
                          nouveauLot.nds_rate
                        ),
                        nouveauLot.currency_code
                      )}
                    </strong>
                  </div>
                  <div style={{
                    ...stylesPage.elementCalcul,
                    borderTop: '2px solid #e5e7eb',
                    paddingTop: '16px',
                    marginTop: '12px',
                    gridColumn: '1 / -1'
                  }}>
                    <span style={{fontSize: '17px', fontWeight: '700'}}>Общая стоимость с НДС:</span>
                    <strong style={{fontSize: '20px', color: '#059669'}}>
                      {formaterMontant(
                        calculerAvecTVA(
                          (parseFloat(nouveauLot.price) || 0) * (parseInt(nouveauLot.quantity) || 1),
                          nouveauLot.nds_rate
                        ),
                        nouveauLot.currency_code
                      )}
                    </strong>
                  </div>
                </div>
              </div>
            )}

            <div style={stylesPage.actionsFormulaire}>
              <button
                type="button"
                onClick={annulerOperation}
                style={stylesPage.boutonAnnuler}
              >
                Отмена
              </button>
              <button
                type="submit"
                style={stylesPage.boutonConfirmer}
              >
                {lotEnModification ? '💾 Сохранить изменения' : '➕ Добавить лот'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tableau des lots */}
      <div style={stylesPage.conteneurTableau}>
        <div style={stylesPage.enTeteTableau}>
          <h3 style={stylesPage.titreTableau}>
            📋 Список лотов
            <span style={stylesPage.compteurTableau}> ({lotsFiltres.length})</span>
          </h3>
          <div style={stylesPage.actionsTableau}>
            <button style={stylesPage.boutonExporter}>
              <span style={stylesPage.iconeAction}>📥</span>
              Экспорт
            </button>
            <button style={stylesPage.boutonImprimer}>
              <span style={stylesPage.iconeAction}>🖨️</span>
              Печать
            </button>
          </div>
        </div>

        <div style={stylesPage.tableauWrapper}>
          <table style={stylesPage.tableau}>
            <thead>
              <tr>
                <th style={stylesPage.enteteTableau}>ID</th>
                <th style={stylesPage.enteteTableau}>Код</th>
                <th style={stylesPage.enteteTableau}>Лот</th>
                <th style={stylesPage.enteteTableau}>Клиент</th>
                <th style={stylesPage.enteteTableau}>Стоимость</th>
                <th style={stylesPage.enteteTableau}>Кол-во</th>
                <th style={stylesPage.enteteTableau}>НДС</th>
                <th style={stylesPage.enteteTableau}>Статус</th>
                <th style={stylesPage.enteteTableau}>Дата доставки</th>
                <th style={stylesPage.enteteTableau}>Действия</th>
              </tr>
            </thead>
            <tbody>
              {lotsFiltres.map((lot) => {
                const montantTotalLot = lot.price * (lot.quantity || 1);
                return (
                  <tr key={lot.lot_id} style={stylesPage.ligneTableau}>
                    <td style={stylesPage.celluleTableau}>
                      <strong style={stylesPage.identifiantLot}>#{lot.lot_id}</strong>
                    </td>
                    <td style={stylesPage.celluleTableau}>
                      <strong style={stylesPage.codeLot}>{lot.lot_code}</strong>
                    </td>
                    <td style={stylesPage.celluleTableau}>
                      <div style={stylesPage.infoLot}>
                        <div style={stylesPage.nomLot}>
                          <strong>{lot.lot_name}</strong>
                          {lot.description && (
                            <div style={stylesPage.descriptionLot}>
                              📝 {lot.description}
                            </div>
                          )}
                        </div>
                        {lot.place_delivery && (
                          <div style={stylesPage.lieuLivraison}>
                            🚚 {lot.place_delivery}
                          </div>
                        )}
                      </div>
                    </td>
                    <td style={stylesPage.celluleTableau}>
                      <div style={stylesPage.infoClient}>
                        <div style={stylesPage.nomClient}>{lot.customer_name}</div>
                        <div style={stylesPage.codeClient}>{lot.customer_code}</div>
                      </div>
                    </td>
                    <td style={stylesPage.celluleTableau}>
                      <div style={stylesPage.colonnePrix}>
                        <div style={stylesPage.prixPrincipal}>
                          {formaterMontant(montantTotalLot, lot.currency_code)}
                        </div>
                        <div style={stylesPage.prixDetail}>
                          {lot.quantity > 1 && (
                            <div style={stylesPage.prixUnitaire}>
                              {formaterMontant(lot.price, lot.currency_code)} × {lot.quantity}
                            </div>
                          )}
                          <div style={stylesPage.prixTVA}>
                            с НДС: {formaterMontant(
                              calculerAvecTVA(montantTotalLot, lot.nds_rate),
                              lot.currency_code
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={stylesPage.celluleTableau}>
                      <span style={stylesPage.badgeQuantite}>
                        {lot.quantity || 1} шт.
                      </span>
                    </td>
                    <td style={stylesPage.celluleTableau}>
                      <span style={{
                        ...stylesPage.badgeTVA,
                        backgroundColor: lot.nds_rate === '0%' ? '#f3f4f6' :
                                       lot.nds_rate === '10%' ? '#fef3c7' : '#dbeafe',
                        color: lot.nds_rate === '0%' ? '#6b7280' :
                              lot.nds_rate === '10%' ? '#92400e' : '#1e40af'
                      }}>
                        {lot.nds_rate}
                      </span>
                    </td>
                    <td style={stylesPage.celluleTableau}>
                      {obtenirBadgeStatut(lot.status)}
                    </td>
                    <td style={stylesPage.celluleTableau}>
                      {lot.date_delivery ? (
                        <div style={stylesPage.dateLivraison}>
                          {formaterDate(lot.date_delivery)}
                        </div>
                      ) : (
                        <span style={stylesPage.dateNonSpecifiee}>
                          Не указана
                        </span>
                      )}
                    </td>
                    <td style={stylesPage.celluleTableau}>
                      <div style={stylesPage.boutonsAction}>
                        <button
                          onClick={() => initierModificationLot(lot)}
                          style={stylesPage.boutonModifier}
                          title="Редактировать"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => window.alert(`Просмотр лота: ${lot.lot_name}`)}
                          style={stylesPage.boutonVisualiser}
                          title="Просмотр"
                        >
                          👁️
                        </button>
                        <button
                          onClick={() => supprimerLot(lot.lot_id)}
                          style={stylesPage.boutonSupprimer}
                          title="Удалить"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* État vide */}
          {lotsFiltres.length === 0 && (
            <div style={stylesPage.etatVide}>
              <div style={stylesPage.iconeVide}>📦</div>
              <h3 style={stylesPage.titreVide}>Лоты не найдены</h3>
              <p style={stylesPage.texteVide}>
                {texteRecherche || clientSelectionne !== 'all' || filtreStatut !== 'all'
                  ? 'Измените параметры поиска или очистите фильтры'
                  : 'Добавьте первый лот в систему'}
              </p>
              <button
                onClick={activerModeAjout}
                style={stylesPage.boutonVide}
              >
                <span style={stylesPage.iconeBoutonVide}>+</span>
                Добавить лот
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Objet de styles
const stylesPage = {
  conteneurPrincipal: {
    padding: '24px',
    backgroundColor: '#f9fafb',
    minHeight: '100vh'
  },
  enTeteSection: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '24px'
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
  boutonAjout: {
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '15px',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    boxShadow: '0 2px 4px rgba(59, 130, 246, 0.2)'
  },
  iconeBouton: {
    fontSize: '18px',
    fontWeight: 'bold'
  },
  carteFiltres: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    marginBottom: '24px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    border: '1px solid #e5e7eb'
  },
  grilleFiltres: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '20px'
  },
  groupeFiltre: {
    display: 'flex',
    flexDirection: 'column'
  },
  libelleFiltre: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#374151',
    marginBottom: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  iconeFiltre: {
    fontSize: '16px'
  },
  champFiltre: {
    padding: '10px 14px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '14px',
    transition: 'all 0.2s'
  },
  selecteurFiltre: {
    padding: '10px 14px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '14px',
    backgroundColor: 'white',
    cursor: 'pointer'
  },
  infoFiltres: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '20px',
    borderTop: '1px solid #e5e7eb'
  },
  resultatsFiltres: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  },
  compteurFiltres: {
    fontSize: '14px',
    color: '#374151'
  },
  statistiquesFiltres: {
    fontSize: '14px',
    color: '#6b7280'
  },
  boutonReinitialiser: {
    backgroundColor: 'transparent',
    color: '#dc2626',
    border: '1px solid #dc2626',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'all 0.2s'
  },
  iconeReinitialiser: {
    fontSize: '14px'
  },
  grilleStatistiques: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
    marginBottom: '32px'
  },
  carteStatistique: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    border: '1px solid #e5e7eb',
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  },
  iconeStatistique: {
    width: '50px',
    height: '50px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px'
  },
  valeurStatistique: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#111827',
    lineHeight: '1.2'
  },
  libelleStatistique: {
    fontSize: '13px',
    color: '#6b7280',
    marginTop: '4px'
  },
  carteFormulaire: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '32px',
    marginBottom: '32px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    border: '1px solid #e5e7eb'
  },
  enTeteFormulaire: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px'
  },
  titreFormulaire: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#111827',
    margin: '0'
  },
  boutonFermer: {
    backgroundColor: 'transparent',
    border: 'none',
    fontSize: '24px',
    color: '#6b7280',
    cursor: 'pointer',
    padding: '0',
    width: '32px',
    height: '32px',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  grilleFormulaire: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '24px'
  },
  ligneFormulaire: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '20px',
    marginBottom: '24px'
  },
  groupeFormulaire: {
    display: 'flex',
    flexDirection: 'column'
  },
  libelleChamp: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#374151',
    marginBottom: '8px',
    display: 'flex',
    alignItems: 'center'
  },
  obligatoire: {
    color: '#dc2626',
    marginLeft: '4px'
  },
  champSaisie: {
    padding: '10px 14px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '14px',
    transition: 'all 0.2s'
  },
  champLectureSeule: {
    padding: '10px 14px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '14px',
    backgroundColor: '#f9fafb',
    color: '#6b7280',
    cursor: 'not-allowed'
  },
  texteAide: {
    color: '#6b7280',
    fontSize: '12px',
    marginTop: '4px'
  },
  zoneTexte: {
    padding: '10px 14px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '14px',
    resize: 'vertical',
    minHeight: '100px',
    fontFamily: 'inherit',
    transition: 'all 0.2s'
  },
  conteneurPrix: {
    display: 'flex',
    alignItems: 'center'
  },
  carteCalcul: {
    backgroundColor: '#f8fafc',
    borderRadius: '10px',
    padding: '20px',
    marginBottom: '24px',
    border: '1px solid #e2e8f0'
  },
  titreCalcul: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  grilleCalcul: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '12px'
  },
  elementCalcul: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '8px 0',
    color: '#4b5563',
    fontSize: '14px'
  },
  actionsFormulaire: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '16px',
    paddingTop: '24px',
    borderTop: '1px solid #e5e7eb'
  },
  boutonAnnuler: {
    backgroundColor: 'white',
    color: '#374151',
    border: '1px solid #d1d5db',
    padding: '12px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s'
  },
  boutonConfirmer: {
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s'
  },
  conteneurTableau: {
    backgroundColor: 'white',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    border: '1px solid #e5e7eb'
  },
  enTeteTableau: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 24px',
    borderBottom: '1px solid #e5e7eb'
  },
  titreTableau: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#111827',
    margin: '0',
    display: 'flex',
    alignItems: 'center'
  },
  compteurTableau: {
    color: '#6b7280',
    fontWeight: 'normal',
    marginLeft: '8px'
  },
  actionsTableau: {
    display: 'flex',
    gap: '12px'
  },
  boutonExporter: {
    backgroundColor: '#f3f4f6',
    color: '#374151',
    border: '1px solid #d1d5db',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  boutonImprimer: {
    backgroundColor: '#f3f4f6',
    color: '#374151',
    border: '1px solid #d1d5db',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  iconeAction: {
    fontSize: '14px'
  },
  tableauWrapper: {
    overflowX: 'auto'
  },
  tableau: {
    width: '100%',
    borderCollapse: 'collapse',
    minWidth: '1200px'
  },
  enteteTableau: {
    backgroundColor: '#f9fafb',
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
    padding: '20px',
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
    fontFamily: 'monospace',
    display: 'inline-block'
  },
  codeLot: {
    color: '#3b82f6',
    fontSize: '13px',
    fontWeight: '600',
    fontFamily: 'monospace'
  },
  infoLot: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  nomLot: {
    fontWeight: '600',
    color: '#111827',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  descriptionLot: {
    fontSize: '12px',
    color: '#6b7280',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '6px'
  },
  lieuLivraison: {
    fontSize: '12px',
    color: '#9ca3af',
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  infoClient: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  nomClient: {
    fontWeight: '600',
    color: '#111827',
    fontSize: '14px'
  },
  codeClient: {
    fontSize: '12px',
    color: '#9ca3af',
    fontFamily: 'monospace'
  },
  colonnePrix: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  prixPrincipal: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#059669'
  },
  prixDetail: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px'
  },
  prixUnitaire: {
    fontSize: '12px',
    color: '#6b7280'
  },
  prixTVA: {
    fontSize: '12px',
    color: '#6b7280',
    fontStyle: 'italic'
  },
  badgeQuantite: {
    backgroundColor: '#f0f9ff',
    color: '#0369a1',
    padding: '6px 12px',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: '500',
    display: 'inline-block'
  },
  badgeTVA: {
    padding: '6px 12px',
    borderRadius: '8px',
    fontSize: '12px',
    fontWeight: '500',
    display: 'inline-block',
    minWidth: '50px',
    textAlign: 'center'
  },
  dateLivraison: {
    fontSize: '13px',
    color: '#6b7280'
  },
  dateNonSpecifiee: {
    color: '#9ca3af',
    fontStyle: 'italic',
    fontSize: '13px'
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
    transition: 'all 0.2s'
  },
  boutonVisualiser: {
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
    transition: 'all 0.2s'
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
    transition: 'all 0.2s'
  },
  etatVide: {
    padding: '60px 20px',
    textAlign: 'center',
    borderTop: '1px solid #e5e7eb'
  },
  iconeVide: {
    fontSize: '48px',
    marginBottom: '16px',
    opacity: '0.5'
  },
  titreVide: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '8px'
  },
  texteVide: {
    color: '#6b7280',
    marginBottom: '24px',
    maxWidth: '400px',
    marginLeft: 'auto',
    marginRight: 'auto'
  },
  boutonVide: {
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '15px',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    margin: '0 auto'
  },
  iconeBoutonVide: {
    fontSize: '18px',
    fontWeight: 'bold'
  }
};

// Ajouter les effets de survol
const appliquerEffetsSurvol = () => {
  const elementStyle = document.createElement('style');
  elementStyle.textContent = `
    tr:hover {
      background-color: #f8fafc !important;
    }

    button:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }

    .bouton-ajout:hover {
      background-color: #2563eb;
    }

    .bouton-confirmer:hover {
      background-color: #2563eb;
    }

    .bouton-annuler:hover {
      background-color: #f3f4f6;
    }

    .bouton-reinitialiser:hover {
      background-color: #fee2e2;
    }

    .bouton-exporter:hover, .bouton-imprimer:hover {
      background-color: #e5e7eb;
    }

    .bouton-modifier:hover, .bouton-visualiser:hover, .bouton-supprimer:hover {
      transform: scale(1.1);
    }

    .bouton-supprimer:hover {
      background-color: #dc2626;
    }

    .bouton-visualiser:hover {
      background-color: #059669;
    }

    input:focus, select:focus, textarea:focus {
      outline: none;
      border-color: #3b82f6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }

    .tableau-wrapper::-webkit-scrollbar {
      height: 8px;
    }

    .tableau-wrapper::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 4px;
    }

    .tableau-wrapper::-webkit-scrollbar-thumb {
      background: #c1c1c1;
      border-radius: 4px;
    }

    .tableau-wrapper::-webkit-scrollbar-thumb:hover {
      background: #a1a1a1;
    }
  `;
  document.head.appendChild(elementStyle);
};

if (typeof window !== 'undefined') {
  appliquerEffetsSurvol();
}

export default LotsPage;