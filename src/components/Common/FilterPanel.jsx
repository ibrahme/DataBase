// src/components/Common/FilterPanel.jsx
import React from 'react';
import {
  Card,
  Button,
  Text,
  TextField,
  Select,
  DatePicker,
  NumberField,
  Switch,
  Badge,
  IconClose,
  IconFilter,
  IconSearch,
  IconCalendar,
  IconDollar,
  IconUser,
} from '@consta/uikit/';
import { cn } from '@consta/uikit/__internal__/cn';

const cnPanneauFiltres = cn('PanneauFiltres');

const FilterPanel = ({
  filtres = {},
  surChangementFiltres,
  surReinitialisation,
  configurationFiltres = [],
  titre = 'Фильтры и поиск',
  reduisible = true,
  reduitParDefaut = false,
  classeSupplementaire,
  styleSupplementaire,
}) => {
  const [estReduit, setEstReduit] = React.useState(reduitParDefaut);
  const [filtresLocaux, setFiltresLocaux] = React.useState(filtres);

  React.useEffect(() => {
    setFiltresLocaux(filtres);
  }, [filtres]);

  const gererModification = (cle, valeur) => {
    const nouveauxFiltres = { ...filtresLocaux, [cle]: valeur };
    setFiltresLocaux(nouveauxFiltres);
    // Pour application instantanée, décommentez :
    // surChangementFiltres(nouveauxFiltres);
  };

  const gererApplication = () => {
    surChangementFiltres(filtresLocaux);
  };

  const gererReinitialisation = () => {
    const filtresReinitialises = {};
    configurationFiltres.forEach(config => {
      filtresReinitialises[config.cle] = config.valeurParDefaut || '';
    });
    setFiltresLocaux(filtresReinitialises);
    surChangementFiltres(filtresReinitialises);
    if (surReinitialisation) surReinitialisation();
  };

  const afficherChampFiltre = (config) => {
    const { type, cle, libelle, indication, options = [], ...proprietes } = config;
    const valeur = filtresLocaux[cle] || '';

    switch (type) {
      case 'texte':
        return (
          <div key={cle} className={cnPanneauFiltres('ChampConteneur')}>
            <div className={cnPanneauFiltres('LibelleChamp')}>
              <IconSearch size="xs" style={{ marginRight: '6px' }} />
              <Text size="s" view="secondary">
                {libelle}
              </Text>
            </div>
            <TextField
              placeholder={indication || libelle}
              value={valeur}
              onChange={({ value }) => gererModification(cle, value)}
              width="full"
              size="s"
              {...proprietes}
            />
          </div>
        );

      case 'nombre':
        return (
          <div key={cle} className={cnPanneauFiltres('ChampConteneur')}>
            <div className={cnPanneauFiltres('LibelleChamp')}>
              <IconDollar size="xs" style={{ marginRight: '6px' }} />
              <Text size="s" view="secondary">
                {libelle}
              </Text>
            </div>
            <NumberField
              placeholder={indication || libelle}
              value={valeur}
              onChange={({ value }) => gererModification(cle, value)}
              width="full"
              size="s"
              {...proprietes}
            />
          </div>
        );

      case 'selection':
        return (
          <div key={cle} className={cnPanneauFiltres('ChampConteneur')}>
            <div className={cnPanneauFiltres('LibelleChamp')}>
              <IconUser size="xs" style={{ marginRight: '6px' }} />
              <Text size="s" view="secondary">
                {libelle}
              </Text>
            </div>
            <Select
              placeholder={indication || libelle}
              items={options}
              value={options.find(opt => opt.valeur === valeur) || null}
              onChange={({ valeur: val }) => gererModification(cle, val?.valeur || '')}
              width="full"
              size="s"
              {...proprietes}
            />
          </div>
        );

      case 'date':
        return (
          <div key={cle} className={cnPanneauFiltres('ChampConteneur')}>
            <div className={cnPanneauFiltres('LibelleChamp')}>
              <IconCalendar size="xs" style={{ marginRight: '6px' }} />
              <Text size="s" view="secondary">
                {libelle}
              </Text>
            </div>
            <DatePicker
              value={valeur ? new Date(valeur) : null}
              onChange={({ valeur: val }) => gererModification(cle, val)}
              width="full"
              size="s"
              {...proprietes}
            />
          </div>
        );

      case 'interrupteur':
        return (
          <div key={cle} className={cnPanneauFiltres('ConteneurInterrupteur')}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Switch
                checked={!!valeur}
                onChange={({ checked }) => gererModification(cle, checked)}
                size="m"
                {...proprietes}
              />
              <Text size="s" view="secondary">
                {libelle}
              </Text>
            </div>
          </div>
        );

      case 'plage':
        return (
          <div key={cle} className={cnPanneauFiltres('ConteneurPlage')}>
            <div className={cnPanneauFiltres('LibelleChamp')}>
              <IconDollar size="xs" style={{ marginRight: '6px' }} />
              <Text size="s" view="secondary">
                {libelle}
              </Text>
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <NumberField
                placeholder="Минимум"
                value={valeur?.depuis || ''}
                onChange={({ valeur: val }) =>
                  gererModification(cle, { ...valeur, depuis: val })
                }
                width="full"
                size="s"
                {...proprietes}
              />
              <Text size="s" view="secondary" style={{ minWidth: '20px', textAlign: 'center' }}>
                —
              </Text>
              <NumberField
                placeholder="Максимум"
                value={valeur?.jusqu_a || ''}
                onChange={({ valeur: val }) =>
                  gererModification(cle, { ...valeur, jusqu_a: val })
                }
                width="full"
                size="s"
                {...proprietes}
              />
            </div>
          </div>
        );

      case 'multi-selection':
        return (
          <div key={cle} className={cnPanneauFiltres('ChampConteneur')}>
            <div className={cnPanneauFiltres('LibelleChamp')}>
              <IconFilter size="xs" style={{ marginRight: '6px' }} />
              <Text size="s" view="secondary">
                {libelle}
              </Text>
            </div>
            <Select
              placeholder={indication || libelle}
              items={options}
              value={options.filter(opt => valeur?.includes(opt.valeur))}
              onChange={({ valeur: val }) => gererModification(cle, val.map(v => v.valeur))}
              width="full"
              size="s"
              multiple
              {...proprietes}
            />
          </div>
        );

      default:
        return null;
    }
  };

  const nombreFiltresActifs = Object.values(filtres).filter(
    valeur => valeur !== '' && valeur !== undefined && valeur !== null &&
             !(typeof valeur === 'object' && Object.keys(valeur).length === 0)
  ).length;

  const obtenirNombreOptionsSelectionnees = () => {
    let total = 0;
    Object.entries(filtres).forEach(([cle, valeur]) => {
      const config = configurationFiltres.find(c => c.cle === cle);
      if (config && config.type === 'multi-selection' && Array.isArray(valeur)) {
        total += valeur.length;
      }
    });
    return total;
  };

  const nombreTotalActifs = nombreFiltresActifs + obtenirNombreOptionsSelectionnees();

  return (
    <Card
      verticalSpace="m"
      horizontalSpace="m"
      className={cnPanneauFiltres({ reduit: estReduit }, [classeSupplementaire])}
      style={styleSupplementaire}
      shadow={true}
      border={true}
      style={{ borderColor: '#e5e7eb' }}
    >
      <div className={cnPanneauFiltres('EnTete')}>
        <div className={cnPanneauFiltres('ConteneurTitre')}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '32px',
              height: '32px',
              backgroundColor: '#3b82f6',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <IconFilter size="s" style={{ color: 'white' }} />
            </div>
            <div>
              <Text size="m" weight="semibold" style={{ color: '#111827' }}>
                {titre}
              </Text>
              <Text size="xs" view="secondary">
                Уточните параметры поиска
              </Text>
            </div>
          </div>

          {nombreTotalActifs > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Badge
                label={nombreTotalActifs.toString()}
                size="s"
                status="system"
                style={{ fontWeight: '600' }}
              />
              <Text size="xs" view="secondary">
                активных фильтров
              </Text>
            </div>
          )}
        </div>

        {reduisible && (
          <Button
            size="xs"
            view="clear"
            iconLeft={estReduit ? IconFilter : IconClose}
            onClick={() => setEstReduit(!estReduit)}
            style={{ padding: '8px' }}
            title={estReduit ? 'Показать фильтры' : 'Скрыть фильтры'}
          />
        )}
      </div>

      {!estReduit && (
        <>
          <div className={cnPanneauFiltres('Contenu')}>
            {configurationFiltres.length > 0 ? (
              <div className={cnPanneauFiltres('GrilleFiltres')}>
                {configurationFiltres.map(afficherChampFiltre)}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '20px' }}>
                <IconFilter size="l" style={{ opacity: '0.3', marginBottom: '12px' }} />
                <Text view="secondary" size="s">
                  Фильтры не настроены
                </Text>
                <Text size="xs" view="secondary" style={{ marginTop: '4px' }}>
                  Настройте фильтры в конфигурации компонента
                </Text>
              </div>
            )}
          </div>

          <div className={cnPanneauFiltres('Actions')}>
            <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
              <Button
                size="s"
                label="Сбросить все"
                view="secondary"
                onClick={gererReinitialisation}
                disabled={nombreTotalActifs === 0}
                style={{ flex: 1 }}
              />
              <Button
                size="s"
                label="Применить фильтры"
                onClick={gererApplication}
                style={{ flex: 1, backgroundColor: '#3b82f6', color: 'white' }}
              />
            </div>

            {nombreTotalActifs > 0 && (
              <div className={cnPanneauFiltres('FiltresActifs')}>
                <Text size="xs" view="secondary" style={{ marginBottom: '8px' }}>
                  📋 Активные фильтры:
                </Text>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {Object.entries(filtres).map(([cle, valeur]) => {
                    if (!valeur || valeur === '' ||
                        (typeof valeur === 'object' && Object.keys(valeur).length === 0)) return null;

                    const config = configurationFiltres.find(c => c.cle === cle);
                    if (!config) return null;

                    let texteAffiche = '';

                    if (config.type === 'plage' && valeur.depuis && valeur.jusqu_a) {
                      texteAffiche = `${config.libelle}: ${valeur.depuis} - ${valeur.jusqu_a}`;
                    } else if (config.type === 'multi-selection' && Array.isArray(valeur)) {
                      texteAffiche = `${config.libelle}: ${valeur.length} выбрано`;
                    } else if (config.type === 'selection') {
                      const option = config.options?.find(opt => opt.valeur === valeur);
                      texteAffiche = `${config.libelle}: ${option?.libelle || valeur}`;
                    } else if (config.type === 'interrupteur') {
                      texteAffiche = `${config.libelle}: ${valeur ? 'Да' : 'Нет'}`;
                    } else {
                      texteAffiche = `${config.libelle}: ${valeur}`;
                    }

                    return (
                      <Badge
                        key={cle}
                        label={texteAffiche}
                        size="xs"
                        status="normal"
                        style={{
                          backgroundColor: '#f3f4f6',
                          color: '#374151',
                          padding: '4px 10px'
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </Card>
  );
};

export default FilterPanel;