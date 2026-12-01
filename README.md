# ARTS_MZ — Projeto preparado para Vercel

## Executar localmente
1. Instale Node.js LTS.
2. Abra esta pasta no VS Code.
3. No terminal, execute `npm install`.
4. Execute `npm run dev` e abra o endereço apresentado.

## Criar versão de produção
Execute `npm run build`. O Vite gera a pasta `dist`.

## Publicar na Vercel
Importe o repositório GitHub na Vercel. As configurações padrão são:
- Framework: Vite
- Build Command: `npm run build`
- Output Directory: `dist`

O componente original foi mantido em `src/App.tsx`.
