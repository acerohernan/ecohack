# Ecohack Monorepo

git init

pnpm init

pnpm add -D prettier

.prettierignore

coverage
public
dist
pnpm-lock.yaml
pnpm-workspace.yaml

## Prettier setup

Create .prettierrc

create .vscode/settings.json

pnpm add -D eslint-config-prettier

## Workspace setup

touch pnpm-workspace.yaml

packages:

- 'apps/\*'
- 'packages/\*'

mkdir apps packages

## Root package setup

cd packages
pnpm create vite utils

- Remove all the files that we don't need

Setup common package - utils
pnpm create vite utils --template vanilla-ts
cd utils/
pnpm install
npm pkg set scripts.dev="pnpm run build --watch"

## Main apps commands

pnpm create vite

nest new api

## Frontend Setup

- react-router-dom
- shadcn
