// src/components/Lot/LotForm.jsx
import React, { useState } from 'react';

const LotForm = ({ onSoumission, onAnnulation, listeClients = [], donneesInitiales = {} }) => {
  const [donneesFormulaire, setDonneesFormulaire] = useState({
    lot_name: donneesInitiales.lot_name || '',
    customer_code: donneesInitiales.customer_code || '',
    price: donneesInitiales.price || '',
    currency_code: donneesInitiales.currency_code || 'RUB',
    nds_rate: donneesInitiales.nds_rate || '20%',
    place_delivery: donneesInitiales.place_delivery || '',
    date_delivery: donneesInitiales.date_delivery || '',
    quantity: donneesInitiales.quantity || '1',
    description: donneesInitiales.description || ''
  });

  const gererSoumission = (e) => {
    e.preventDefault();

    // Validation des données
    if (!donneesFormulaire.lot_name || !donneesFormulaire.customer_code || !donneesFormulaire.price) {
      alert('Пожалуйста, заполните обязательные поля');
      return;
    }

    onSoumission(donneesFormulaire);
  };

  const gererModification = (e) => {
    const { nom, valeur } = e.target;
    setDonneesFormulaire(prev => ({ ...prev, [nom]: valeur }));
  };

  const calculerTotalAvecTVA = () => {
    const prix = parseFloat(donneesFormulaire.price) || 0;
    const quantite = parseInt(donneesFormulaire.quantity) || 1;
    const tauxTVA = parseFloat(donneesFormulaire.nds_rate) || 20;

    const totalSansTVA = prix * quantite;
    const montantTVA = totalSansTVA * (tauxTVA / 100);
    const totalAvecTVA = totalSansTVA + montantTVA;

    return {
      totalSansTVA,
      montantTVA,
      totalAvecTVA
    };
  };

  const formaterMontant = (montant) => {
    const symbolesDevise = {
      RUB: '₽',
      USD: '$',
      EUR: '€'
    };

    const symbole = symbolesDevise[donneesFormulaire.currency_code] || donneesFormulaire.currency_code;
    return `${new Intl.NumberFormat('ru-RU', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(montant)} ${symbole}`;
  };

  const calculs = calculerTotalAvecTVA();

  return (
    <div style={stylesComposant.fondModal}>
      <div style={stylesComposant.modal}>
        <div style={stylesComposant.enTeteModal}>
          <div style={stylesComposant.titreSection}>
            <h3 style={stylesComposant.titreModal}>
              {donneesInitiales.lot_name ? '✏️ Редактирование лота' : '➕ Создание нового лота'}
            </h3>
            <p style={stylesComposant.sousTitre}>
              Заполните информацию о лоте
            </p>
          </div>
          <button
            onClick={onAnnulation}
            style={stylesComposant.boutonFermer}
            title="Закрыть"
          >
            ✕
          </button>
        </div>

        <form onSubmit={gererSoumission} style={stylesComposant.formulaire}>
          <div style={stylesComposant.grilleFormulaire}>
            <div style={stylesComposant.groupeChamp}>
              <label style={stylesComposant.libelleChamp}>
                Название лота
                <span style={stylesComposant.obligatoire}> *</span>
              </label>
              <input
                type="text"
                name="lot_name"
                value={donneesFormulaire.lot_name}
                onChange={gererModification}
                required
                style={stylesComposant.champSaisie}
                placeholder="Введите полное название товара или услуги"
              />
            </div>

            <div style={stylesComposant.groupeChamp}>
              <label style={stylesComposant.libelleChamp}>
                Клиент
                <span style={stylesComposant.obligatoire}> *</span>
              </label>
              <select
                name="customer_code"
                value={donneesFormulaire.customer_code}
                onChange={gererModification}
                required
                style={stylesComposant.champSelecteur}
              >
                <option value="">Выберите клиента</option>
                {listeClients.map(client => (
                  <option key={client.customer_code} value={client.customer_code}>
                    {client.customer_name} ({client.customer_code})
                  </option>
                ))}
              </select>
            </div>

            <div style={stylesComposant.groupeChamp}>
              <label style={stylesComposant.libelleChamp}>
                Количество
              </label>
              <input
                type="number"
                name="quantity"
                value={donneesFormulaire.quantity}
                onChange={gererModification}
                min="1"
                style={stylesComposant.champSaisie}
                placeholder="1"
              />
            </div>

            <div style={stylesComposant.groupeChamp}>
              <label style={stylesComposant.libelleChamp}>
                Цена за единицу
                <span style={stylesComposant.obligatoire}> *</span>
              </label>
              <div style={stylesComposant.groupePrix}>
                <input
                  type="number"
                  name="price"
                  value={donneesFormulaire.price}
                  onChange={gererModification}
                  required
                  step="0.01"
                  min="0"
                  style={{...stylesComposant.champSaisie, flex: 1}}
                  placeholder="0.00"
                />
                <select
                  name="currency_code"
                  value={donneesFormulaire.currency_code}
                  onChange={gererModification}
                  style={{...stylesComposant.champSelecteur, width: '100px'}}
                >
                  <option value="RUB">RUB</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                </select>
              </div>
            </div>

            <div style={stylesComposant.groupeChamp}>
              <label style={stylesComposant.libelleChamp}>
                Ставка НДС
              </label>
              <select
                name="nds_rate"
                value={donneesFormulaire.nds_rate}
                onChange={gererModification}
                style={stylesComposant.champSelecteur}
              >
                <option value="20%">20% (стандартная)</option>
                <option value="10%">10% (льготная)</option>
                <option value="0%">0% (без НДС)</option>
              </select>
            </div>

            <div style={stylesComposant.groupeChamp}>
              <label style={stylesComposant.libelleChamp}>
                Место доставки
              </label>
              <input
                type="text"
                name="place_delivery"
                value={donneesFormulaire.place_delivery}
                onChange={gererModification}
                style={stylesComposant.champSaisie}
                placeholder="Введите адрес доставки"
              />
            </div>

            <div style={stylesComposant.groupeChamp}>
              <label style={stylesComposant.libelleChamp}>
                Дата доставки
              </label>
              <input
                type="datetime-local"
                name="date_delivery"
                value={donneesFormulaire.date_delivery}
                onChange={gererModification}
                style={stylesComposant.champSaisie}
              />
            </div>
          </div>

          <div style={stylesComposant.ligneChamp}>
            <div style={{...stylesComposant.groupeChamp, flex: 1}}>
              <label style={stylesComposant.libelleChamp}>
                Описание лота
              </label>
              <textarea
                name="description"
                value={donneesFormulaire.description}
                onChange={gererModification}
                style={stylesComposant.zoneTexte}
                placeholder="Дополнительная информация, спецификации, требования..."
                rows="4"
              />
            </div>
          </div>

          {/* Section calcul des prix */}
          {donneesFormulaire.price && (
            <div style={stylesComposant.carteCalcul}>
              <h4 style={stylesComposant.titreCalcul}>💰 Расчет стоимости</h4>
              <div style={stylesComposant.grilleCalcul}>
                <div style={stylesComposant.elementCalcul}>
                  <span>Количество:</span>
                  <strong>{donneesFormulaire.quantity || 1} шт.</strong>
                </div>
                <div style={stylesComposant.elementCalcul}>
                  <span>Цена за единицу:</span>
                  <strong>{formaterMontant(parseFloat(donneesFormulaire.price) || 0)}</strong>
                </div>
                <div style={stylesComposant.elementCalcul}>
                  <span>Итого без НДС:</span>
                  <strong>{formaterMontant(calculs.totalSansTVA)}</strong>
                </div>
                <div style={stylesComposant.elementCalcul}>
                  <span>НДС ({donneesFormulaire.nds_rate}):</span>
                  <strong>{formaterMontant(calculs.montantTVA)}</strong>
                </div>
                <div style={{
                  ...stylesComposant.elementCalcul,
                  borderTop: '2px solid #e5e7eb',
                  paddingTop: '12px',
                  marginTop: '8px'
                }}>
                  <span style={{fontSize: '16px', fontWeight: '600'}}>Общая стоимость с НДС:</span>
                  <strong style={{fontSize: '18px', color: '#059669'}}>
                    {formaterMontant(calculs.totalAvecTVA)}
                  </strong>
                </div>
              </div>
            </div>
          )}

          <div style={stylesComposant.piedFormulaire}>
            <button
              type="button"
              onClick={onAnnulation}
              style={stylesComposant.boutonAnnuler}
            >
              Отмена
            </button>
            <button
              type="submit"
              style={stylesComposant.boutonSoumettre}
            >
              {donneesInitiales.lot_name ? '💾 Сохранить изменения' : '➕ Создать лот'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const stylesComposant = {
  fondModal: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '20px',
    backdropFilter: 'blur(4px)'
  },
  modal: {
    backgroundColor: 'white',
    borderRadius: '12px',
    width: '100%',
    maxWidth: '800px',
    maxHeight: '90vh',
    overflow: 'auto',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
    animation: 'apparitionModal 0.3s ease-out'
  },
  enTeteModal: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: '24px',
    borderBottom: '1px solid #e5e7eb',
    backgroundColor: '#f8fafc',
    borderTopLeftRadius: '12px',
    borderTopRightRadius: '12px'
  },
  titreSection: {
    flex: 1
  },
  titreModal: {
    fontSize: '22px',
    fontWeight: '700',
    color: '#111827',
    margin: '0 0 8px 0',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  sousTitre: {
    fontSize: '14px',
    color: '#6b7280',
    margin: '0'
  },
  boutonFermer: {
    fontSize: '24px',
    color: '#6b7280',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '0',
    width: '40px',
    height: '40px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease'
  },
  formulaire: {
    padding: '24px'
  },
  grilleFormulaire: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
    marginBottom: '24px'
  },
  ligneChamp: {
    display: 'flex',
    gap: '20px',
    marginBottom: '24px'
  },
  groupeChamp: {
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
    width: '100%',
    padding: '12px 14px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '14px',
    transition: 'all 0.2s ease',
    backgroundColor: 'white'
  },
  champSelecteur: {
    width: '100%',
    padding: '12px 14px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '14px',
    backgroundColor: 'white',
    cursor: 'pointer',
    appearance: 'none',
    backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%236b7280%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpolyline points=%226 9 12 15 18 9%22%3E%3C/polyline%3E%3C/svg%3E")',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 12px center',
    backgroundSize: '16px'
  },
  groupePrix: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  zoneTexte: {
    width: '100%',
    padding: '12px 14px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '14px',
    resize: 'vertical',
    minHeight: '100px',
    fontFamily: 'inherit',
    transition: 'all 0.2s ease',
    backgroundColor: 'white'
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
  piedFormulaire: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '16px',
    paddingTop: '24px',
    borderTop: '1px solid #e5e7eb'
  },
  boutonAnnuler: {
    padding: '12px 24px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    backgroundColor: 'white',
    color: '#374151',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s ease'
  },
  boutonSoumettre: {
    padding: '12px 24px',
    border: 'none',
    borderRadius: '8px',
    backgroundColor: '#3b82f6',
    color: 'white',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s ease'
  }
};

// Ajouter les effets de survol et animation
const appliquerStylesDynamiques = () => {
  const styleElement = document.createElement('style');
  styleElement.textContent = `
    @keyframes apparitionModal {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .champ-saisie:focus,
    .champ-selecteur:focus,
    .zone-texte:focus {
      outline: none;
      border-color: #3b82f6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }

    .bouton-fermer:hover {
      background-color: #f3f4f6;
      color: #374151;
    }

    .bouton-annuler:hover {
      background-color: #f3f4f6;
      border-color: #9ca3af;
    }

    .bouton-soumettre:hover {
      background-color: #2563eb;
      transform: translateY(-1px);
    }

    input[type="number"]::-webkit-inner-spin-button,
    input[type="number"]::-webkit-outer-spin-button {
      opacity: 1;
      height: auto;
    }

    .modal::-webkit-scrollbar {
      width: 8px;
    }

    .modal::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 4px;
    }

    .modal::-webkit-scrollbar-thumb {
      background: #c1c1c1;
      border-radius: 4px;
    }

    .modal::-webkit-scrollbar-thumb:hover {
      background: #a1a1a1;
    }
  `;
  document.head.appendChild(styleElement);
};

if (typeof window !== 'undefined') {
  appliquerStylesDynamiques();
}

export default LotForm;