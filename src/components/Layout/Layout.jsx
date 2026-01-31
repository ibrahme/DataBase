// src/components/Layout/Layout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#f9fafb'
    }}>
      {/* En-tête principal */}
      <header style={{
        background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
        color: 'white',
        padding: '0 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        height: '70px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '20px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
              fontWeight: 'bold'
            }}>
              🏢
            </div>
            <h1 style={{
              margin: 0,
              fontSize: '22px',
              fontWeight: '700',
              letterSpacing: '0.5px'
            }}>
              Система управления закупками
            </h1>
          </div>
        </div>

        <nav style={{
          display: 'flex',
          gap: '8px',
          alignItems: 'center'
        }}>
          <a
            href="/tableau-de-bord"
            style={{
              color: 'white',
              textDecoration: 'none',
              padding: '10px 18px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.2s ease',
              fontWeight: '500',
              fontSize: '15px'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <span>📊</span>
            Панель управления
          </a>
          <a
            href="/clients"
            style={{
              color: 'white',
              textDecoration: 'none',
              padding: '10px 18px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.2s ease',
              fontWeight: '500',
              fontSize: '15px'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <span>👥</span>
            Клиенты
          </a>
          <a
            href="/lots"
            style={{
              color: 'white',
              textDecoration: 'none',
              padding: '10px 18px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.2s ease',
              fontWeight: '500',
              fontSize: '15px'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <span>📦</span>
            Лоты
          </a>
          <a
            href="/rapports"
            style={{
              color: 'white',
              textDecoration: 'none',
              padding: '10px 18px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.2s ease',
              fontWeight: '500',
              fontSize: '15px'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <span>📈</span>
            Отчеты
          </a>
          <a
            href="/parametres"
            style={{
              color: 'white',
              textDecoration: 'none',
              padding: '10px 18px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.2s ease',
              fontWeight: '500',
              fontSize: '15px'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <span>⚙️</span>
            Настройки
          </a>
        </nav>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}>
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '13px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            <span>🟢</span>
            Онлайн
          </div>
          <div style={{
            width: '1px',
            height: '30px',
            backgroundColor: 'rgba(255, 255, 255, 0.2)'
          }}></div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '16px'
            }}>
              👤
            </div>
            <div>
              <div style={{
                fontSize: '14px',
                fontWeight: '600'
              }}>
                Александр Иванов
              </div>
              <div style={{
                fontSize: '12px',
                opacity: '0.8'
              }}>
                Администратор
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation secondaire */}
      <div style={{
        backgroundColor: 'white',
        borderBottom: '1px solid #e5e7eb',
        padding: '12px 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
      }}>
        <div style={{
          display: 'flex',
          gap: '16px',
          alignItems: 'center'
        }}>
          <div style={{
            display: 'flex',
            gap: '8px',
            alignItems: 'center',
            color: '#4b5563',
            fontSize: '14px'
          }}>
            <span>🏠</span>
            <span>Главная</span>
            <span style={{ color: '#9ca3af' }}>/</span>
            <span style={{ color: '#3b82f6', fontWeight: '500' }}>Активная страница</span>
          </div>
        </div>
        <div style={{
          display: 'flex',
          gap: '12px'
        }}>
          <button style={{
            backgroundColor: '#f3f4f6',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '6px',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e5e7eb'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}
          >
            <span>🔄</span>
            Обновить
          </button>
          <button style={{
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '6px',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#2563eb'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#3b82f6'}
          >
            <span>➕</span>
            Создать
          </button>
        </div>
      </div>

      {/* Contenu principal */}
      <main style={{
        flex: 1,
        padding: '32px',
        background: 'linear-gradient(180deg, #f9fafb 0%, #f3f4f6 100%)',
        minHeight: 'calc(100vh - 180px)'
      }}>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          minHeight: 'calc(100vh - 220px)',
          border: '1px solid #e5e7eb'
        }}>
          <Outlet />
        </div>
      </main>

      {/* Pied de page */}
      <footer style={{
        background: '#1f2937',
        color: 'white',
        padding: '24px 32px',
        marginTop: 'auto',
        borderTop: '1px solid #374151'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          <div>
            <div style={{
              fontSize: '16px',
              fontWeight: '600',
              marginBottom: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <span>🏢</span>
              Система управления закупками DHD
            </div>
            <div style={{
              fontSize: '14px',
              color: '#9ca3af',
              display: 'flex',
              gap: '24px'
            }}>
              <span>Версия: 2.4.1</span>
              <span>•</span>
              <span>Сборка: 2024.12.01</span>
              <span>•</span>
              <span>Лицензия: Корпоративная</span>
            </div>
          </div>

          <div style={{
            display: 'flex',
            gap: '24px',
            fontSize: '14px',
            color: '#9ca3af'
          }}>
            <a href="/confidentialite" style={{
              color: '#9ca3af',
              textDecoration: 'none',
              transition: 'color 0.2s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
            >
              Конфиденциальность
            </a>
            <a href="/conditions" style={{
              color: '#9ca3af',
              textDecoration: 'none',
              transition: 'color 0.2s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
            >
              Условия
            </a>
            <a href="/support" style={{
              color: '#9ca3af',
              textDecoration: 'none',
              transition: 'color 0.2s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
            >
              Поддержка
            </a>
            <a href="/contact" style={{
              color: '#9ca3af',
              textDecoration: 'none',
              transition: 'color 0.2s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
            >
              Контакты
            </a>
          </div>
        </div>

        <div style={{
          marginTop: '20px',
          paddingTop: '20px',
          borderTop: '1px solid #374151',
          textAlign: 'center',
          fontSize: '13px',
          color: '#6b7280'
        }}>
          © 2024-2026 Система управления закупками DHD. Все права защищены.
          <div style={{ marginTop: '8px' }}>
            Москва, ул. Тверская, д. 15 • +7 (495) 123-45-67 • info@dhdsystem.ru
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;