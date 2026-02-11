# Learning Management System (LMS)

Sistema Fullstack de Gerenciamento de Cursos e Alunos desenvolvido com **Django Rest Framework** no backend e **Next.js** no frontend.

O projeto é totalmente containerizado com **Docker**, garantindo consistência entre ambientes de desenvolvimento.

---

##  Visão Geral

O LMS é composto por três serviços principais:

- **Backend**: API REST desenvolvida com Django e DRF  
- **Frontend**: Aplicação web desenvolvida com Next.js  
- **Banco de Dados**: PostgreSQL  
- **Infraestrutura**: Docker e Docker Compose  

---

##  Tecnologias Utilizadas

### Backend

- Python 3.12  
- Django  
- Django Rest Framework  
- PostgreSQL  
- django-cors-headers  

### Frontend

- Node.js 20  
- Next.js  
- Tailwind CSS  
- Axios  

### Infraestrutura

- Docker  
- Docker Compose  

---

##  Arquitetura

- O backend conecta ao banco utilizando o host interno `db` na porta `5432`.  
- O frontend consome a API em `http://localhost:8000/api`.  
- O PostgreSQL está exposto externamente na porta `5433`.  

Fluxo da aplicação:
- Navegador → Frontend (3000) → Backend (8000) → PostgreSQL (5432 interno / 5433 externo)


---

##  Como Executar o Projeto

### Pré-requisitos

- Docker  
- Docker Compose  
- Git  

---

### 1. Clonar o repositório

```bash
git clone <url_do_repositorio>
cd LMS
```
---

### 2. Configurar Variáveis de Ambiente

Crie manualmente os arquivos de ambiente apartir do .env.example.

---

### 3. Subir os Containers

```bash
docker-compose up --build
```

### 4. Executar Migrações

```bash
docker-compose exec backend python manage.py migrate
```

### 5. Criar Superusuário

```bash
docker-compose exec backend python manage.py createsuperuser
```
---

##  Endereços de Acesso

-Frontend: http://localhost:3000
-Backend (API): http://localhost:8000/api
-Django Admin: http://localhost:8000/admin