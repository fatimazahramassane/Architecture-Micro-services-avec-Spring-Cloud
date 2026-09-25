# Application de gestion des factures — Architecture Microservices

## Présentation

Ce projet s'inscrit dans le cadre de l'activité pratique N°2 du module des systèmes distribués, portant sur la conception et le développement d'une application basée sur une architecture microservices avec Spring Cloud.

L'objectif est de mettre en place un système distribué permettant de gérer les clients, les produits et les factures, tout en assurant la communication et la coordination entre les différents services.

## Informations académiques

- **Étudiante :** Fatimazahra MASSANE
- **Formation :** Master Systèmes Distribués et Intelligence Artificielle (SDIA)
- **Établissement :** ENSET Mohammedia
- **Encadrant :** Pr. Mohamed YOUSSFI
- **Année universitaire :** 2026-2027
- **Activité pratique :** N°2 — Architecture Microservices



## Architecture de la solution

L'application repose sur six microservices indépendants.

| Microservice | Responsabilité |
|---|---|
| Customer Service | Gestion des informations des clients |
| Inventory Service | Gestion du catalogue des produits |
| Gateway Service | Point d'entrée et routage des requêtes |
| Discovery Service | Enregistrement et découverte des services avec Eureka |
| Billing Service | Gestion des factures et communication interservices |
| Config Service | Centralisation des paramètres de configuration |

## Technologies utilisées

- Java 17
- Spring Boot
- Spring Cloud
- Spring Cloud Gateway
- Netflix Eureka
- Spring Cloud OpenFeign
- Spring Cloud Config
- Spring Data JPA
- Maven
- Git et GitHub

## Organisation du projet

```text
Architecture-Micro-services-avec-Spring-Cloud/
├── customer-service/
├── inventory-service/
├── gateway-service/
├── discovery-service/
├── billing-service/
├── config-service/
├── config-repo/
├── screenshots/
├── pom.xml
└── README.md
```

## Fonctionnalités principales

- Gestion des clients et des produits.
- Gestion des factures et de leurs lignes de produits.
- Communication entre les microservices via OpenFeign.
- Routage des requêtes à travers une API Gateway.
- Découverte des services avec Eureka.
- Centralisation des configurations avec Spring Cloud Config.
- Séparation des responsabilités entre les différents composants.

## Configuration centralisée

Le Config Server utilise le profil `native` de Spring Cloud Config pour charger les fichiers de configuration depuis le dossier local `config-repo`.

Cette approche permet d'exécuter le projet sans dépendre d'un repository de configuration externe.

## Exécution de l'application

Prérequis :

- JDK 17
- Maven
- IntelliJ IDEA ou un environnement Java compatible

Ordre de démarrage recommandé :

1. Config Service
2. Discovery Service
3. Customer Service
4. Inventory Service
5. Billing Service
6. Gateway Service

Chaque microservice peut être démarré depuis son propre dossier avec la commande :

```bash
mvn spring-boot:run
```

## Validation et tests

Les tests d'intégration permettent de vérifier :

- L'accessibilité des API REST.
- L'enregistrement des microservices dans Eureka.
- Le routage des requêtes via la Gateway.
- La communication entre Billing Service, Customer Service et Inventory Service.
- Le chargement des configurations centralisées.

Les captures d'écran de validation seront ajoutées après l'exécution de la version individuelle.

## Perspectives

- Intégration d'une interface utilisateur Angular.
- Amélioration des tests d'intégration.
- Sécurisation des API REST.
- Conteneurisation des microservices avec Docker.

## Conclusion

Cette activité pratique permet de mettre en application les principaux concepts des architectures distribuées, notamment l'indépendance des services, la découverte dynamique, la communication interservices et la gestion centralisée des configurations.

## Auteur

**Fatimazahra MASSANE**

Master SDIA — ENSET Mohammedia

Email : fatimazahra.massane-etu@etu.univh2c.ma

GitHub : [fatimazahramassane](https://github.com/fatimazahramassane)
## Captures d'ecran et validation du projet


### 01 compilation microservices

![01 compilation microservices](screenshots/01-compilation-microservices.png)


### 02 project structure

![02 project structure](screenshots/02-project-structure.png)


### 03 config server

![03 config server](screenshots/03-config-server.png)


### 04 customer service

![04 customer service](screenshots/04-customer-service.png)


### 05 inventory service

![05 inventory service](screenshots/05-inventory-service.png)


### 06 eureka dashboard

![06 eureka dashboard](screenshots/06-eureka-dashboard.png)


### 07a static routing customers

![07a static routing customers](screenshots/07a-static-routing-customers.png)


### 07b static routing products

![07b static routing products](screenshots/07b-static-routing-products.png)


### 08a dynamic routing billing

![08a dynamic routing billing](screenshots/08a-dynamic-routing-billing.png)


### 08b dynamic routing inventory

![08b dynamic routing inventory](screenshots/08b-dynamic-routing-inventory.png)


### 08c dynamic routing customer

![08c dynamic routing customer](screenshots/08c-dynamic-routing-customer.png)


### 09a billing list

![09a billing list](screenshots/09a-billing-list.png)


### 09b billing full

![09b billing full](screenshots/09b-billing-full.png)


### 09 billing service

![09 billing service](screenshots/09-billing-service.png)


### 10 angular dashboard

![10 angular dashboard](screenshots/10-angular-dashboard.png)


### 11 angular customers

![11 angular customers](screenshots/11-angular-customers.png)


### 12 angular products

![12 angular products](screenshots/12-angular-products.png)


### 13 angular bills

![13 angular bills](screenshots/13-angular-bills.png)


### 14 angular bill details

![14 angular bill details](screenshots/14-angular-bill-details.png)

