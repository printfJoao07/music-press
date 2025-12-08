# 🎵 Music Trainer - Aplicativo de Aprendizagem Musical

Um aplicativo completo de treino musical desenvolvido com React Native e Expo, que utiliza a biblioteca VexFlow para exibir partituras musicais de forma dinâmica e interativa.

## 📱 Sobre o Projeto

O Music Trainer é um aplicativo educacional que ajuda usuários a aprenderem a ler partituras musicais através de treinos interativos. O app gera notas aleatórias, exibe-as em uma partitura real e desafia o usuário a identificá-las corretamente.

## ✨ Funcionalidades

### 🏠 Tela Inicial (Home)
- Menu principal com navegação intuitiva
- Exibição da melhor pontuação (high score)
- Acesso rápido às principais funcionalidades

### 🎼 Treino Musical
- Geração aleatória de partituras com VexFlow
- Sistema de reconhecimento de notas
- Feedback visual imediato (acerto/erro)
- Pontuação em tempo real
- 10 notas por treino
- Progresso visível durante o treino

### ⭐ Sistema de Pontuação
- **Pontuação atual**: Pontos do treino em andamento (+1 por acerto)
- **High Score**: Melhor pontuação já alcançada (persistente)
- **Histórico**: Registro de todos os treinos realizados
- Armazenamento local com AsyncStorage

### 📊 Meu Desempenho
- Visualização do high score
- Média de pontuação
- Total de treinos realizados
- Histórico completo com:
  - Data e hora de cada treino
  - Pontuação obtida
  - Número de acertos/erros
  - Percentual de precisão
  - Destaque para recordes

### ⚙️ Configurações
- Opções de som e vibração
- Limpar todos os dados
- Informações sobre o aplicativo

## 🛠️ Tecnologias Utilizadas

- **React Native**: Framework para desenvolvimento mobile
- **Expo**: Plataforma de desenvolvimento
- **Expo Router**: Sistema de navegação file-based
- **TypeScript**: Tipagem estática
- **VexFlow**: Renderização de partituras musicais
- **react-native-webview**: Integração do VexFlow
- **@react-native-async-storage/async-storage**: Armazenamento local

## 📦 Estrutura do Projeto

```
music-press/
├── app/                      # Telas do aplicativo (Expo Router)
│   ├── _layout.tsx          # Layout raiz e configuração de navegação
│   ├── index.tsx            # Tela inicial (Home)
│   ├── training.tsx         # Tela de treino musical
│   ├── performance.tsx      # Tela de desempenho
│   └── settings.tsx         # Tela de configurações
├── components/              # Componentes reutilizáveis
│   └── VexFlowScore.tsx    # Componente de partitura com VexFlow
├── services/               # Serviços e lógica de negócio
│   └── storage.ts          # Serviço de armazenamento (AsyncStorage)
├── utils/                  # Utilitários
│   └── musicGenerator.ts   # Gerador de notas aleatórias
├── types/                  # Definições de tipos TypeScript
│   └── index.ts            # Tipos principais do aplicativo
└── assets/                 # Recursos estáticos (imagens, etc)
```

## 🚀 Como Executar

### Pré-requisitos
- Node.js instalado (versão 18 ou superior)
- npm ou yarn
- Expo Go instalado no dispositivo móvel (iOS ou Android)

### Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd music-press
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm start
# ou
npx expo start
```

4. Escaneie o QR Code com:
   - **Android**: App Expo Go
   - **iOS**: Câmera nativa do iPhone

### Scripts Disponíveis

```bash
npm start          # Inicia o servidor Expo
npm run android    # Abre no emulador Android
npm run ios        # Abre no simulador iOS
npm run web        # Abre no navegador
npm run lint       # Executa o linter
```

## 🎯 Como Usar o Aplicativo

1. **Iniciar**: Abra o app e toque em "Iniciar Treino"
2. **Treinar**: Observe a partitura gerada e identifique a nota destacada (em verde)
3. **Responder**: Selecione a nota correta entre as opções disponíveis
4. **Progredir**: Continue até completar as 10 notas do treino
5. **Resultados**: Veja sua pontuação e estatísticas ao final
6. **Desempenho**: Acesse "Meu Desempenho" para ver histórico completo

## 🎼 Integração com VexFlow

O VexFlow é integrado através de uma WebView que renderiza HTML/JavaScript:

```typescript
// Exemplo de integração
<WebView
  source={{ html: vexFlowHTML }}
  onMessage={handleMessage}
/>
```

A partitura é gerada dinamicamente com:
- Clave de Sol (treble clef)
- Notas de C4 a C5
- Durações variadas (semibreve, mínima, semínima)
- Destaque visual da nota atual

## 💾 Armazenamento de Dados

Os dados são salvos localmente usando AsyncStorage:

```typescript
// Estrutura dos dados salvos
{
  "@music_trainer:high_score": "15",
  "@music_trainer:history": [
    {
      "score": 12,
      "date": "2025-12-08T10:30:00Z",
      "notesTotal": 10,
      "correctNotes": 12
    }
  ]
}
```

## 🔮 Expansões Futuras

O aplicativo foi projetado para ser facilmente expansível:

- ✅ Sistema de níveis (iniciante → avançado)
- ✅ Identificação de notas por microfone
- ✅ Treinos de ritmo
- ✅ Treinos de intervalos musicais
- ✅ Suporte a diferentes claves (fá, dó)
- ✅ Modo multiplayer/competitivo
- ✅ Conquistas e badges
- ✅ Gráficos de progresso detalhados

## 📝 Licença

Este projeto foi desenvolvido para fins educacionais.

## 👨‍💻 Desenvolvimento

Desenvolvido com React Native, Expo e VexFlow.

---

**🎵 Pratique todos os dias para melhorar suas habilidades musicais!**
