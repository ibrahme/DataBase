// src/components/Common/ModalForm.jsx
import React, { useState, useEffect } from 'react';
import {
  Modal,
  Button,
  Text,
  Card,
  Loader,
  Notification,
  IconClose,
  IconCheck,
  IconWarning,
} from '@consta/uikit/';
import { cn } from '@consta/uikit/__internal__/cn';

const cnFormulaireModal = cn('FormulaireModal');

const ModalForm = ({
  estOuvert,
  surFermeture,
  surSoumission,
  titre,
  sousTitre,
  donneesInitiales = {},
  enfants,
  libelleSoumission = 'Сохранить',
  libelleAnnulation = 'Отмена',
  chargement = false,
  messageSucces,
  messageErreur,
  taille = 'm', // 'petite' | 'moyenne' | 'large' | 'pleine'
  afficherBoutonFermeture = true,
  fermetureSurFond = true,
  fermetureSurEchap = true,
  classeSupplementaire,
  styleSupplementaire,
}) => {
  const [donneesFormulaire, setDonneesFormulaire] = useState(donneesInitiales);
  const [notification, setNotification] = useState(null);
  const [erreurs, setErreurs] = useState({});

  useEffect(() => {
    setDonneesFormulaire(donneesInitiales);
    setErreurs({});
    setNotification(null);
  }, [donneesInitiales, estOuvert]);

  const gererFermeture = () => {
    if (!chargement) {
      surFermeture();
    }
  };

  const gererSoumission = async (e) => {
    e.preventDefault();

    try {
      setNotification(null);
      setErreurs({});

      await surSoumission(donneesFormulaire);

      if (messageSucces) {
        setNotification({
          type: 'success',
          message: messageSucces,
        });
      }
    } catch (erreur) {
      console.error('Erreur lors de la soumission du formulaire:', erreur);

      // Traitement des erreurs de validation
      if (erreur.data?.erreurs) {
        setErreurs(erreur.data.erreurs);
      }

      setNotification({
        type: 'error',
        message: messageErreur || erreur.message || 'Произошла ошибка при сохранении',
      });
    }
  };

  const gererModification = (cle, valeur) => {
    setDonneesFormulaire(prev => ({ ...prev, [cle]: valeur }));

    // Efface l'erreur pour ce champ lors de la modification
    if (erreurs[cle]) {
      setErreurs(prev => {
        const nouvellesErreurs = { ...prev };
        delete nouvellesErreurs[cle];
        return nouvellesErreurs;
      });
    }
  };

  const afficherEnfants = () => {
    if (typeof enfants === 'function') {
      return enfants({
        donneesFormulaire,
        surModification: gererModification,
        erreurs,
        chargement,
      });
    }

    return React.Children.map(enfants, enfant => {
      if (React.isValidElement(enfant)) {
        // Clone l'élément et ajoute les propriétés
        return React.cloneElement(enfant, {
          donneesFormulaire,
          surModification: gererModification,
          erreurs,
          chargement,
        });
      }
      return enfant;
    });
  };

  const obtenirLargeurModal = () => {
    const tailles = {
      petite: '400px',
      moyenne: '600px',
      large: '800px',
      pleine: '95%',
    };
    return tailles[taille] || tailles.moyenne;
  };

  return (
    <Modal
      isOpen={estOuvert}
      hasOverlay
      onClickOutside={fermetureSurFond ? gererFermeture : undefined}
      onEsc={fermetureSurEchap ? gererFermeture : undefined}
      className={cnFormulaireModal(null, [classeSupplementaire])}
      style={{
        width: obtenirLargeurModal(),
        maxWidth: '95%',
        maxHeight: '90vh',
        animation: 'apparitionModal 0.3s ease-out',
        ...styleSupplementaire,
      }}
    >
      <Card
        verticalSpace="xl"
        horizontalSpace="xl"
        className={cnFormulaireModal('Carte')}
        form="round"
        shadow={true}
      >
        {/* En-tête */}
        <div className={cnFormulaireModal('EnTete')}>
          <div className={cnFormulaireModal('ConteneurTitre')}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px' }}>
              <Text size="2xl" weight="bold" style={{ color: '#111827' }}>
                {titre}
              </Text>
              {chargement && (
                <Loader size="xs" />
              )}
            </div>
            {sousTitre && (
              <Text size="s" view="secondary" style={{ lineHeight: '1.4' }}>
                {sousTitre}
              </Text>
            )}
          </div>

          {afficherBoutonFermeture && (
            <Button
              size="s"
              view="clear"
              iconLeft={IconClose}
              onClick={gererFermeture}
              disabled={chargement}
              style={{ marginLeft: 'auto' }}
              title="Закрыть"
            />
          )}
        </div>

        {/* Notifications */}
        {notification && (
          <div className={cnFormulaireModal('SectionNotification')}>
            <Notification
              icon={notification.type === 'success' ? IconCheck : IconWarning}
              title={notification.type === 'success' ? '✅ Успешно' : '❌ Ошибка'}
              status={notification.type}
              onClose={() => setNotification(null)}
              style={{ marginBottom: '16px' }}
            >
              <Text size="s">{notification.message}</Text>
            </Notification>
          </div>
        )}

        {/* Affichage des erreurs globales */}
        {Object.keys(erreurs).length > 0 && (
          <div className={cnFormulaireModal('SectionErreurs')}>
            <Card verticalSpace="s" horizontalSpace="s" style={{ backgroundColor: '#fef2f2' }}>
              <Text size="s" view="alert" weight="semibold" style={{ marginBottom: '8px' }}>
                ⚠️ Требуется исправление
              </Text>
              <ul style={{ margin: 0, paddingLeft: '20px' }}>
                {Object.entries(erreurs).map(([cle, message]) => (
                  <li key={cle}>
                    <Text size="xs" view="alert">{message}</Text>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        )}

        {/* Formulaire */}
        <form onSubmit={gererSoumission} className={cnFormulaireModal('Formulaire')}>
          <div className={cnFormulaireModal('Contenu')}>
            {chargement && (
              <div className={cnFormulaireModal('SuperpositionChargement')}>
                <Loader size="m" />
                <Text view="secondary" style={{ marginTop: '16px' }}>
                  Обработка данных...
                </Text>
              </div>
            )}

            <div className={cnFormulaireModal('ContenuPrincipal')}>
              {afficherEnfants()}
            </div>
          </div>

          {/* Pied de page avec boutons */}
          {!chargement && (
            <div className={cnFormulaireModal('Pied')}>
              <div className={cnFormulaireModal('ActionsPied')}>
                <Button
                  type="button"
                  label={libelleAnnulation}
                  view="secondary"
                  onClick={gererFermeture}
                  disabled={chargement}
                  size="m"
                />
                <Button
                  type="submit"
                  label={libelleSoumission}
                  loading={chargement}
                  disabled={chargement}
                  size="m"
                  style={{ minWidth: '120px' }}
                />
              </div>
              <div className={cnFormulaireModal('InfoPied')}>
                <Text size="xxs" view="secondary">
                  * Поля, отмеченные звездочкой, обязательны для заполнения
                </Text>
              </div>
            </div>
          )}
        </form>
      </Card>
    </Modal>
  );
};

// Composant auxiliaire pour regrouper les champs de formulaire
export const ChampFormulaire = ({
  libelle,
  enfants,
  erreur,
  requis = false,
  classeSupplementaire,
  styleSupplementaire
}) => (
  <div className={cnFormulaireModal('Champ', [classeSupplementaire])} style={styleSupplementaire}>
    {libelle && (
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
        <Text
          size="s"
          view={erreur ? 'alert' : 'secondary'}
          weight="500"
        >
          {libelle}
          {requis && <span style={{ color: 'var(--color-bg-alert)', marginLeft: '4px' }}>*</span>}
        </Text>
        {erreur && (
          <Text size="xs" view="alert">
            ⚠️
          </Text>
        )}
      </div>
    )}
    <div className={cnFormulaireModal('ContenuChamp')}>
      {enfants}
    </div>
    {erreur && (
      <Text size="xs" view="alert" style={{ marginTop: '6px', display: 'flex', alignItems: 'center', gap: '4px' }}>
        <span>⚠️</span>
        {erreur}
      </Text>
    )}
  </div>
);

// Composant auxiliaire pour les sections de formulaire
export const SectionFormulaire = ({
  titre,
  enfants,
  description,
  classeSupplementaire,
  styleSupplementaire
}) => (
  <div className={cnFormulaireModal('Section', [classeSupplementaire])} style={styleSupplementaire}>
    {titre && (
      <div className={cnFormulaireModal('EnTeteSection')}>
        <Text size="m" weight="semibold" style={{ color: '#111827', marginBottom: '4px' }}>
          {titre}
        </Text>
        {description && (
          <Text size="xs" view="secondary" style={{ lineHeight: '1.4' }}>
            {description}
          </Text>
        )}
      </div>
    )}
    <div className={cnFormulaireModal('ContenuSection')}>
      {enfants}
    </div>
  </div>
);

// Composant auxiliaire pour la disposition en grille
export const GrilleFormulaire = ({
  colonnes = 2,
  enfants,
  espacement = '16px',
  classeSupplementaire,
  styleSupplementaire
}) => (
  <div
    className={cnFormulaireModal('Grille', [classeSupplementaire])}
    style={{
      display: 'grid',
      gridTemplateColumns: `repeat(${colonnes}, 1fr)`,
      gap: espacement,
      ...styleSupplementaire
    }}
  >
    {enfants}
  </div>
);

// Ajouter les animations
const ajouterStylesAnimation = () => {
  const elementStyle = document.createElement('style');
  elementStyle.textContent = `
    @keyframes apparitionModal {
      from {
        opacity: 0;
        transform: translateY(-20px) scale(0.95);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    .modal-overlay {
      backdrop-filter: blur(4px);
      background-color: rgba(0, 0, 0, 0.5);
    }

    .champ-formulaire:focus-within {
      outline: none;
    }

    .notification-success {
      border-left: 4px solid #10b981;
    }

    .notification-error {
      border-left: 4px solid #ef4444;
    }
  `;
  document.head.appendChild(elementStyle);
};

if (typeof window !== 'undefined') {
  ajouterStylesAnimation();
}

export default ModalForm;