// src/components/Lot/LotFilters.jsx
import React, { useState } from 'react';

const LotFilters = ({ onFiltresChange }) => {
  const [filtresActifs, setFiltresActifs] = useState({
    recherche: '',
    client: '',
    prixMin: '',
    prixMax: '',
    devise: '',
    statut: ''
  });

  const gestionModification = (e) => {
    const { nom, valeur } = e.target;
    const nouveauxFiltres = { ...filtresActifs, [nom]: valeur };
    setFiltresActifs(nouveauxFiltres);
    if (onFiltresChange) onFiltresChange(nouveauxFiltres);
  };

  const reinitialiserFiltres = () => {
    const filtresParDefaut = {
      recherche: '',
      client: '',
      prixMin: '',
      prixMax: '',
      devise: '',
      statut: ''
    };
    setFiltresActifs(filtresParDefaut);
    if (onFiltresChange) onFiltresChange(filtresParDefaut);
  };

  return (
    <div style={stylesConteneur.boiteFiltres}>
      <div style={stylesConteneur.enTeteFiltres}>
        <h3 style={stylesConteneur.titreFiltres}>🔍 Фильтры лотов</h3>
        <button
          type="button"
          onClick={reinitialiserFiltres}
          style={stylesConteneur.boutonReinitialisation}
        >
          <span style={stylesConteneur.iconeReinitialisation}>🔄</span>
          Сбросить всё
        </button>
      </div>

      <div style={stylesConteneur.grilleFiltres}>
        <div style={stylesConteneur.groupeFiltre}>
          <label style={stylesConteneur.libelleFiltre}>
            <span style={stylesConteneur.iconeFiltre}>🔍</span>
            Поиск по названию
          </label>
          <input
            type="text"
            name="recherche"
            value={filtresActifs.recherche}
            onChange={gestionModification}
            placeholder="Введите название лота..."
            style={stylesConteneur.champSaisie}
          />
        </div>

        <div style={stylesConteneur.groupeFiltre}>
          <label style={stylesConteneur.libelleFiltre}>
            <span style={stylesConteneur.iconeFiltre}>👤</span>
            Код клиента
          </label>
          <input
            type="text"
            name="client"
            value={filtresActifs.client}
            onChange={gestionModification}
            placeholder="CUST001, CUST002..."
            style={stylesConteneur.champSaisie}
          />
        </div>

        <div style={stylesConteneur.groupeFiltre}>
          <label style={stylesConteneur.libelleFiltre}>
            <span style={stylesConteneur.iconeFiltre}>💰</span>
            Диапазон цены
          </label>
          <div style={stylesConteneur.groupePrix}>
            <input
              type="number"
              name="prixMin"
              value={filtresActifs.prixMin}
              onChange={gestionModification}
              placeholder="Мин"
              style={{...stylesConteneur.champSaisie, flex: 1}}
              min="0"
            />
            <span style={stylesConteneur.separateurPrix}>–</span>
            <input
              type="number"
              name="prixMax"
              value={filtresActifs.prixMax}
              onChange={gestionModification}
              placeholder="Макс"
              style={{...stylesConteneur.champSaisie, flex: 1}}
              min="0"
            />
          </div>
        </div>

        <div style={stylesConteneur.groupeFiltre}>
          <label style={stylesConteneur.libelleFiltre}>
            <span style={stylesConteneur.iconeFiltre}>💱</span>
            Валюта
          </label>
          <select
            name="devise"
            value={filtresActifs.devise}
            onChange={gestionModification}
            style={stylesConteneur.selecteur}
          >
            <option value="">Все валюты</option>
            <option value="RUB">RUB (₽)</option>
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
          </select>
        </div>

        <div style={stylesConteneur.groupeFiltre}>
          <label style={stylesConteneur.libelleFiltre}>
            <span style={stylesConteneur.iconeFiltre}>📊</span>
            Статус
          </label>
          <select
            name="statut"
            value={filtresActifs.statut}
            onChange={gestionModification}
            style={stylesConteneur.selecteur}
          >
            <option value="">Все статусы</option>
            <option value="pending">⏳ Ожидание</option>
            <option value="active">✅ Активный</option>
            <option value="delivered">🚚 Доставлен</option>
            <option value="completed">🏁 Завершен</option>
          </select>
        </div>

        <div style={stylesConteneur.groupeFiltre}>
          <label style={stylesConteneur.libelleFiltre}>
            <span style={stylesConteneur.iconeFiltre}>📅</span>
            Дата доставки
          </label>
          <div style={stylesConteneur.groupeDate}>
            <input
              type="date"
              style={stylesConteneur.champSaisie}
              placeholder="С"
            />
            <span style={stylesConteneur.separateurDate}>по</span>
            <input
              type="date"
              style={stylesConteneur.champSaisie}
              placeholder="По"
            />
          </div>
        </div>
      </div>

      <div style={stylesConteneur.badgeFiltres}>
        {Object.entries(filtresActifs).map(([cle, valeur]) =>
          valeur && cle !== 'prixMin' && cle !== 'prixMax' ? (
            <span key={cle} style={stylesConteneur.elementBadge}>
              {cle === 'recherche' && `Поиск: ${valeur}`}
              {cle === 'client' && `Клиент: ${valeur}`}
              {cle === 'devise' && `Валюта: ${valeur}`}
              {cle === 'statut' && `Статус: ${valeur}`}
              {valeur && (cle === 'prixMin' || cle === 'prixMax') && ''}
            </span>
          ) : null
        )}
        {filtresActifs.prixMin && filtresActifs.prixMax && (
          <span style={stylesConteneur.elementBadge}>
            Цена: {filtresActifs.prixMin} – {filtresActifs.prixMax} ₽
          </span>
        )}
        {(!Object.values(filtresActifs).some(v => v && typeof v === 'string') ||
          (Object.values(filtresActifs).every(v => !v || (typeof v === 'string' && v.trim() === '')))) && (
          <span style={stylesConteneur.texteAucunFiltre}>
            Фильтры не применены
          </span>
        )}
      </div>
    </div>
  );
};

const stylesConteneur = {
  boiteFiltres: {
    backgroundColor: 'white',
    padding: '24px',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
    marginBottom: '24px',
    border: '1px solid #e5e7eb'
  },
  enTeteFiltres: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    paddingBottom: '16px',
    borderBottom: '2px solid #f3f4f6'
  },
  titreFiltres: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#111827',
    margin: '0',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  boutonReinitialisation: {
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
    transition: 'all 0.2s ease'
  },
  iconeReinitialisation: {
    fontSize: '14px'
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
    gap: '8px'
  },
  iconeFiltre: {
    fontSize: '16px',
    opacity: '0.8'
  },
  champSaisie: {
    padding: '10px 14px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '14px',
    transition: 'all 0.2s ease',
    backgroundColor: 'white'
  },
  selecteur: {
    padding: '10px 14px',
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
    gap: '8px'
  },
  separateurPrix: {
    color: '#6b7280',
    fontSize: '14px',
    fontWeight: '500',
    padding: '0 4px'
  },
  groupeDate: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  separateurDate: {
    color: '#6b7280',
    fontSize: '14px',
    fontWeight: '500',
    padding: '0 4px'
  },
  badgeFiltres: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    paddingTop: '16px',
    borderTop: '1px solid #e5e7eb',
    minHeight: '36px',
    alignItems: 'center'
  },
  elementBadge: {
    backgroundColor: '#dbeafe',
    color: '#1e40af',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '500',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px'
  },
  texteAucunFiltre: {
    color: '#9ca3af',
    fontSize: '14px',
    fontStyle: 'italic'
  }
};

// Ajouter les effets de survol
const appliquerStylesInteractifs = () => {
  const styleElement = document.createElement('style');
  styleElement.textContent = `
    .champ-saisie:focus, .selecteur:focus {
      outline: none;
      border-color: #3b82f6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }

    .bouton-reinitialisation:hover {
      background-color: #fee2e2;
      transform: translateY(-1px);
    }

    .element-badge:hover {
      background-color: #bfdbfe;
      cursor: default;
    }

    input[type="number"]::-webkit-inner-spin-button,
    input[type="number"]::-webkit-outer-spin-button {
      opacity: 1;
      height: auto;
    }

    .selecteur:hover {
      border-color: #9ca3af;
    }
  `;
  document.head.appendChild(styleElement);
};

if (typeof window !== 'undefined') {
  appliquerStylesInteractifs();
}

export default LotFilters;