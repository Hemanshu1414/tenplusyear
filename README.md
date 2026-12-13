# Hemanshu Vala | Senior QA Engineer Portfolio

Personal portfolio website of Hemanshu Vala, Senior QA Engineer with 10+ years in QA.

Live site: https://tenplusyear.vercel.app/

The site is plain HTML, CSS and JavaScript. It includes About, Experience, Skills, Projects, a QA Prompt Library and Contact pages. It is hosted on Vercel.

## Run with Docker

The only thing you need installed is [Docker Desktop](https://www.docker.com/products/docker-desktop/). You do not need Node.js, browsers or any other dependencies.

### 1. Clone the repository

```bash
git clone https://github.com/Hemanshu1414/tenplusyear.git
cd tenplusyear
```

### 2. View the site locally

```bash
docker compose up --build
```

Open http://localhost:8080 in your browser. Press `Ctrl + C` to stop, then run `docker compose down` to clean up.

### 3. Run the automated tests

```bash
docker compose --profile test run --rm tests
```

This starts the site and runs the Playwright tests inside a container that already includes the browsers. A successful run ends with:

```
7 passed
```

To run the same tests against the live production site instead:

```bash
docker compose --profile test run --rm -e BASE_URL=https://tenplusyear.vercel.app tests
```

Afterwards, stop the containers:

```bash
docker compose down
```

## What the tests cover

Smoke tests in `tests/smoke.spec.js` open each page and check that the server responds with HTTP 200 and the page has a title:

- Home (`/`)
- About
- Experience
- Skills
- Projects
- QA Prompt Library
- Contact

## Project structure

```
tenplusyear/
├── tests/
│   └── smoke.spec.js        # Playwright smoke tests
├── Dockerfile               # Serves the site with nginx
├── docker-compose.yml       # "site" and "tests" services
├── playwright.config.js     # Playwright settings (baseURL, traces)
├── index.html, *.html       # Site pages
├── style.css, app.js        # Styles and scripts
└── vercel.json              # Vercel deployment settings
```

## Tech stack

- HTML, CSS, JavaScript
- Docker and Docker Compose, nginx
- Playwright (v1.49.1)
- Vercel (hosting)

## Troubleshooting

| Problem | Fix |
|---|---|
| `docker: command not found` or cannot connect to the Docker daemon | Open Docker Desktop and wait until it shows "Engine running" |
| Port 8080 already in use | In `docker-compose.yml` change `"8080:80"` to `"8081:80"` and open http://localhost:8081 |
| Tests say a browser executable does not exist | The Playwright version in `package.json` must match the image tag in `docker-compose.yml` (both `1.49.1`) |

## Contact

- LinkedIn: https://www.linkedin.com/in/hemanshuvala-3872761a
- Email: hemanshuvala@gmail.com
