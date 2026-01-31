// src/components/Customer/CustomerFilters.jsx
import React, { useState } from 'react';

const CustomerFilters = ({ surChangementFiltres }) => {
  const [filtresActifs, setFiltresActifs] = useState({
    recherche: '',
    type: 'tous',
    statut: 'tous',
    categorie: 'toutes'
  });

  const gererChangementFiltre = (cle, valeur) => {
    const nouveauxFiltres = { ...filtresActifs, [cle]: valeur };
    setFiltresActifs(nouveauxFiltres);
    if (surChangementFiltres) surChangementFiltres(nouveauxFiltres);
  };

  const reinitialiserFiltres = () => {
    const filtresParDefaut = {
      recherche: '',
      type: 'tous',
      statut: 'tous',
      categorie: 'toutes'
    };
    setFiltresActifs(filtresParDefaut);
    if (surChangementFiltres) surChangementFiltres(filtresParDefaut);
  };

  const categoriesClients = [
    { valeur: 'toutes', libelle: 'Все категории' },
    { valeur: 'premium', libelle: 'Премиум' },
    { valeur: 'standard', libelle: 'Стандарт' },
    { valeur: 'vip', libelle: 'VIP' },
    { valeur: 'nouveau', libelle: 'Новый' }
  ];

  const statutsClients = [
    { valeur: 'tous', libelle: 'Все статусы' },
    { valeur: 'actif', libelle: 'Активный' },
    { valeur: 'inactif', libelle: 'Неактивный' },
    { valeur: 'en_attente', libelle: 'На проверке' },
    { valeur: 'archive', libelle: 'Архивный' }
  ];

  const typesClient = [
    { valeur: 'tous', libelle: 'Все типы' },
    { valeur: 'organisation', libelle: '🏢 Юридическое лицо' },
    { valeur: 'personne', libelle: '👤 Физическое лицо' }
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center">
          <span className="mr-2">🔍</span>
          Фильтры клиентов
        </h3>
        <button
          onClick={reinitialiserFiltres}
          className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center"
        >
          <span className="mr-2">🔄</span>
          Сбросить все
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <span className="mr-2">📝</span>
            Поиск клиентов
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="Поиск по названию, ИНН, коду..."
              value={filtresActifs.recherche}
              onChange={(e) => gererChangementFiltre('recherche', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
              🔍
            </span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <span className="mr-2">🏷️</span>
            Тип клиента
          </label>
          <select
            value={filtresActifs.type}
            onChange={(e) => gererChangementFiltre('type', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition appearance-none bg-white"
          >
            {typesClient.map(option => (
              <option key={option.valeur} value={option.valeur}>
                {option.libelle}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <span className="mr-2">📊</span>
            Статус
          </label>
          <select
            value={filtresActifs.statut}
            onChange={(e) => gererChangementFiltre('statut', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition appearance-none bg-white"
          >
            {statutsClients.map(option => (
              <option key={option.valeur} value={option.valeur}>
                {option.libelle}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <span className="mr-2">⭐</span>
            Категория
          </label>
          <select
            value={filtresActifs.categorie}
            onChange={(e) => gererChangementFiltre('categorie', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition appearance-none bg-white"
          >
            {categoriesClients.map(option => (
              <option key={option.valeur} value={option.valeur}>
                {option.libelle}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Filtres actifs */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-sm text-gray-600 mr-3">Активные фильтры:</span>
            <div className="flex flex-wrap gap-2">
              {filtresActifs.recherche && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                  Поиск: {filtresActifs.recherche}
                  <button
                    onClick={() => gererChangementFiltre('recherche', '')}
                    className="ml-2 text-blue-600 hover:text-blue-800"
                  >
                    ×
                  </button>
                </span>
              )}
              {filtresActifs.type !== 'tous' && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800">
                  {typesClient.find(t => t.valeur === filtresActifs.type)?.libelle}
                  <button
                    onClick={() => gererChangementFiltre('type', 'tous')}
                    className="ml-2 text-green-600 hover:text-green-800"
                  >
                    ×
                  </button>
                </span>
              )}
              {filtresActifs.statut !== 'tous' && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-yellow-100 text-yellow-800">
                  {statutsClients.find(s => s.valeur === filtresActifs.statut)?.libelle}
                  <button
                    onClick={() => gererChangementFiltre('statut', 'tous')}
                    className="ml-2 text-yellow-600 hover:text-yellow-800"
                  >
                    ×
                  </button>
                </span>
              )}
              {filtresActifs.categorie !== 'toutes' && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-800">
                  {categoriesClients.find(c => c.valeur === filtresActifs.categorie)?.libelle}
                  <button
                    onClick={() => gererChangementFiltre('categorie', 'toutes')}
                    className="ml-2 text-purple-600 hover:text-purple-800"
                  >
                    ×
                  </button>
                </span>
              )}
              {!filtresActifs.recherche &&
               filtresActifs.type === 'tous' &&
               filtresActifs.statut === 'tous' &&
               filtresActifs.categorie === 'toutes' && (
                <span className="text-sm text-gray-500 italic">
                  Фильтры не применены
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Filtres avancés */}
      <div className="mt-6">
        <button
          className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
          onClick={() => console.log('Afficher filtres avancés')}
        >
          <span className="mr-1">⚙️</span>
          Дополнительные фильтры
        </button>
      </div>
    </div>
  );
};

export default CustomerFilters;