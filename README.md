
# 💰 Finanzas Personales - React

Aplicación completa de gestión de finanzas personales con autenticación local, almacenamiento en el navegador y estrategias para mejorar tus ingresos y gastos.

## Características

✨ **Autenticación Local**
- Registro de usuarios
- Login seguro
- Sesiones persistentes (se mantiene tu sesión aunque cierres el navegador)
- Sin necesidad de cuenta externa

💾 **Almacenamiento Local**
- Los datos se guardan directamente en tu navegador (localStorage)
- No necesitas servidor externo
- Todo funciona offline (después de la primera carga)
- 100% privado y seguro en tu máquina

📊 **Gestión de Finanzas**
- Registro rápido de ingresos y gastos
- Resumen en tiempo real (balance, ingresos, gastos)
- Historial de transacciones editable
- Alertas si el balance es negativo

🎯 **Estrategias Financieras**
- 6 estrategias para mejorar tus finanzas
- Tips para automatizar ahorros
- Consejos para aumentar ingresos

📈 **Análisis**
- Estadísticas financieras
- Ratio ingreso/gasto
- Porcentaje de ahorro

## Requisitos previos

- Node.js 16+
- Navegador moderno (Chrome, Firefox, Safari, Edge)

## Instalación rápida

1. **Instala las dependencias:**
   ```bash
   npm install
   ```

2. **Inicia el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

3. **Abre en tu navegador:** [http://localhost:5173](http://localhost:5173)

## Uso

1. **Regístrate** con un email y contraseña (mín. 6 caracteres)
2. **Inicia sesión** con tus credenciales
3. **Agrega transacciones** de ingresos o gastos
4. **Visualiza tu resumen** financiero en tiempo real
5. **Consulta estrategias** para mejorar tus finanzas
6. **Analiza** tus gastos e ingresos

## Compilar para producción

```bash
npm run build
```

## Estructura del proyecto

```
src/
├── App.jsx                    # Componente principal
├── App.css                    # Estilos globales
├── components/
│   ├── Auth.jsx              # Login/Registro
│   ├── Auth.css              # Estilos de autenticación
│   ├── Dashboard.jsx         # Panel principal
│   └── Dashboard.css         # Estilos del dashboard
├── services/
│   └── localStorage.js       # Funciones de almacenamiento local
└── main.jsx                  # Entrada de la aplicación
```

## Características técnicas

- **React 19** - Framework de UI
- **Vite** - Build tool rápido y moderno
- **localStorage** - Almacenamiento persistente
- **CSS moderno** - Sin dependencias externas

## Datos y privacidad

- ✅ Todos los datos se guardan **localmente en tu navegador**
- ✅ No se envía información a servidores externos
- ✅ Tus datos son 100% privados
- ⚠️ Si borras los datos del navegador, los datos se pierden
- 💡 Tip: Haz backup exportando tus datos

## Próximas mejoras

- 📊 Gráficos avanzados
- 📁 Categorías de gastos
- 📈 Reportes PDF
- 💾 Export/Import de datos
- 🤖 Recomendaciones automáticas
- 📱 Progressive Web App (PWA)

## Licencia

MIT