// src/components/Layout/Sidebar.jsx
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Sidebar as ConstaSidebar,
  Button,
  Text,
  IconHamburger,
  IconClose,
  IconBag,
  IconUser,
  IconChart,
  IconSetting,
  IconFile,
  IconHome,
  IconHelpCircle,
  Badge,
  Avatar,
} from '@consta/uikit/';
import { cn } from '@consta/uikit/__internal__/cn';

const cnBarreLaterale = cn('BarreLaterale');

const Sidebar = ({
  estOuverte,
  surFermeture,
  classeSupplementaire,
  styleSupplementaire,
}) => {
  const navigateur = useNavigate();
  const emplacement = useLocation();
  const [groupesDeveloppes, setGroupesDeveloppes] = useState({});

  const elementsMenu = [
    {
      id: 'tableau-de-bord',
      libelle: 'Панель управления',
      icone: IconHome,
      chemin: '/tableau-de-bord',
      badge: null,
      couleur: '#3b82f6'
    },
    {
      id: 'gestion-clients',
      libelle: 'Управление клиентами',
      icone: IconUser,
      elements: [
        { id: 'clients', libelle: '👥 Клиенты', chemin: '/clients', badge: '12' },
        { id: 'prospects', libelle: '🎯 Лиды', chemin: '/prospects', badge: '5' },
        { id: 'contacts', libelle: '📇 Контакты', chemin: '/contacts' },
        { id: 'segments', libelle: '🏷️ Сегменты', chemin: '/segments' },
      ],
      couleur: '#10b981'
    },
    {
      id: 'catalogue-lots',
      libelle: 'Каталог лотов',
      icone: IconBag,
      elements: [
        { id: 'lots', libelle: '📦 Лоты', chemin: '/lots', badge: '24' },
        { id: 'encheres', libelle: '💰 Ставки', chemin: '/encheres', badge: '3' },
        { id: 'categories', libelle: '🏷️ Категории', chemin: '/categories' },
        { id: 'fournisseurs', libelle: '🏭 Поставщики', chemin: '/fournisseurs' },
      ],
      couleur: '#f59e0b'
    },
    {
      id: 'commandes',
      libelle: 'Заказы и транзакции',
      icone: IconFile,
      chemin: '/commandes',
      badge: '8',
      couleur: '#8b5cf6'
    },
    {
      id: 'analytique',
      libelle: 'Аналитика',
      icone: IconChart,
      elements: [
        { id: 'rapports', libelle: '📊 Отчеты', chemin: '/rapports' },
        { id: 'statistiques', libelle: '📈 Статистика', chemin: '/statistiques' },
        { id: 'tableaux-personnalises', libelle: '🎨 Дашборды', chemin: '/tableaux-personnalises' },
        { id: 'export', libelle: '📥 Экспорт данных', chemin: '/export' },
      ],
      couleur: '#ec4899'
    },
    {
      id: 'operations',
      libelle: 'Операции',
      icone: 'IconRepeat',
      elements: [
        { id: 'facturation', libelle: '🧾 Счета и оплаты', chemin: '/facturation', badge: '3' },
        { id: 'livraisons', libelle: '🚚 Доставки', chemin: '/livraisons' },
        { id: 'inventaire', libelle: '📋 Инвентаризация', chemin: '/inventaire' },
        { id: 'audit', libelle: '🔍 Аудит', chemin: '/audit' },
      ],
      couleur: '#06b6d4'
    },
    {
      id: 'systeme',
      libelle: 'Система',
      icone: IconSetting,
      elements: [
        { id: 'utilisateurs', libelle: '👥 Пользователи', chemin: '/utilisateurs' },
        { id: 'roles', libelle: '🛡️ Роли и доступы', chemin: '/roles' },
        { id: 'parametres', libelle: '⚙️ Настройки', chemin: '/parametres' },
        { id: 'journaux', libelle: '📋 Логи системы', chemin: '/journaux' },
      ],
      couleur: '#6b7280'
    },
    {
      id: 'support',
      libelle: 'Поддержка',
      icone: IconHelpCircle,
      elements: [
        { id: 'documentation', libelle: '📚 Документация', chemin: '/documentation' },
        { id: 'assistance', libelle: '🛟 Техподдержка', chemin: '/assistance' },
        { id: 'retour', libelle: '💬 Обратная связь', chemin: '/retour' },
        { id: 'formations', libelle: '🎓 Обучение', chemin: '/formations' },
      ],
      couleur: '#6366f1'
    },
  ];

  const estActif = (chemin) => {
    return emplacement.pathname === chemin || emplacement.pathname.startsWith(chemin + '/');
  };

  const basculerGroupe = (idGroupe) => {
    setGroupesDeveloppes(prev => ({
      ...prev,
      [idGroupe]: !prev[idGroupe],
    }));
  };

  const afficherElementMenu = (element) => {
    const aElements = element.elements && element.elements.length > 0;
    const elementActif = element.chemin ? estActif(element.chemin) : false;
    const groupeActif = aElements && element.elements.some(enfant => estActif(enfant.chemin));
    const developpe = groupesDeveloppes[element.id] || groupeActif;

    return (
      <div key={element.id} className={cnBarreLaterale('ElementMenu')}>
        {aElements ? (
          <>
            <Button
              size="m"
              view={groupeActif ? 'primary' : 'clear'}
              label={element.libelle}
              iconLeft={element.icone}
              onClick={() => basculerGroupe(element.id)}
              width="full"
              align="left"
              className={cnBarreLaterale('BoutonMenu', {
                actif: groupeActif,
                developpe: developpe,
              })}
              style={{
                borderLeft: groupeActif ? `4px solid ${element.couleur}` : '4px solid transparent',
              }}
            >
              {element.badge && (
                <Badge
                  label={element.badge}
                  size="s"
                  status="system"
                  style={{ marginLeft: 'auto' }}
                />
              )}
            </Button>

            {developpe && (
              <div className={cnBarreLaterale('SousMenu')}>
                {element.elements.map(enfant => (
                  <Button
                    key={enfant.id}
                    size="s"
                    view={estActif(enfant.chemin) ? 'primary' : 'clear'}
                    label={enfant.libelle}
                    onClick={() => navigateur(enfant.chemin)}
                    width="full"
                    align="left"
                    className={cnBarreLaterale('ElementSousMenu', {
                      actif: estActif(enfant.chemin),
                    })}
                    style={{
                      paddingLeft: '48px',
                      borderLeft: estActif(enfant.chemin) ? `4px solid ${element.couleur}` : '4px solid transparent',
                    }}
                  >
                    {enfant.badge && (
                      <Badge
                        label={enfant.badge}
                        size="xs"
                        status="system"
                        style={{ marginLeft: 'auto' }}
                      />
                    )}
                  </Button>
                ))}
              </div>
            )}
          </>
        ) : (
          <Button
            size="m"
            view={elementActif ? 'primary' : 'clear'}
            label={element.libelle}
            iconLeft={element.icone}
            onClick={() => navigateur(element.chemin)}
            width="full"
            align="left"
            className={cnBarreLaterale('BoutonMenu', {
              actif: elementActif,
            })}
            style={{
              borderLeft: elementActif ? `4px solid ${element.couleur}` : '4px solid transparent',
            }}
          >
            {element.badge && (
              <Badge
                label={element.badge}
                size="s"
                status="system"
                style={{ marginLeft: 'auto' }}
              />
            )}
          </Button>
        )}
      </div>
    );
  };

  const afficherBarreReduite = () => (
    <div className={cnBarreLaterale('Reduite')}>
      <div className={cnBarreLaterale('EnTeteReduite')}>
        <div className={cnBarreLaterale('LogoReduit')}>
          <div style={{
            width: '32px',
            height: '32px',
            backgroundColor: '#3b82f6',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '14px',
            fontWeight: 'bold'
          }}>
            DHD
          </div>
        </div>
      </div>

      <div className={cnBarreLaterale('MenuReduit')}>
        {elementsMenu.map(element => {
          const elementActif = element.chemin ? estActif(element.chemin) : false;
          const groupeActif = element.elements && element.elements.some(enfant => estActif(enfant.chemin));

          return (
            <Button
              key={element.id}
              size="m"
              view={elementActif || groupeActif ? 'primary' : 'clear'}
              iconLeft={element.icone}
              onClick={() => element.chemin ? navigateur(element.chemin) : {}}
              onlyIcon
              className={cnBarreLaterale('BoutonReduit', {
                actif: elementActif || groupeActif,
              })}
              title={element.libelle}
            />
          );
        })}
      </div>

      <div className={cnBarreLaterale('PiedReduit')}>
        <Button
          size="m"
          view="clear"
          iconLeft={IconHelpCircle}
          onClick={() => navigateur('/assistance')}
          onlyIcon
          title="Поддержка"
        />
      </div>
    </div>
  );

  if (!estOuverte) {
    return afficherBarreReduite();
  }

  return (
    <ConstaSidebar
      isOpen={estOuverte}
      onClickOutside={surFermeture}
      className={cnBarreLaterale(null, [classeSupplementaire])}
      style={styleSupplementaire}
    >
      <div className={cnBarreLaterale('Contenu')}>
        {/* En-tête */}
        <div className={cnBarreLaterale('EnTete')}>
          <div className={cnBarreLaterale('Logo')}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                backgroundColor: '#3b82f6',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '18px',
                fontWeight: 'bold'
              }}>
                🏢
              </div>
              <div>
                <Text size="l" weight="bold" view="primary">
                  DHD Система
                </Text>
                <Text size="xs" view="secondary">
                  Управление закупками
                </Text>
              </div>
            </div>
          </div>
          <Button
            view="clear"
            iconLeft={IconClose}
            onClick={surFermeture}
            onlyIcon
            className={cnBarreLaterale('BoutonFermer')}
            title="Скрыть меню"
          />
        </div>

        {/* Statistiques rapides */}
        <div className={cnBarreLaterale('Statistiques')}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '12px 16px',
            backgroundColor: '#f8fafc',
            borderRadius: '8px',
            marginBottom: '16px'
          }}>
            <div>
              <Text size="xs" view="secondary">Всего клиентов</Text>
              <Text size="l" weight="bold" style={{ color: '#3b82f6' }}>156</Text>
            </div>
            <div>
              <Text size="xs" view="secondary">Активных лотов</Text>
              <Text size="l" weight="bold" style={{ color: '#10b981' }}>24</Text>
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className={cnBarreLaterale('Menu')}>
          {elementsMenu.map(afficherElementMenu)}
        </div>

        {/* Pied de page */}
        <div className={cnBarreLaterale('Pied')}>
          <div className={cnBarreLaterale('InfoUtilisateur')}>
            <Avatar
              name="Администратор"
              size="s"
              form="round"
            />
            <div style={{ marginLeft: 12 }}>
              <Text size="s" weight="semibold">
                Александр Иванов
              </Text>
              <Text size="xs" view="secondary">
                🟢 Онлайн
              </Text>
            </div>
          </div>

          <div className={cnBarreLaterale('ActionsPied')}>
            <Button
              size="xs"
              view="clear"
              iconLeft={IconSetting}
              onClick={() => navigateur('/parametres')}
              onlyIcon
              title="Настройки"
            />
            <Button
              size="xs"
              view="clear"
              iconLeft={IconHelpCircle}
              onClick={() => navigateur('/assistance')}
              onlyIcon
              title="Помощь"
            />
            <div style={{
              fontSize: '11px',
              color: '#9ca3af',
              marginTop: '8px',
              textAlign: 'center'
            }}>
              Версия 2.4.1
            </div>
          </div>
        </div>
      </div>
    </ConstaSidebar>
  );
};

export default Sidebar;