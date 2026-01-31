// src/components/Common/DataTable.jsx
import React, { useState } from 'react';

const DataTable = ({
  donnees,
  colonnes,
  taillePageDefaut = 10,
  optionsElementsParPage = [10, 25, 50, 100],
  surSelectionLigne,
  avecSelection = false,
  avecTri = false,
  classeSupplementaire = '',
  styleSupplementaire = {}
}) => {
  const [pageCourante, setPageCourante] = useState(1);
  const [elementsParPage, setElementsParPage] = useState(taillePageDefaut);
  const [triColonne, setTriColonne] = useState(null);
  const [ordreTri, setOrdreTri] = useState('asc');
  const [lignesSelectionnees, setLignesSelectionnees] = useState(new Set());

  const indexDebut = (pageCourante - 1) * elementsParPage;
  const indexFin = indexDebut + elementsParPage;

  // Trier les données si nécessaire
  let donneesATrier = [...donnees];

  if (avecTri && triColonne) {
    const colonneTri = colonnes.find(col => col.champ === triColonne);
    if (colonneTri?.fonctionTri) {
      donneesATrier.sort((a, b) => colonneTri.fonctionTri(a, b, ordreTri));
    } else {
      donneesATrier.sort((a, b) => {
        const valeurA = a[triColonne];
        const valeurB = b[triColonne];
        if (valeurA < valeurB) return ordreTri === 'asc' ? -1 : 1;
        if (valeurA > valeurB) return ordreTri === 'asc' ? 1 : -1;
        return 0;
      });
    }
  }

  const donneesPaginees = donneesATrier.slice(indexDebut, indexFin);
  const nombreTotalPages = Math.ceil(donnees.length / elementsParPage);

  const gererTriColonne = (champColonne) => {
    if (champColonne === triColonne) {
      setOrdreTri(ordreTri === 'asc' ? 'desc' : 'asc');
    } else {
      setTriColonne(champColonne);
      setOrdreTri('asc');
    }
    setPageCourante(1);
  };

  const gererSelectionLigne = (indexGlobal) => {
    const nouvelleSelection = new Set(lignesSelectionnees);
    if (nouvelleSelection.has(indexGlobal)) {
      nouvelleSelection.delete(indexGlobal);
    } else {
      nouvelleSelection.add(indexGlobal);
    }
    setLignesSelectionnees(nouvelleSelection);

    if (surSelectionLigne) {
      const lignesSelectionneesObj = Array.from(nouvelleSelection).map(index => donnees[index]);
      surSelectionLigne(lignesSelectionneesObj);
    }
  };

  const gererSelectionToutes = () => {
    if (lignesSelectionnees.size === donneesPaginees.length) {
      setLignesSelectionnees(new Set());
      if (surSelectionLigne) surSelectionLigne([]);
    } else {
      const toutesLesLignes = new Set(
        donneesPaginees.map((_, index) => indexDebut + index)
      );
      setLignesSelectionnees(toutesLesLignes);
      if (surSelectionLigne) surSelectionLigne(donneesPaginees);
    }
  };

  const obtenirStyleEntete = (colonne) => {
    const styleBase = {
      width: colonne.largeur || 'auto',
      minWidth: colonne.largeurMin || '100px',
      maxWidth: colonne.largeurMax,
    };

    if (avecTri && colonne.triable !== false) {
      return {
        ...styleBase,
        cursor: 'pointer',
        userSelect: 'none',
      };
    }

    return styleBase;
  };

  const obtenirIndicateurTri = (champColonne) => {
    if (triColonne !== champColonne) return null;
    return ordreTri === 'asc' ? '↑' : '↓';
  };

  const nombreElementsAffichage = donnees.length;

  return (
    <div
      className={`bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden ${classeSupplementaire}`}
      style={styleSupplementaire}
    >
      {/* En-tête de la table */}
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <h3 className="text-lg font-medium text-gray-900">Таблица данных</h3>
          <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
            Всего записей: {nombreElementsAffichage}
          </span>
        </div>
        {lignesSelectionnees.size > 0 && (
          <div className="flex items-center space-x-3">
            <span className="text-sm text-gray-700">
              Выбрано: <strong>{lignesSelectionnees.size}</strong>
            </span>
            <button
              onClick={() => setLignesSelectionnees(new Set())}
              className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
            >
              Снять выделение
            </button>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {avecSelection && (
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-12">
                  <input
                    type="checkbox"
                    checked={lignesSelectionnees.size === donneesPaginees.length && donneesPaginees.length > 0}
                    onChange={gererSelectionToutes}
                    className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                  />
                </th>
              )}
              {colonnes.map((colonne) => (
                <th
                  key={colonne.champ}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  style={obtenirStyleEntete(colonne)}
                  onClick={() => avecTri && colonne.triable !== false && gererTriColonne(colonne.champ)}
                >
                  <div className="flex items-center space-x-2">
                    <span>{colonne.libelleEntete}</span>
                    {avecTri && colonne.triable !== false && (
                      <span className="text-gray-400 text-xs">
                        {obtenirIndicateurTri(colonne.champ)}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {donneesPaginees.map((ligne, indexLocal) => {
              const indexGlobal = indexDebut + indexLocal;
              const estSelectionne = lignesSelectionnees.has(indexGlobal);

              return (
                <tr
                  key={indexGlobal}
                  className={`hover:bg-gray-50 transition-colors ${
                    estSelectionne ? 'bg-blue-50' : ''
                  }`}
                >
                  {avecSelection && (
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={estSelectionne}
                        onChange={() => gererSelectionLigne(indexGlobal)}
                        className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                      />
                    </td>
                  )}
                  {colonnes.map((colonne) => (
                    <td
                      key={colonne.champ}
                      className="px-6 py-4 text-sm text-gray-900"
                    >
                      {colonne.renduCellule
                        ? colonne.renduCellule({ ligne, valeur: ligne[colonne.champ] })
                        : ligne[colonne.champ]}
                    </td>
                  ))}
                </tr>
              );
            })}

            {donneesPaginees.length === 0 && (
              <tr>
                <td
                  colSpan={colonnes.length + (avecSelection ? 1 : 0)}
                  className="px-6 py-12 text-center"
                >
                  <div className="flex flex-col items-center justify-center">
                    <div className="text-gray-400 text-4xl mb-4">📊</div>
                    <div className="text-gray-500 font-medium mb-2">
                      Данные не найдены
                    </div>
                    <div className="text-gray-400 text-sm">
                      Попробуйте изменить параметры фильтрации
                    </div>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50 space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-700">
              Записей на странице:
            </span>
            <select
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              value={elementsParPage}
              onChange={(e) => {
                setElementsParPage(Number(e.target.value));
                setPageCourante(1);
              }}
            >
              {optionsElementsParPage.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="text-sm text-gray-700">
            Показано {indexDebut + 1}-{Math.min(indexFin, donnees.length)} из {donnees.length}
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setPageCourante(prev => Math.max(prev - 1, 1))}
            disabled={pageCourante === 1}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
          >
            <span className="mr-2">←</span>
            Назад
          </button>

          <div className="flex items-center space-x-2">
            {Array.from({ length: Math.min(5, nombreTotalPages) }, (_, i) => {
              let pageNum;
              if (nombreTotalPages <= 5) {
                pageNum = i + 1;
              } else if (pageCourante <= 3) {
                pageNum = i + 1;
              } else if (pageCourante >= nombreTotalPages - 2) {
                pageNum = nombreTotalPages - 4 + i;
              } else {
                pageNum = pageCourante - 2 + i;
              }

              return (
                <button
                  key={pageNum}
                  onClick={() => setPageCourante(pageNum)}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-medium transition-colors ${
                    pageCourante === pageNum
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            {nombreTotalPages > 5 && (
              <>
                <span className="text-gray-400">...</span>
                <button
                  onClick={() => setPageCourante(nombreTotalPages)}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-medium transition-colors ${
                    pageCourante === nombreTotalPages
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {nombreTotalPages}
                </button>
              </>
            )}
          </div>

          <button
            onClick={() => setPageCourante(prev => Math.min(prev + 1, nombreTotalPages))}
            disabled={pageCourante === nombreTotalPages}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
          >
            Вперед
            <span className="ml-2">→</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataTable;