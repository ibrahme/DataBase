// src/components/Lot/LotList.jsx
import React, { useState } from 'react';
import {
  Table,
  Text,
  Button,
  IconEdit,
  IconTrash,
  IconEye,
  Badge,
  Pagination,
  Loader,
  Card,
  Switch,
  Tooltip,
  Progress,
  Tag,
  Select,
} from '@consta/uikit/';
import { cn } from '@consta/uikit/__internal__/cn';
import { useNavigate } from 'react-router-dom';
import { IconClock, IconRouble, IconUsers, IconBag, IconSort, IconSortUp, IconSortDown } from '@consta/icons';

const cnListeLots = cn('ListeLots');

const LotList = ({
  listeLots = [],
  chargement = false,
  pageCourante = 1,
  limiteParPage = 10,
  totalElements = 0,
  surChangementPage,
  surModification,
  surSuppression,
  surChangementStatut,
  surVisualisation,
  afficherActions = true,
  classeSupplementaire,
  styleSupplementaire,
}) => {
  const navigateur = useNavigate();
  const [lignesSelectionnees, setLignesSelectionnees] = useState([]);
  const [triActuel, setTriActuel] = useState({ colonne: 'createdAt', ordre: 'desc' });
  const [filtreStatut, setFiltreStatut] = useState('');
  const [filtreCategorie, setFiltreCategorie] = useState('');

  const gererTri = (colonne) => {
    if (triActuel.colonne === colonne) {
      setTriActuel({ colonne, ordre: triActuel.ordre === 'asc' ? 'desc' : 'asc' });
    } else {
      setTriActuel({ colonne, ordre: 'asc' });
    }
  };

  const gererClicLigne = (lot) => {
    if (surVisualisation) {
      surVisualisation(lot);
    } else {
      navigateur(`/lots/${lot.id}`);
    }
  };

  const gererSelectionTotale = (coché) => {
    if (coché) {
      setLignesSelectionnees(listeLots.map(l => l.id));
    } else {
      setLignesSelectionnees([]);
    }
  };

  const gererSelectionLigne = (idLot, coché) => {
    if (coché) {
      setLignesSelectionnees([...lignesSelectionnees, idLot]);
    } else {
      setLignesSelectionnees(lignesSelectionnees.filter(id => id !== idLot));
    }
  };

  const gererSuppressionSelectionnee = () => {
    if (window.confirm(`Подтвердите удаление выбранных лотов (${lignesSelectionnees.length})?`)) {
      lignesSelectionnees.forEach(id => {
        const lot = listeLots.find(l => l.id === id);
        if (lot && surSuppression) {
          surSuppression(lot);
        }
      });
      setLignesSelectionnees([]);
    }
  };

  const obtenirBadgeStatut = (statut) => {
    const configurationStatut = {
      draft: { libelle: 'Черновик', statutBadge: 'normal' },
      active: { libelle: 'Активный', statutBadge: 'success' },
      pending: { libelle: 'Ожидание', statutBadge: 'warning' },
      completed: { libelle: 'Завершен', statutBadge: 'system' },
      cancelled: { libelle: 'Отменен', statutBadge: 'alert' },
      archived: { libelle: 'Архив', statutBadge: 'secondary' },
    };

    const config = configurationStatut[statut] || { libelle: statut, statutBadge: 'normal' };

    return (
      <Badge
        label={config.libelle}
        status={config.statutBadge}
        size="s"
        minified
      />
    );
  };

  const obtenirTagCategorie = (categorie) => {
    const configurationCategorie = {
      real_estate: { libelle: 'Недвижимость', couleur: 'primary' },
      vehicles: { libelle: 'Транспорт', couleur: 'success' },
      electronics: { libelle: 'Техника', couleur: 'warning' },
      art: { libelle: 'Искусство', couleur: 'alert' },
      jewelry: { libelle: 'Ювелирные', couleur: 'secondary' },
      other: { libelle: 'Другое', couleur: 'normal' },
    };

    const config = configurationCategorie[categorie] || { libelle: categorie, couleur: 'normal' };

    return (
      <Tag
        label={config.libelle}
        mode={config.couleur}
        size="s"
      />
    );
  };

  const formaterDate = (chaineDate) => {
    if (!chaineDate) return '-';
    const dateObj = new Date(chaineDate);
    return dateObj.toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const formaterDateHeure = (chaineDate) => {
    if (!chaineDate) return '-';
    const dateObj = new Date(chaineDate);
    return dateObj.toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formaterPrix = (prix) => {
    if (!prix && prix !== 0) return '-';
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(prix);
  };

  const obtenirTempsRestant = (dateFin) => {
    if (!dateFin) return null;
    const maintenant = new Date();
    const fin = new Date(dateFin);
    const difference = fin.getTime() - maintenant.getTime();

    if (difference <= 0) return 'Завершен';

    const jours = Math.floor(difference / (1000 * 60 * 60 * 24));
    const heures = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

    if (jours > 0) return `${jours}д ${heures}ч`;
    if (heures > 0) return `${heures}ч ${minutes}м`;
    return `${minutes}м`;
  };

  const obtenirPourcentageProgression = (prixActuel, prixDepart, prixReserve) => {
    if (!prixActuel || !prixDepart) return 0;
    const prixMaximum = prixReserve || prixDepart * 3;
    return Math.min(100, Math.round(((prixActuel - prixDepart) / (prixMaximum - prixDepart)) * 100));
  };

  const colonnesTableau = [
    {
      titre: (
        <div className={cnListeLots('SelectionTotale')}>
          <Switch
            size="s"
            checked={lignesSelectionnees.length === listeLots.length && listeLots.length > 0}
            onChange={gererSelectionTotale}
            disabled={listeLots.length === 0}
          />
        </div>
      ),
      accesseur: 'selection',
      largeur: 50,
      rendu: (ligne) => (
        <Switch
          size="s"
          checked={lignesSelectionnees.includes(ligne.id)}
          onChange={({ checked }) => gererSelectionLigne(ligne.id, checked)}
        />
      ),
    },
    {
      titre: 'Идентификатор',
      accesseur: 'id',
      triable: true,
      largeur: 80,
      rendu: (ligne) => (
        <Text size="s" view="secondary">
          #{ligne.id}
        </Text>
      ),
    },
    {
      titre: 'Информация о лоте',
      accesseur: 'titre',
      triable: true,
      largeurMin: 250,
      rendu: (ligne) => (
        <div className={cnListeLots('CelluleLot')}>
          <div className={cnListeLots('ImageLot')}>
            {ligne.image ? (
              <img
                src={ligne.image}
                alt={ligne.titre}
                style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 4 }}
              />
            ) : (
              <div className={cnListeLots('PlaceholderImage')}>
                <IconBag size="s" />
              </div>
            )}
          </div>
          <div className={cnListeLots('InfoLot')}>
            <Text size="s" weight="semibold" style={{ marginBottom: 4 }}>
              {ligne.titre}
            </Text>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {obtenirTagCategorie(ligne.categorie)}
              {ligne.client && (
                <Badge
                  label={`Клиент: ${ligne.client.nom}`}
                  size="xs"
                  status="system"
                  minified
                />
              )}
            </div>
            {ligne.description && (
              <Tooltip content={ligne.description}>
                <Text size="xs" view="secondary" style={{
                  marginTop: 4,
                  maxWidth: 200,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  cursor: 'help'
                }}>
                  {ligne.description}
                </Text>
              </Tooltip>
            )}
          </div>
        </div>
      ),
    },
    {
      titre: 'Статус',
      accesseur: 'statut',
      triable: true,
      largeur: 140,
      rendu: (ligne) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {obtenirBadgeStatut(ligne.statut)}
          {surChangementStatut && ligne.statut !== 'completed' && ligne.statut !== 'cancelled' && (
            <Switch
              size="s"
              checked={ligne.statut === 'active'}
              onChange={() => surChangementStatut(ligne)}
            />
          )}
        </div>
      ),
    },
    {
      titre: 'Финансовые показатели',
      accesseur: 'prix',
      largeur: 200,
      rendu: (ligne) => (
        <div className={cnListeLots('CellulePrix')}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 4 }}>
            <IconRouble size="xs" />
            <Text size="s" weight="semibold">
              {formaterPrix(ligne.prixActuel || ligne.prixDepart)}
            </Text>
            {ligne.prixActuel > ligne.prixDepart && (
              <Badge
                label={`+${formaterPrix(ligne.prixActuel - ligne.prixDepart)}`}
                size="xs"
                status="success"
                minified
              />
            )}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Text size="xs" view="secondary">
              Начальная: {formaterPrix(ligne.prixDepart)}
            </Text>
            {ligne.prixReserve && (
              <Text size="xs" view="secondary">
                Резерв: {formaterPrix(ligne.prixReserve)}
              </Text>
            )}
          </div>
          {(ligne.prixActuel && ligne.prixDepart) && (
            <Progress
              value={obtenirPourcentageProgression(ligne.prixActuel, ligne.prixDepart, ligne.prixReserve)}
              size="xs"
              style={{ marginTop: 8 }}
            />
          )}
        </div>
      ),
    },
    {
      titre: 'Временные показатели',
      accesseur: 'chronometre',
      largeur: 120,
      rendu: (ligne) => (
        <div className={cnListeLots('CelluleTemps')}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <IconClock size="xs" />
            <Text size="s" weight={ligne.statut === 'active' ? 'semibold' : 'normal'}>
              {obtenirTempsRestant(ligne.dateFin) || '-'}
            </Text>
          </div>
          <Text size="xs" view="secondary" style={{ marginTop: 4 }}>
            До: {formaterDateHeure(ligne.dateFin)}
          </Text>
        </div>
      ),
    },
    {
      titre: 'Активность',
      accesseur: 'statistiques',
      largeur: 140,
      rendu: (ligne) => (
        <div className={cnListeLots('CelluleStats')}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 4 }}>
            <IconUsers size="xs" />
            <Text size="s">
              {ligne.nombreEnchères || 0} ставок
            </Text>
          </div>
          <Text size="xs" view="secondary">
            Просмотров: {ligne.nombreVues || 0}
          </Text>
          {ligne.enchereGagnante && (
            <Badge
              label={`Победитель: #${ligne.enchereGagnante.utilisateurId}`}
              size="xs"
              status="success"
              style={{ marginTop: 4 }}
            />
          )}
        </div>
      ),
    },
    {
      titre: 'Дата создания',
      accesseur: 'dateCreation',
      triable: true,
      largeur: 140,
      rendu: (ligne) => (
        <Text size="s">
          {formaterDate(ligne.dateCreation)}
        </Text>
      ),
    },
    ...(afficherActions ? [{
      titre: 'Операции',
      accesseur: 'operations',
      largeur: 120,
      rendu: (ligne) => (
        <div className={cnListeLots('BoutonsAction')}>
          {surVisualisation && (
            <Tooltip content="Детальный просмотр">
              <Button
                size="xs"
                view="clear"
                iconLeft={IconEye}
                onClick={(e) => {
                  e.stopPropagation();
                  surVisualisation(ligne);
                }}
              />
            </Tooltip>
          )}
          {surModification && (
            <Tooltip content="Редактировать запись">
              <Button
                size="xs"
                view="clear"
                iconLeft={IconEdit}
                onClick={(e) => {
                  e.stopPropagation();
                  surModification(ligne);
                }}
              />
            </Tooltip>
          )}
          {surSuppression && (
            <Tooltip content="Удалить лот">
              <Button
                size="xs"
                view="clear"
                iconLeft={IconTrash}
                onClick={(e) => {
                  e.stopPropagation();
                  surSuppression(ligne);
                }}
              />
            </Tooltip>
          )}
        </div>
      ),
    }] : []),
  ];

  const lotsTries = [...listeLots]
    .filter(lot => {
      if (filtreStatut && lot.statut !== filtreStatut) return false;
      if (filtreCategorie && lot.categorie !== filtreCategorie) return false;
      return true;
    })
    .sort((a, b) => {
      const valeurA = a[triActuel.colonne];
      const valeurB = b[triActuel.colonne];

      if (valeurA === valeurB) return 0;

      if (triActuel.ordre === 'asc') {
        return valeurA < valeurB ? -1 : 1;
      } else {
        return valeurA > valeurB ? -1 : 1;
      }
    });

  if (chargement && listeLots.length === 0) {
    return (
      <Card verticalSpace="l" horizontalSpace="l" className={classeSupplementaire} style={styleSupplementaire}>
        <div className={cnListeLots('EtatChargement')}>
          <Loader size="m" />
          <Text size="m" view="secondary" style={{ marginTop: 16 }}>
            Загрузка данных лотов...
          </Text>
        </div>
      </Card>
    );
  }

  if (!chargement && listeLots.length === 0) {
    return (
      <Card verticalSpace="l" horizontalSpace="l" className={classeSupplementaire} style={styleSupplementaire}>
        <div className={cnListeLots('EtatVide')}>
          <IconBag size="xl" style={{ opacity: 0.3, marginBottom: 16 }} />
          <Text size="l" view="secondary">
            Лоты не найдены
          </Text>
          <Text size="s" view="secondary" style={{ marginTop: 8, maxWidth: 400 }}>
            Измените параметры поиска или создайте новый лот
          </Text>
        </div>
      </Card>
    );
  }

  const statutsUniques = [...new Set(listeLots.map(lot => lot.statut))];
  const categoriesUniques = [...new Set(listeLots.map(lot => lot.categorie))];

  return (
    <div className={cnListeLots(null, [classeSupplementaire])} style={styleSupplementaire}>
      <Card verticalSpace="m" horizontalSpace="m" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <div>
              <Text size="s" weight="semibold" style={{ marginBottom: 4 }}>
                Всего лотов: {totalElements}
              </Text>
              <Text size="xs" view="secondary">
                Показано: {listeLots.length}
              </Text>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Select
              size="s"
              placeholder="Фильтр по статусу"
              items={statutsUniques.map(statut => ({ label: statut, value: statut }))}
              value={filtreStatut}
              onChange={({ value }) => setFiltreStatut(value)}
              style={{ width: 150 }}
            />
            <Select
              size="s"
              placeholder="Фильтр по категории"
              items={categoriesUniques.map(cat => ({ label: cat, value: cat }))}
              value={filtreCategorie}
              onChange={({ value }) => setFiltreCategorie(value)}
              style={{ width: 150 }}
            />
            <Button
              size="s"
              label="Сбросить фильтры"
              view="clear"
              onClick={() => {
                setFiltreStatut('');
                setFiltreCategorie('');
              }}
            />
          </div>
        </div>
      </Card>

      {lignesSelectionnees.length > 0 && (
        <Card verticalSpace="s" horizontalSpace="s" className={cnListeLots('BarreSelection')}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Badge
                label={lignesSelectionnees.length.toString()}
                status="system"
                size="s"
              />
              <Text size="s">
                Выбрано лотов: {lignesSelectionnees.length}
              </Text>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button
                size="xs"
                label="Активировать выбранные"
                view="secondary"
                onClick={() => {
                  lignesSelectionnees.forEach(id => {
                    const lot = listeLots.find(l => l.id === id);
                    if (lot && surChangementStatut && lot.statut !== 'active') {
                      surChangementStatut(lot);
                    }
                  });
                }}
              />
              <Button
                size="xs"
                label="Удалить выбранные"
                view="secondary"
                iconLeft={IconTrash}
                onClick={gererSuppressionSelectionnee}
              />
              <Button
                size="xs"
                label="Снять выделение"
                view="clear"
                onClick={() => setLignesSelectionnees([])}
              />
            </div>
          </div>
        </Card>
      )}

      <div className={cnListeLots('ConteneurTableau')}>
        <Table
          columns={colonnesTableau.map(col => ({
            ...col,
            title: col.triable ? (
              <Button
                size="xs"
                view="clear"
                label={col.titre}
                onClick={() => col.triable && gererTri(col.accesseur)}
                iconRight={triActuel.colonne === col.accesseur ?
                  (triActuel.ordre === 'asc' ? IconSortUp : IconSortDown) :
                  IconSort
                }
                style={{ fontWeight: 'normal' }}
              />
            ) : col.titre,
          }))}
          rows={lotsTries}
          onRowClick={gererClicLigne}
          size="m"
          zebraStriped="odd"
          borderBetweenColumns
          borderBetweenRows
          verticalAlign="center"
          className={cnListeLots('TableauPrincipal')}
          style={{ cursor: 'pointer' }}
        />
      </div>

      {chargement && listeLots.length > 0 && (
        <div className={cnListeLots('SuperpositionChargement')}>
          <Loader size="m" />
        </div>
      )}

      {totalElements > limiteParPage && (
        <div className={cnListeLots('SectionPagination')}>
          <div className={cnListeLots('InfoPagination')}>
            <Text size="s" view="secondary">
              Показано {((pageCourante - 1) * limiteParPage) + 1}-{Math.min(pageCourante * limiteParPage, totalElements)} из {totalElements} лотов
            </Text>
          </div>
          <Pagination
            currentPage={pageCourante}
            totalPages={Math.ceil(totalElements / limiteParPage)}
            onChange={surChangementPage}
            size="s"
          />
        </div>
      )}
    </div>
  );
};

export default LotList;