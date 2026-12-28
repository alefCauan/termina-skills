# Termina Clean Battle Skills

**PT-BR** | [English](#english)

Mod não oficial para **Fear & Hunger 2: Termina** que limpa a lista de skills durante a batalha: as passivas e as skills que só funcionam fora da luta deixam de aparecer ali.

| Antes / Before | Depois / After |
|:---:|:---:|
| ![Antes](before.png) | ![Depois](after.png) |

- As skills escondidas **continuam funcionando** e ainda aparecem no menu de party.
- Skills de batalha que você não pode usar no momento (sem Mind, sem Rev points) continuam na lista, apagadas.
- **Wrench toss** e **Flesh puppetry** sempre aparecem, mesmo sem o requisito.

Este repositório **não contém nenhum arquivo do jogo**. O pacote pronto para extrair (drop-in) fica na página de [Releases](https://github.com/alefCauan/termina-skills/releases). É necessário ter o jogo.

## Instalar

1. Feche o jogo e **faça um backup** de `www/js/plugins/remove_current_action_of_null_fix.js`.
2. Baixe o arquivo `clean-battle-skills-dropin.zip` na página de [Releases](https://github.com/alefCauan/termina-skills/releases).
3. Extraia sobre a pasta do jogo (a que contém `www`) e aceite substituir o arquivo existente.

> **Aviso:** o drop-in foi feito para a versão atual do jogo. Se uma atualização mudar esse arquivo, espere uma versão nova do mod ou use a instalação manual.

### Instalação manual
Para quem já mexe com plugins e não quer substituir nenhum arquivo do jogo:

1. Copie `CleanBattleSkills.js` para `www/js/plugins/`.
2. Em `www/js/plugins.js`, adicione esta linha logo depois do `[`:
   ```js
   {"name":"CleanBattleSkills","status":true,"description":"","parameters":{}},
   ```

## Desinstalar
Qualquer uma destas opções volta ao original:
- Extraia `clean-battle-skills-restore-original.zip` (em [Releases](https://github.com/alefCauan/termina-skills/releases)) sobre a pasta do jogo.
- Restaure o backup que você fez.
- Verifique a integridade dos arquivos na Steam.

Na instalação manual, basta remover a linha do `plugins.js`.

## Observações
- O drop-in troca um único arquivo pequeno, que mantém o código original do jogo com o mod no final. Ele não mexe no `plugins.js`, para evitar conflito com outros mods.
- Nenhuma skill, save ou dado do jogo é alterado.

---

## English

Unofficial mod for **Fear & Hunger 2: Termina** that cleans up the skill list during battle: passive skills and skills that only work outside of combat no longer show up there.

- Hidden skills **keep working** and still appear in the party menu.
- Battle skills you can't use at the moment (not enough Mind, no Rev points) stay on the list, greyed out.
- **Wrench toss** and **Flesh puppetry** are always listed, even when their requirements aren't met.

This repository **ships no game files**. The ready-to-extract (drop-in) package is on the [Releases](https://github.com/alefCauan/termina-skills/releases) page. You need to own the game.

### Install

1. Close the game and **make a backup** of `www/js/plugins/remove_current_action_of_null_fix.js`.
2. Download `clean-battle-skills-dropin.zip` from the [Releases](https://github.com/alefCauan/termina-skills/releases) page.
3. Extract it over the game folder (the one containing `www`) and choose to replace the existing file.

> **Warning:** the drop-in was made for the current game version. If an update changes this file, wait for a new version of the mod or use the manual install.

#### Manual install
If you're used to plugins and would rather not replace any game file:

1. Copy `CleanBattleSkills.js` to `www/js/plugins/`.
2. In `www/js/plugins.js`, add this line right after the `[`:
   ```js
   {"name":"CleanBattleSkills","status":true,"description":"","parameters":{}},
   ```

### Uninstall
Any of these brings the original back:
- Extract `clean-battle-skills-restore-original.zip` (in [Releases](https://github.com/alefCauan/termina-skills/releases)) over the game folder.
- Restore the backup you made.
- Verify game file integrity on Steam.

For the manual install, just remove the line from `plugins.js`.

### Notes
- The drop-in replaces a single small file, which keeps the game's original code with the mod added at the end. It leaves `plugins.js` alone to avoid conflicts with other mods.
- No skill, save file or game data is changed.

## Licença / License
MIT. Plugin e documentação: © 2026 Alef Cauan Sousa Rodrigues. Fear & Hunger é propriedade de seu desenvolvedor; este projeto não é afiliado a ele. / Fear & Hunger belongs to its developer; this project is not affiliated with them.
