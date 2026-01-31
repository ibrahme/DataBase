// src/components/Layout/Header.jsx
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Header as ConstaHeader,
  Button,
  Text,
  Avatar,
  Popover,
  List,
  Badge,
  IconBell,
  IconSearch,
  IconSun,
  IconMoon,
  IconUser,
  IconSettings,
  IconLogout,
  IconHamburger,
  Card,
} from '@consta/uikit/';
import { cn } from '@consta/uikit/__internal__/cn';
import { IconHelpCircle, IconClose } from '@consta/icons';

const cnEntete = cn('Entete');

const Header = ({
  surClicMenu,
  barreLateraleOuverte,
  classeSupplementaire,
  styleSupplementaire,
}) => {
  const navigateur = useNavigate();
  const emplacement = useLocation();
  const [menuUtilisateurOuvert, setMenuUtilisateurOuvert] = useState(false);
  const [notificationsOuvertes, setNotificationsOuvertes] = useState(false);
  const [modeSombre, setModeSombre] = useState(false);
  const [rechercheOuverte, setRechercheOuverte] = useState(false);
  const [valeurRecherche, setValeurRecherche] = useState('');

  const utilisateurCourant = {
    nom: 'Александр Иванов',
    email: 'admin@example.com',
    role: 'Администратор',
    avatar: null,
  };

  const listeNotifications = [
    { id: 1, titre: 'Новый заказ', description: 'Клиент оформил заказ #12345', temps: '5 мин назад', nonLu: true },
    { id: 2, titre: 'Обновление системы', description: 'Запланировано обновление на 02.02.2024', temps: '2 часа назад', nonLu: true },
    { id: 3, titre: 'Новый отзыв', description: 'Оставлен отзыв о товаре "Смартфон"', temps: 'Вчера', nonLu: false },
    { id: 4, titre: 'Завершен аудит', description: 'Аудит безопасности успешно завершен', temps: '2 дня назад', nonLu: false },
    { id: 5, titre: 'Новый клиент', description: 'Зарегистрирован новый клиент ООО "Солнце"', temps: '3 дня назад', nonLu: false },
  ];

  const nombreNonLus = listeNotifications.filter(n => n.nonLu).length;

  const elementsMenuUtilisateur = [
    {
      libelle: 'Мой профиль',
      icone: IconUser,
      action: () => {
        navigateur('/profile');
        setMenuUtilisateurOuvert(false);
      },
    },
    {
      libelle: 'Настройки системы',
      icone: IconSettings,
      action: () => {
        navigateur('/settings');
        setMenuUtilisateurOuvert(false);
      },
    },
    {
      libelle: 'Документация',
      icone: IconHelpCircle,
      action: () => {
        window.open('/help', '_blank');
        setMenuUtilisateurOuvert(false);
      },
    },
    {
      libelle: modeSombre ? 'Светлая тема' : 'Темная тема',
      icone: modeSombre ? IconSun : IconMoon,
      action: () => {
        setModeSombre(!modeSombre);
        setMenuUtilisateurOuvert(false);
      },
    },
    {
      libelle: 'Выйти из системы',
      icone: IconLogout,
      action: () => {
        localStorage.removeItem('jeton_auth');
        navigateur('/connexion');
        setMenuUtilisateurOuvert(false);
      },
    },
  ];

  const gererRecherche = (e) => {
    e.preventDefault();
    if (valeurRecherche.trim()) {
      navigateur(`/recherche?q=${encodeURIComponent(valeurRecherche)}`);
      setValeurRecherche('');
      setRechercheOuverte(false);
    }
  };

  const obtenirTitrePage = () => {
    const chemin = emplacement.pathname;
    if (chemin === '/tableau-de-bord') return '📊 Панель управления';
    if (chemin === '/clients') return '👥 Управление клиентами';
    if (chemin === '/lots') return '📦 Каталог лотов';
    if (chemin === '/commandes') return '📋 Заказы';
    if (chemin === '/rapports') return '📈 Аналитика и отчеты';
    if (chemin === '/parametres') return '⚙️ Настройки системы';
    if (chemin === '/profile') return '👤 Личный кабинет';
    return '🏢 CRM Система';
  };

  const obtenirSousTitre = () => {
    const chemin = emplacement.pathname;
    if (chemin === '/tableau-de-bord') return 'Обзор статистики и ключевых показателей';
    if (chemin === '/clients') return 'Управление базой клиентов и контрагентов';
    if (chemin === '/lots') return 'Контроль товаров, услуг и закупок';
    if (chemin === '/commandes') return 'Мониторинг заказов и транзакций';
    if (chemin === '/rapports') return 'Аналитические отчеты и графики';
    return 'Система управления взаимоотношениями с клиентами';
  };

  return (
    <ConstaHeader
      className={cnEntete(null, [classeSupplementaire])}
      style={styleSupplementaire}
      leftSide={
        <div className={cnEntete('CoteGauche')}>
          <Button
            view="clear"
            size="m"
            iconLeft={barreLateraleOuverte ? IconHamburger : IconHamburger}
            onClick={surClicMenu}
            onlyIcon
            style={{ marginRight: 16 }}
            title={barreLateraleOuverte ? 'Скрыть меню' : 'Показать меню'}
          />
          <div className={cnEntete('SectionTitre')}>
            <Text size="xl" weight="bold" view="primary">
              {obtenirTitrePage()}
            </Text>
            <Text size="xs" view="secondary" style={{ marginTop: 4 }}>
              {obtenirSousTitre()}
            </Text>
          </div>
        </div>
      }
      rightSide={
        <div className={cnEntete('CoteDroit')}>
          {/* Recherche */}
          <div className={cnEntete('ConteneurRecherche')}>
            {rechercheOuverte ? (
              <form onSubmit={gererRecherche} className={cnEntete('FormulaireRecherche')}>
                <input
                  type="text"
                  value={valeurRecherche}
                  onChange={(e) => setValeurRecherche(e.target.value)}
                  placeholder="Поиск по клиентам, лотам, заказам..."
                  autoFocus
                  className={cnEntete('ChampRecherche')}
                />
                <Button
                  type="submit"
                  size="s"
                  view="clear"
                  iconLeft={IconSearch}
                  onlyIcon
                  title="Выполнить поиск"
                />
                <Button
                  size="s"
                  view="clear"
                  iconLeft={IconClose}
                  onClick={() => {
                    setRechercheOuverte(false);
                    setValeurRecherche('');
                  }}
                  onlyIcon
                  title="Закрыть поиск"
                />
              </form>
            ) : (
              <Button
                size="s"
                view="clear"
                iconLeft={IconSearch}
                onClick={() => setRechercheOuverte(true)}
                onlyIcon
                title="Поиск"
              />
            )}
          </div>

          {/* Notifications */}
          <Popover
            isOpen={notificationsOuvertes}
            onClickOutside={() => setNotificationsOuvertes(false)}
            direction="bottomStart"
            offset={8}
            className={cnEntete('PopoverNotifications')}
          >
            <Popover.Anchor>
              <Button
                size="s"
                view="clear"
                iconLeft={IconBell}
                onClick={() => setNotificationsOuvertes(!notificationsOuvertes)}
                onlyIcon
                title="Уведомления"
              >
                {nombreNonLus > 0 && (
                  <Badge
                    label={nombreNonLus.toString()}
                    status="alert"
                    size="xs"
                    minified
                    style={{
                      position: 'absolute',
                      top: 4,
                      right: 4,
                    }}
                  />
                )}
              </Button>
            </Popover.Anchor>
            <Popover.Content>
              <Card shadow={true} style={{ width: 360 }}>
                <div className={cnEntete('EnTeteNotifications')}>
                  <Text size="m" weight="semibold">
                    🔔 Уведомления
                  </Text>
                  {nombreNonLus > 0 && (
                    <Button
                      size="xs"
                      label="Прочитать все"
                      view="clear"
                      onClick={() => console.log('Marquer tout comme lu')}
                    />
                  )}
                </div>
                <List
                  items={listeNotifications}
                  getItemKey={(item) => item.id}
                  getItemLabel={(item) => item.titre}
                  getItemDescription={(item) => (
                    <div>
                      <Text size="s">{item.description}</Text>
                      <Text size="xs" view="secondary" style={{ marginTop: 4 }}>
                        ⏰ {item.temps}
                      </Text>
                    </div>
                  )}
                  onItemClick={(item) => {
                    console.log('Notification cliquée:', item);
                    setNotificationsOuvertes(false);
                  }}
                  borderBetweenItems
                  itemLeftSide={(item) => (
                    <div style={{ position: 'relative' }}>
                      {item.nonLu && (
                        <div
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            backgroundColor: 'var(--color-bg-alert)',
                            position: 'absolute',
                            top: -2,
                            right: -2,
                          }}
                        />
                      )}
                    </div>
                  )}
                />
                <div className={cnEntete('PiedNotifications')}>
                  <Button
                    size="s"
                    label="Архив уведомлений"
                    view="clear"
                    onClick={() => {
                      navigateur('/notifications');
                      setNotificationsOuvertes(false);
                    }}
                    width="full"
                  />
                </div>
              </Card>
            </Popover.Content>
          </Popover>

          {/* Utilisateur */}
          <Popover
            isOpen={menuUtilisateurOuvert}
            onClickOutside={() => setMenuUtilisateurOuvert(false)}
            direction="bottomStart"
            offset={8}
            className={cnEntete('PopoverUtilisateur')}
          >
            <Popover.Anchor>
              <Button
                view="clear"
                onClick={() => setMenuUtilisateurOuvert(!menuUtilisateurOuvert)}
                className={cnEntete('BoutonUtilisateur')}
                title="Меню пользователя"
              >
                <div className={cnEntete('InfoUtilisateur')}>
                  <Text size="s" weight="semibold" align="right">
                    {utilisateurCourant.nom}
                  </Text>
                  <Text size="xs" view="secondary" align="right">
                    {utilisateurCourant.role}
                  </Text>
                </div>
                <Avatar
                  name={utilisateurCourant.nom}
                  size="s"
                  form="round"
                  style={{ marginLeft: 12 }}
                />
              </Button>
            </Popover.Anchor>
            <Popover.Content>
              <Card shadow={true} style={{ width: 280 }}>
                <div className={cnEntete('EnTeteMenuUtilisateur')}>
                  <Avatar
                    name={utilisateurCourant.nom}
                    size="m"
                    form="round"
                  />
                  <div style={{ marginLeft: 16 }}>
                    <Text size="m" weight="semibold">
                      {utilisateurCourant.nom}
                    </Text>
                    <Text size="xs" view="secondary">
                      ✉️ {utilisateurCourant.email}
                    </Text>
                    <Badge
                      label={utilisateurCourant.role}
                      status="system"
                      size="xs"
                      style={{ marginTop: 4 }}
                    />
                  </div>
                </div>
                <List
                  items={elementsMenuUtilisateur}
                  getItemKey={(item) => item.libelle}
                  getItemLabel={(item) => item.libelle}
                  getItemLeftIcon={(item) => item.icone}
                  onItemClick={(item) => item.action()}
                  borderBetweenItems
                />
                <div className={cnEntete('PiedMenuUtilisateur')}>
                  <Text size="xs" view="secondary">
                    Версия системы: 2.4.1
                  </Text>
                  <Text size="xxs" view="secondary">
                    Последний вход: сегодня 10:30
                  </Text>
                </div>
              </Card>
            </Popover.Content>
          </Popover>

          {/* Mode rapide */}
          <Button
            size="s"
            view="clear"
            label="Быстрый доступ"
            onClick={() => console.log('Mode rapide')}
            onlyIcon
            iconLeft="IconZap"
            title="Быстрые действия"
          />
        </div>
      }
    />
  );
};

export default Header;