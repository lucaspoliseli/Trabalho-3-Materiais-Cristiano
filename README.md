# ObrasTrack - Sistema de Gestão de Materiais

Sistema desenvolvido para auxiliar no controle de materiais de construção, permitindo cadastrar, visualizar e monitorar o estoque.

## 🚀 Como Executar o Projeto

### Pré-requisitos

- **Java 17** ou superior
- **Maven** instalado (ou use o Maven Wrapper incluído no projeto)

### Passo a Passo

#### Opção 1: Usando Maven Wrapper (Recomendado)

1. **Abra o terminal na pasta do projeto**

2. **Execute o comando:**
   ```bash
   # No Windows
   .\mvnw.cmd spring-boot:run
   
   # No Linux/Mac
   ./mvnw spring-boot:run
   ```

3. **Aguarde a aplicação iniciar** - você verá mensagens no terminal indicando que o Spring Boot está rodando

4. **O navegador abrirá automaticamente** em `http://localhost:8080`

   Se não abrir automaticamente, acesse manualmente:
   - **Home:** http://localhost:8080/index.html
   - **Materiais:** http://localhost:8080/material.html

#### Opção 2: Usando Maven instalado

Se você tem Maven instalado globalmente:

```bash
mvn spring-boot:run
```

#### Opção 3: Executar pelo IntelliJ IDEA ou Eclipse

1. Abra o projeto na IDE
2. Localize a classe `ProdutoApiApplication.java`
3. Clique com botão direito e selecione "Run" ou "Debug"

### 📋 Verificando se está funcionando

Após iniciar, você deve ver no terminal:
```
===============================================
Aplicação iniciada com sucesso!
Abrindo navegador em: http://localhost:8080
===============================================
```

### 🌐 URLs do Sistema

- **Página Inicial (Home):** http://localhost:8080/index.html
- **Cadastro de Materiais:** http://localhost:8080/material.html
- **API REST Materiais:** http://localhost:8080/materiais
- **Console H2 (Banco de Dados):** http://localhost:8080/h2-console

### 🗄️ Banco de Dados

O projeto usa **H2 Database** (banco em memória), então:
- Os dados são salvos apenas enquanto a aplicação está rodando
- Ao parar a aplicação, os dados são perdidos
- Para acessar o console do H2:
  - URL: `jdbc:h2:mem:produtos`
  - Usuário: `sa`
  - Senha: (deixe em branco)

### ⚠️ Solução de Problemas

**Erro: "Port 8080 already in use"**
- Outra aplicação está usando a porta 8080
- Feche outras aplicações ou altere a porta no arquivo `src/main/resources/application.properties`

**O navegador não abre automaticamente**
- Acesse manualmente: http://localhost:8080/index.html

**Erro ao executar mvnw**
- Dê permissão de execução: `chmod +x mvnw` (Linux/Mac)
- Ou use o Maven instalado: `mvn spring-boot:run`

### 🛑 Parar a Aplicação

Pressione `Ctrl + C` no terminal onde a aplicação está rodando.

---

**Desenvolvido para LSI Solutions**

