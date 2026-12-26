/**
 * Local i18n engine — no external services.
 * Language resolution order:
 *   1. Saved preference (localStorage)
 *   2. English — the site's default for every first-time visitor, since the
 *      audience is international recruiters. Browser language is deliberately
 *      ignored so a Brazilian visitor also lands on the English version.
 * The PT/EN buttons in the navbar switch languages and persist the choice.
 */
(function () {
    'use strict';

    var translations = {
        en: {
            'meta.title': 'Erick Garcia | QA Automation Engineer & SDET',
            'meta.description': 'Erick Garcia - QA Automation Engineer (SDET) | Playwright, Cypress & TestComplete',

            'nav.home': 'Home',
            'nav.impact': 'Impact',
            'nav.skills': 'Skills',
            'nav.career': 'Career',
            'nav.projects': 'Projects',
            'nav.contact': 'Contact',

            'hero.title': 'Hi, I\'m <span class="text-teal-700">Erick Garcia</span>',
            'hero.role': 'QA Automation Engineer (SDET)',
            'hero.available': 'Available for Remote Work',
            'hero.intro': 'ISTQB-certified, with 5+ years of experience in web, API, desktop, and database testing. At <span class="text-teal-700 font-semibold">TOTVS</span>, I started the team\'s web and API test automation from scratch for a retail ERP (Consinco product line). Beyond writing code, I take ownership of quality across the team.',
            'hero.downloadCv': 'Download CV',

            'impact.title': 'Key Impact &amp; Results',
            'impact.coverage.title': 'E2E, API &amp; Desktop',
            'impact.coverage.desc': 'Test automation with Playwright, Cypress and TestComplete.',
            'impact.efficiency.title': 'Efficiency',
            'impact.efficiency.desc': 'Regression testing of one ERP module took ~3 days of manual work. With the automated suite, it now takes ~15 minutes.',
            'impact.fullstack.title': 'Full-Stack Testing',
            'impact.fullstack.desc': 'Database validation with PL/SQL integrated into E2E tests.',

            'skills.title': 'Technical Skills',
            'skills.automation.title': 'Test Automation',
            'skills.languages.title': 'Programming Languages',
            'skills.languages.js': 'JavaScript/TypeScript <span class="text-emerald-600 text-xs font-semibold">(Proficient)</span>',
            'skills.languages.sql': 'SQL/PL-SQL <span class="text-emerald-600 text-xs font-semibold">(Advanced)</span>',
            'skills.db.title': 'Databases &amp; Backend',
            'skills.db.validation': 'Data validation &amp; query optimization',
            'skills.method.title': 'Methodologies',
            'skills.method.scrum': 'Agile',
            'skills.method.strategy': 'Test Strategy Design',
            'skills.method.exploratory': 'Exploratory Testing',
            'skills.spec.title': 'Specializations',
            'skills.spec.db': 'Database Test Automation (PL/SQL + Cypress)',
            'skills.spec.e2e': 'High-Coverage E2E Testing',
            'skills.spec.legacy': 'Legacy System Stabilization',

            'career.title': 'Career Journey',
            'career.tools': 'Tools &amp; Technologies',
            'career.tools2': 'Tools &amp; Technologies',
            'career.results': 'Key Results',
            'career.results2': 'Key Results',

            'career.totvs.role': 'QA Automation Engineer',
            'career.totvs.badge': 'CURRENT ROLE',
            'career.totvs.context': 'Retail &amp; Supermarket ERP – Consinco product line',
            'career.totvs.period': 'July 2022 - Present',
            'career.totvs.i1.title': 'E2E, API &amp; Desktop Automation',
            'career.totvs.i1.desc': 'Started the team\'s web and API test automation. Build and maintain it with Playwright and Cypress for E2E and API tests (TypeScript/JavaScript, OOP, Page Object Model), plus TestComplete for desktop. Built the regression suite for one ERP module, with PL/SQL queries validating data directly in Oracle. Regression testing took ~3 days of manual work; now it takes ~15 minutes.',
            'career.totvs.i2.title': 'Automation Planning',
            'career.totvs.i2.desc': 'Decide what will be automated each semester and present the plan to the team, prioritizing critical and stable flows, regressions and new features for key customers.',
            'career.totvs.i3.title': 'Version Validation',
            'career.totvs.i3.desc': 'The product gets a patch every week and a new version every 6 months. I coordinate the full validation of each new version: set priorities with the Product Owner, review and add test cases, and assign them based on each person\'s experience.',
            'career.totvs.i4.title': 'CI/CD Pipeline',
            'career.totvs.i4.desc': 'Run the automated tests in Azure DevOps and handle the pipeline failures for the whole team: analyze the logs, tell real bugs from flaky tests, report the bugs in Jira and fix unstable tests.',
            'career.totvs.i5.title': 'Manual Testing &amp; BDD',
            'career.totvs.i5.desc': 'Manually test the legacy desktop ERP, the web application and mobile with exploratory and regression testing, and write BDD scenarios in Gherkin (Jira + Zephyr), with traceability between requirements, manual tests and automation.',
            'career.totvs.i6.title': 'Mobile &amp; Data Validation',
            'career.totvs.i6.desc': 'Test the \'Minhas Compras\' app via BrowserStack on multiple devices and browsers, and check its data in Firebase (NoSQL) and Oracle with query scripts.',
            'career.totvs.i7.title': 'AI Knowledge Assistant',
            'career.totvs.i7.desc': 'Built a knowledge assistant in Google NotebookLM for the department, with the business rules and system parameters of the ERP. New QAs and developers answer their own questions, and the support team opens fewer tickets with product questions.',
            'career.totvs.i8.title': 'Training &amp; Test Review',
            'career.totvs.i8.desc': 'Trained less experienced QAs from other squads, and they now automate tests. Review teammates\' automated tests and add them to the pipeline.',
            'career.totvs.r2': 'Regression testing of one ERP module: from ~3 days of manual work to ~15 minutes',
            'career.totvs.r3': 'Started the team\'s web and API test automation from scratch',
            'career.totvs.r4': 'Firebase+PL/SQL information validation',
            'career.totvs.r5': 'Legacy product stabilized, enabling new implementations',

            'career.prema.role': 'QA Intern',
            'career.prema.period': 'Dec 2021 - Jun 2022',
            'career.prema.i1.title': 'Test Strategy &amp; Execution',
            'career.prema.i1.desc': 'Ran several testing types, system, exploratory, regression, unit, integration and beta, applying techniques such as combinatorial analysis and boundary-value testing.',
            'career.prema.i2.title': 'Documentation &amp; Metrics',
            'career.prema.i2.desc': 'Created detailed documentation for test scenarios and established quality metrics to track bug density per screen, improving visibility into application stability.',
            'career.prema.i3.title': 'Web &amp; API Automation',
            'career.prema.i3.desc': 'Developed backend automated tests using Mocha and Chai for API assertions, and frontend automation using Cypress. Performed manual API testing using Postman and Insomnia.',
            'career.prema.i4.title': 'Technical Analysis',
            'career.prema.i4.desc': 'Utilized Browser DevTools for deep-dive debugging and fault isolation in web applications.',
            'career.prema.r1': 'Implemented automated testing for Frontend (Cypress) and Backend (Mocha/Chai)',
            'career.prema.r2': 'Established quality metrics and bug density tracking per screen',
            'career.prema.r3': 'Covered edge cases through combinatorial and boundary-value analysis',

            'projects.title': 'Featured Projects',
            'projects.jtm.desc': 'A test automation framework for UI and API testing, built with Java, Selenium, TestNG and RestAssured. It uses the Page Object Model pattern, Allure for reporting, and GitHub Actions for CI.',
            'projects.jtm.features': 'Key Features:',
            'projects.jtm.f1': 'Automated UI testing with Selenium WebDriver and Page Object Model',
            'projects.jtm.f2': 'API testing with RestAssured for contract validation',
            'projects.jtm.f3': 'Comprehensive test reports with Allure integration',
            'projects.jtm.f4': 'CI/CD pipeline with GitHub Actions for continuous testing',
            'projects.jtm.f5': 'Data-driven testing with TestNG parameters',
            'projects.jtm.allure': 'View Allure Report',
            'projects.jtm.source': 'View Source Code on GitHub',
            'projects.cp.desc': 'A ride-sharing app for university students commuting between towns in the interior of São Paulo. I designed, built and shipped it solo; it is live on the App Store and Google Play, and carries 102 SQL test files, 27 API suites and 59 unit tests in CI (lint → Jest → PostgreSQL → API smoke). I set the test strategy, the release gates and the coverage criteria.',
            'projects.cp.finding': "Applying ISTQB CTFL test design techniques, mapping the system's states against the running code surfaced 82 edge cases, including three race conditions where a scheduled job could slip between a read and a write.",
            'projects.cp.closing': 'Source code is private, because it runs a live product with real user data. The product itself is public:',
            'projects.cp.ai': 'Built with an AI-assisted workflow (Claude Code, Cursor, Zed): I specified the architecture, the business rules and the test strategy and reviewed every change, rather than hand-writing the implementation. That is exactly why the verification is independent of the application: around 190,000 lines of generated application and SQL code are held to checks that read the database directly, instead of asking the code whether it is correct.',
            'projects.cp.features': 'Quality Engineering:',
            'projects.cp.f1': 'A written six-level test pyramid (lint, unit, database, anonymous API, authenticated API, manual) where each level has an explicit definition of done that must be answered before a release gate closes',
            'projects.cp.f2': 'Cross-layer parity tests: the client-side filter and the database trigger must reach the same verdict on the same input, catching drift that single-layer suites never see',
            'projects.cp.f3': 'Adversarial input testing with zero-width characters, spaced digits and formatting tricks used to smuggle phone numbers, e-mails and documents past PII blocking',
            'projects.cp.f4': 'Requirements traceability end to end: 34 scenario documents tie each business rule to the test that proves it, and every test file cites its rule, spec and migration',
            'projects.cp.f5': 'Coverage matrices that declare the gaps: each scenario states which layer proves which case, and which cases are deliberately left uncovered',
            'projects.cp.f6': 'Race-condition tests on real concurrency: first commit wins, double-booking cleanup, and capacity overflow caught by a database CHECK constraint',
            'projects.cp.f7': 'A scheduled non-functional run with EXPLAIN (ANALYZE, BUFFERS) query-plan checks, and a confidence matrix stating what each layer of evidence does not prove',
            'projects.cp.site': 'Visit the live product',
            'projects.tqh.desc': 'A full-stack quality harness for a self-hosted e-commerce app: UI, API and database checks live in the same Playwright/TypeScript suite. It exists to answer one failure mode: when the application is wrong, tests that only ask the application agree with it.',
            'projects.tqh.features': 'Key Features:',
            'projects.tqh.f1': 'Database checks as a source of truth independent from the application: I found the API returning HTTP 200 with cached products that no longer existed in the database, and wrote a check that detects it',
            'projects.tqh.f2': 'Every check is shown failing before it is trusted, with the detection proof committed alongside the tests',
            'projects.tqh.f3': 'Self-calibrating k6 performance gate: the budget is derived from the same machine in the same run, so it holds on a laptop and on a CI runner',
            'projects.tqh.f4': 'Consumer-driven contract with Pact demanding only the five fields the client actually reads',
            'projects.tqh.f5': 'Docker Compose environment and CI running on every pull request',
            'projects.tqh.source': 'View Source Code on GitHub',
            'projects.more': 'More projects available on my GitHub <i class="fab fa-github"></i>',

            'certs.title': 'Certifications',
            'certs.istqb': 'Foundation Level Certified | Valid Since 2025',
            'certs.isq': 'Introduction to Software Quality',
            'certs.jmeter': 'Performance Testing',

            'edu.title': 'Education',
            'edu.degree': 'Systems Analysis and Development',
            'edu.school': 'FATEC Franca – College of Technology "Dr. Thomaz Novelino"',

            'languages.title': 'Languages',
            'languages.en.name': 'English',
            'languages.en.level': 'Advanced',
            'languages.en.detail': 'Professional Working Proficiency',
            'languages.pt.name': 'Portuguese',
            'languages.pt.level': 'Native',
            'languages.pt.detail': 'First Language',

            'contact.title': 'Get In Touch',
            'contact.text': 'I\'m open to remote QA / SDET roles, including international. Feel free to reach out about test automation, API and database testing, or CI-integrated quality work.',
            'contact.linkedin': 'Connect on LinkedIn',
            'contact.email': 'Send Email',
            'contact.github': 'View GitHub',
            'contact.location': 'Based in Brazil (UTC-3)',
            'contact.tz': 'Flexible with timezones',
            'contact.available': 'Available for Remote Work',

            'footer.text': '&copy; 2026 Erick Garcia | Quality Engineer'
        },

        pt: {
            'meta.title': 'Erick Garcia | Engenheiro de Automação de Testes (SDET)',
            'meta.description': 'Erick Garcia - Engenheiro de Automação de Testes (SDET) | Playwright, Cypress & TestComplete',

            'nav.home': 'Início',
            'nav.impact': 'Impacto',
            'nav.skills': 'Habilidades',
            'nav.career': 'Carreira',
            'nav.projects': 'Projetos',
            'nav.contact': 'Contato',

            'hero.title': 'Olá, eu sou <span class="text-teal-700">Erick Garcia</span>',
            'hero.role': 'Engenheiro de Automação de Testes (SDET)',
            'hero.intro': 'Certificação ISTQB e mais de 5 anos de experiência em testes web, de API, desktop e de banco de dados. Na <span class="text-teal-700 font-semibold">TOTVS</span>, comecei do zero a automação de testes web e de API do time, em um ERP de varejo (linha Consinco). Também planejo o que o time vai automatizar, reviso os testes dos colegas e faço a triagem quando o CI falha.',
            'hero.downloadCv': 'Baixar CV',

            'impact.title': 'Impacto &amp; Resultados',
            'impact.coverage.title': 'E2E, API e Desktop',
            'impact.coverage.desc': 'Automação de testes com Playwright, Cypress e TestComplete.',
            'impact.efficiency.title': 'Eficiência',
            'impact.efficiency.desc': 'A regressão de um módulo do ERP levava ~3 dias de teste manual. Com a suíte automatizada, hoje leva ~15 minutos.',
            'impact.fullstack.title': 'Testes Full-Stack',
            'impact.fullstack.desc': 'Validação de banco de dados com PL/SQL integrada aos testes E2E.',

            'skills.title': 'Habilidades Técnicas',
            'skills.automation.title': 'Automação de Testes',
            'skills.languages.title': 'Linguagens de Programação',
            'skills.languages.js': 'JavaScript/TypeScript <span class="text-emerald-600 text-xs font-semibold">(Proficiente)</span>',
            'skills.languages.sql': 'SQL/PL-SQL <span class="text-emerald-600 text-xs font-semibold">(Avançado)</span>',
            'skills.db.title': 'Bancos de Dados &amp; Backend',
            'skills.db.validation': 'Validação de dados &amp; otimização de queries',
            'skills.method.title': 'Metodologias',
            'skills.method.scrum': 'Ágil',
            'skills.method.strategy': 'Design de Estratégia de Testes',
            'skills.method.exploratory': 'Testes Exploratórios',
            'skills.spec.title': 'Especializações',
            'skills.spec.db': 'Automação de Testes de Banco de Dados (PL/SQL + Cypress)',
            'skills.spec.legacy': 'Estabilização de Sistemas Legados',

            'career.title': 'Trajetória Profissional',
            'career.tools': 'Ferramentas &amp; Tecnologias',
            'career.tools2': 'Ferramentas &amp; Tecnologias',
            'career.results': 'Principais Resultados',
            'career.results2': 'Principais Resultados',

            'career.totvs.role': 'QA Automation Engineer',
            'career.totvs.badge': 'CARGO ATUAL',
            'career.totvs.context': 'TOTVS linha Consinco',
            'career.totvs.period': 'Julho de 2022 - Atual',
            'career.totvs.i1.title': 'Automação E2E, API e Desktop',
            'career.totvs.i1.desc': 'Comecei a automação de testes web e de API do time. Construo e mantenho essa automação com Playwright e Cypress para E2E e API (TypeScript/JavaScript, POO, Page Object Model), além do TestComplete para desktop. Construí a suíte de regressão de um módulo do ERP, com queries PL/SQL validando os dados direto no Oracle. A regressão levava ~3 dias de teste manual; hoje leva ~15 minutos.',
            'career.totvs.i2.title': 'Planejamento da Automação',
            'career.totvs.i2.desc': 'Decido o que será automatizado em cada semestre e apresento o plano ao time, priorizando fluxos críticos e estáveis, regressões e novas funcionalidades para clientes importantes.',
            'career.totvs.i3.title': 'Validação de Versão',
            'career.totvs.i3.desc': 'O produto recebe um pacote toda semana e uma versão nova a cada 6 meses. Coordeno a validação completa de cada versão nova: defino as prioridades com o PO, reviso e adiciono casos de teste e distribuo conforme a experiência de cada pessoa.',
            'career.totvs.i4.title': 'Esteira de CI/CD',
            'career.totvs.i4.desc': 'Executo os testes automatizados no Azure DevOps e cuido das quebras da esteira do time todo: analiso os logs, separo bug real de teste instável, registro os bugs no Jira e corrijo os testes instáveis.',
            'career.totvs.i5.title': 'Testes Manuais &amp; BDD',
            'career.totvs.i5.desc': 'Testo manualmente o ERP legado desktop, a aplicação web e o mobile com testes exploratórios e de regressão, e escrevo cenários BDD em Gherkin (Jira + Zephyr), com rastreabilidade entre requisito, teste manual e automação.',
            'career.totvs.i6.title': 'Mobile &amp; Validação de Dados',
            'career.totvs.i6.desc': 'Testo o app \'Minhas Compras\' via BrowserStack em múltiplos dispositivos e navegadores, e confiro os dados no Firebase (NoSQL) e no Oracle com scripts de consulta.',
            'career.totvs.i7.title': 'Assistente de Conhecimento com IA',
            'career.totvs.i7.desc': 'Criei no Google NotebookLM um assistente para o departamento, com as regras de negócio e os parâmetros do ERP. QAs e devs novos tiram dúvidas sozinhos, e o suporte abre menos tickets de dúvida.',
            'career.totvs.i8.title': 'Treinamento &amp; Revisão de Testes',
            'career.totvs.i8.desc': 'Treinei QAs menos experientes de outras squads, e hoje eles automatizam testes. Reviso os testes automatizados dos colegas e os registro na pipeline.',
            'career.totvs.r2': 'Regressão de um módulo do ERP: de ~3 dias de teste manual para ~15 minutos',
            'career.totvs.r3': 'Comecei do zero a automação de testes web e de API do time',
            'career.totvs.r4': 'Validação de informações com Firebase + PL/SQL',
            'career.totvs.r5': 'Produto legado estabilizado, viabilizando novas implementações',

            'career.prema.role': 'Estagiário de QA',
            'career.prema.period': 'Dez 2021 - Jun 2022',
            'career.prema.i1.title': 'Estratégia &amp; Execução de Testes',
            'career.prema.i1.desc': 'Executei vários tipos de teste, sistema, exploratório, regressão, unitário, integração e beta, aplicando técnicas como análise combinatória e valores-limite.',
            'career.prema.i2.title': 'Documentação &amp; Métricas',
            'career.prema.i2.desc': 'Criei documentação detalhada de cenários de teste e estabeleci métricas de qualidade para acompanhar a densidade de bugs por tela, melhorando a visibilidade sobre a estabilidade da aplicação.',
            'career.prema.i3.title': 'Automação Web &amp; API',
            'career.prema.i3.desc': 'Desenvolvi testes automatizados de backend usando Mocha e Chai para asserções de API, e automação de frontend com Cypress. Realizei testes manuais de API com Postman e Insomnia.',
            'career.prema.i4.title': 'Análise Técnica',
            'career.prema.i4.desc': 'Utilizei o DevTools do navegador para depuração aprofundada e isolamento de falhas em aplicações web.',
            'career.prema.r1': 'Implementei testes automatizados de Frontend (Cypress) e Backend (Mocha/Chai)',
            'career.prema.r2': 'Estabeleci métricas de qualidade e acompanhamento de densidade de bugs por tela',
            'career.prema.r3': 'Cobri casos de borda com análise combinatória e de valores-limite',

            'projects.title': 'Projetos em Destaque',
            'projects.jtm.desc': 'Um framework de automação de testes para UI e API, construído com Java, Selenium, TestNG e RestAssured. Usa o padrão Page Object Model, Allure para relatórios e GitHub Actions para CI.',
            'projects.jtm.features': 'Principais Funcionalidades:',
            'projects.jtm.f1': 'Testes de UI automatizados com Selenium WebDriver e Page Object Model',
            'projects.jtm.f2': 'Testes de API com RestAssured para validação de contrato',
            'projects.jtm.f3': 'Relatórios de teste completos com integração Allure',
            'projects.jtm.f4': 'Pipeline de CI/CD com GitHub Actions para testes contínuos',
            'projects.jtm.f5': 'Testes data-driven com parâmetros do TestNG',
            'projects.jtm.allure': 'Ver Relatório Allure',
            'projects.jtm.source': 'Ver Código-Fonte no GitHub',
            'projects.cp.desc': 'Um app de caronas para universitários que se deslocam entre cidades do interior de São Paulo. Projetei, construí e publiquei o app sozinho; ele está disponível na App Store e no Google Play, e carrega 102 arquivos de teste SQL, 27 suítes de API e 59 testes unitários na CI (lint → Jest → PostgreSQL → smoke de API). Defini a estratégia de testes, os gates de release e os critérios de cobertura.',
            'projects.cp.finding': 'Aplicando técnicas de desenho de testes do ISTQB CTFL, mapear os estados do sistema contra o código em execução revelou 82 casos de borda, incluindo três condições de corrida em que um job agendado podia passar entre uma leitura e uma escrita.',
            'projects.cp.closing': 'O código-fonte é privado, porque ele roda um produto no ar com dados de usuários reais. O produto em si é público:',
            'projects.cp.ai': 'Construído com um fluxo assistido por IA (Claude Code, Cursor, Zed): eu especifiquei a arquitetura, as regras de negócio e a estratégia de testes e revisei cada mudança, em vez de escrever a implementação à mão. É exatamente por isso que a verificação é independente da aplicação: cerca de 190 mil linhas de código de aplicação e SQL gerados são submetidas a checagens que leem o banco diretamente, em vez de perguntar ao código se ele está certo.',
            'projects.cp.features': 'Engenharia de Qualidade:',
            'projects.cp.f1': 'Uma pirâmide de testes de seis níveis documentada (lint, unitário, banco, API anônima, API autenticada, manual) em que cada nível tem um critério de pronto explícito, respondido antes de fechar o gate de release',
            'projects.cp.f2': 'Testes de paridade entre camadas: o filtro do cliente e o trigger do banco precisam chegar ao mesmo veredito para a mesma entrada, pegando divergências que suítes de uma camada só nunca enxergam',
            'projects.cp.f3': 'Testes com entrada adversarial usando caracteres zero-width, dígitos espaçados e truques de formatação para contrabandear telefones, e-mails e documentos pelo bloqueio de PII',
            'projects.cp.f4': 'Rastreabilidade de requisitos ponta a ponta: 34 documentos de cenário ligam cada regra de negócio ao teste que a prova, e todo arquivo de teste cita sua regra, spec e migration',
            'projects.cp.f5': 'Matrizes de cobertura que declaram as lacunas: cada cenário diz qual camada prova qual caso e quais casos ficam deliberadamente sem cobertura',
            'projects.cp.f6': 'Testes de condição de corrida em concorrência real: o primeiro commit vence, limpeza de reserva duplicada e estouro de capacidade barrado por constraint CHECK no banco',
            'projects.cp.f7': 'Uma execução não funcional agendada com checagem de plano via EXPLAIN (ANALYZE, BUFFERS) e uma matriz de confiança que declara o que cada camada de evidência não prova',
            'projects.cp.site': 'Acessar o produto no ar',
            'projects.tqh.desc': 'Um harness de qualidade full-stack para uma aplicação de e-commerce self-hosted: checagens de UI, API e banco convivem na mesma suíte Playwright/TypeScript. Ele existe para responder a um modo de falha específico: quando a aplicação está errada, testes que só perguntam à aplicação concordam com ela.',
            'projects.tqh.features': 'Principais Funcionalidades:',
            'projects.tqh.f1': 'Checagens de banco como fonte de verdade independente da aplicação: encontrei a API devolvendo HTTP 200 com produtos em cache que não existiam mais no banco e escrevi uma checagem que detecta isso',
            'projects.tqh.f2': 'Toda checagem é mostrada falhando antes de ser confiada, com a prova de detecção versionada junto dos testes',
            'projects.tqh.f3': 'Gate de performance k6 auto-calibrado: o orçamento é derivado da própria máquina no mesmo run, então vale no laptop e no runner de CI',
            'projects.tqh.f4': 'Contrato consumer-driven com Pact exigindo apenas os cinco campos que o cliente realmente lê',
            'projects.tqh.f5': 'Ambiente em Docker Compose e CI rodando a cada pull request',
            'projects.tqh.source': 'Ver Código-Fonte no GitHub',
            'projects.more': 'Mais projetos disponíveis no meu GitHub <i class="fab fa-github"></i>',

            'certs.title': 'Certificações',
            'certs.istqb': 'Certificado Foundation Level | Válido desde 2025',
            'certs.isq': 'Introdução à Qualidade de Software',
            'certs.jmeter': 'Testes de Performance',

            'edu.title': 'Formação Acadêmica',
            'edu.degree': 'Análise e Desenvolvimento de Sistemas',
            'edu.school': 'FATEC Franca – Faculdade de Tecnologia "Dr. Thomaz Novelino"',

            'languages.title': 'Idiomas',
            'languages.en.name': 'Inglês',
            'languages.en.level': 'Avançado',
            'languages.en.detail': 'Proficiência Profissional',
            'languages.pt.name': 'Português',
            'languages.pt.level': 'Nativo',
            'languages.pt.detail': 'Língua Materna',

            'contact.title': 'Entre em Contato',
            'contact.text': 'Estou aberto a vagas remotas de QA / SDET, inclusive internacionais. Fique à vontade para falar sobre automação de testes, testes de API e banco de dados, ou qualidade integrada ao CI.',
            'contact.linkedin': 'Conectar no LinkedIn',
            'contact.email': 'Enviar E-mail',
            'contact.github': 'Ver GitHub',
            'contact.location': 'Baseado no Brasil (UTC-3)',
            'contact.tz': 'Flexível com fusos horários',
            'contact.available': 'Disponível para Trabalho Remoto',

            'footer.text': '&copy; 2026 Erick Garcia | Engenheiro de Qualidade'
        }
    };

    var EXPERIENCE_START = new Date(2021, 11, 1); // Dec 2021 — start of QA career (Prema)

    function detectLanguage() {
        try {
            var saved = localStorage.getItem('site-lang');
            if (saved === 'pt' || saved === 'en') return saved;
        } catch (e) { /* localStorage unavailable (private mode etc.) */ }
        return 'en';
    }

    function experienceText(lang) {
        var now = new Date();
        var years = now.getFullYear() - EXPERIENCE_START.getFullYear();
        var months = now.getMonth() - EXPERIENCE_START.getMonth();
        if (months < 0) {
            years--;
            months += 12;
        }
        if (lang === 'pt') {
            return years + (years === 1 ? ' ano' : ' anos') + ' e ' +
                   months + (months === 1 ? ' mês' : ' meses') + ' de experiência';
        }
        return years + (years === 1 ? ' Year ' : ' Years ') +
               months + (months === 1 ? ' Month' : ' Months') + ' of Experience';
    }

    function applyLanguage(lang) {
        var dict = translations[lang] || translations.en;

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            if (Object.prototype.hasOwnProperty.call(dict, key)) {
                el.innerHTML = dict[key];
            }
        });

        // aria-label + title attributes (icon-only links)
        document.querySelectorAll('[data-i18n-label]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-label');
            if (Object.prototype.hasOwnProperty.call(dict, key)) {
                el.setAttribute('aria-label', dict[key]);
                el.setAttribute('title', dict[key]);
            }
        });

        document.documentElement.setAttribute('lang', lang === 'pt' ? 'pt-BR' : 'en');
        document.title = dict['meta.title'];
        var meta = document.querySelector('meta[name="description"]');
        if (meta) meta.setAttribute('content', dict['meta.description']);

        var counter = document.getElementById('experience-counter');
        if (counter) counter.textContent = experienceText(lang);

        var cv = document.getElementById('cv-download');
        if (cv) {
            cv.setAttribute('href', lang === 'pt'
                ? 'assets/docs/Erick_Garcia_QA_Automation_Pt.pdf'
                : 'assets/docs/Erick_Garcia_QA_Automation_En.pdf');
        }

        var ptBtn = document.getElementById('lang-pt');
        var enBtn = document.getElementById('lang-en');
        if (ptBtn && enBtn) {
            var activeClasses = ['bg-teal-700', 'text-white'];
            var inactiveClasses = ['text-slate-500', 'hover:text-teal-700'];
            var active = lang === 'pt' ? ptBtn : enBtn;
            var inactive = lang === 'pt' ? enBtn : ptBtn;
            activeClasses.forEach(function (c) { active.classList.add(c); inactive.classList.remove(c); });
            inactiveClasses.forEach(function (c) { inactive.classList.add(c); active.classList.remove(c); });
            active.setAttribute('aria-pressed', 'true');
            inactive.setAttribute('aria-pressed', 'false');
        }
    }

    function setLanguage(lang) {
        try {
            localStorage.setItem('site-lang', lang);
        } catch (e) { /* ignore */ }
        applyLanguage(lang);
    }

    function init() {
        var ptBtn = document.getElementById('lang-pt');
        var enBtn = document.getElementById('lang-en');
        if (ptBtn) ptBtn.addEventListener('click', function () { setLanguage('pt'); });
        if (enBtn) enBtn.addEventListener('click', function () { setLanguage('en'); });
        applyLanguage(detectLanguage());
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
