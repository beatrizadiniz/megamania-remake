# Megamania Remake 🚀

Um remake moderno do clássico jogo de tiro espacial arcade de 8-bit **Megamania**, desenvolvido utilizando tecnologias web puras. Controle sua nave espacial e sobreviva a hordas de inimigos inusitados como hambúrgueres voadores, biscoitos, ferros de passar, gravatas e diamantes!

---

## 🎮 Como Jogar Localmente

Como este é um projeto front-end puramente estático (Vanilla HTML, CSS e JavaScript), você não precisa de nenhuma etapa de compilação ou instalação complexa.

1. Baixe ou clone o repositório.
2. Abra o arquivo [index.html](file:///index.html) diretamente em qualquer navegador moderno.
3. **Alternativa recomendada para desenvolvimento**: Use uma extensão de servidor local (como *Live Server* no VS Code) ou rode o comando abaixo na pasta raiz para servir o projeto localmente:
   ```bash
   # Usando Python
   python -m http.server 8000
   
   # Ou usando Node.js (se instalado)
   npx serve .
   ```
4. Acesse `http://localhost:8000` (ou a porta indicada) no seu navegador.

### Controles
* **Mover para a Esquerda**: Pressione `A` ou a seta para a esquerda `◄`.
* **Mover para a Direita**: Pressione `D` ou a seta para a direita `►`.
* **Atirar**: Pressione a barra de espaço `Espaço` ou clique no botão de disparo na tela.
* **Pausar**: Pressione `P` ou clique no botão de pausa.
* **Controles Virtuais**: O jogo possui botões na tela adaptados para dispositivos móveis!

---

## 🛠️ DevOps: Publicação no GitHub

Para conectar este repositório local ao repositório remoto criado no GitHub e fazer o push dos arquivos com segurança, siga os passos abaixo no seu terminal (PowerShell, Bash ou Git Bash) a partir da pasta raiz do projeto:

### Passo a Passo de Configuração e Push

1. **Definir a branch principal como `main`**:
   ```bash
   git branch -M main
   ```

2. **Adicionar o repositório remoto do GitHub**:
   ```bash
   git remote add origin https://github.com/beatrizadiniz/megamania-remake.git
   ```

3. **Enviar as alterações para o repositório remoto (Primeiro Push)**:
   ```bash
   git push -u origin main
   ```

*Nota: Se o repositório remoto contiver algum arquivo inicial (como uma licença ou README gerado pelo próprio GitHub) e você receber um erro de rejeição de push, você pode sincronizar as alterações antes com:*
```bash
git pull origin main --rebase
git push -u origin main
```

---

## 🔒 Auditoria de Segurança DevOps

Realizamos uma análise de segurança de código estático (SAST) em busca de chaves de API, credenciais de banco de dados ou segredos *hardcoded* nos seguintes arquivos:
* `index.html`
* `style.css`
* `game.js`

**Resultado:** **Nenhum segredo ou credencial sensível foi detectada**. O projeto é 100% cliente-side e está seguro para publicação em repositórios públicos.

Se no futuro for necessária a integração com APIs que necessitem de chaves privadas:
1. Recomenda-se criar um backend intermediário (Serverless Functions, Node.js, etc.).
2. Adicione as chaves em um arquivo `.env` local (que já está configurado no [.gitignore](file:///.gitignore)).
3. Crie um arquivo `.env.example` sem os valores reais para orientar outros desenvolvedores.

---

## 📁 Estrutura do Projeto

```text
├── index.html   # Estrutura do Canvas e controles mobile
├── style.css    # Estilização do jogo (estética retro/8-bit e responsiva)
├── game.js      # Lógica e motor gráfico do jogo (renderização em Canvas, física e colisões)
└── .gitignore   # Regras de exclusão de arquivos para o versionamento Git
```
